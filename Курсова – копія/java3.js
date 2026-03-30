const cartIcon = document.querySelector('.cart');
const cartDropdown = document.querySelector('.cart-dropdown');

cartIcon.addEventListener('click', () => {
  cartDropdown.classList.toggle('active');
  navMenu.classList.remove('active');
  searchBar.classList.remove('active');
});