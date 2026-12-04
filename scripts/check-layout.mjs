// Layout checks on the built site, run in real Chrome with an emulated viewport.
// Run after `npm run build`:  npm run check:layout
// Needs Chrome or Edge: set CHROME_PATH, or it looks in the usual places (Linux /usr/bin/google-chrome, Windows Chrome/Edge). Uses Node's global WebSocket (no dependencies).
// To add a check, push a function onto `checks`: it receives { page, width } and
// evaluates in the page via `run(expression)`; return a list of failure strings.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const pages = ['/', '/es/'];
const widths = [320, 360, 375, 390, 768, 1024, 1280, 1440, 1600];
// Chrome/Edge executable: CHROME_PATH, else the first of the usual locations that exists (Linux, then Windows).
const findChrome = () => {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  ].filter(Boolean);
  const found = candidates.find((path) => existsSync(path));
  if (!found) throw new Error('No Chrome or Edge found: set CHROME_PATH to the browser executable.');
  return found;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const within = (promise, ms, what) => {
  let timer;
  const timeout = new Promise((_, rej) => { timer = setTimeout(() => rej(new Error(`timeout: ${what} took over ${ms / 1000}s`)), ms); });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};

// In-page helpers shared by the colour checks: composite colours over the ground, WCAG ratio.
const COLOR_JS = `
const parse = (c) => {
  let m = c.match(/^rgba?\\(([^)]+)\\)$/);
  if (m) { const p = m[1].split(/[ ,\\/]+/).map(Number); return [p[0], p[1], p[2], p[3] ?? 1]; }
  m = c.match(/^color\\(srgb ([^)]+)\\)$/);
  if (m) { const p = m[1].split(/[ \\/]+/).map(Number); return [p[0] * 255, p[1] * 255, p[2] * 255, p[3] ?? 1]; }
  return [0, 0, 0, 0];
};
const over = (fg, bg) => [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3])).concat(1);
const lum = (c) => c.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
  .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
// Opaque ground seen from el (its own background included when self is true).
const ground = (el, self) => {
  const layers = [];
  for (let n = self ? el : el.parentElement; n; n = n.parentElement) {
    const c = parse(getComputedStyle(n).backgroundColor);
    if (c[3] > 0) layers.push(c);
    if (c[3] === 1) break;
  }
  return layers.reduceRight((acc, l) => over(l, acc), [255, 255, 255, 1]);
};
const name = (el) => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\\s+/).join('.') : '');
`;

// Check 1: the page never scrolls sideways.
const checks = [
  async ({ page, width, run }) => {
    const r = await run(`(() => {
      const de = document.documentElement;
      const bad = [...document.body.querySelectorAll('*')]
        .map((el) => [el, el.getBoundingClientRect().right])
        .filter(([, right]) => right > de.clientWidth + 0.5)
        .slice(0, 5)
        .map(([el, right]) => el.tagName + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '') + ' right=' + Math.round(right));
      return { sw: de.scrollWidth, cw: de.clientWidth, bad };
    })()`);
    if (r.sw <= r.cw) return [];
    return [`layout: horizontal overflow: ${page} at ${width}px: scrollWidth ${r.sw} > clientWidth ${r.cw}; offenders: ${r.bad.join(', ') || 'none found'}`];
  },
  // Top bar: the logo keeps its shape and size, the bar stays one row, every bar link one line.
  async ({ page, width, run }) => {
    const r = await run(`(() => {
      const img = document.querySelector('header .logo img');
      const bar = document.querySelector('header .bar');
      const ir = img.getBoundingClientRect();
      const links = [...document.querySelectorAll('header a:not(.logo)')].map((a) => [a, a.getBoundingClientRect()])
        .filter(([, b]) => b.width > 0 && b.height > 0)
        .map(([a, b]) => [(a.textContent.trim() || a.className).slice(0, 24), Math.round(b.height), parseFloat(getComputedStyle(a).lineHeight) || 20, parseFloat(getComputedStyle(a).paddingTop) * 2]);
      const br = bar.getBoundingClientRect();
      const kids = [...bar.children].map((k) => k.getBoundingClientRect()).filter((b) => b.width > 0 && b.height > 0);
      const last = Math.max(...kids.map((b) => b.right));
      return { w: ir.width, h: ir.height, bar: br.height, links, gutterL: br.left, gutterR: innerWidth - last };
    })()`);
    const out = [];
    const aspect = r.w / r.h;
    if (Math.abs(aspect / (401 / 62) - 1) > 0.02) out.push(`top bar: ${page} at ${width}px: logo is ${Math.round(r.w)}x${Math.round(r.h)} (aspect ${aspect.toFixed(2)}, expected 6.47)`);
    // Measured sizes: 20px below 384, 24px from 384 to 767, 30px from 768. Never smaller than the size (0.5px for rounding); up to 2px larger.
    const want = width < 384 ? 20 : width < 768 ? 24 : 30;
    if (r.h < want - 0.5 || r.h > want + 2) out.push(`top bar: ${page} at ${width}px: logo is ${Math.round(r.h)}px tall, expected ${want}`);
    if (width >= 768 && r.bar > 64.5) out.push(`top bar: ${page} at ${width}px: bar is ${Math.round(r.bar)}px tall, limit 64`);
    if (width < 768 && Math.abs(r.gutterL - r.gutterR) > 1) out.push(`top bar: ${page} at ${width}px: gutters differ, left ${r.gutterL.toFixed(1)}px vs right ${r.gutterR.toFixed(1)}px`);
    for (const [label, h, line, pad] of r.links) {
      if (h > line + pad + 4) out.push(`top bar: ${page} at ${width}px: link "${label}" wraps (${h}px tall)`);
    }
    return out;
  },
  // Keyboard focus: every focusable control shows a ring of at least 3:1 against the ground it lands on.
  async ({ page, width, run }) => {
    const rows = await run(`(() => {
      ${COLOR_JS}
      const out = [];
      for (const el of document.querySelectorAll('a[href], button, summary, input:not([type=hidden]), select, textarea')) {
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2 || getComputedStyle(el).visibility === 'hidden') continue;
        el.focus({ focusVisible: true });
        const cs = getComputedStyle(el);
        const offset = parseFloat(cs.outlineOffset) || 0;
        if (cs.outlineStyle === 'none' || parseFloat(cs.outlineWidth) === 0) { out.push([name(el), 'no outline', 0]); continue; }
        const g = ground(el, offset <= 0);
        out.push([name(el), cs.outlineColor, ratio(over(parse(cs.outlineColor), g), g)]);
        el.blur();
      }
      return out;
    })()`);
    return rows.filter(([, , ratio]) => ratio < 3).slice(0, 5)
      .map(([n, c, ratio]) => `focus ring: ${page} at ${width}px: ${n} ring ${c} is ${Number(ratio).toFixed(2)}:1 on its ground, needs 3:1`);
  },
  // Text contrast in use: computed colour against the opaque ground behind it (4.5:1, large text 3:1).
  async ({ page, width, run }) => {
    await run('new Promise((r) => setTimeout(r, 1200))');
    const rows = await run(`(() => {
      ${COLOR_JS}
      const bad = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const seen = new Set();
      for (let t = walker.nextNode(); t; t = walker.nextNode()) {
        const el = t.parentElement;
        if (!t.textContent.trim() || seen.has(el) || ['SCRIPT', 'STYLE'].includes(el.tagName)) continue;
        seen.add(el);
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        if (r.width < 2 || r.height < 2 || cs.visibility === 'hidden') continue;
        let opacity = 1;
        for (let n = el; n; n = n.parentElement) opacity *= parseFloat(getComputedStyle(n).opacity);
        const fg = parse(cs.color); fg[3] *= opacity;
        const g = ground(el, true);
        const size = parseFloat(cs.fontSize), weight = parseInt(cs.fontWeight, 10);
        const large = size >= 24 || (size >= 18.66 && weight >= 700);
        const need = large ? 3 : 4.5;
        const got = ratio(over(fg, g), g);
        if (got < need) bad.push([name(el), (t.textContent.trim().slice(0, 20)), got, need]);
      }
      return bad;
    })()`);
    return rows.slice(0, 6).map(([n, txt, got, need]) => `text contrast: ${page} at ${width}px: ${n} "${txt}" is ${Number(got).toFixed(2)}:1, needs ${need}:1`);
  },
  // First viewport: the top bar, the H1 and every board row end by y=780 at 900px tall,
  // leaving the bottom 120px for the boarding pass.
  async ({ page, width, run }) => {
    if (width < 1280) return [];
    const r = await run(`(() => {
      const bottom = (el) => Math.round(el.getBoundingClientRect().bottom + scrollY);
      const headerBottom = bottom(document.querySelector('header'));
      const rowProblem = (el) => {
        const r = el.getBoundingClientRect();
        return r.height <= 0 ? 'has no height' : Math.round(r.top + scrollY) < headerBottom ? 'starts above the top bar end' : null;
      };
      const items = [['top bar', document.querySelector('header')], ['H1', document.querySelector('h1')],
        ...[...document.querySelectorAll('[data-board-row]')].map((el, i) => ['board row ' + (i + 1), el])];
      return items.map(([label, el]) => [label, el ? bottom(el) : null, el && label.startsWith('board row') ? rowProblem(el) : null]);
    })()`);
    const limit = 780;
    const out = [];
    if (!r.some(([l]) => l.startsWith('board row'))) out.push(`first viewport: ${page} at ${width}px: no [data-board-row] found`);
    for (const [label, b, problem] of r) {
      if (problem) out.push(`first viewport: ${page} at ${width}px: ${label} ${problem}`);
      if (b === null) out.push(`first viewport: ${page} at ${width}px: ${label} not found`);
      else if (b > limit) out.push(`first viewport: ${page} at ${width}px: ${label} ends at y=${b}, limit ${limit}`);
    }
    return out;
  },
];

