var windowWidth = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;

if (windowWidth < 576) {
  // Находим элементы
  var measureItems = document.querySelectorAll('.path__item--measure');
  var pathGroup = document.querySelector('.path__group');

  // Перемещаем элементы внутрь .path__group
  measureItems.forEach(function(item) {
    pathGroup.appendChild(item);
  });
}

