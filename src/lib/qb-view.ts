// "Our view" (/quote-buddy/our-view/) stays a draft until the team says it is finished. While it is a draft no page links to it:
// the links in the QUOTE/buddy pages are drawn only when this is true (it follows `status` in the content file, so publishing the page brings the links back).
import { publishedPaths } from '../../scripts/lib/published.mjs';

export const ourViewPublished: boolean = publishedPaths().has('/quote-buddy/our-view/');