// Hall sections (Task 5 fix round 1).
checks.push(
  // Proof strip: every cell's left edge lies on a column line of the hall grid on the same page, and the first cell starts on hall column 1 (R69).
  // The pin also measures at 960px (inside the 56-64rem band, which no global width covers) by switching this page's viewport for the measurement.
  async ({ page, width, run, cdp }) => {
    const measure = async (w) => {
      const r = await run(`(() => {
        const lines = (grid) => {
          const cs = getComputedStyle(grid);
          const gap = parseFloat(cs.columnGap) || 0;
          let x = grid.getBoundingClientRect().left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth);
          return cs.gridTemplateColumns.split(' ').map(parseFloat).map((w) => { const at = x; x += w + gap; return at; });
        };
        const ref = document.querySelector('#audience .hall-grid');
        const cells = [...document.querySelectorAll('.proof li')];
        return { lines: ref ? lines(ref) : [], lefts: cells.map((c) => c.getBoundingClientRect().left), tops: cells.map((c) => c.getBoundingClientRect().top) };
      })()`);
      if (r.lines.length === 0 || r.lefts.length === 0) return [`proof grid: ${page} at ${w}px: no hall grid or no proof cells found`];
      const bad = [];
      if (r.lines.length >= 4) {
        for (const x of r.lefts) if (!r.lines.some((l) => Math.abs(l - x) <= 1)) bad.push(`proof grid: ${page} at ${w}px: cell left edge x=${x.toFixed(1)} is off the hall column lines [${r.lines.map((l) => l.toFixed(0)).join('/')}]`);
        if (Math.abs(r.lefts[0] - r.lines[0]) > 1) bad.push(`proof grid: ${page} at ${w}px: first cell starts at x=${r.lefts[0].toFixed(1)}, not hall column 1 (x=${r.lines[0].toFixed(0)})`);
      }
      const perRow = new Set(r.lefts.map((x) => Math.round(x))).size;
      r.tops.forEach((t, i) => {
        const first = r.tops[i - (i % perRow)];
        if (Math.abs(t - first) > 1) bad.push(`proof grid: ${page} at ${w}px: cell ${i + 1} top y=${t.toFixed(0)} differs from its row's first cell y=${first.toFixed(0)}`);
      });
      return bad;
    };
    const out = width >= 1024 || width === 390 ? await measure(width) : [];
    if (width === 1440) {
      await cdp('Emulation.setDeviceMetricsOverride', { width: 960, height: 900, deviceScaleFactor: 1, mobile: false });
      out.push(...(await measure(960)));
      await cdp('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    }
    return out;
  },
  // Heading scale: each hall section's h2 is at least 1.25x the largest h3, .line, .display and gate name in it.
  async ({ page, width, run }) => {
    if (width !== 1440 && width !== 390) return [];
    return await run(`(() => [...document.querySelectorAll('section.hall')].flatMap((sec) => {
      const h2 = sec.querySelector('h2');
      if (!h2) return [];
      const size = (el) => parseFloat(getComputedStyle(el).fontSize);
      const big = [...sec.querySelectorAll('h3, .line, .display, .gates li')].filter((el) => size(h2) < size(el) * 1.25);
      return big.slice(0, 2).map((el) => 'heading scale: ${page} at ${width}px: ' + (sec.id || sec.className) + ' h2 is ' + size(h2) + 'px but ' + el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).trim().split(/\\s+/)[0] : '') + ' is ' + size(el) + 'px (needs h2 >= 1.25x)');
    }))()`);
  },
  // Mono is for labels and data: no mono element in a hall section holds more than 6 words of its own text (a <mark class="todo"> placeholder remark is exempt).
  async ({ page, width, run }) => {
    if (width !== 1440 && width !== 390) return [];
    return await run(`(() => {
      const probe = document.createElement('span');
      probe.style.fontFamily = 'var(--font-mono)';
      document.body.append(probe);
      const first = (f) => f.split(',')[0].trim();
      const mono = first(getComputedStyle(probe).fontFamily);
      probe.remove();
      const out = [];
      for (const el of document.querySelectorAll('section.hall *')) {
        if (first(getComputedStyle(el).fontFamily) !== mono) continue;
        const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ');
        const words = own.split(/\\s+/).filter(Boolean).length;
        if (words > 6 && !el.matches('mark.todo')) out.push('mono text: ${page} at ${width}px: ' + el.tagName.toLowerCase() + '.' + String(el.className).trim().split(/\\s+/)[0] + ' sets ' + words + ' words in the mono face');
      }
      return out.slice(0, 5);
    })()`);
  },
  // Destinations gate names are set in the display face.
  async ({ page, width, run }) => {
    if (width !== 1440 && width !== 390) return [];
    return await run(`(() => {
      const first = (f) => f.split(',')[0].trim();
      const want = first(getComputedStyle(document.querySelector('h1')).fontFamily);
      const names = [...document.querySelectorAll('#destinations .gates li')];
      if (names.length === 0) return ['gate names: ${page} at ${width}px: no #destinations .gates li found'];
      return names.filter((li) => first(getComputedStyle(li).fontFamily) !== want).slice(0, 1)
        .map((li) => 'gate names: ${page} at ${width}px: "' + li.textContent.trim() + '" is not in the display face');
    })()`);
  },
  // .hall-action keeps a visible ring when hovered and keyboard-focused (forced via CDP).
  async ({ page, width, run, cdp }) => {
    if (width !== 1440 && width !== 390) return [];
    await cdp('DOM.enable');
    await cdp('CSS.enable');
    const { root } = await cdp('DOM.getDocument', { depth: 0 });
    const { nodeIds } = await cdp('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '.hall-action' });
    if (nodeIds.length === 0) return [`hall action ring: ${page} at ${width}px: no .hall-action found`];
    const out = [];
    for (const [i, nodeId] of nodeIds.entries()) {
      await cdp('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['hover', 'focus-visible'] });
      const [label, color, got] = await run(`(() => {
        ${COLOR_JS}
        const el = document.querySelectorAll('.hall-action')[${i}];
        const cs = getComputedStyle(el);
        if (cs.outlineStyle === 'none' || parseFloat(cs.outlineWidth) === 0) return [name(el), 'no outline', 0];
        const g = ground(el, (parseFloat(cs.outlineOffset) || 0) <= 0);
        return [name(el), cs.outlineColor, ratio(over(parse(cs.outlineColor), g), g)];
      })()`);
      await cdp('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
      if (got < 3) out.push(`hall action ring: ${page} at ${width}px: hovered+focused ${label} ring ${color} is ${Number(got).toFixed(2)}:1, needs 3:1`);
    }
    return out;
  },
);

// Boarding pass (Task 4a): its top edge, every segment and the CTA sit inside a 900px first viewport.
checks.push(async ({ page, width, run }) => {
  if (width < 1280) return [];
  const r = await run(`(() => {
    const pass = document.querySelector('#pass');
    if (!pass) return null;
    const box = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return [Math.round(b.top + scrollY), Math.round(b.bottom + scrollY), Math.round(b.height)]; };
    return [['pass', pass], ...[...pass.querySelectorAll('[data-pass-segment]')].map((e) => ['segment ' + e.dataset.passSegment, e]),
      ['CTA', pass.querySelector('[data-pass-cta]')]].map(([l, e]) => [l, box(e)]);
  })()`);
  if (!r) return [`pass: ${page} at ${width}px: no #pass`];
  const out = [];
  if (r.filter(([l]) => l.startsWith('segment')).length !== 4) out.push(`pass: ${page} at ${width}px: expected 4 segments`);
  for (const [l, b] of r) {
    if (!b) out.push(`pass: ${page} at ${width}px: ${l} not found`);
    else if (b[2] <= 0) out.push(`pass: ${page} at ${width}px: ${l} has no height`);
    else if (b[1] > 900) out.push(`pass: ${page} at ${width}px: ${l} ends at y=${b[1]}, limit 900`);
  }
  return out;
});

// Hero intro (M5): one column. The "See our work" link sits below the lead, left-aligned with the h1, at the wide desktop widths.
checks.push(async ({ page, width, run }) => {
  if (width < 1280) return [];
  const r = await run(`(() => {
    const h1 = document.querySelector('.hero .intro h1');
    const lead = document.querySelector('.hero .intro .lead');
    const link = document.querySelector('.hero .intro .quiet');
    if (!h1 || !lead || !link) return null;
    const [a, b, c] = [h1, lead, link].map((e) => e.getBoundingClientRect());
    return { h1Left: a.left, h1Bottom: a.bottom, leadBottom: b.bottom, leadLeft: b.left, linkTop: c.top, linkLeft: c.left };
  })()`);
  const tag = `hero intro: ${page} at ${width}px`;
  if (!r) return [`${tag}: no .hero .intro h1, .lead or .quiet found`];
  const out = [];
  if (r.linkTop < r.leadBottom - 0.5) out.push(`${tag}: the "See our work" link starts at y=${r.linkTop.toFixed(0)}, above the lead's bottom (y=${r.leadBottom.toFixed(0)})`);
  if (r.leadBottom < r.h1Bottom) out.push(`${tag}: the lead ends at y=${r.leadBottom.toFixed(0)}, above the h1's bottom (y=${r.h1Bottom.toFixed(0)})`);
  if (Math.abs(r.linkLeft - r.h1Left) > 1) out.push(`${tag}: the link's left edge x=${r.linkLeft.toFixed(0)} is not the h1's x=${r.h1Left.toFixed(0)}`);
  if (Math.abs(r.leadLeft - r.h1Left) > 1) out.push(`${tag}: the lead's left edge x=${r.leadLeft.toFixed(0)} is not the h1's x=${r.h1Left.toFixed(0)}`);
  return out;
});

// Header CTA, menu closed: exactly one visible .cta, except below 360px where the bar CTA lives inside the closed menu (R30) and none shows.
checks.push(async ({ page, width, run }) => {
  const n = await run(`[...document.querySelectorAll('header .cta')].filter((a) => { const b = a.getBoundingClientRect(); return b.width > 0 && b.height > 0 && getComputedStyle(a).visibility !== 'hidden'; }).length`);
  const want = width < 360 ? 0 : 1;
  return n === want ? [] : [`header cta: ${page} at ${width}px (menu closed): ${n} visible header .cta, expected ${want}`];
});

// Hairline rows in a hall body run the full body width (R39b/M4): a rule that stops short, or starts late, is off the hall column lines.
checks.push(async ({ page, width, run }) => {
  if (width !== 390 && width !== 1440) return [];
  const r = await run(`(() => {
    ${COLOR_JS}
    const out = [];
    for (const body of document.querySelectorAll('.hall-body')) {
      const b = body.getBoundingClientRect();
      for (const el of body.querySelectorAll('*')) {
        if (['A', 'INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'].includes(el.tagName) || el.classList.contains('line')) continue; // outlined links, form controls and the Why closing line are not rows
        const cs = getComputedStyle(el);
        if (cs.borderTopStyle !== 'solid' || parseFloat(cs.borderTopWidth) === 0) continue;
        const r = el.getBoundingClientRect();
        if (r.height === 0) continue;
        const sibs = [...el.parentElement.children].filter((s) => s !== el && Math.abs(s.getBoundingClientRect().top - r.top) <= 1);
        if (sibs.length) continue; // a side-by-side cell is a column, not a row
        if (Math.abs(r.left - b.left) > 1 || Math.abs(r.right - b.right) > 1) out.push('hairline row ' + name(el) + ' in #' + body.closest('section').id + ' spans x=' + Math.round(r.left) + '-' + Math.round(r.right) + ', body spans ' + Math.round(b.left) + '-' + Math.round(b.right));
      }
    }
    return out.slice(0, 5);
  })()`);
  return r.map((m) => `hairline span: ${page} at ${width}px: ${m}`);
});

// Footer (R46): it closes the page on the light hall ground and its headings are uppercase mono.
checks.push(async ({ page, width, run }) => {
  if (width !== 390 && width !== 1440) return [];
  const r = await run(`(() => {
    ${COLOR_JS}
    const footer = document.querySelector('footer');
    if (!footer) return ['no footer'];
    const out = [];
    const probe = document.createElement('span');
    probe.style.cssText = 'background-color: var(--slate); font-family: var(--font-mono)';
    document.body.append(probe);
    const slate = getComputedStyle(probe).backgroundColor;
    const first = (f) => f.split(',')[0].trim();
    const mono = first(getComputedStyle(probe).fontFamily);
    probe.remove();
    const g = ground(footer, true);
    if (getComputedStyle(footer).backgroundColor === slate || lum(g) < 0.5) out.push('footer ground is dark (rgb ' + g.slice(0, 3).join(',') + '), want the light hall ground');
    const heads = [...footer.querySelectorAll('.footer-heading')];
    if (!heads.length) out.push('no .footer-heading found');
    for (const h of heads) {
      const cs = getComputedStyle(h);
      if (cs.textTransform !== 'uppercase') out.push('heading "' + h.textContent.trim() + '" is ' + cs.textTransform + ', want uppercase');
      if (first(cs.fontFamily) !== mono) out.push('heading "' + h.textContent.trim() + '" is not in the mono face');
    }
    return out;
  })()`);
  return r.map((m) => `footer: ${page} at ${width}px: ${m}`);
});

// Trust (Task 6a): the block may be hidden; either way the sections around it leave no empty band and no orphaned or doubled rule.
checks.push(async ({ page, width, run }) => {
  if (width !== 390 && width !== 1440) return [];
  const r = await run(`(() => {
    ${COLOR_JS}
    const px = (v) => parseFloat(v) || 0;
    const secs = [...document.querySelectorAll('main > section')].filter((s) => s.offsetHeight > 0);
    const out = [];
    secs.forEach((s, i) => {
      const cs = getComputedStyle(s);
      if (!s.innerText.trim()) { out.push('#' + s.id + ' is ' + Math.round(s.offsetHeight) + 'px tall with no content (empty band, its rule is orphaned)'); return; }
      const content = [...s.querySelectorAll('*')].filter((e) => e.children.length === 0 && e.getBoundingClientRect().height > 0);
      if (content.length) {
        const top = Math.min(...content.map((e) => e.getBoundingClientRect().top));
        const bottom = Math.max(...content.map((e) => e.getBoundingClientRect().bottom));
        const box = s.getBoundingClientRect();
        const normalTop = px(cs.paddingTop), normalBottom = px(cs.paddingBottom);
        if (top - box.top > normalTop * 2 + 1) out.push('#' + s.id + ' content starts ' + Math.round(top - box.top) + 'px below its top, more than ' + Math.round(normalTop * 2) + 'px');
        if (box.bottom - bottom > normalBottom * 2 + 1) out.push('#' + s.id + ' content ends ' + Math.round(box.bottom - bottom) + 'px above its bottom, more than ' + Math.round(normalBottom * 2) + 'px');
      }
    });
    // A doubled rule: two horizontal hairlines (any element's top or bottom border, wider than 200px) less than 8px apart.
    const ys = [];
    for (const el of document.querySelectorAll('main *')) {
      const c = getComputedStyle(el);
      const w = el.getBoundingClientRect();
      if (w.width < 200 || w.height === 0 || ['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON', 'A'].includes(el.tagName)) continue;
      if (c.borderTopStyle === 'solid' && px(c.borderTopWidth) > 0) ys.push([w.top + scrollY, el, w.left, w.right]);
      if (c.borderBottomStyle === 'solid' && px(c.borderBottomWidth) > 0) ys.push([w.bottom + scrollY, el, w.left, w.right]);
    }
    ys.sort((a, b) => a[0] - b[0]);
    // Every pair within 8px, whatever the nesting: only an element's own top and bottom rule are never compared.
    for (let k = 0; k < ys.length; k++) {
      for (let j = k + 1; j < ys.length && ys[j][0] - ys[k][0] < 8; j++) {
        if (ys[j][1] === ys[k][1]) continue;
        const overlap = Math.min(ys[j][3], ys[k][3]) - Math.max(ys[j][2], ys[k][2]);
        const narrow = Math.min(ys[j][3] - ys[j][2], ys[k][3] - ys[k][2]);
        if (overlap > narrow / 2) out.push('doubled rule: ' + name(ys[k][1]) + ' and ' + name(ys[j][1]) + ' are ' + (ys[j][0] - ys[k][0]).toFixed(1) + 'px apart');
      }
    }
    return out;
  })()`);
  return r.map((m) => `trust gap: ${page} at ${width}px: ${m}`);
});

// Brief submit (R39): alert fill, slate text, and a focus ring of at least 3:1 against its ground.
checks.push(async ({ page, width, run, cdp }) => {
  if (width !== 390 && width !== 1440) return [];
  const tag = `brief submit: ${page} at ${width}px`;
  await cdp('DOM.enable');
  await cdp('CSS.enable');
  const { root } = await cdp('DOM.getDocument', { depth: 0 });
  const { nodeId } = await cdp('DOM.querySelector', { nodeId: root.nodeId, selector: '#brief button[type="submit"]' });
  if (!nodeId) return [`${tag}: no #brief button[type="submit"] found`];
  const out = [];
  const colours = await run(`(() => {
    const probe = document.createElement('span');
    probe.style.cssText = 'background-color: var(--alert); color: var(--slate)';
    document.body.append(probe);
    const want = getComputedStyle(probe);
    const r = [want.backgroundColor, want.color];
    probe.remove();
    return r;
  })()`);
  const cs = await run(`(() => { const s = getComputedStyle(document.querySelector('#brief button[type="submit"]')); return [s.backgroundColor, s.color]; })()`);
  if (cs[0] !== colours[0]) out.push(`${tag}: background is ${cs[0]}, want --alert ${colours[0]}`);
  if (cs[1] !== colours[1]) out.push(`${tag}: text colour is ${cs[1]}, want --slate ${colours[1]}`);
  await cdp('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['focus-visible'] });
  const [color, got] = await run(`(() => {
    ${COLOR_JS}
    const el = document.querySelector('#brief button[type="submit"]');
    const s = getComputedStyle(el);
    if (s.outlineStyle === 'none' || parseFloat(s.outlineWidth) === 0) return ['no outline', 0];
    const g = ground(el, (parseFloat(s.outlineOffset) || 0) <= 0);
    return [s.outlineColor, ratio(over(parse(s.outlineColor), g), g)];
  })()`);
  await cdp('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
  if (got < 3) out.push(`${tag}: focus ring ${color} is ${Number(got).toFixed(2)}:1, needs 3:1`);
  return out;
});

// NOW-row photo (R42): at desktop widths the NOW row holds a loaded image at least 64px tall, fully inside the first viewport and clipped by nothing.
checks.push(async ({ page, width, run }) => {
  if (width < 1280) return [];
  const r = await run(`(() => {
    const row = document.querySelector('[data-board-row][data-status="now"]');
    const img = row && row.querySelector('img');
    if (!img) return { missing: true };
    const b = img.getBoundingClientRect();
    const rb = row.getBoundingClientRect();
    let hidden = false;
    for (let n = img; n; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) hidden = true; }
    const hidden2 = (el) => { for (let n = el; n; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return true; } return false; };
    const credit = [...document.querySelectorAll('.hero .credit, .hero .credit a')].map((el) => { const c = el.getBoundingClientRect(); return { n: el.tagName.toLowerCase() + (el.tagName === 'A' ? '[' + el.textContent.trim().slice(0, 16) + ']' : ''), shown: !hidden2(el) && c.width > 0 && c.height > 0, top: Math.round(c.top + scrollY), bottom: Math.round(c.bottom + scrollY) }; });
    return { credit, h: Math.round(b.height), w: Math.round(b.width), exact: b.width, top: Math.round(b.top + scrollY), bottom: Math.round(b.bottom + scrollY), rowTop: Math.round(rb.top + scrollY), rowBottom: Math.round(rb.bottom + scrollY), hidden, loaded: img.complete && img.naturalWidth > 0, vw: document.documentElement.clientWidth };
  })()`);
  const tag = `NOW-row photo: ${page} at ${width}px`;
  if (r.missing) return [`${tag}: no <img> inside the NOW row`];
  const out = [];
  if (r.hidden) out.push(`${tag}: the image is hidden`);
  if (!r.loaded) out.push(`${tag}: the image did not load`);
  if (r.h < 64) out.push(`${tag}: the image is ${r.h}px tall, needs at least 64`);
  if (r.w < 64) out.push(`${tag}: the image is ${r.w}px wide, needs at least 64`);
  if (r.top < r.rowTop || r.bottom > r.rowBottom) out.push(`${tag}: the image (y ${r.top}-${r.bottom}) is not inside its row (y ${r.rowTop}-${r.rowBottom})`);
  if (r.bottom > 900) out.push(`${tag}: the image ends at y=${r.bottom}, below the first viewport (900)`);
  // The hero credit and both its links are visible and inside the first viewport.
  if (!r.credit.some((c) => c.n === 'div')) out.push(`${tag}: no .hero .credit found`);
  if (r.credit.filter((c) => c.n.startsWith('a')).length !== 2) out.push(`${tag}: expected 2 links in .hero .credit, found ${r.credit.filter((c) => c.n.startsWith('a')).length}`);
  for (const c of r.credit) {
    if (!c.shown) out.push(`${tag}: hero credit ${c.n} is hidden`);
    else if (c.top < 0 || c.bottom > 900) out.push(`${tag}: hero credit ${c.n} is at y=${c.top}-${c.bottom}, outside the first viewport (900)`);
  }
  return out;
});

// Destinations photos (R48): at 390 and 1440 every #destinations img is loaded, visible, at least 120px wide, inside the section, and its credit line is visible.
checks.push(async ({ page, width, run }) => {
  if (width !== 390 && width !== 1440) return [];
  const r = await run(`(async () => {
    const imgs = [...document.querySelectorAll('#destinations img')];
    const rows = [];
    for (const img of imgs) {
      img.scrollIntoView({ block: 'center' });
      for (let i = 0; i < 40 && !(img.complete && img.naturalWidth > 0); i++) await new Promise((r) => setTimeout(r, 100));
      const b = img.getBoundingClientRect();
      let hidden = false;
      for (let n = img; n; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) hidden = true; }
      const cr = img.closest('figure') && img.closest('figure').querySelector('.photo-credit a');
      const cb = cr && cr.getBoundingClientRect();
      const sec = document.querySelector('#destinations').getBoundingClientRect();
      rows.push({ alt: img.alt.slice(0, 24), w: Math.round(b.width), h: Math.round(b.height), hidden, loaded: img.complete && img.naturalWidth > 0, credit: !!cb && cb.width > 0 && cb.height > 0, inside: b.left >= sec.left - 1 && b.right <= sec.right + 1 });
    }
    scrollTo(0, 0);
    return rows;
  })()`);
  const tag = `Destinations photos: ${page} at ${width}px`;
  if (!r || r.length !== 5) return [`${tag}: expected 5 images in #destinations, found ${r ? r.length : 0}`];
  const out = [];
  for (const i of r) {
    if (i.hidden) out.push(`${tag}: "${i.alt}" is hidden`);
    if (!i.loaded) out.push(`${tag}: "${i.alt}" did not load`);
    if (i.w < 120) out.push(`${tag}: "${i.alt}" is ${i.w}px wide, needs at least 120`);
    if (!i.credit) out.push(`${tag}: "${i.alt}" has no visible credit link`);
    if (!i.inside) out.push(`${tag}: "${i.alt}" sticks out of the section`);
  }
  return out;
});

// Licence links (R55): at 390 and 1440 every photo credit's licence link renders on one line.
checks.push(async ({ page, width, run }) => {
  if (width !== 390 && width !== 1440) return [];
  const bad = await run(`(() => [...document.querySelectorAll('.photo-credit')].flatMap((p) => {
    const a = p.querySelectorAll('a')[1];
    if (!a || a.getClientRects().length === 0) return []; // not rendered (the NOW-row credit hides on narrow boards)
    const lines = new Set([...a.getClientRects()].map((r) => Math.round(r.top))).size;
    return lines > 1 ? [a.textContent.trim() + ' (' + (p.closest('figure, .credit, section') || p).className + ') takes ' + lines + ' lines'] : [];
  }))()`);
  return bad.map((m) => `licence link: ${page} at ${width}px: ${m}`);
});

// Pass values (R56): no word in a pass segment (label or value) breaks across lines, at rest and after choosing the row with the longest destination.
// Widths 800 and 860 are measured from the 768 capture by switching the viewport.
checks.push(async ({ page, width, run, cdp }) => {
  const own = { 768: [768, 800, 860], 1024: [1024], 1440: [1440] }[width];
  if (!own) return [];
  const broken = `(() => [...document.querySelectorAll('#pass [data-pass-segment]')].flatMap((seg) => {
    const out = [];
    const walker = document.createTreeWalker(seg, NodeFilter.SHOW_TEXT);
    for (let t = walker.nextNode(); t; t = walker.nextNode()) {
      for (const m of t.textContent.matchAll(/\\S+/g)) {
        const range = document.createRange();
        range.setStart(t, m.index); range.setEnd(t, m.index + m[0].length);
        const tops = new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size;
        if (tops > 1) out.push(seg.dataset.passSegment + ' "' + m[0] + '" breaks across ' + tops + ' lines');
      }
    }
    return out;
  }))()`;
  const out = [];
  const measure = async (w, state) => {
    if (w !== width) await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(150);
    for (const m of await run(broken)) out.push(`pass values: ${page} at ${w}px (${state}): ${m}`);
  };
  for (const w of own) await measure(w, 'at rest');
  const chosen = await run(`(() => {
    const rows = [...document.querySelectorAll('[data-board-row]')];
    const link = (r) => r.querySelector('[data-choose]');
    const row = rows.reduce((a, r) => (link(r).textContent.trim().length > link(a).textContent.trim().length ? r : a));
    link(row).click();
    return link(row).textContent.trim();
  })()`);
  await sleep(700);
  for (const w of own) await measure(w, 'after choosing "' + chosen + '"');
  if (own.some((w) => w !== width)) await cdp('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
  // Leave the shared tab clean for later checks, as the row -> pass check does.
  const url = await run('location.href.split("#")[0]');
  await cdp('Page.navigate', { url });
  let ready = false;
  for (let i = 0; i < 40 && !ready; i++) {
    await sleep(150);
    try { ready = (await run('document.readyState')) === 'complete'; } catch {}
  }
  await run('document.fonts.ready.then(() => true)');
  return out;
});

// Finish fix round 1 pins (one group per fix). Each failure names the fix, the page and the width.
// viewportAt measures at another viewport width by switching this page's viewport, then restores it.
const viewportAt = async (cdp, width, w, fn) => {
  if (w !== width) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: false }); await sleep(200); }
  try { return await fn(); } finally {
    if (w !== width) { await cdp('Emulation.setDeviceMetricsOverride', { width, height: width <= 390 ? 844 : 900, deviceScaleFactor: 1, mobile: width < 600 }); await sleep(150); }
  }
};

// Fix 1: below 66rem every board row keeps its remark (rendered, unclipped, inside the viewport); the NOW-row photo band shows at 48-66rem and not below 48rem.
checks.push(async ({ page, width, run, cdp }) => {
  const own = { 390: [390, 700], 768: [768, 800], 1024: [1024] }[width];
  if (!own) return [];
  const out = [];
  for (const w of own) {
    const r = await viewportAt(cdp, width, w, () => run(`(() => {
      const vw = document.documentElement.clientWidth;
      const remarks = [...document.querySelectorAll('[data-board-row] .c-remark')].map((el) => {
        const b = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        let clipped = false;
        for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
          const c = getComputedStyle(n);
          const nb = n.getBoundingClientRect();
          if (c.overflowX !== 'visible' || c.overflowY !== 'visible') { if (b.right > nb.right + 1 || b.left < nb.left - 1 || b.bottom > nb.bottom + 1 || b.top < nb.top - 1) clipped = true; }
          if ((c.clip && c.clip !== 'auto') || (c.clipPath && c.clipPath !== 'none')) clipped = true;
        }
        if (cs.clipPath !== 'none') clipped = true;
        const text = el.textContent.trim();
        return { text: text.slice(0, 18), empty: !text, w: b.width, h: b.height, hiddenCss: cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0, clipped, inside: b.left >= -0.5 && b.right <= vw + 0.5 };
      });
      const row = document.querySelector('[data-board-row][data-status="now"]');
      const band = row && row.querySelector('.band');
      let bandBox = null;
      if (band) {
        const b = band.getBoundingClientRect(); const cs = getComputedStyle(band);
        const img = band.querySelector('img'); const ib = img && img.getBoundingClientRect();
        bandBox = { shown: cs.display !== 'none' && cs.visibility !== 'hidden' && b.width > 0 && b.height > 0, h: Math.round(Math.max(b.height, ib ? ib.height : 0)), w: Math.round(b.width) };
      }
      return { remarks, bandBox };
    })()`));
    const tag = `fix 1 (board restack): ${page} at ${w}px`;
    if (r.remarks.length === 0) out.push(`${tag}: no board row remark cells found`);
    for (const k of r.remarks) {
      if (k.empty) out.push(`${tag}: a remark cell is empty`);
      else if (k.hiddenCss || k.w <= 0 || k.h <= 0) out.push(`${tag}: remark "${k.text}" is not rendered (${Math.round(k.w)}x${Math.round(k.h)})`);
      else if (k.clipped) out.push(`${tag}: remark "${k.text}" is clipped by an ancestor`);
      else if (!k.inside) out.push(`${tag}: remark "${k.text}" sticks out of the viewport horizontally`);
    }
    const wantBand = w >= 768 && w < 1056;
    if (wantBand) {
      if (!r.bandBox || !r.bandBox.shown) out.push(`${tag}: the NOW-row photo band is not shown (needed from 48rem to 66rem)`);
      else if (r.bandBox.h < 64) out.push(`${tag}: the NOW-row photo band is ${r.bandBox.h}px tall, needs at least 64`);
    } else if (w < 768 && r.bandBox && r.bandBox.shown) out.push(`${tag}: the NOW-row photo band is rendered below 48rem (${r.bandBox.w}x${r.bandBox.h})`);
  }
  return out;
});

// Fix 4 + fix 2 lettering: programme cells and #work date cells are mono; programme is uppercase; dates are tabular; DEPARTED has no text-decoration line.
checks.push(async ({ page, width, run }) => {
  if (width !== 1440 && width !== 390) return [];
  const r = await run(`(() => {
    const probe = document.createElement('span');
    probe.style.fontFamily = 'var(--font-mono)';
    document.body.append(probe);
    const first = (f) => f.split(',')[0].trim();
    const mono = first(getComputedStyle(probe).fontFamily);
    probe.remove();
    const prog = [...document.querySelectorAll('[data-board-row] .c-prog')].map((el) => { const cs = getComputedStyle(el); return [first(cs.fontFamily) === mono, cs.textTransform, el.textContent.trim().slice(0, 20)]; });
    const dates = [...document.querySelectorAll('#work tbody td.c-date')].map((el) => { const cs = getComputedStyle(el); return [first(cs.fontFamily) === mono, cs.fontVariantNumeric, el.textContent.trim().slice(0, 20)]; });
    const dep = [...document.querySelectorAll('#work .status--departed')].map((el) => [getComputedStyle(el).textDecorationLine, el.textContent.trim()]);
    return { mono, prog, dates, dep };
  })()`);
  const out = [];
  const tag = (n) => `fix ${n}: ${page} at ${width}px`;
  if (r.prog.length === 0) out.push(`${tag(4)}: no board programme cells found`);
  for (const [isMono, tt, txt] of r.prog) {
    if (!isMono) out.push(`${tag(4)} (programme lettering): "${txt}" is not in the mono face`);
    if (tt !== 'uppercase') out.push(`${tag(4)} (programme lettering): "${txt}" text-transform is ${tt}, want uppercase`);
  }
  if (r.dates.length === 0) out.push(`${tag(2)}: no #work date cells found`);
  for (const [isMono, fvn, txt] of r.dates) {
    if (!isMono) out.push(`${tag(2)} (date lettering): "${txt}" is not in the mono face`);
    if (!/tabular-nums/.test(fvn)) out.push(`${tag(2)} (date lettering): "${txt}" font-variant-numeric is "${fvn}", want tabular-nums`);
  }
  if (r.dep.length === 0) out.push(`${tag(2)}: no #work .status--departed found`);
  for (const [line, txt] of r.dep) if (line !== 'none') out.push(`${tag(2)} (departed mark): "${txt}" text-decoration-line is ${line}, want none`);
  return ['(programme lettering)', '(date lettering)', '(departed mark)'].flatMap((k) => out.filter((m) => m.includes(k)).slice(0, 2)).concat(out.filter((m) => !/\((programme lettering|date lettering|departed mark)\)/.test(m)).slice(0, 2));
});

// Fix 3 (gate list): where the hall grid has its label column, the Catalonia title starts on hall column 1 and each city row's text starts on a content column.
checks.push(async ({ page, width, run }) => {
  if (width < 1024) return [];
  const r = await run(`(() => {
    const ref = document.querySelector('#audience .hall-grid');
    const cs = getComputedStyle(ref);
    const gap = parseFloat(cs.columnGap) || 0;
    let x = ref.getBoundingClientRect().left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth);
    const lines = cs.gridTemplateColumns.split(' ').map(parseFloat).map((w) => { const at = x; x += w + gap; return at; });
    const title = [...document.querySelectorAll('#destinations h3.label')].find((h) => !h.closest('.gates'));
    const spain = document.querySelector('#destinations .gates h3.label');
    const cities = [...document.querySelectorAll('#destinations .gates li')].map((li) => { const t = li.querySelector('.hall-rest'); return t ? [t.textContent.trim().slice(0, 18), t.getBoundingClientRect().left] : [li.textContent.trim().slice(0, 18), null]; });
    return { lines, title: title ? [title.textContent.trim().slice(0, 18), title.getBoundingClientRect().left] : null, spain: spain ? spain.getBoundingClientRect().left : null, cities };
  })()`);
  const tag = `fix 3 (gate list): ${page} at ${width}px`;
  const out = [];
  if (r.lines.length < 4) return [`${tag}: hall grid has ${r.lines.length} columns, expected 4`];
  if (!r.title) out.push(`${tag}: no Catalonia title (h3.label outside .gates) in #destinations`);
  else if (r.spain === null) out.push(`${tag}: no Spain row label (h3.label inside .gates)`);
  else if (Math.abs(r.title[1] - r.spain) > 1) out.push(`${tag}: Catalonia title starts at x=${r.title[1].toFixed(0)}, not in the label column where the Spain label is (x=${r.spain.toFixed(0)})`);
  else if (!r.lines.some((l) => Math.abs(l - r.title[1]) <= 1)) out.push(`${tag}: Catalonia title (x=${r.title[1].toFixed(0)}) is off the hall column lines [${r.lines.map((l) => l.toFixed(0)).join('/')}]`);
  if (r.cities.length < 7) out.push(`${tag}: expected 7 city rows in .gates, found ${r.cities.length}`);
  for (const [txt, left] of r.cities) {
    if (left === null) out.push(`${tag}: city row "${txt}" has no .hall-rest cell`);
    else if ((r.title && left < r.title[1] + 1) || !r.lines.some((l) => Math.abs(l - left) <= 1)) out.push(`${tag}: city "${txt}" starts at x=${left.toFixed(0)}, not on a content column right of the label column (x=${r.title ? r.title[1].toFixed(0) : '?'}) on the hall lines [${r.lines.map((l) => l.toFixed(0)).join('/')}]`);
  }
  return out.slice(0, 4);
});

// Fix 5: Proof figures are in the condensed display face at >= 1.5x a hall h2 and, from 56rem, fill all four hall columns; none overflows at 390.
checks.push(async ({ page, width, run }) => {
  if (width !== 1440 && width !== 1024 && width !== 390) return [];
  const r = await run(`(() => {
    const first = (f) => f.split(',')[0].trim();
    const want = first(getComputedStyle(document.querySelector('h1')).fontFamily);
    const h2 = document.querySelector('#audience h2') || document.querySelector('section.hall h2');
    const ref = document.querySelector('#audience .hall-grid');
    const cs = getComputedStyle(ref);
    const gap = parseFloat(cs.columnGap) || 0;
    let x = ref.getBoundingClientRect().left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth);
    const lines = cs.gridTemplateColumns.split(' ').map(parseFloat).map((w) => { const at = x; x += w + gap; return at; });
    const rightEdge = ref.getBoundingClientRect().right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth);
    const figs = [...document.querySelectorAll('.proof .strip li')].map((li) => {
      const s = li.querySelector('strong');
      const lb = li.getBoundingClientRect(), sb = s.getBoundingClientRect();
      return { top: lb.top, txt: s.textContent.trim().slice(0, 14), face: first(getComputedStyle(s).fontFamily), size: parseFloat(getComputedStyle(s).fontSize), left: lb.left, right: lb.right, sRight: sb.right };
    });
    return { want, h2: parseFloat(getComputedStyle(h2).fontSize), lines, rightEdge, figs, vw: document.documentElement.clientWidth };
  })()`);
  const tag = `fix 5 (proof figures): ${page} at ${width}px`;
  const out = [];
  if (r.figs.length === 0) return [`${tag}: no .proof .strip li found`];
  for (const f of r.figs) {
    if (f.txt.startsWith('[')) continue; // a placeholder stays a loud mark, not a gate-scale figure
    if (f.face !== r.want) out.push(`${tag}: figure "${f.txt}" is in "${f.face}", want the display face "${r.want}"`);
    if (width >= 896 && f.size < r.h2 * 1.5) out.push(`${tag}: figure "${f.txt}" is ${f.size}px, needs at least 1.5x the h2 (${r.h2}px)`);
    if (f.right > r.vw + 0.5 || f.sRight > r.vw + 0.5 || f.left < -0.5) out.push(`${tag}: figure "${f.txt}" overflows the viewport (x ${f.left.toFixed(0)}-${Math.max(f.right, f.sRight).toFixed(0)})`);
  }
  if (width >= 896 && r.lines.length >= 4) {
    if (Math.abs(r.figs[0].left - r.lines[0]) > 1) out.push(`${tag}: first figure starts at x=${r.figs[0].left.toFixed(0)}, not hall column 1 (x=${r.lines[0].toFixed(0)})`);
    const row1 = r.figs.filter((f) => Math.abs(f.top - r.figs[0].top) <= 1).map((f) => f.left);
    for (const [i, l] of r.lines.entries()) if (!row1.some((x) => Math.abs(x - l) <= 1)) out.push(`${tag}: no figure starts on hall column ${i + 1} (x=${l.toFixed(0)}); the first row starts at [${row1.map((x) => x.toFixed(0)).join('/')}]`);
    const far = Math.max(...r.figs.map((f) => f.right));
    if (Math.abs(far - r.rightEdge) > 1) out.push(`${tag}: the figures end at x=${far.toFixed(0)}, not the right edge of column 4 (x=${r.rightEdge.toFixed(0)})`);
  }
  return out.slice(0, 5);
});

// Fix 7: the brief's select, checkbox and file button are themed: no browser appearance, corners <= 4px, checked checkbox filled with ink (never the alert colour).
checks.push(async ({ page, width, run, cdp }) => {
  if (width !== 1440 && width !== 390) return [];
  const r = await run(`(() => {
    const px = (v) => parseFloat(v) || 0;
    const probe = document.createElement('span');
    probe.style.cssText = 'background-color: var(--ink); outline-color: var(--alert)';
    document.body.append(probe);
    const ink = getComputedStyle(probe).backgroundColor, alert = getComputedStyle(probe).outlineColor;
    probe.remove();
    const sel = document.querySelector('#brief select');
    const box = document.querySelector('#brief input[type="checkbox"]');
    const file = document.querySelector('#brief input[type="file"]');
    if (!sel || !box || !file) return { missing: [!sel && 'select', !box && 'checkbox', !file && 'file input'].filter(Boolean) };
    const radius = (cs) => Math.max(px(cs.borderTopLeftRadius), px(cs.borderTopRightRadius), px(cs.borderBottomLeftRadius), px(cs.borderBottomRightRadius));
    const scs = getComputedStyle(sel), bcs = getComputedStyle(box), fcs = getComputedStyle(file, '::file-selector-button');
    const was = box.checked;
    box.checked = true;
    const checkedFill = getComputedStyle(box).backgroundColor;
    box.checked = was;
    return { ink, alert, selAppearance: scs.appearance, selRadius: radius(scs), boxAppearance: bcs.appearance, boxRadius: radius(bcs), checkedFill,
      fileRadius: radius(fcs), fileBorder: px(fcs.borderTopWidth), fileBorderStyle: fcs.borderTopStyle };
  })()`);
  const tag = `fix 7 (brief controls): ${page} at ${width}px`;
  if (r.missing) return [`${tag}: missing ${r.missing.join(', ')} in #brief`];
  const out = [];
  if (r.selAppearance !== 'none') out.push(`${tag}: select appearance is "${r.selAppearance}", want none`);
  if (r.boxAppearance !== 'none') out.push(`${tag}: checkbox appearance is "${r.boxAppearance}", want none`);
  if (r.selRadius > 4) out.push(`${tag}: select corner radius is ${r.selRadius}px, max 4`);
  if (r.boxRadius > 4) out.push(`${tag}: checkbox corner radius is ${r.boxRadius}px, max 4`);
  if (r.fileRadius > 4) out.push(`${tag}: file button corner radius is ${r.fileRadius}px, max 4`);
  if (!(r.fileBorder > 0 && r.fileBorderStyle !== 'none')) out.push(`${tag}: file button has no themed border (${r.fileBorder}px ${r.fileBorderStyle})`);
  if (r.checkedFill === r.alert) out.push(`${tag}: checked checkbox is filled with the alert colour ${r.checkedFill}`);
  else if (r.checkedFill !== r.ink) out.push(`${tag}: checked checkbox fill is ${r.checkedFill}, want ink ${r.ink}`);
  // Forced colours (I2): the system draws the checkbox, the select keeps an arrow and the submit has a border.
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
  try {
    const f = await run(`(() => {
      const sel = document.querySelector('#brief select'), box = document.querySelector('#brief input[type="checkbox"]'), sub = document.querySelector('#brief button[type="submit"]');
      const bs = getComputedStyle(sub);
      return { forced: matchMedia('(forced-colors: active)').matches, sel: getComputedStyle(sel).appearance, box: getComputedStyle(box).appearance, border: parseFloat(bs.borderTopWidth), borderStyle: bs.borderTopStyle };
    })()`);
    const ftag = `fix 7 forced colours (I2): ${page} at ${width}px`;
    if (!f.forced) out.push(`${ftag}: forced-colors emulation did not apply`);
    if (f.box === 'none') out.push(`${ftag}: the checkbox keeps appearance none, so a ticked box looks unticked`);
    if (f.sel === 'none') out.push(`${ftag}: the selects keep appearance none, so they lose their arrow`);
    if (!(f.border > 0 && f.borderStyle !== 'none')) out.push(`${ftag}: the submit has no border (${f.border}px ${f.borderStyle}), so its edge vanishes`);
  } finally {
    await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'none' }] });
  }
  return out;
});

// Fix 8: h1, h2, h3 and .display word spacing is at least 0.08em.
checks.push(async ({ page, width, run }) => {
  if (width !== 1440 && width !== 390) return [];
  const bad = await run(`(() => {
    const out = [];
    for (const el of document.querySelectorAll('h1, h2, h3, .display')) {
      if (el.getClientRects().length === 0) continue;
      const cs = getComputedStyle(el);
      const ws = cs.wordSpacing === 'normal' ? 0 : parseFloat(cs.wordSpacing);
      const em = ws / parseFloat(cs.fontSize);
      if (!(em >= 0.08 - 1e-6)) out.push(el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).trim().split(/\\s+/)[0] : '') + ' "' + el.textContent.trim().slice(0, 18) + '" word-spacing ' + cs.wordSpacing + ' = ' + em.toFixed(3) + 'em');
    }
    return out.slice(0, 4);
  })()`);
  return bad.map((m) => `fix 8 (word spacing): ${page} at ${width}px: ${m}, want at least 0.08em`);
});

// NOW-row image sources (M5, replaces R42's single-length sizes rule): the candidate the browser chose (currentSrc's width descriptor) covers the rendered width x DPR
// without being a larger candidate than needed (at 1024 and 1440, DPR 1 and 2); at 390 the band is hidden and the smallest candidate (or none) is fetched.
checks.push(async ({ page, width, run, cdp }) => {
  if (width !== 390 && width !== 768 && width !== 1024 && width !== 1440) return [];
  const out = [];
  const probe = `(async () => {
    const img = document.querySelector('[data-board-row][data-status="now"] img');
    if (!img) return { missing: true };
    for (let i = 0; i < 40 && !(img.complete && img.currentSrc); i++) await new Promise((r) => setTimeout(r, 100));
    const cands = img.srcset.split(',').map((c) => c.trim().split(/\\s+/)).map(([url, d]) => ({ url: new URL(url, location.href).href, w: parseInt(d, 10) }));
    const cur = cands.find((c) => c.url === img.currentSrc);
    return { rendered: img.getBoundingClientRect().width, dpr: devicePixelRatio, cur: cur ? cur.w : null, src: img.currentSrc.slice(-40), all: cands.map((c) => c.w).sort((a, b) => a - b), sizes: img.sizes };
  })()`;
  // Reload with the cache off at each DPR so the browser's choice follows `sizes`, not an earlier width's cached candidate.
  await cdp('Network.enable');
  await cdp('Network.setCacheDisabled', { cacheDisabled: true });
  for (const dpr of width === 768 ? [1] : [1, 2]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height: width <= 390 ? 844 : 900, deviceScaleFactor: dpr, mobile: width < 600 });
    await cdp('Page.reload', {});
    await sleep(1200);
    await run('document.fonts.ready.then(() => true)');
    const r = await run(probe);
    const tag = `NOW-row image sources (M5): ${page} at ${width}px, DPR ${dpr}`;
    if (r.missing) { out.push(`${tag}: no <img> inside the NOW row`); continue; }
    const smallest = Math.min(...r.all);
    if (width === 390) {
      if (r.cur !== null && r.cur !== smallest) out.push(`${tag}: the band is hidden yet the ${r.cur}w candidate is fetched (${r.src}), want the smallest (${smallest}w) or none`);
    } else {
      const need = r.rendered * dpr;
      const fit = r.all.find((w) => w >= need) ?? Math.max(...r.all);
      if (r.cur === null) out.push(`${tag}: currentSrc ${r.src} matches no srcset candidate`);
      else if (r.cur !== fit) out.push(`${tag}: the ${r.cur}w candidate is chosen for a band rendering ${Math.round(r.rendered)}px x DPR ${dpr} = ${Math.round(need)} device px, want the ${fit}w candidate (sizes="${r.sizes}")`);
    }
  }
  await cdp('Emulation.setDeviceMetricsOverride', { width, height: width <= 390 ? 844 : 900, deviceScaleFactor: 1, mobile: width < 600 });
  await cdp('Network.setCacheDisabled', { cacheDisabled: false });
  const url = await run('location.href.split("#")[0]');
  await cdp('Page.navigate', { url });
  for (let i = 0; i < 40; i++) { await sleep(150); try { if ((await run('document.readyState')) === 'complete') break; } catch {} }
  await run('document.fonts.ready.then(() => true)');
  return out;
});

