document.addEventListener('DOMContentLoaded', () => {
  renderCheckoutProducts();

  // Обработка отправки формы (имитация)
  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Order placed successfully!');
      localStorage.removeItem('greenshop_cart'); // Очистка корзины
      window.location.href = 'index.html'; // Редирект
    });
  }
});

function renderCheckoutProducts() {
  const cart = JSON.parse(localStorage.getItem('greenshop_cart')) || [];
  const container = document.getElementById('checkoutProducts');
  const subtotalEl = document.getElementById('checkoutSubtotal');
  const totalEl = document.getElementById('checkoutTotal');

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<p>Your cart is empty.</p>';
    return;
  }

  let html = '';
  let subtotal = 0;

  cart.forEach(item => {
    const price = item.price || 0;
    const qty = item.quantity || 1;
    const itemTotal = price * qty;
    subtotal += itemTotal;

    html += `
      <div class="sidebar-product">
        <div class="sidebar-product__image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="sidebar-product__info">
          <div class="sidebar-product__name">${item.name}</div>
          <div class="sidebar-product__meta">(x ${qty})</div>
        </div>
        <div class="sidebar-product__price">$${itemTotal.toFixed(2)}</div>
      </div>
    `;
  });

  container.innerHTML = html;
  
  // Обновляем итоги
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  
  // Total = Subtotal + Shipping ($16.00)
  if (totalEl) totalEl.textContent = `$${(subtotal + 16).toFixed(2)}`;
}