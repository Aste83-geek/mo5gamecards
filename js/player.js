"use strict";
function gameUrl(card) {
  if (!card.game) return null;
  const target = new URL('https://scemino.github.io/yame_wp/mo5-ui.html');
  target.searchParams.set('file', card.game.file);
  target.searchParams.set('input', card.game.input);
  return target.href;
}
