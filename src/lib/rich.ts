const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/**
 * Escapes text, turns [[placeholder]] into a highlighted mark and spaces middle dots evenly.
 * The site font draws "·" off centre, so the dot gets its own element to use a symmetric glyph.
 */
export const rich = (s: string) =>
  escape(s)
    .replace(/\[\[(.+?)\]\]/g, '<mark class="todo">$1</mark>')
    .replace(/\s*·\s*/g, '\u00a0<span class="dot">·</span> ');
