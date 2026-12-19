const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Escapes text and turns [[placeholder]] into a highlighted mark. */
export const rich = (s: string) => escape(s).replace(/\[\[(.+?)\]\]/g, '<mark class="todo">$1</mark>');
