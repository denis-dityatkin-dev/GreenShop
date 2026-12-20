document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal-auth');
  if (!modal) return;

  const STORAGE_KEY = 'authModalState';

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
    modal.querySelectorAll('.modal-auth__field--password').forEach((field) => {
      if (field._centerMask) field._centerMask();
    });
  };

  const closeModal = () => {
    modal.classList.remove('_is-open');
    document.body.style.overflow = '';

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

  modal.querySelectorAll('[data-auth-close]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('_is-open')) {
      closeModal();
    }
  });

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

  const initPasswordField = (field) => {
    const wrap = field.querySelector('.modal-auth__password-wrap') || field;
    const mask = field.querySelector('.modal-auth__password-mask');
    const real = field.querySelector('.modal-auth__password-real');
    const eye = field.querySelector('.modal-auth__eye');
    if (!mask || !real) return;

    field._visible = false;

    // --- Ручное центрирование текста в маске ---
    const centerMask = () => {
      mask.style.height = '';
      mask.style.lineHeight = '';
      mask.style.paddingTop = '';
      mask.style.paddingBottom = '';
      mask.style.transform = '';

      const wrapCs = getComputedStyle(wrap);
      const wrapBorderTop = parseFloat(wrapCs.borderTopWidth) || 0;
      const wrapBorderBottom = parseFloat(wrapCs.borderBottomWidth) || 0;
      const innerH = wrap.clientHeight - wrapBorderTop - wrapBorderBottom;

      mask.style.height = innerH + 'px';
      mask.style.lineHeight = innerH + 'px';
      mask.style.paddingBottom = '0';

      if (field._visible) {
        // видимый режим — буквы по центру
        mask.style.paddingTop = '0';
      } else {
        // скрытый режим — компенсация метрики '*'
        // если всё ещё выше центра, увеличьте до 2px или 3px
        mask.style.paddingTop = '2px';
      }
    };

    const render = () => {
      const val = real.value;
      mask.value = field._visible ? val : STAR.repeat(val.length);
      centerMask();
    };

    const toggleVisible = (next) => {
      if (field._visible === next) return;
      field._visible = next;

      wrap.classList.add('_is-switching');

      setTimeout(() => {
        render();
        wrap.classList.toggle('_is-visible', field._visible);
        wrap.classList.remove('_is-switching');
      }, 180);

      if (eye) {
        eye.classList.toggle('_is-visible', field._visible);
        eye.setAttribute(
          'aria-label',
          field._visible ? 'Скрыть пароль' : 'Показать пароль'
        );
      }
    };

    mask.addEventListener('input', () => {
      if (field._visible) {
        real.value = mask.value;
      } else {
        const raw = mask.value;
        const starCount = raw.length;

        if (starCount > real.value.length) {
          const added = raw.split('').filter((ch) => ch !== STAR).join('');
          if (added) real.value = real.value + added;
        } else if (starCount < real.value.length) {
          real.value = real.value.slice(0, starCount);
        }
        render();
      }
      real.dispatchEvent(new Event('input', { bubbles: true }));
    });

    mask.addEventListener('keydown', (e) => {
      if (field._visible) return;
      if (e.key === 'Backspace') {
        requestAnimationFrame(() => {
          const len = mask.value.length;
          real.value = real.value.slice(0, len);
          mask.value = STAR.repeat(len);
          real.dispatchEvent(new Event('input', { bubbles: true }));
        });
      }
    });

    mask.addEventListener('paste', (e) => {
      if (field._visible) return;
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData).getData('text');
      if (!pasted) return;
      real.value = real.value + pasted;
      render();
      real.dispatchEvent(new Event('input', { bubbles: true }));
    });

    if (eye) {
      eye.addEventListener('click', () => toggleVisible(!field._visible));
    }

    field._render = render;
    field._toggleVisible = toggleVisible;
    field._centerMask = centerMask;

    centerMask();
    window.addEventListener('resize', centerMask);
  };

  const resetPasswordField = (field) => {
    const wrap = field.querySelector('.modal-auth__password-wrap') || field;
    const mask = field.querySelector('.modal-auth__password-mask');
    const real = field.querySelector('.modal-auth__password-real');
    const eye = field.querySelector('.modal-auth__eye');

    if (real) real.value = '';
    if (mask) mask.value = '';
    if (eye) {
      eye.classList.remove('_is-visible');
      eye.setAttribute('aria-label', 'Показать пароль');
    }
    wrap.classList.remove('_is-visible', '_is-switching');
    field._visible = false;
    if (field._centerMask) field._centerMask();
  };

  modal
    .querySelectorAll('.modal-auth__field--password')
    .forEach(initPasswordField);

  const state = loadState();

  if (state.tab === 'login' || state.tab === 'register') {
    setActiveTab(state.tab);
  }

  if (state.open === true) {
    openModal();
  }
});