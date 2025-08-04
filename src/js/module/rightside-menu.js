const menuBtn = document.querySelector('.header__btn');
const menuClose = document.querySelector('.rightside-menu__close');
const sideMenu = document.querySelector('.rightside-menu');

const ACTIVE_CLASS = 'rightside-menu--close';

menuClose.addEventListener('click', () => {
  sideMenu.classList.add(ACTIVE_CLASS);
});

menuBtn.addEventListener('click', () => {
  sideMenu.classList.remove(ACTIVE_CLASS);
});
