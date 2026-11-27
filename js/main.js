/**
 * Ponto de entrada. Monta a tela atual e aplica ajustes de totem touchscreen.
 */
(function (App) {
  'use strict';

  // Ajustes de quiosque: sem menu de contexto (toque longo) e sem zoom por gesto.
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { e.preventDefault(); });

  var root = document.getElementById('app');
  App.screens.decadeSelection.mount(root);
})(window.ClassicosApp = window.ClassicosApp || {});
