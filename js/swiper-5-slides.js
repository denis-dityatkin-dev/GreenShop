document.addEventListener('DOMContentLoaded', function() {
    const relatedSwiper = new Swiper('.releted__slider', {
        slidesPerView: 5,
        slidesPerGroup: 2,
        spaceBetween: 30,
        loop: false,
        pagination: {
            el: '.releted__bullets',
            clickable: true,
        },
        breakpoints: {
            320: { slidesPerView: 1, slidesPerGroup: 1, spaceBetween: 20 },
            479: { slidesPerView: 3, slidesPerGroup: 1, spaceBetween: 20 },
            768: { slidesPerView: 4, slidesPerGroup: 2, spaceBetween: 30 },
            1024: { slidesPerView: 5, slidesPerGroup: 2, spaceBetween: 30 }
        },
        on: {
            init(swiper) {
                goToMiddleBullet(swiper);
            },
            breakpoint(swiper) {
                goToMiddleBullet(swiper);
            }
        }
    });

    function goToMiddleBullet(swiper) {
        const total = swiper.pagination.bullets.length;
        if (!total) return;
        const middleIndex = Math.floor((total - 1) / 2);
        // Переход к слайду, соответствующему среднему буллету
        swiper.slideTo(middleIndex * swiper.params.slidesPerGroup, 0);
    }
});