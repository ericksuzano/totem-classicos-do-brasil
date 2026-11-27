/**
 * Onda sonora neon decorativa (SVG gerado uma única vez, sem custo por frame).
 */
(function (App) {
  'use strict';

  App.ui = App.ui || {};

  function wavePath(width, height, cycles, phase) {
    var mid = height / 2;
    var d = 'M0 ' + mid;
    for (var x = 0; x <= width; x += 2) {
      var t = x / width;
      var envelope = Math.pow(Math.sin(Math.PI * t), 1.6);
      var mod = 0.55 + 0.45 * Math.sin(t * Math.PI * 7 + phase);
      var y = mid + Math.sin(t * Math.PI * 2 * cycles + phase) * envelope * mod * (mid - 2);
      d += ' L' + x + ' ' + y.toFixed(2);
    }
    return d;
  }

  App.ui.createSoundwave = function () {
    var w = 600, h = 60;
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'soundwave');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');

    [
      { cls: 'soundwave__line soundwave__line--blue', cycles: 9, phase: 0 },
      { cls: 'soundwave__line soundwave__line--orange', cycles: 7, phase: 1.3 }
    ].forEach(function (cfg) {
      var p = document.createElementNS(ns, 'path');
      p.setAttribute('class', cfg.cls);
      p.setAttribute('d', wavePath(w, h, cfg.cycles, cfg.phase));
      svg.appendChild(p);
    });
    return svg;
  };
})(window.ClassicosApp = window.ClassicosApp || {});
