"use strict";

/* ===== НАСТРОЙКИ ===== */
const CONFIG = {
  // true — анимация проигрывается каждый раз при входе во вьюпорт
  // false — только один раз
  repeat: true,

  // true — полностью отключить анимации (классы --animate не добавляются)
  disabled: false,

  // true — убирать --animate при выходе из вьюпорта,
  // чтобы при повторном входе анимация проигралась заново
  // (если repeat: true, это обычно нужно)
  removeOnExit: true,
};

/* ===== НАБЛЮДАТЕЛЬ ===== */
const options = {
  root: null,
  rootMargin: "0px 0px 0px 0px",
  threshold: 0,
};

const callback = (entries, observer) => {
  entries.forEach((entry) => {
    const currentElement = entry.target;

    if (entry.isIntersecting) {
      // Добавляем --animate самой секции
      currentElement.classList.add("--animate");

      // И всем вложенным элементам с классами anim--*
      const children = currentElement.querySelectorAll('[class*="anim--"]');
      children.forEach((child) => child.classList.add("--animate"));
    } else {
      // Убираем классы при выходе, чтобы анимация проигралась заново
      if (CONFIG.repeat && CONFIG.removeOnExit) {
        currentElement.classList.remove("--animate");

        const children = currentElement.querySelectorAll('[class*="anim--"]');
        children.forEach((child) => child.classList.remove("--animate"));
      }
    }
  });
};

const observer = new IntersectionObserver(callback, options);

/* ===== ЗАПУСК / ОСТАНОВКА ===== */
const animElements = document.querySelectorAll(".anim");

function startObserver() {
  if (CONFIG.disabled) return;
  animElements.forEach((el) => observer.observe(el));
}

function stopObserver() {
  animElements.forEach((el) => {
    observer.unobserve(el);
    el.classList.remove("--animate");
    el.querySelectorAll('[class*="anim--"]').forEach((child) =>
      child.classList.remove("--animate")
    );
  });
}

/* ===== ПУБЛИЧНОЕ API ===== */
// Можно вызывать из консоли или из кода:
//   animControl.setRepeat(true/false)
//   animControl.setDisabled(true/false)  — глобальное отключение
//   animControl.reset()                   — сбросить все классы
window.animControl = {
  setRepeat(value) {
    CONFIG.repeat = !!value;
    if (!CONFIG.repeat) CONFIG.removeOnExit = false;
  },
  setRemoveOnExit(value) {
    CONFIG.removeOnExit = !!value;
  },
  setDisabled(value) {
    CONFIG.disabled = !!value;
    if (CONFIG.disabled) {
      stopObserver();
    } else {
      startObserver();
    }
  },
  reset() {
    stopObserver();
    startObserver();
  },
  config: CONFIG,
};

/* ===== ИНИЦИАЛИЗАЦИЯ ===== */
startObserver();