// Faux bold (M2): no element set in the mono face computes a weight above the highest mono weight the page loads (read from document.fonts, not a fixed list).
checks.push(async ({ page, width, run }) => {
  if (width !== 1440 && width !== 390) return [];
  const r = await run(`(async () => {
    await document.fonts.ready;
    const probe = document.createElement('span');
    probe.style.fontFamily = 'var(--font-mono)';
    document.body.append(probe);
    const first = (f) => f.split(',')[0].trim().replace(/^["']|["']$/g, '');
    const mono = first(getComputedStyle(probe).fontFamily);
    probe.remove();
    const loaded = [...document.fonts].filter((f) => first(f.family) === mono).flatMap((f) => String(f.weight).split(/\\s+/).map(Number)).filter((n) => n > 0);
    const max = Math.max(...loaded);
    const bad = [];
    for (const el of document.body.querySelectorAll('*')) {
      if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      const cs = getComputedStyle(el);
      if (first(cs.fontFamily) !== mono) continue;
      if (parseInt(cs.fontWeight, 10) > max) bad.push(el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\\s+/)[0] : '') + ' ' + cs.fontWeight);
    }
    return { mono, max, loaded, bad };
  })()`);
  const tag = `faux bold (M2): ${page} at ${width}px`;
  if (!Number.isFinite(r.max) || r.loaded.length === 0) return [`${tag}: no loaded @font-face found for the mono family "${r.mono}"`];
  return r.bad.length === 0 ? [] : [`${tag}: ${r.bad.length} mono element(s) compute a weight above the highest loaded mono weight ${r.max}: ${[...new Set(r.bad)].slice(0, 4).join(', ')}`];
});

