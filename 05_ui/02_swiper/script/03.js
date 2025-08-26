const swiper = new Swiper('.swiper', {
    slidesPerView: 1,
    spaceBetween: 10,
    breakpoints: {
        /* min-width: 640 < screen(모니터크기가 640 이상일때) */
        640: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        // 639-768
        768: {
            slidesPerView: 3,
            spaceBetween: 30,
        },

        1024: {
            slidesPerView: 3,
            spaceBetween: 40,

        },
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    }
});

