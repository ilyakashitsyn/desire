import { disableScroll } from '../module/disable-scroll';
import { enableScroll } from '../module/enable-scroll';

(function(){
  const burger = document?.querySelector('[data-burger]');
  const menus = document?.querySelectorAll('[data-menu]');
  const menuItems = document?.querySelectorAll('[data-menu-item]');
  const overlay = document?.querySelector('[data-menu-overlay]');

  burger?.addEventListener('click', (e) => {
    burger?.classList.toggle('burger--active');

    menus?.forEach(menu => {
      menu.classList.toggle('menu--active');
    });

    if (burger?.classList.contains('burger--active')) {
      burger?.setAttribute('aria-expanded', 'true');
      burger?.setAttribute('aria-label', 'Закрыть меню');
      disableScroll();
    } else {
      burger?.setAttribute('aria-expanded', 'false');
      burger?.setAttribute('aria-label', 'Открыть меню');
      enableScroll();
    }
  });

  overlay?.addEventListener('click', () => {
    burger?.setAttribute('aria-expanded', 'false');
    burger?.setAttribute('aria-label', 'Открыть меню');
    burger.classList.remove('burger--active');

    menus?.forEach(menu => {
      menu.classList.remove('menu--active');
    });

    enableScroll();
  });

  menuItems?.forEach(el => {
    el.addEventListener('click', () => {
      burger?.setAttribute('aria-expanded', 'false');
      burger?.setAttribute('aria-label', 'Открыть меню');
      burger.classList.remove('burger--active');

      menus?.forEach(menu => {
        menu.classList.remove('menu--active');
      });

      enableScroll();
    });
  });
})();
