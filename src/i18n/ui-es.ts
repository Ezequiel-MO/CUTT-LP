// Spanish (Spain) texts of the templates and components. The key is the English text written in the template; see `tr()` in src/lib/i18n.ts.
// A text with no entry here stops the build of the /es/ pages. They are split by area to keep each file short.
import { common } from './es/common';
import { home } from './es/home';
import { programmes } from './es/programmes';
import { destinations } from './es/destinations';
import { pages } from './es/pages';

export const uiEs: Record<string, string> = { ...common, ...home, ...programmes, ...destinations, ...pages };
