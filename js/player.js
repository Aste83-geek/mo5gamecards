"use strict";
(() => {
  const dialog = document.querySelector('#game-player');
  const frame = document.querySelector('#game-frame');
  let url = '';
  let trigger = null;
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-play]');
    if (!button || button.disabled) return;
    const card = cards.find(c => c.id === button.dataset.play);
    if (!card?.game) return;
    trigger = button;
    const target = new URL('https://scemino.github.io/yame_wp/mo5-ui.html');
    target.searchParams.set('file', card.game.file);
    target.searchParams.set('input', card.game.input);
    url = target.href;
    document.querySelector('#game-title').textContent = card.title;
    document.querySelector('#game-external').href = url;
    dialog.showModal();
    frame.src = url;
  });
  document.querySelector('#game-restart').addEventListener('click', () => { frame.src = url; });
  const fullscreen = document.querySelector('#game-fullscreen');
  if (!frame.requestFullscreen) fullscreen.hidden = true;
  fullscreen.addEventListener('click', async () => {
    try { await frame.requestFullscreen(); } catch { alert('Le plein écran est indisponible dans ce navigateur.'); }
  });
  dialog.addEventListener('close', () => {
    frame.src = 'about:blank';
    url = '';
    trigger?.focus();
  });
})();
