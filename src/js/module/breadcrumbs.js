document.addEventListener('DOMContentLoaded', function() {
  var currentUrl = window.location.href;
  var dynamicBreadcrumb = document.getElementById('dynamicBreadcrumb');

  // Определяем страницу на основе URL
  var pageName = getPageName(currentUrl);

  // Устанавливаем текст для элемента
  dynamicBreadcrumb.textContent = pageName;
});

// Функция для извлечения названия страницы из URL
function getPageName(url) {
  // Разбиваем URL по символу "/"
  var urlParts = url.split('/');

  // Получаем последний элемент из разбитого URL (последний сегмент пути)
  var lastPart = urlParts[urlParts.length - 1];

  // Проверяем, есть ли точка в последнем сегменте (например, ".html")
  if (lastPart.includes('.')) {
    // Если есть, обрезаем его, оставляя только название страницы
    return lastPart.split('.')[0];
  }

  // Если точки нет, возвращаем весь последний сегмент
  return lastPart;
}
