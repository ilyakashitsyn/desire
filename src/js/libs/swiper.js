import Swiper from 'swiper';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

const swiper = new Swiper('.swiper', {
  modules: [Autoplay, Navigation, Pagination],

  loop: true,
  slidesPerView: 3,

  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  breakpoints: {
    320: {
      slidesPerView: 1,
      width: 350
    },

    350: {
      slidesPerView: 1,
      width: 400
    },

    380: {
      slidesPerView: 1,
      width: 435
    },

    476: {
      slidesPerView: 1,
      width: 460
    },

    575: {
      slidesPerView: 1,
      width: 600
    },

    576: {
      slidesPerView: 1,
      width: 600
    },

    768: {
      slidesPerView: 1,
      width: 750
    },

    991: {
      slidesPerView: 1,
      width: 850
    },

    992: {
      slidesPerView: 1,
      width: 1200
    },

    1200: {
      slidesPerView: 1,
      width: 1550
    },

    1400: {
      slidesPerView: 1,
      width: 1600
    },

    1640: {
      slidesPerView: 1,
      width: 1800
    },

    1920: {
      slidesPerView: 1,
      width: 1920
    }
  }
});

const swiperContact = new Swiper('.swiper-contact', {
  modules: [Autoplay, Navigation, Pagination],

  loop: true,
  slidesPerView: 3,
  slidesPerGroup: 10, // Группирует слайды по количеству вывода

  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  breakpoints: {
    576: {
      slidesPerView: 3,
      width: 600
    },

    768: {
      slidesPerView: 4,
      width: 785
    },

    1200: {
      slidesPerView: 6, // Показывает количество слайдов
      width: 1230
    },

    1400: {
      slidesPerView: 8,
      width: 1410
    },

    1920: {
      slidesPerView: 10, // Показывает количество слайдов
      width: 1920
    },
  }
});

const swiperBlog = new Swiper('.swiper-blog', {
  modules: [Autoplay, Navigation],

  loop: true,
  slidesPerView: 1,
  slidesPerGroup: 1,

  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    350: {
      slidesPerView: 1,
      width: 340
    },

    370: {
      slidesPerView: 1,
      width: 360
    },

    375: {
      slidesPerView: 1,
      width: 365
    },

    414: {
      slidesPerView: 1,
      width: 408
    },

    428: {
      slidesPerView: 1,
      width: 420
    },

    476: {
      slidesPerView: 1,
      width: 476
    },

    575: {
      slidesPerView: 1,
      width: 575
    },

    576: {
      slidesPerView: 1,
      width: 576
    },

    768: {
      slidesPerView: 1,
      width: 768
    },

    992: {
      slidesPerView: 1,
      width: 992
    },

    1200: {
      slidesPerView: 1,
      width: 1200
    },

    1920: {
      slidesPerView: 1,
      width: 1920
    }
  }
});

// export default swiper;
