// Marchează pagina curentă ca activă în meniul lateral și în bara de pe mobil.
(function () {
  var path = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.sidenav a, .topbar a').forEach(function (link) {
    var href = link.getAttribute('href').split('/').pop();
    if (href === path) {
      link.classList.add('active');
    }
  });
})();
