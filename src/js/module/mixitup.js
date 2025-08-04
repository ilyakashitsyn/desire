if (typeof window !== 'undefined') {
  const mixitup = require('mixitup');

  document.addEventListener('DOMContentLoaded', function () {

    var mixer = mixitup('.gallery-images', {
      load: {
        filter: '.living-room'
      }, animation: {
        duration: 300,
      }
    });

  });
}
