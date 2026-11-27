/**
 * Configuração dos cards de década.
 *
 * Para trocar/atualizar um card basta substituir o arquivo em /images
 * ou alterar o caminho em `image`. A ordem do array define a ordem na tela
 * (3 primeiros na linha de cima, 2 últimos na linha de baixo no modo vertical).
 * As artes devem ter proporção 3:4 (retrato), como as atuais.
 */
(function (App) {
  'use strict';

  App.config = App.config || {};

  App.config.decades = Object.freeze([
    { id: 'anos-70',   label: 'Anos 70',   image: 'images/anos 70.jpeg' },
    { id: 'anos-80',   label: 'Anos 80',   image: 'images/anos 80.jpeg' },
    { id: 'anos-90',   label: 'Anos 90',   image: 'images/anos 90.jpeg' },
    { id: 'anos-2000', label: 'Anos 2000', image: 'images/anos 2000.jpeg' },
    { id: 'futuro',    label: 'Futuro',    image: 'images/futuro.jpeg' }
  ].map(Object.freeze));
})(window.ClassicosApp = window.ClassicosApp || {});
