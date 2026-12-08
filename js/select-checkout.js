document.addEventListener('DOMContentLoaded', () => {
    
    // Находим все обертки селектов
    const selectWrappers = document.querySelectorAll('.select-wrapper');

    selectWrappers.forEach(wrapper => {
        const select = wrapper.querySelector('select');
        if (!select) return; // Пропускаем, если внутри нет select

        // 1. Открытие (при клике или фокусе)
        select.addEventListener('mousedown', () => {
            wrapper.classList.add('_is-open');
        });
        
        select.addEventListener('focus', () => {
            wrapper.classList.add('_is-open');
        });

        // 2. Закрытие при выборе опции
        select.addEventListener('change', () => {
            wrapper.classList.remove('_is-open');
            select.blur(); // Принудительно снимаем фокус, чтобы стрелка точно вернулась
        });

        // 3. Закрытие при потере фокуса (клик вне селекта)
        select.addEventListener('blur', () => {
            wrapper.classList.remove('_is-open');
        });
    });
});