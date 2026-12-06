"use strict";

// Функция получения корзины (дублируется для надежности)
function getCartPage() {
  const CART_KEY = 'greenshop_cart';
  const data = localStorage.getItem(CART_KEY);
  return data ? JSON.parse(data) : [];
}

// Функция рендера
function renderCartPage() {
  const cart = getCartPage();
  const container = document.getElementById('cartItemsContainer');
  
  // Если контейнера нет, выходим (например, мы не на странице корзины)
  if (!container) return;

  // Если корзина пуста
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <p>Your cart is currently empty.</p>
        <a href="shop.html" class="button">Return to Shop</a>
      </div>
    `;
    return;
  }

  // Формируем HTML
  let html = `
    <div class="cart-table">
      <div class="cart-table__header">
        <div class="cart-table__col">Products</div>
        <div class="cart-table__col">Price</div>
        <div class="cart-table__col">Quantity</div>
        <div class="cart-table__col">Total</div>
        <div class="cart-table__col"></div>
      </div>
  `;

  cart.forEach(item => {
    // Защита от битых данных (если price или quantity undefined)
    const price = item.price || 0;
    const qty = item.quantity || 1;
    
    html += `
      <div class="cart-table__row">
        <div class="cart-table__product">
          <div class="cart-table__image">
            <img src="${item.image}" alt="${item.name || 'Product'}">
          </div>
          <div class="cart-table__info">
            <div class="cart-table__name">${item.name || 'Unknown Product'}</div>
            <div class="cart-table__sku"><span>SKU:</span> 1995751877966</div>
          </div>
        </div>
        <div class="cart-table__price">$${price.toFixed(2)}</div>
        <div class="cart-table__qty">
          <button class="counter-btn minus" data-id="${item.id}" data-action="decrease">-</button>
          <span class="counter-value">${qty}</span>
          <button class="counter-btn plus" data-id="${item.id}" data-action="increase">+</button>
        </div>
        <div class="cart-table__total">$${(price * qty).toFixed(2)}</div>
        <div class="cart-table__remove">
          <button class="remove-btn" data-id="${item.id}" aria-label="Удалить">
           <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M15.4246 7.59C15.4246 15.609 16.5789 19.2338 8.81507 19.2338C1.05031 19.2338 2.2284 15.609 2.2284 7.59" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#727272" />
						<path d="M16.9005 4.51571H0.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#727272" />
						<path d="M12.2502 4.51571C12.2502 4.51571 12.7788 0.75 8.82451 0.75C4.87118 0.75 5.39975 4.51571 5.39975 4.51571" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#727272" />
					</svg>
          </button>
        </div>
      </div>
    `;
  });

  html += `</div>`; // Закрываем таблицу

  // Считаем сумму
  const totalSum = cart.reduce((sum, item) => sum + ((item.price || 0) * (item.quantity || 1)), 0);
  
  html += `
    <div class="cart-totals">
      <h3 class="cart-totals__title">Cart Totals</h3>
      
      <div class="cart-totals__row"><span>Coupon Apply</span></div>
      <div class="cart-totals__coupon">
        <input type="text" placeholder="Enter coupon code here...">
        <button type="button">Apply</button>
      </div>

      <div class="cart-totals__row">
        <span>Subtotal</span>
        <span class="cart-totals__row-bold">$${totalSum.toFixed(2)}</span>
      </div>
      <div class="cart-totals__row">
        <span>Coupon Discount</span>
        <span>(-) 00.00</span>
      </div>
      <div class="cart-totals__row">
        <span>Shipping</span>
        <span class="cart-totals__row-bold">$16.00</span>
      </div>
			<div class="cart-totals__row cart-totals__row-ship">
        <span>View shipping charge</span>
      </div>
      <div class="cart-totals__row cart-totals__row--total">
        <span>Total</span>
        <span>$${(totalSum + 16).toFixed(2)}</span>
      </div>
      
      <a href="checkout.html" class="button cart-totals__checkout">Proceed To Checkout</a>
      <a href="shop.html" class="cart-totals__continue">Continue Shopping</a>
    </div>
  `;

  // Вставляем в DOM
  container.innerHTML = html;
}

// Запуск после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
  console.log("Cart page initialized"); // Для проверки в консоли
  renderCartPage();

  const container = document.getElementById('cartItemsContainer');
  if (!container) return;

  // Обработчик кликов (делегирование)
  container.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target) return;

    const id = target.dataset.id;
    const action = target.dataset.action;
    const isRemove = target.classList.contains('remove-btn');

    if (!id) return;

    let cart = getCartPage();
    const itemIndex = cart.findIndex(item => item.id === id);
    if (itemIndex === -1) return;

    if (isRemove) {
      cart.splice(itemIndex, 1);
    } else if (action === 'increase') {
      cart[itemIndex].quantity += 1;
    } else if (action === 'decrease') {
      if (cart[itemIndex].quantity > 1) {
        cart[itemIndex].quantity -= 1;
      } else {
        cart.splice(itemIndex, 1);
      }
    }

    localStorage.setItem('greenshop_cart', JSON.stringify(cart));
    renderCartPage(); // Перерисовываем
    
    // Обновляем счетчик в хедере (если есть функция из cart-logic.js)
    if (typeof updateCartUI === 'function') {
      updateCartUI();
    }
  });
});