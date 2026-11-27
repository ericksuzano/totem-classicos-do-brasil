/**
 * Tela: seleção de décadas ("Qual década é o seu clássico?").
 *
 * Responsável apenas pela apresentação. A seleção é gravada na store
 * (App.store.actions.selectDecade) e a tela reage às mudanças de estado.
 * Selecionar NÃO inicia nenhum outro fluxo.
 */
(function (App) {
  'use strict';

  App.screens = App.screens || {};

  function el(tag, className, attrs) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (attrs) Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }

  function buildHeader() {
    var header = el('header', 'ds-header');

    var brand = el('p', 'ds-brand');
    brand.innerHTML =
      '<span class="ds-brand__line" aria-hidden="true"></span>' +
      '<span class="ds-brand__text">Clássicos do Brasil</span>' +
      '<span class="ds-brand__line" aria-hidden="true"></span>';

    var title = el('h1', 'ds-title');
    title.innerHTML =
      '<span class="ds-title__main">Qual década é o seu</span> ' +
      '<span class="ds-title__accent">clássico?</span>';

    header.appendChild(brand);
    header.appendChild(title);
    header.appendChild(App.ui.createSoundwave());
    return header;
  }

  function buildCard(decade, index) {
    var card = el('button', 'decade-card', {
      type: 'button',
      'data-decade-id': decade.id,
      'aria-pressed': 'false',
      'aria-label': decade.label
    });
    card.style.setProperty('--i', index);

    var frame = el('span', 'decade-card__frame');
    var img = el('img', 'decade-card__img', {
      src: encodeURI(decade.image),
      alt: '',
      draggable: 'false',
      decoding: 'async'
    });
    img.addEventListener('error', function () {
      console.error('[decade-selection] Falha ao carregar imagem:', decade.image);
    });

    frame.appendChild(img);
    frame.appendChild(el('span', 'decade-card__shine', { 'aria-hidden': 'true' }));

    var badge = el('span', 'decade-card__badge', { 'aria-hidden': 'true' });
    badge.innerHTML =
      '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" ' +
      'stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    card.appendChild(el('span', 'decade-card__halo', { 'aria-hidden': 'true' }));
    card.appendChild(frame);
    card.appendChild(badge);
    card.appendChild(el('span', 'decade-card__floor', { 'aria-hidden': 'true' }));
    return card;
  }

  /** Feedback de toque: onda de luz a partir do ponto tocado. */
  function spawnRipple(card, event) {
    var frame = card.querySelector('.decade-card__frame');
    var rect = frame.getBoundingClientRect();
    var ripple = el('span', 'decade-card__ripple', { 'aria-hidden': 'true' });
    ripple.style.left = (event.clientX - rect.left) + 'px';
    ripple.style.top = (event.clientY - rect.top) + 'px';
    frame.appendChild(ripple);
    ripple.addEventListener('animationend', function () { ripple.remove(); });
  }

  App.screens.decadeSelection = {
    mount: function (root) {
      var store = App.store;
      var decades = App.config.decades;

      var screen = el('section', 'screen decade-selection', { 'aria-labelledby': 'ds-title' });
      var header = buildHeader();
      header.querySelector('.ds-title').id = 'ds-title';

      var cardsArea = el('div', 'ds-cards-area');
      var grid = el('div', 'ds-cards', { role: 'group', 'aria-label': 'Décadas' });
      var cards = decades.map(buildCard);
      cards.forEach(function (c) { grid.appendChild(c); });
      cardsArea.appendChild(grid);

      var footer = el('footer', 'ds-footer');
      footer.appendChild(App.ui.createEqualizer(44));

      screen.appendChild(header);
      screen.appendChild(cardsArea);
      screen.appendChild(footer);
      root.appendChild(screen);

      // Interação (delegada)
      grid.addEventListener('pointerdown', function (e) {
        var card = e.target.closest('.decade-card');
        if (card) spawnRipple(card, e);
      });
      grid.addEventListener('click', function (e) {
        var card = e.target.closest('.decade-card');
        if (card) store.actions.selectDecade(card.getAttribute('data-decade-id'));
      });

      // Renderização a partir do estado
      function render(state) {
        var hasSelection = state.selectedDecadeId !== null;
        grid.classList.toggle('has-selection', hasSelection);
        cards.forEach(function (card) {
          var selected = card.getAttribute('data-decade-id') === state.selectedDecadeId;
          card.classList.toggle('is-selected', selected);
          card.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
      }

      var unsubscribe = store.subscribe(render);
      render(store.getState());

      return function unmount() {
        unsubscribe();
        screen.remove();
      };
    }
  };
})(window.ClassicosApp = window.ClassicosApp || {});
