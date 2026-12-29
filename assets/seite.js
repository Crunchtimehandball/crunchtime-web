// Crunchtime – Website, Fassung 3. Nur das Menü als Vollfläche. Die Bewegung kommt ganz aus CSS (scroll-gesteuert),
// die Seite ist ohne dieses Skript vollständig.
(function () {
  'use strict';
  var menu = document.getElementById('menu'), sheet = document.getElementById('sheet');
  if (!menu || !sheet) return;
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open)); sheet.hidden = !open;
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }
  menu.addEventListener('click', function () { setMenu(sheet.hidden); });
  sheet.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) { setMenu(false); menu.focus(); } });
  window.matchMedia('(min-width: 700px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
})();
