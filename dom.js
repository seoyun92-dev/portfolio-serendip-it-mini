export function createEl(tag, className, text) {
  const $tag = document.createElement(tag);
  if (className) $tag.className = className;
  if (text) $tag.textContent = text;
  return $tag;
}
