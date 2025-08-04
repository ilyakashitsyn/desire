// Добавление класса .menu__list-link--active при посещение страницы
var currentUrl = window.location.href;

var menuLinks = document.querySelectorAll('.menu__list-link');

menuLinks.forEach(function(link) {
  var linkUrl = link.getAttribute('href');

  if (currentUrl.includes(linkUrl)) {
    link.classList.add('menu__list-link--active');

    // Убираем стиль :hover для активной ссылки
    link.style.pointerEvents = 'none';
  }
});
