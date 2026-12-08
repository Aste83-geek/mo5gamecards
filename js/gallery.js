'use strict';
const gallery = document.querySelector('#gallery');
const search = document.querySelector('#search');
const genre = document.querySelector('#genre');
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

for (const name of [...new Set(cards.map(c=>c.genre))].sort()) genre.add(new Option(name,name));

const cardDetail = document.querySelector('#card-detail');
const detailTitle = document.querySelector('#card-detail-title');
const detailDescription = document.querySelector('#card-detail-description');

const detailFront = document.querySelector('#card-detail-front');
const detailBack = document.querySelector('#card-detail-back');



function render() {
  const query = search.value.toLocaleLowerCase().trim();
  const visible = cards.filter(card =>
    (genre.value === 'all' || card.genre === genre.value) &&
    [card.title, card.creator, card.genre, card.publisher, String(card.year || "")].some(value =>
      value.toLocaleLowerCase().includes(query)
    )
  );

  gallery.innerHTML = visible.map(card => {
    const title = escapeHtml(card.title);
    const filename = encodeURIComponent(card.slug) + '.png';

    return `<article class="tile">
      <button class="card-flip" type="button" aria-label="Retourner la carte: ${title}" aria-pressed="false">
        <span class="card-faces">
          <span class="card-face">
            <img src="${escapeHtml(card.front)}" alt="">
          </span>
          <span class="card-face card-face--back">
            <img src="${escapeHtml(card.back)}" alt="">
          </span>
        </span>
      </button>
      <div class="tile-actions">
        <button type="button" class="card-turn" aria-label="Retourner la carte: ${title}" aria-pressed="false">Retourner la carte</button>
        <button type="button" class="card-enlarge" data-card="${escapeHtml(card.id)}" aria-label="Agrandir la carte: ${title}">Agrandir</button>
      </div>
      <div class="number">#${escapeHtml(card.id)} · ${escapeHtml(card.genre)}</div>
      <h3>${title}</h3>
      <p>${escapeHtml(card.publisher || "")} ${escapeHtml(card.year || "")}</p>
      ${card.game ? `<a class="play" href="${escapeHtml(gameUrl(card))}" target="_blank" rel="noopener noreferrer" aria-label="Jouer à ${title} avec YAME sur PC (nouvel onglet)">▶ Jouer avec YAME sur PC</a>` : '<button class="play" type="button" disabled>▶ Jeu indisponible</button>'}
    </article>`;
  }).join('');

  document.querySelector('#count').textContent =
    `${visible.length} carte${visible.length === 1 ? '' : 's'}`;
  document.querySelector('#empty').hidden = visible.length !== 0;
}

gallery.addEventListener('click', event => {
  const enlarge = event.target.closest('.card-enlarge');
  if (enlarge) {
    const card = cards.find(entry => entry.id === enlarge.dataset.card);
    const filename = encodeURIComponent(card.slug) + '.png';
    detailTitle.textContent = card.title;
    detailDescription.textContent = card.description || '';

    detailFront.src = card.front;
    detailFront.alt = 'Recto : ' + card.title + ' card';
    detailBack.src = card.back;
    detailBack.alt = 'Verso : ' + card.title + ' card';
    const play = document.querySelector("#detail-play");
    if (card.game) {
      play.href = gameUrl(card);
      play.removeAttribute('aria-disabled');
      play.setAttribute('aria-label', `Jouer à ${card.title} avec YAME sur PC (nouvel onglet)`);
    } else {
      play.removeAttribute('href');
      play.setAttribute('aria-disabled', 'true');
      play.removeAttribute('aria-label');
    }
    play.textContent = card.game ? "▶ Jouer avec YAME sur PC" : "▶ Jeu indisponible";
    cardDetail.showModal();
    return;
  }

  const control = event.target.closest('.card-flip, .card-turn');
  if (!control) return;

  const tile = control.closest('.tile');
  const imageButton = tile.querySelector('.card-flip');
  const textButton = tile.querySelector('.card-turn');
  const flipped = imageButton.getAttribute('aria-pressed') === 'true';
  imageButton.setAttribute('aria-pressed', String(!flipped));
  textButton.setAttribute('aria-pressed', String(!flipped));
});
search.addEventListener('input', render);
genre.addEventListener('change', render);
render();
document.querySelector('#year').textContent=new Date().getFullYear();const menu=document.querySelector('#menuToggle'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));

if(cards.length){document.querySelector("#hero-front").src=cards[0].front;document.querySelector("#hero-back").src=cards[0].back;}
