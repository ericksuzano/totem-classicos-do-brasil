/**
 * Equalizador decorativo (barras animadas só com CSS transform).
 */
(function (App) {
  'use strict';

  App.ui = App.ui || {};

  App.ui.createEqualizer = function (barCount) {
    var el = document.createElement('div');
    el.className = 'equalizer';
    el.setAttribute('aria-hidden', 'true');

    var count = barCount || 40;
    for (var i = 0; i < count; i++) {
      var bar = document.createElement('span');
      bar.className = 'equalizer__bar';
      // Envelope em "montanha" + variação pseudoaleatória determinística
      var t = i / (count - 1);
      var envelope = 0.35 + 0.65 * Math.sin(Math.PI * t);
      var jitter = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      jitter = Math.abs(jitter);
      bar.style.setProperty('--h', (envelope * (0.45 + 0.55 * jitter)).toFixed(3));
      bar.style.setProperty('--d', (0.9 + jitter * 0.9).toFixed(2) + 's');
      bar.style.setProperty('--delay', (-jitter * 2).toFixed(2) + 's');
      el.appendChild(bar);
    }
    return el;
  };
})(window.ClassicosApp = window.ClassicosApp || {});
