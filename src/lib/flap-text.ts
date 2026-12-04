// Flap effect for a small text: each character cycles through random ones, left to right, and lands on the final one.
// Returns a function that cancels what is still pending (and writes the final text).
import { randomChar } from './split-flap';

export function flapText(el: HTMLElement, text: string): () => void {
  const timers: number[] = [];
  // While the letters scramble the text can wrap differently (every letter is its own inline-block), which would push everything below up and down:
  // hold the height the text has now until the effect ends (no layout shift). Inline elements have no height of their own and are left alone.
  const heldHeight = el.style.height;
  const freeze = el.isConnected && getComputedStyle(el).display !== 'inline' && el.getBoundingClientRect().height > 0;
  if (freeze) el.style.height = `${el.getBoundingClientRect().height}px`;
  const release = () => { if (freeze) el.style.height = heldHeight; };
  const later = (fn: () => void, ms: number) => { timers.push(window.setTimeout(fn, ms)); };
  const old = el.textContent || '';
  const n = Math.max(old.length, text.length);
  el.replaceChildren(
    ...Array.from({ length: n }, (_, i) => {
      const span = document.createElement('span');
      span.style.display = 'inline-block';
      span.textContent = old[i] ?? ' ';
      return span;
    }),
  );
  [...el.children].forEach((node, i) => {
    const span = node as HTMLElement;
    const final = text[i] ?? '';
    const steps = 4 + (i % 3);
    for (let k = 0; k <= steps; k++) {
      later(() => {
        span.textContent = k < steps ? randomChar(span.textContent || '') : final || ' ';
        span.animate(
          [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-90deg)', offset: 0.5 }, { transform: 'rotateX(0deg)' }],
          { duration: 56, easing: 'linear' },
        );
      }, i * 24 + k * 56);
    }
  });
  later(() => { el.textContent = text; release(); }, (n - 1) * 24 + 7 * 56 + 40);
  return () => { timers.forEach((t) => clearTimeout(t)); el.textContent = text; release(); };
}
