// Browser side of both forms: validation next to each field, one POST with fetch (no reload), the "Sending…" state,
// the success message that replaces the form and the error message that keeps what was typed.
// The page markup (src/components/page/RequestForm.astro and ContactForm.astro) provides: form.cform, .summary,
// .submit, [data-msg="error"], hidden inputs form_ts / form_sent / source_page, and a sibling .done element.
import { MIN_SECONDS, type FormErrors } from './request-form';

export interface FormConfig {
  endpoint: string;
  validate: (values: Record<string, string>) => FormErrors;
  /** field name -> id of the control to focus and mark invalid */
  fieldIds: Record<string, string>;
  /** field name -> label used in the error summary */
  labels: Record<string, string>;
  success: string;
  /** text of the button while sending (default "Sending…") */
  sending?: string;
}

// Preview builds (Netlify sets PUBLIC_DEMO_FORMS=true in netlify.toml): there is no PHP there, so nothing is sent and the form says so instead of failing.
// The production build (IONOS) does not set it: Vite replaces the test with false and drops the demo branch.
const DEMO = import.meta.env.PUBLIC_DEMO_FORMS === 'true';
const DEMO_MESSAGE = 'Demo: el envío funcionará en la web definitiva';

export function initForm(form: HTMLFormElement, config: FormConfig) {
  const root = form.closest<HTMLElement>('[data-form-root]') ?? form.parentElement!;
  const done = root.querySelector<HTMLElement>('.done')!;
  const summary = form.querySelector<HTMLElement>('.summary')!;
  const summaryList = summary.querySelector('ul')!;
  const button = form.querySelector<HTMLButtonElement>('.submit')!;
  const idleLabel = button.textContent ?? '';
  const loadedAt = Date.now();
  let sending = false;
  let attempted = false;

  // Hidden fields: when the form was loaded (the server drops a send that is too quick) and where it came from.
  const hidden = (name: string) => form.elements.namedItem(name) as HTMLInputElement | null;
  const ts = hidden('form_ts');
  if (ts) ts.value = String(loadedAt);
  const page = hidden('source_page');
  if (page) page.value = location.pathname + location.search;

  const show = (key: string) => {
    form.querySelectorAll<HTMLElement>('[data-msg]').forEach((el) => { el.hidden = el.dataset.msg !== key; });
  };
  const values = () => {
    const out: Record<string, string> = {};
    new FormData(form).forEach((value, key) => { if (typeof value === 'string') out[key] = value; });
    return out;
  };

  // Show (or clear) the error under each field and mark the field invalid for screen readers.
  const paint = (errors: FormErrors) => {
    Object.keys(config.fieldIds).forEach((key) => {
      const message = errors[key];
      const note = form.querySelector<HTMLElement>(`#err-${key}`);
      const field = form.querySelector<HTMLElement>(`#${config.fieldIds[key]}`);
      if (note) { note.textContent = message ?? ''; note.hidden = !message; }
      if (message) field?.setAttribute('aria-invalid', 'true');
      else field?.removeAttribute('aria-invalid');
    });
    summaryList.textContent = '';
    const keys = Object.keys(errors).filter((key) => config.fieldIds[key]);
    keys.forEach((key) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${config.fieldIds[key]}`;
      link.textContent = `${config.labels[key]}: ${errors[key]}`;
      link.addEventListener('click', (event) => { event.preventDefault(); document.getElementById(config.fieldIds[key])?.focus(); });
      item.append(link);
      summaryList.append(item);
    });
    summary.hidden = keys.length === 0;
    return keys;
  };

  // After a first attempt, fix errors live as the visitor corrects each field.
  const refresh = () => { if (attempted) paint(config.validate(values())); };
  form.addEventListener('input', refresh);
  form.addEventListener('change', refresh);

  const setSending = (on: boolean) => {
    sending = on;
    button.disabled = on;
    button.textContent = on ? (config.sending ?? 'Sending…') : idleLabel;
    if (on) button.setAttribute('aria-busy', 'true');
    else button.removeAttribute('aria-busy');
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return; // a second click or Enter while the first send is under way
    attempted = true;
    const invalid = paint(config.validate(values()));
    if (invalid.length) {
      show('');
      summary.focus();
      return;
    }
    show('');
    if (DEMO) {
      let note = form.querySelector<HTMLElement>('.demo-note');
      if (!note) {
        note = document.createElement('p');
        note.className = 'demo-note';
        note.setAttribute('role', 'status');
        (form.querySelector('.form-msg') ?? form).append(note);
      }
      note.textContent = DEMO_MESSAGE;
      return;
    }
    setSending(true);
    try {
      // A person who is very quick (autofill + click) would be taken for a bot: wait until the minimum time has passed.
      const wait = MIN_SECONDS * 1000 + 250 - (Date.now() - loadedAt);
      if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
      const sent = hidden('form_sent');
      if (sent) sent.value = String(Date.now());
      const response = await fetch(config.endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) throw new Error(String(response.status));
      done.textContent = config.success;
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch {
      show('error');
      setSending(false);
    }
  });
}
