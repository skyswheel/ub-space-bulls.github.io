import { isTeamPublished } from '../data/site';

// Builds a link that still works if the site is served from a sub-path
// (e.g. https://ub-space-bulls.github.io/space-bulls-website/).
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

// Link to a team: its own page, or its card on the Teams page while team pages are off.
export function teamUrl(id: string) {
  return url(isTeamPublished(id) ? `teams/${id}/` : `teams/#${id}`);
}