// #work caption (M1): below 40rem it spans the table (a shrink-wrapped caption wraps to two lines).
checks.push(async ({ page, width, run }) => {
  if (width !== 390) return [];
  const r = await run(`(() => {
    const c = document.querySelector('#work caption'), t = document.querySelector('#work table');
    return c && t ? { c: c.getBoundingClientRect().width, t: t.getBoundingClientRect().width } : null;
  })()`);
  if (!r) return [`#work caption (M1): ${page} at ${width}px: no #work caption or table`];
  return r.c >= r.t - 1 ? [] : [`#work caption (M1): ${page} at ${width}px: the caption is ${Math.round(r.c)}px wide, the table ${Math.round(r.t)}px (caption must span the table)`];
});

// Row -> pass behaviour (Task 4b): choosing a row writes WHERE, the CTA sets #brief-destination and focuses the form;
// with reduced motion nothing animates on rows or segments and the changed segment keeps its alert fill.
checks.push(async ({ page, width, run, cdp }) => {
  if (width !== 1440 && width !== 390) return [];
  const out = [];
  const tag = `behaviour: ${page} at ${width}px`;
  if (width === 390) {
    // I1: on a phone the pass sits below the fold, so choosing the first row must bring the changed WHERE segment into the viewport.
    await run(`scrollTo({ top: 0, behavior: 'instant' })`);
    const before = await run(`(() => { const b = document.querySelector('[data-pass-segment="where"]').getBoundingClientRect(); return { top: Math.round(b.top), vh: innerHeight }; })()`);
    await run(`document.querySelector('[data-board-row] [data-choose]').click()`);
    await sleep(1200);
    const after = await run(`(() => { const s = document.querySelector('[data-pass-segment="where"]'), b = s.getBoundingClientRect(); return { top: Math.round(b.top), bottom: Math.round(b.bottom), vh: innerHeight, changed: s.classList.contains('is-changed'), sy: Math.round(scrollY) }; })()`);
    if (!after.changed) out.push(`${tag} (I1): WHERE segment has no is-changed after choosing the first row`);
    if (after.top < 0 || after.bottom > after.vh) out.push(`${tag} (I1): after choosing the first row WHERE sits at y=${after.top}-${after.bottom} (viewport 0-${after.vh}, before the tap top=${before.top}), not in view`);
    const url = await run('location.href.split("#")[0]');
    await cdp('Page.navigate', { url });
    for (let i = 0; i < 40; i++) { await sleep(150); try { if ((await run('document.readyState')) === 'complete') break; } catch {} }
    await run('document.fonts.ready.then(() => true)');
    return out;
  }
  const choose = `(() => {
    const row = [...document.querySelectorAll('[data-board-row]')].find((r) => r.dataset.destination === 'Barcelona');
    if (!row) return { error: 'no Barcelona row' };
    row.querySelector('[data-choose]').click();
    const seg = document.querySelector('[data-pass-segment="where"]');
    return {
      destination: row.dataset.destination,
      where: seg.querySelector('[data-pass-value]').textContent.trim(),
      changed: seg.classList.contains('is-changed'),
      hash: location.hash,
      scrollY: Math.round(scrollY),
    };
  })()`;
  // Press the pass CTA; measure #brief's top in the same tick (a reduced-motion jump is synchronous).
  const cta = `(() => {
    document.querySelector('[data-pass-cta]').click();
    const sel = document.querySelector('#brief-destination');
    const a = document.activeElement;
    return { selected: sel.options[sel.selectedIndex].text, inBrief: !!(a && a.closest('#brief')), active: a ? a.tagName + '#' + a.id : null,
      briefTop: Math.round(document.querySelector('#brief').getBoundingClientRect().top) };
  })()`;
  const prefill = `(() => { const n = document.querySelector('#brief-name'); n.value = 'Ada'; n.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`;
  // A hand-picked destination (a different option) after a row choice, then the CTA again.
  const handPick = `(() => {
    const sel = document.querySelector('#brief-destination');
    const other = [...sel.options].find((o) => o.value && o.text.trim() !== 'Barcelona');
    sel.value = other.value;
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    document.querySelector('[data-pass-cta]').click();
    return { want: other.text, got: sel.options[sel.selectedIndex].text };
  })()`;
  const running = `document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('[data-board-row], [data-pass-segment]')).length`;
  const verify = async (label, reduced = false) => {
    const c = await run(choose);
    if (c.error) { out.push(`${tag}${label}: ${c.error}`); return; }
    if (c.where !== c.destination) out.push(`${tag}${label}: WHERE reads "${c.where}", expected "${c.destination}"`);
    if (!c.changed) out.push(`${tag}${label}: WHERE segment has no is-changed`);
    if (c.hash !== '') out.push(`${tag}${label}: choosing a row left location.hash "${c.hash}" (the click must be intercepted)`);
    if (c.scrollY !== 0) out.push(`${tag}${label}: choosing a row scrolled the page to y=${c.scrollY}`);
    await run(prefill);
    const k = await run(cta);
    if (k.active !== 'INPUT#brief-email') out.push(`${tag}${label}: focus is on ${k.active}, expected the first empty required field INPUT#brief-email`);
    if (reduced && Math.abs(k.briefTop - 72) >= 2) out.push(`${tag}${label}: #brief top is ${k.briefTop}px right after the CTA, expected 72 (no smooth scroll under reduced motion)`);
    const h = await run(handPick);
    if (h.got !== h.want) out.push(`${tag}${label}: pass CTA overrode the hand-picked destination "${h.want}" with "${h.got}"`);
    if (k.selected !== c.destination) out.push(`${tag}${label}: #brief-destination is "${k.selected}", expected "${c.destination}"`);
    if (!k.inBrief) out.push(`${tag}${label}: focus is on ${k.active}, not inside #brief`);
  };
  await run(`scrollTo({ top: 0, behavior: 'instant' })`); // earlier checks may have scrolled the shared tab
  await verify('');
  // The barcode sits flush with the pass's inner right edge, not floating mid-strip.
  const gap = await run(`(() => {
    const foot = document.querySelector('#pass .foot');
    const code = foot.querySelector('.code').getBoundingClientRect();
    const f = foot.getBoundingClientRect();
    return Math.round((f.right - parseFloat(getComputedStyle(foot).paddingRight) - code.right) * 10) / 10;
  })()`);
  if (Math.abs(gap) > 1) out.push(`${tag}: barcode is ${gap}px from the pass's inner right edge, expected within 1px`);
  // Reduced motion: reload with the media feature emulated.
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  const url = await run('location.href.split("#")[0]');
  await cdp('Page.navigate', { url });
  let ready = false;
  for (let i = 0; i < 40 && !ready; i++) {
    await sleep(150);
    try { ready = (await run('document.readyState')) === 'complete'; } catch {}
  }
  await run('document.fonts.ready.then(() => true)');
  const onLoad = await run(running);
  if (onLoad) out.push(`${tag} (reduced motion): ${onLoad} animation(s) running on rows or segments on load`);
  await verify(' (reduced motion)', true);
  const after = await run(`(() => ({ running: ${running}, bg: getComputedStyle(document.querySelector('[data-pass-segment="where"]')).backgroundColor }))()`);
  if (after.running) out.push(`${tag} (reduced motion): ${after.running} animation(s) running after choosing`);
  if (after.bg !== 'rgb(232, 88, 48)') out.push(`${tag} (reduced motion): changed segment background is ${after.bg}, expected the alert fill rgb(232, 88, 48)`);
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  // Leave the shared tab clean for later checks: reload drops the hash, scroll, typed values and emulation effects.
  await cdp('Page.navigate', { url });
  ready = false;
  for (let i = 0; i < 40 && !ready; i++) {
    await sleep(150);
    try { ready = (await run('document.readyState')) === 'complete'; } catch {}
  }
  await run('document.fonts.ready.then(() => true)');
  return out;
});

