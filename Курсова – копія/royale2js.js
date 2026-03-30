<script>
  const menuIcon = document.querySelector('.menu-icon');
  const navMenu = document.querySelector('.nav-menu');
  const searchIcon = document.querySelector('.search-icon');
  const searchBar = document.querySelector('.search-bar');
  const cartIcon = document.querySelector('.cart');
  const cartDropdown = document.querySelector('.cart-dropdown');
  const cartCounter = document.querySelector('.cart-counter');

  // Перемикання меню
  menuIcon.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    searchBar.classList.remove('active');
    cartDropdown.classList.remove('active');
  });

  // Перемикання пошуку
  searchIcon.addEventListener('click', () => {
    searchBar.classList.toggle('active');
    navMenu.classList.remove('active');
    cartDropdown.classList.remove('active');
  });

  // Показ/приховання кошика
  cartIcon.addEventListener('click', () => {
    cartDropdown.classList.toggle('active');
    navMenu.classList.remove('active');
    searchBar.classList.remove('active');
    renderCartDropdown(); // Показати вміст кошика
  });

  // Додавання товару в кошик
  function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounter();
  }

  // Оновлення лічильника кошика
  function updateCartCounter() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCounter.textContent = totalItems;
  }

  // Відображення вмісту у випадаючому кошику
  function renderCartDropdown() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartDropdown.innerHTML = '';
    if (cart.length === 0) {
      cartDropdown.innerHTML = '<p>Ваш кошик порожній</p>';
    } else {
      cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.style.marginBottom = '10px';
        itemDiv.innerHTML = `
          <strong>${item.name}</strong> x${item.quantity}<br>
          <small>Ціна: ${item.price}₴</small>
        `;
        cartDropdown.appendChild(itemDiv);
      });
      const toCartLink = document.createElement('a');
      toCartLink.href = 'cart8.html';
      toCartLink.textContent = 'Перейти до кошика';
      toCartLink.style.color = '#d4af37';
      toCartLink.style.display = 'block';
      toCartLink.style.marginTop = '15px';
      toCartLink.style.textAlign = 'center';
      cartDropdown.appendChild(toCartLink);
    }
  }

  // Ініціалізація
  updateCartCounter();

  // Додати обробник на товарні картки (тільки для прикладу, якщо буде кнопка "додати")
  document.querySelectorAll('.product').forEach(productCard => {
    productCard.addEventListener('click', e => {
      e.preventDefault();
      const name = productCard.querySelector('p').textContent;
      const id = productCard.href.split('=')[1]; // Зчитати id з URL
      const product = {
        id,
        name,
        price: 8200 // Тестова ціна, в майбутньому замінити на справжню
      };
      addToCart(product);
    });
  });
</script>
