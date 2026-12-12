// // ==========================================
// // НАСТРОЙКИ
// // ==========================================

// // true  - Окно не пропадает при перезагрузке страницы (сохраняется в sessionStorage)
// // false - Окно пропадает при перезагрузке (стандартное поведение)
// const PERSIST_MODAL = true; 
// // const PERSIST_MODAL = false; 

// // Ключ для хранения состояния
// const MODAL_STATE_KEY = 'checkout_modal_open';

// // ==========================================
// // ЛОГИКА
// // ==========================================

// document.addEventListener('DOMContentLoaded', () => {
//   renderCheckoutProducts();

//   const checkoutForm = document.getElementById('checkoutForm');
//   const orderModal = document.getElementById('orderModal');
//   const closeModalBtn = document.getElementById('closeModalBtn');
//   const trackOrderBtn = document.getElementById('trackOrderBtn');
//   const overlay = orderModal.querySelector('.modal-order__overlay');

//   // Проверяем, нужно ли открыть окно при загрузке (если включена настройка)
//   if (PERSIST_MODAL && sessionStorage.getItem(MODAL_STATE_KEY) === 'true') {
//     // Восстанавливаем данные, если они были сохранены
//     const savedOrderData = sessionStorage.getItem('last_order_data');
//     if (savedOrderData) {
//       populateModalDataFromSaved(JSON.parse(savedOrderData));
//     }
    
//     orderModal.classList.add('_is-open');
//   }

//   if (checkoutForm) {
//     checkoutForm.addEventListener('submit', (e) => {
//       e.preventDefault();
      
//       // 1. Заполняем модалку
//       populateModalData();
      
//       // 2. Открываем окно
//       orderModal.classList.add('_is-open');
      
//       // 3. Запоминаем, что окно открыто (если включена настройка)
//       if (PERSIST_MODAL) {
//         sessionStorage.setItem(MODAL_STATE_KEY, 'true');
//         // Сохраняем копию данных заказа, чтобы показать их после перезагрузки
//         const currentCart = JSON.parse(localStorage.getItem('greenshop_cart')) || [];
//         sessionStorage.setItem('last_order_data', JSON.stringify(currentCart));
//       }
      
//       // 4. Очищаем корзину
//       setTimeout(() => {
//         localStorage.removeItem('greenshop_cart'); 
//         if (typeof updateCartUI === 'function') updateCartUI(); // Обновляем счетчик в хедере
//       }, 100);
//     });
//   }

//   const closeModal = () => {
//     orderModal.classList.remove('_is-open');
    
//     // Если закрываем окно, забываем о нем
//     if (PERSIST_MODAL) {
//       sessionStorage.removeItem(MODAL_STATE_KEY);
//       sessionStorage.removeItem('last_order_data');
//     }
//   };

//   if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
//   if (overlay) overlay.addEventListener('click', closeModal);
//   if (trackOrderBtn) trackOrderBtn.addEventListener('click', closeModal); 
// });

// // Функция для заполнения модального окна из localStorage (при оформлении)
// function populateModalData() {
//   const cart = JSON.parse(localStorage.getItem('greenshop_cart')) || [];
//   renderModalProducts(cart);
// }

// // Функция для заполнения модального окна из сохраненных данных (при перезагрузке)
// function populateModalDataFromSaved(cart) {
//   renderModalProducts(cart);
// }

// // Общая функция рендера товаров в модалке
// function renderModalProducts(cart) {
//   const container = document.getElementById('modalOrderProducts');
//   if (!container) return;

//   if (cart.length === 0) {
//     container.innerHTML = '<p style="text-align:center; padding: 20px;">No products found in cart.</p>';
//     return;
//   }

//   let html = '';
//   let subtotal = 0;

//   cart.forEach(item => {
//     const price = item.price || 0;
//     const qty = item.quantity || 1;
//     const itemTotal = price * qty;
//     subtotal += itemTotal;

//     const baseString = item.name || item.id || 'Product';
//     const sku = generateSkuFromString(baseString);

//     html += `
//       <div class="modal-product-item">
//         <div class="modal-product-item__info">
//           <img src="${item.image}" alt="${item.name}" class="modal-product-item__img">
//           <div>
//             <div class="modal-product-item__name">${item.name}</div>
//             <div class="modal-product-item__sku">SKU: ${sku}</div>
//           </div>
//         </div>
//         <div class="modal-product-item__qty">(x ${qty})</div>
//         <div class="modal-product-item__price">$${itemTotal.toFixed(2)}</div>
//       </div>
//     `;
//   });