// Menu open (Task 9a): below 72rem the header menu opens; exactly one header .cta shows (the menu's own below 360px, R30),
// it is visible, its focus ring is at least 3:1 against its ground and its text on the alert fill is at least 4.5:1.
// Runs as its own capture after the checks above, so their state is never disturbed (the row -> pass check stays the last registered check).
async function menuOpenChecks({ page, width, run, cdp }) {
  const tag = `menu open: ${page} at ${width}px`;
  await run(`(async () => { scrollTo({ top: 0, behavior: 'instant' }); document.querySelector('header .menu summary').click(); await new Promise((r) => setTimeout(r, 100)); return true; })()`);
  const r = await run(`(() => {
    ${COLOR_JS}
    const menu = document.querySelector('header .menu');
    const shown = [...document.querySelectorAll('header .cta')].filter((a) => { const b = a.getBoundingClientRect(); return b.width > 0 && b.height > 0 && getComputedStyle(a).visibility !== 'hidden'; });
    const panel = menu.querySelector('.menu-panel').getBoundingClientRect();
    const out = { open: menu.open, panelHeight: Math.round(panel.height), ctas: shown.map(name) };
    if (shown.length === 1) {
      const el = shown[0];
      el.focus({ focusVisible: true });
      const cs = getComputedStyle(el);
      const offset = parseFloat(cs.outlineOffset) || 0;
      const g = ground(el, offset <= 0);
      out.ring = cs.outlineStyle === 'none' || parseFloat(cs.outlineWidth) === 0 ? 0 : ratio(over(parse(cs.outlineColor), g), g);
      out.ringColor = cs.outlineColor;
      const fill = ground(el, true);
      out.text = ratio(over(parse(cs.color), fill), fill);
      out.inMenu = !!el.closest('.menu-panel');
      const b = el.getBoundingClientRect();
      out.inPanel = !el.closest('.menu-panel') || (b.top >= panel.top - 1 && b.bottom <= panel.bottom + 1 && b.left >= 0 && b.right <= innerWidth + 0.5);
      el.blur();
    }
    return out;
  })()`);
  const out = [];
  if (!r.open) return [`${tag}: clicking the menu button did not open the menu`];
  if (r.ctas.length !== 1) out.push(`${tag}: ${r.ctas.length} visible header .cta (${r.ctas.join(', ') || 'none'}), expected exactly 1`);
  else {
    if (width < 360 && !r.inMenu) out.push(`${tag}: below 360px the CTA must be the menu's own, found ${r.ctas[0]}`);
    if (!r.inPanel) out.push(`${tag}: the menu CTA sticks out of the menu panel`);
    if (r.ring < 3) out.push(`${tag}: ${r.ctas[0]} focus ring ${r.ringColor} is ${Number(r.ring).toFixed(2)}:1 on its ground, needs 3:1`);
    if (r.text < 4.5) out.push(`${tag}: ${r.ctas[0]} text on the fill is ${Number(r.text).toFixed(2)}:1, needs 4.5:1`);
  }
  return out;
}

