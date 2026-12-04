// Vite plugin for `astro dev` ONLY (apply: 'serve', so it is never part of `astro build`): PHP does not run in the dev server, so this answers
// POST /api/send-form.php the way public/api/send-form.php does, without sending any email: it prints the data to the console and replies JSON.
//
// It repeats the server's rules: honeypot (filled -> {"ok":true}, nothing sent), minimum time between form_ts and form_sent (too quick ->
// {"ok":true}, nothing sent), validation (400), 5 sends per hour per IP (429). To test the error message, write "[simulate-error]" in the message
// field: the simulator answers HTTP 500 {"ok":false}.

const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;
const hits = new Map(); // ip -> [timestamps]

export function devFormSimulator() {
  return {
    name: 'cutt-dev-form-simulator',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/send-form.php', async (req, res) => {
        const reply = (code, payload) => {
          res.statusCode = code;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(payload));
        };
        if (req.method !== 'POST') return reply(405, { ok: false, error: 'Method not allowed.' });
        try {
          const request = new Request('http://localhost/api/send-form.php', { method: 'POST', headers: req.headers, body: req, duplex: 'half' });
          const form = await request.formData();
          const get = (key) => (typeof form.get(key) === 'string' ? form.get(key) : '');
          const type = get('form_type');
          const { validateRequest, validateContact, MIN_SECONDS } = await server.ssrLoadModule('/src/lib/request-form.ts');
          const validate = type === 'proposal' ? validateRequest : type === 'contact' ? validateContact : null;
          if (!validate) return reply(400, { ok: false, error: 'Unknown form.' });

          if (get('website').trim()) {
            console.log(`[form simulator] ${type}: honeypot filled -> answered OK, nothing sent`);
            return reply(200, { ok: true });
          }
          const ts = get('form_ts');
          const sent = get('form_sent');
          if (!/^\d+$/.test(ts) || !/^\d+$/.test(sent) || Number(sent) - Number(ts) < MIN_SECONDS * 1000) {
            console.log(`[form simulator] ${type}: sent too quickly (or without timing) -> answered OK, nothing sent`);
            return reply(200, { ok: true });
          }
          const values = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === 'string'));
          const errors = validate(values);
          if (Object.keys(errors).length) {
            console.log(`[form simulator] ${type}: invalid`, errors);
            return reply(400, { ok: false, error: 'Please check the form.', fields: errors });
          }
          const ip = req.socket.remoteAddress ?? 'unknown';
          const now = Date.now();
          const recent = (hits.get(ip) ?? []).filter((t) => t > now - WINDOW_MS);
          if (recent.length >= LIMIT) return reply(429, { ok: false, error: 'Too many requests. Please try again later.' });
          hits.set(ip, [...recent, now]);

          if (get('message').includes('[simulate-error]')) {
            console.log(`[form simulator] ${type}: simulated server error`);
            return reply(500, { ok: false, error: 'The message could not be sent.' });
          }
          const shown = Object.fromEntries(Object.entries(values).filter(([k]) => !['form_ts', 'form_sent', 'website'].includes(k)));
          console.log(`\n[form simulator] ${type} received (no email is sent in dev):`);
          console.log(shown);
          return reply(200, { ok: true });
        } catch (error) {
          console.error('[form simulator]', error);
          return reply(500, { ok: false, error: 'Simulator error.' });
        }
      });
    },
  };
}