//   container.innerHTML = html;

//   // ВАЖНО: Обновляем Subtotal и Total в модалке
//   const modalSubtotalEl = document.getElementById('modalSubtotal');
//   const modalTotalEl = document.getElementById('modalTotal');
  
//   if (modalSubtotalEl) {
//     modalSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
//   }
  
//   if (modalTotalEl) {
//     // Total = Subtotal + Shipping (16.00)
//     modalTotalEl.textContent = `$${(subtotal + 16).toFixed(2)}`;
//   } else {
//     // Фоллбэк, если ID не добавлены (старый вариант)
//     const totalEl = document.querySelector('.modal-order__details-row--total span:last-child');
//     if (totalEl) {
//       totalEl.textContent = `$${(subtotal + 16).toFixed(2)}`;
//     }
//   }
// }

// // --- Функции для основной страницы ---

// function generateSkuFromString(str) {
//   let hash = 0;
//   for (let i = 0; i < str.length; i++) {
//     hash = (hash << 5) - hash + str.charCodeAt(i);
//     hash |= 0;
//   }
//   const num = Math.abs(hash).toString().padStart(8, '0').slice(0, 8);
//   return '19957' + num;
// }

// function renderCheckoutProducts() {
//   const cart = JSON.parse(localStorage.getItem('greenshop_cart')) || [];
//   const container = document.getElementById('checkoutProducts');
//   const subtotalEl = document.getElementById('checkoutSubtotal');
//   const totalEl = document.getElementById('checkoutTotal');

//   if (!container) return;

//   if (cart.length === 0) {
//     container.innerHTML = '<p>Your cart is empty.</p>';
//     return;
//   }

//   let html = '';
//   let subtotal = 0;

//   cart.forEach(item => {
//     const price = item.price || 0;
//     const qty = item.quantity || 1;
//     const itemTotal = price * qty;
//     subtotal += itemTotal;

//     const baseString = item.name || item.id || 'Product';
//     const sku = generateSkuFromString(baseString);

//     html += `
//       <div class="sidebar-product">
//         <div class="sidebar-product__image">
//           <img src="${item.image}" alt="${item.name}">
//         </div>
//         <div class="sidebar-product__info">
//           <div class="sidebar-product__body">
//             <div class="sidebar-product__name">${item.name}</div>
//             <div class="sidebar-product__sku"><span>SKU:</span> ${sku}</div>
//           </div>
//           <div class="sidebar-product__meta">(x ${qty})</div>
//         </div>
//         <div class="sidebar-product__price">$${itemTotal.toFixed(2)}</div>
//       </div>
//     `;
//   });

//   container.innerHTML = html;
  
//   if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
//   if (totalEl) totalEl.textContent = `$${(subtotal + 16).toFixed(2)}`;
// }
// ==========================================
// НАСТРОЙКИ
// ==========================================
const PERSIST_MODAL = true; 
const MODAL_STATE_KEY = 'checkout_modal_open';

// ==========================================
// ЛОГИКА
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  renderCheckoutProducts();

  const checkoutForm = document.getElementById('checkoutForm');
  const orderModal = document.getElementById('orderModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const trackOrderBtn = document.getElementById('trackOrderBtn');
  const overlay = orderModal.querySelector('.modal-order__overlay');
  const placeOrderBtn = document.querySelector('.sidebar-checkout__button');

  // Блокируем отправку формы
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
    });
  }

  // Проверяем, нужно ли открыть окно при загрузке
  if (PERSIST_MODAL && sessionStorage.getItem(MODAL_STATE_KEY) === 'true') {
    const savedOrderData = sessionStorage.getItem('last_order_data');
    if (savedOrderData) {
      try {
        const data = JSON.parse(savedOrderData);
        // Защита от старого формата данных (если там был просто массив)
        const items = Array.isArray(data) ? data : (data.items || []);
        const dateStr = data.date || '';
        const orderNumber = data.orderNumber || '';
        
        populateModalDataFromSaved(items, dateStr, orderNumber);
      } catch (err) {
        console.error('Ошибка восстановления данных заказа:', err);
      }
    }
    orderModal.classList.add('_is-open');
  }

  // Обработчик клика по кнопке
  if (placeOrderBtn && checkoutForm) {
    placeOrderBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      if (!checkoutForm.checkValidity()) {
        checkoutForm.reportValidity();
        return;
      }
      
      const orderNumber = Math.floor(10000000 + Math.random() * 90000000).toString();
      const dateStr = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      
      populateModalData(orderNumber, dateStr);
      orderModal.classList.add('_is-open');
      
      if (PERSIST_MODAL) {
        sessionStorage.setItem(MODAL_STATE_KEY, 'true');
        const currentCart = JSON.parse(localStorage.getItem('greenshop_cart')) || [];
        const orderData = {
          items: currentCart,
          date: dateStr,
          orderNumber: orderNumber
        };
        sessionStorage.setItem('last_order_data', JSON.stringify(orderData));
      }
      
      setTimeout(() => {
        localStorage.removeItem('greenshop_cart'); 
        if (typeof updateCartUI === 'function') updateCartUI();
      }, 100);
    });
  }

  const closeModal = () => {
    orderModal.classList.remove('_is-open');
    if (PERSIST_MODAL) {
      sessionStorage.removeItem(MODAL_STATE_KEY);
      sessionStorage.removeItem('last_order_data');
    }
  };

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', closeModal);
  if (trackOrderBtn) trackOrderBtn.addEventListener('click', closeModal); 
});

