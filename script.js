// Cierra el menú móvil al elegir un enlace
document.querySelectorAll('.mobile-panel a').forEach(function (a) {
  a.addEventListener('click', function () { document.querySelector('.mobile-nav').removeAttribute('open'); });
});
