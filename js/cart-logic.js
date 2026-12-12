// // "use strict";

// // const CART_KEY = 'greenshop_cart';

// // // Получить корзину
// // function getCart() {
// //   return JSON.parse(localStorage.getItem(CART_KEY)) || [];
// // }

// // // Сохранить корзину и обновить счетчик
// // function saveCart(cart) {
// //   localStorage.setItem(CART_KEY, JSON.stringify(cart));
// //   updateCartUI();
// // }

// // // Обновить счетчики в хедере
// // function updateCartUI() {
// //   const cart = getCart();
// //   const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
// //   const counters = document.querySelectorAll('.headerCartCount');

// //   counters.forEach(counter => {
// //     if (totalItems > 0) {
// //       counter.textContent = totalItems > 99 ? '99+' : totalItems;
// //       counter.classList.add('active');
      
// //       // Эффект пульсации
// //       counter.classList.add('bounce');
// //       setTimeout(() => counter.classList.remove('bounce'), 300);
// //     } else {
// //       counter.classList.remove('active');
// //     }
// //   });
// // }

// // // Анимация полета
// // function flyToCart(imgSrc, startRect, endRect) {
// //   const clone = document.createElement('img');
// //   clone.src = imgSrc;
// //   clone.className = 'flying-item';
  
// //   // Стартовые координаты
// //   clone.style.left = startRect.left + 'px';
// //   clone.style.top = startRect.top + 'px';
// //   clone.style.width = startRect.width + 'px';
// //   clone.style.height = startRect.height + 'px';
  
// //   document.body.appendChild(clone);

// //   // Форсируем рефлоу
// //   void clone.offsetWidth;

// //   // Конечные координаты (центр иконки корзины)
// //   const targetSize = 40;
// //   clone.style.left = (endRect.left + endRect.width / 2 - targetSize / 2) + 'px';
// //   clone.style.top = (endRect.top + endRect.height / 2 - targetSize / 2) + 'px';
// //   clone.style.width = targetSize + 'px';
// //   clone.style.height = targetSize + 'px';
// //   clone.style.opacity = '0.5';
// //   clone.style.transform = 'scale(0.5)';

// //   // Удаляем после завершения
// //   setTimeout(() => {
// //     clone.remove();
// //   }, 800);
// // }

// // // Инициализация
// // document.addEventListener('DOMContentLoaded', () => {
// //   updateCartUI();

// //   const buyBtn = document.getElementById('buyBtn');
// //   const addBtn = document.getElementById('addToCartBtn');
// //   const mainImg = document.getElementById('mainProductImage');
// //   const countSpan = document.getElementById('product-count');

// //   // Ищем видимую иконку корзины (десктопную)
// //   const cartIcons = document.querySelectorAll('.headerCartBtn');
// //   const visibleCartIcon = [...cartIcons].find(icon => icon.offsetParent !== null) || cartIcons[0];

// //   function handleAddToCart(e) {
// //     e.preventDefault();
// //     if (!mainImg) return;

// //     const qty = parseInt(countSpan?.textContent) || 1;
// //     const product = {
// //       id: 'prod_barberton_daisy',
// //       name: 'Barberton Daisy',
// //       price: 119.00,
// //       image: mainImg.getAttribute('src'),
// //       quantity: qty
// //     };

// //     if (visibleCartIcon) {
// //       const startRect = mainImg.getBoundingClientRect();
// //       const endRect = visibleCartIcon.getBoundingClientRect();
// //       flyToCart(product.image, startRect, endRect);
// //     }

// //     setTimeout(() => {
// //       let cart = getCart();
// //       const existing = cart.find(item => item.id === product.id);
      
// //       if (existing) {
// //         existing.quantity += product.quantity;
// //       } else {
// //         cart.push(product);
// //       }
      
// //       saveCart(cart);
// //     }, 400);
// //   }

// //   if (buyBtn) buyBtn.addEventListener('click', handleAddToCart);
// //   if (addBtn) addBtn.addEventListener('click', handleAddToCart);
// // });"use strict";

// const CART_KEY = 'greenshop_cart';

// // Получить корзину
// function getCart() {
//   const data = localStorage.getItem(CART_KEY);
//   return data ? JSON.parse(data) : [];
// }

// // Сохранить корзину и обновить счетчик
// function saveCart(cart) {
//   localStorage.setItem(CART_KEY, JSON.stringify(cart));
//   updateCartUI();
// }

// // Обновить счетчики в хедере
// function updateCartUI() {
//   const cart = getCart();
//   const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
//   const counters = document.querySelectorAll('.headerCartCount');

//   counters.forEach(counter => {
//     if (totalItems > 0) {
//       counter.textContent = totalItems > 99 ? '99+' : totalItems;
//       counter.classList.add('active');
      
//       counter.classList.add('bounce');
//       setTimeout(() => counter.classList.remove('bounce'), 300);
//     } else {
//       counter.classList.remove('active');
//     }
//   });
// }

// // Анимация полета
// function flyToCart(imgSrc, startRect, endRect) {
//   const clone = document.createElement('img');
//   clone.src = imgSrc;
//   clone.className = 'flying-item';
  
//   clone.style.left = startRect.left + 'px';
//   clone.style.top = startRect.top + 'px';
//   clone.style.width = startRect.width + 'px';
//   clone.style.height = startRect.height + 'px';
  
//   document.body.appendChild(clone);
//   void clone.offsetWidth;

//   const targetSize = 40;
//   clone.style.left = (endRect.left + endRect.width / 2 - targetSize / 2) + 'px';
//   clone.style.top = (endRect.top + endRect.height / 2 - targetSize / 2) + 'px';
//   clone.style.width = targetSize + 'px';
//   clone.style.height = targetSize + 'px';
//   clone.style.opacity = '0.5';
//   clone.style.transform = 'scale(0.5)';

