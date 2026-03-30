const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Завантажити кошик з localStorage або створити порожній
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Оновити localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Відобразити кошик
function renderCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Кошик порожній.</p>";
    cartTotal.textContent = "Загальна сума: 0₴";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price;
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");

    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <h3>${item.name}</h3>
        <p>Ціна: ${item.price}₴</p>
      </div>
      <div class="cart-item-remove" onclick="removeItem(${index})">Видалити</div>
    `;
    cartItemsContainer.appendChild(itemDiv);
  });

  cartTotal.textContent = `Загальна сума: ${total}₴`;
}

// Видалити товар
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

// Викликати після завантаження сторінки
renderCart();