let server;
let chrome;
let profile;
const failures = [];
let captures = 0;
let measured = 'no base';
try {
  // Foreground preview of our own (--ignore-lock: never touch another running preview); only this child is killed.
  // CHECK_LAYOUT_BASE=http://localhost:<port> measures an already-served copy of the site (used to plant a mutation on a scratch dist).
  if (!process.env.CHECK_LAYOUT_BASE) server = spawn(process.execPath, [join(root, 'node_modules/astro/bin/astro.mjs'), 'preview', '--ignore-lock', '--port', '0'], {
    cwd: root,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let serverOut = '';
  const base = process.env.CHECK_LAYOUT_BASE ?? await within(
    new Promise((res, rej) => {
      const on = (d) => {
        serverOut += d;
        if (/Preview server already running/.test(serverOut)) rej(new Error(`astro preview reports another server is already running:\n${serverOut}`));
        const m = serverOut.match(/Local\s+(http:\/\/localhost:\d+)/);
        if (m) res(m[1]);
      };
      server.stdout.on('data', on);
      server.stderr.on('data', on);
      server.on('exit', () => rej(new Error(`astro preview exited (run \`npm run build\` first):\n${serverOut}`)));
    }),
    20000,
    'astro preview start',
  );

  measured = `base ${base}`;
  profile = mkdtempSync(join(tmpdir(), 'check-layout-'));
  chrome = spawn(findChrome(), [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  const wsUrl = await within(
    new Promise((res, rej) => {
      let buf = '';
      chrome.stderr.on('data', (d) => {
        buf += d;
        const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
        if (m) res(m[1]);
      });
      chrome.on('exit', () => rej(new Error('chrome exited')));
    }),
    20000,
    'Chrome start',
  );
  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      const { res, rej } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
    } else listeners.forEach((l) => l(m));
  });
  const send = (method, params = {}, sessionId) =>
    new Promise((res, rej) => {
      const i = ++id;
      pending.set(i, { res, rej });
      ws.send(JSON.stringify({ id: i, method, params, sessionId }));
    });

  for (const page of pages) {
    for (const width of widths) {
      const height = width <= 390 ? 844 : 900;
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      const s = (m, p) => send(m, p, sessionId);
      await s('Page.enable');
      await s('Emulation.setFocusEmulationEnabled', { enabled: true });
      await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
      const loaded = new Promise((r) => listeners.push((m) => m.method === 'Page.loadEventFired' && m.sessionId === sessionId && r()));
      await s('Page.navigate', { url: base + page });
      await within(loaded, 20000, `loading ${page}`);
      await s('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
      const run = async (expression) => {
        const r = await s('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
        if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
        return r.result.value;
      };
      for (const check of checks) failures.push(...(await check({ page, width, run, cdp: s })));
      captures++;
      if (width < 1152) { // the header menu exists below 72rem (R20)
        for (const failure of await menuOpenChecks({ page, width, run, cdp: s })) failures.push(failure);
        captures++;
      }
      await send('Target.closeTarget', { targetId });
    }
  }
  ws.close();
} catch (e) {
  failures.push(String(e.message ?? e));
} finally {
  try { chrome?.kill(); } catch {}
  try { server?.kill(); } catch {}
  await sleep(300);
  if (profile) try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
}

if (failures.length > 0) {
  console.error(`check:layout found ${failures.length} problem(s) (${measured}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log(`check:layout OK (${captures} captures, ${measured})`);