//   setTimeout(() => clone.remove(), 800);
// }

// // Инициализация при загрузке
// document.addEventListener('DOMContentLoaded', () => {
//   updateCartUI();

//   // Находим ВСЕ кнопки добавления, у которых есть data-id
//   const addBtns = document.querySelectorAll('a[data-id]');
//   const countSpan = document.getElementById('product-count');
  
//   const cartIcons = document.querySelectorAll('.headerCartBtn');
//   const visibleCartIcon = [...cartIcons].find(icon => icon.offsetParent !== null) || cartIcons[0];

//   addBtns.forEach(btn => {
//     btn.addEventListener('click', (e) => {
//       e.preventDefault();

//       // Берем данные из data-атрибутов самой кнопки
//       const id = btn.dataset.id;
//       const name = btn.dataset.name;
//       const price = parseFloat(btn.dataset.price);
//       const image = btn.dataset.image;
      
//       // Количество берем из счетчика
//       const qty = parseInt(countSpan?.textContent) || 1;

//       const product = { id, name, price, image, quantity: qty };

//       // Запускаем анимацию
//       if (visibleCartIcon && image) {
//         const imgElement = document.getElementById('mainProductImage');
//         if (imgElement) {
//           const startRect = imgElement.getBoundingClientRect();
//           const endRect = visibleCartIcon.getBoundingClientRect();
//           flyToCart(image, startRect, endRect);
//         }
//       }

//       // Добавляем в LocalStorage
//       setTimeout(() => {
//         let cart = getCart();
//         const existing = cart.find(item => item.id === id);
        
//         if (existing) {
//           existing.quantity += qty;
//         } else {
//           cart.push(product);
//         }
        
//         saveCart(cart);
//       }, 400);
//     });
//   });
// });
"use strict";

const CART_KEY = 'greenshop_cart';

// Получить корзину
function getCart() {
  const data = localStorage.getItem(CART_KEY);
  return data ? JSON.parse(data) : [];
}

// Сохранить корзину и обновить счетчик
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartUI();
  
  // Сообщаем всем скриптам на странице, что корзина обновилась
  document.dispatchEvent(new CustomEvent('cartUpdated'));
}

// Обновить счетчики в хедере
function updateCartUI() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const counters = document.querySelectorAll('.headerCartCount');

  counters.forEach(counter => {
    if (totalItems > 0) {
      counter.textContent = totalItems > 99 ? '99+' : totalItems;
      counter.classList.add('active');
      
      // Эффект пульсации
      counter.classList.add('bounce');
      setTimeout(() => counter.classList.remove('bounce'), 300);
    } else {
      counter.textContent = '0'; // Сбрасываем текст, если корзина пуста
      counter.classList.remove('active');
    }
  });
}

// Анимация полета
function flyToCart(imgSrc, startRect, endRect) {
  const clone = document.createElement('img');
  clone.src = imgSrc;
  clone.className = 'flying-item';
  
  // Стартовые координаты
  clone.style.left = startRect.left + 'px';
  clone.style.top = startRect.top + 'px';
  clone.style.width = startRect.width + 'px';
  clone.style.height = startRect.height + 'px';
  
  document.body.appendChild(clone);

  // Форсируем рефлоу (чтобы браузер применил начальные стили)
  void clone.offsetWidth;

  // Конечные координаты (центр иконки корзины)
  const targetSize = 40;
  clone.style.left = (endRect.left + endRect.width / 2 - targetSize / 2) + 'px';
  clone.style.top = (endRect.top + endRect.height / 2 - targetSize / 2) + 'px';
  clone.style.width = targetSize + 'px';
  clone.style.height = targetSize + 'px';
  clone.style.opacity = '0.5';
  clone.style.transform = 'scale(0.5)';

  // Удаляем после завершения анимации
  setTimeout(() => {
    clone.remove();
  }, 800);
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();

  // Находим ВСЕ кнопки добавления, у которых есть data-id
  const addBtns = document.querySelectorAll('a[data-id]');
  const countSpan = document.getElementById('product-count');
  
  const cartIcons = document.querySelectorAll('.headerCartBtn');
  const visibleCartIcon = [...cartIcons].find(icon => icon.offsetParent !== null) || cartIcons[0];

  addBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      // Берем данные из data-атрибутов самой кнопки
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = parseFloat(btn.dataset.price);
      const image = btn.dataset.image;
      
      // Количество берем из счетчика (если есть на странице карточки товара), иначе 1
      const qty = parseInt(countSpan?.textContent) || 1;

      const product = { id, name, price, image, quantity: qty };

      // Запускаем анимацию полета
      if (visibleCartIcon && image) {
        const imgElement = document.getElementById('mainProductImage');
        // Если мы в карточке товара, летим от большой картинки, иначе от самой кнопки (если у нее есть img)
        const sourceElement = imgElement || btn.querySelector('img') || btn;
        
        if (sourceElement) {
          const startRect = sourceElement.getBoundingClientRect();
          const endRect = visibleCartIcon.getBoundingClientRect();
          flyToCart(image, startRect, endRect);
        }
      }

      // Добавляем в LocalStorage с небольшой задержкой, чтобы анимация началась
      setTimeout(() => {
        let cart = getCart();
        const existing = cart.find(item => item.id === id);
        
        if (existing) {
          existing.quantity += qty;
        } else {
          cart.push(product);
        }
        
        saveCart(cart);
      }, 400);
    });
  });
});