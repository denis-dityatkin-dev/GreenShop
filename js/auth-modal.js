document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal-auth');
  if (!modal) return;

  const STORAGE_KEY = 'authModalState';
  // { open: boolean, tab: 'login' | 'register' }

  const loadState = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  };

  const saveState = (patch) => {
    const state = { ...loadState(), ...patch };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  };

  // Кнопки Login в хедере и мобильном меню
  const openBtns = document.querySelectorAll(
    '.actions-header__login, .actions-header__login-hide'
  );

  const tabs = modal.querySelectorAll('[data-auth-tab]');
  const forms = modal.querySelectorAll('[data-auth-form]');

  const setActiveTab = (target) => {
    tabs.forEach((t) =>
      t.classList.toggle('_is-active', t.dataset.authTab === target)
    );
    forms.forEach((f) =>
      f.classList.toggle('_is-active', f.dataset.authForm === target)
    );
  };

  const openModal = () => {
    modal.classList.add('_is-open');
    document.body.style.overflow = 'hidden';
    saveState({ open: true });
  };

  const closeModal = () => {
    modal.classList.remove('_is-open');
    document.body.style.overflow = '';

    // Сбрасываем видимость паролей при закрытии
    modal.querySelectorAll('.modal-auth__field--password').forEach((field) => {
      resetPasswordField(field);
    });

    saveState({ open: false });
  };

  openBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  // Закрытие по оверлею и крестику
  modal.querySelectorAll('[data-auth-close]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  // Закрытие по Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('_is-open')) {
      closeModal();
    }
  });

  // Переключение табов Login / Register
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.authTab;
      setActiveTab(target);
      saveState({ tab: target });
    });
  });

  // =========================================================
  //  КАСТОМНАЯ МАСКИРОВКА ПАРОЛЯ ЗВЁЗДОЧКАМИ
  // =========================================================

  const STAR = '*';

  /**
   * Инициализация одного поля пароля.
   * Ожидаемая разметка:
   *
   * <div class="modal-auth__field modal-auth__field--password">
   *   <input type="text" class="modal-auth__password-mask" placeholder="Password" />
   *   <input type="password" name="password" class="modal-auth__password-real" required />
   *   <button type="button" class="modal-auth__eye icon-hide" aria-label="Показать пароль"></button>
   * </div>
   */
  const initPasswordField = (field) => {
    const mask = field.querySelector('.modal-auth__password-mask');
    const real = field.querySelector('.modal-auth__password-real');
    const eye = field.querySelector('.modal-auth__eye');
    if (!mask || !real) return;

    field._visible = false;

    const render = () => {
      const val = real.value;
      mask.value = field._visible ? val : STAR.repeat(val.length);
    };

    // Ввод в видимое поле
    mask.addEventListener('input', () => {
      if (field._visible) {
        // Пароль открыт — просто синхронизируем
        real.value = mask.value;
      } else {
        // Пароль скрыт — определяем, сколько символов стало
        const raw = mask.value;
        const starCount = raw.length;

        if (starCount > real.value.length) {
          // Добавили символы: берём последний введённый символ
          // (он мог быть вставлен в середину — упрощённо берём из raw)
          const added = raw
            .split('')
            .filter((ch) => ch !== STAR)
            .join('');
          if (added) {
            real.value = real.value + added;
          } else {
            // Вставили звёздочку — ничего не меняем
          }
        } else if (starCount < real.value.length) {
          // Удалили символы
          real.value = real.value.slice(0, starCount);
        }

        render();
      }

      real.dispatchEvent(new Event('input', { bubbles: true }));
    });

    // Обработка удаления Backspace в маске (когда там только звёздочки)
    mask.addEventListener('keydown', (e) => {
      if (field._visible) return;

      if (e.key === 'Backspace') {
        // Браузер удалит один символ из маски; синхронизируем после
        requestAnimationFrame(() => {
          const len = mask.value.length;
          real.value = real.value.slice(0, len);
          mask.value = STAR.repeat(len);
          real.dispatchEvent(new Event('input', { bubbles: true }));
        });
      }
    });

    // Вставка (Ctrl+V) — берём вставляемые символы
    mask.addEventListener('paste', (e) => {
      if (field._visible) return;
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData).getData('text');
      if (!pasted) return;
      real.value = real.value + pasted;
      render();
      real.dispatchEvent(new Event('input', { bubbles: true }));
    });

    // Переключение видимости
    if (eye) {
      eye.addEventListener('click', () => {
        field._visible = !field._visible;
        eye.classList.toggle('_is-visible', field._visible);
        eye.setAttribute(
          'aria-label',
          field._visible ? 'Скрыть пароль' : 'Показать пароль'
        );
        render();
      });
    }

    // Сохранение ссылки для сброса
    field._render = render;
  };

  const resetPasswordField = (field) => {
    const mask = field.querySelector('.modal-auth__password-mask');
    const real = field.querySelector('.modal-auth__password-real');
    const eye = field.querySelector('.modal-auth__eye');

    if (real) real.value = '';
    if (mask) mask.value = '';
    if (eye) {
      eye.classList.remove('_is-visible');
      eye.setAttribute('aria-label', 'Показать пароль');
    }
    field._visible = false;
  };

  modal
    .querySelectorAll('.modal-auth__field--password')
    .forEach(initPasswordField);

  // === Восстановление состояния при загрузке ===
  const state = loadState();

  // Восстанавливаем активный таб
  if (state.tab === 'login' || state.tab === 'register') {
    setActiveTab(state.tab);
  }

  // Открываем только если в прошлой сессии модалка была открыта
  // (т.е. пользователь не закрывал её крестиком/оверлеем/Esc)
  if (state.open === true) {
    openModal();
  }
});