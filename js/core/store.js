/**
 * Estado central da aplicação.
 *
 * Store mínima (sem dependências): estado único, ações nomeadas e assinaturas.
 * As próximas etapas do jogo devem ler `selectedDecadeId` daqui
 * (ex.: ClassicosApp.store.getState().selectedDecadeId).
 */
(function (App) {
  'use strict';

  var state = {
    screen: 'decade-selection',
    selectedDecadeId: null
  };

  var listeners = [];

  function getState() {
    return Object.freeze(Object.assign({}, state));
  }

  function setState(patch) {
    var prev = getState();
    state = Object.assign({}, state, patch);
    var next = getState();
    listeners.slice().forEach(function (fn) { fn(next, prev); });
  }

  function subscribe(fn) {
    listeners.push(fn);
    return function unsubscribe() {
      listeners = listeners.filter(function (l) { return l !== fn; });
    };
  }

  function findDecade(id) {
    return (App.config.decades || []).find(function (d) { return d.id === id; }) || null;
  }

  var actions = {
    /** Seleciona uma década (apenas uma por vez). Não dispara navegação. */
    selectDecade: function (id) {
      if (!findDecade(id)) {
        console.warn('[store] Década desconhecida:', id);
        return;
      }
      if (state.selectedDecadeId === id) return;
      setState({ selectedDecadeId: id });
    },
    clearSelection: function () {
      if (state.selectedDecadeId !== null) setState({ selectedDecadeId: null });
    }
  };

  var selectors = {
    selectedDecade: function () { return findDecade(state.selectedDecadeId); }
  };

  App.store = Object.freeze({
    getState: getState,
    subscribe: subscribe,
    actions: actions,
    selectors: selectors
  });
})(window.ClassicosApp = window.ClassicosApp || {});