// --- Функции ---

function populateModalData(orderNumber, dateStr) {
  const cart = JSON.parse(localStorage.getItem('greenshop_cart')) || [];
  const orderNumEl = document.getElementById('modalOrderNumber');
  const dateEl = document.getElementById('modalOrderDate');
  
  if (orderNumEl) orderNumEl.textContent = orderNumber;
  if (dateEl) dateEl.textContent = dateStr;

  renderModalProducts(cart);
}

function populateModalDataFromSaved(cart, dateStr, orderNumber) {
  const orderNumEl = document.getElementById('modalOrderNumber');
  const dateEl = document.getElementById('modalOrderDate');
  
  if (orderNumEl && orderNumber) orderNumEl.textContent = orderNumber;
  if (dateEl && dateStr) dateEl.textContent = dateStr;

  renderModalProducts(cart);
}

function renderModalProducts(cart) {
  const container = document.getElementById('modalOrderProducts');
  if (!container) return;

  // ЗАЩИТА: если cart undefined или не массив, показываем заглушку
  if (!cart || !Array.isArray(cart) || cart.length === 0) {
    container.innerHTML = '<p style="text-align:center; padding: 20px;">No products found in cart.</p>';
    return;
  }

  let html = '';
  let subtotal = 0;

  cart.forEach(item => {
    const price = item.price || 0;
    const qty = item.quantity || 1;
    const itemTotal = price * qty;
    subtotal += itemTotal;

    const baseString = item.name || item.id || 'Product';
    const sku = generateSkuFromString(baseString);

    html += `
      <div class="modal-product-item">
        <div class="modal-product-item__info">
          <img src="${item.image}" alt="${item.name}" class="modal-product-item__img">
          <div>
            <div class="modal-product-item__name">${item.name}</div>
            <div class="modal-product-item__sku"><span>SKU:</span> ${sku}</div>
          </div>
        </div>
        <div class="modal-product-item__qty">(x ${qty})</div>
        <div class="modal-product-item__price">$${itemTotal.toFixed(2)}</div>
      </div>
    `;
  });

  container.innerHTML = html;

  const modalSubtotalEl = document.getElementById('modalSubtotal');
  const modalTotalEl = document.getElementById('modalTotal');
  const modalTotalTopEl = document.getElementById('modalOrderTotalTop');
  
  const finalTotal = (subtotal + 16).toFixed(2);

  if (modalSubtotalEl) modalSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (modalTotalEl) modalTotalEl.textContent = `$${finalTotal}`;
  if (modalTotalTopEl) modalTotalTopEl.textContent = `$${finalTotal}`;
}

function generateSkuFromString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  const num = Math.abs(hash).toString().padStart(8, '0').slice(0, 8);
  return '19957' + num;
}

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

    const baseString = item.name || item.id || 'Product';
    const sku = generateSkuFromString(baseString);

    html += `
      <div class="sidebar-product">
        <div class="sidebar-product__image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="sidebar-product__info">
          <div class="sidebar-product__body">
            <div class="sidebar-product__name">${item.name}</div>
            <div class="sidebar-product__sku"><span>SKU:</span> ${sku}</div>
          </div>
          <div class="sidebar-product__meta">(x ${qty})</div>
        </div>
        <div class="sidebar-product__price">$${itemTotal.toFixed(2)}</div>
      </div>
    `;
  });

  container.innerHTML = html;
  
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${(subtotal + 16).toFixed(2)}`;
}