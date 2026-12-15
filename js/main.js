$(document).ready(function () {
    //оновлений код для бургер-меню
    $('.menu-toggle').on('click', function () {
        const $menu = $('.main-menu');
        $menu.toggleClass('show');
        $(this).attr('aria-expanded', $menu.hasClass('show') ? 'true' : 'false');
    });

    $('.main-menu .menu-link').on('click', function () {
        if ($(window).width() < 1200) {
            $('.main-menu').removeClass('show');
            $('.menu-toggle').attr('aria-expanded', 'false');
        }
    });

    //перемикання мов
    function setActiveLang(lang) {
        $('.lang-link').removeClass('is-active');
        $('.lang-link[data-lang="' + lang + '"]').addClass('is-active');
        $('.lang').attr('data-active', lang);
    }

    $('.lang-link').on('click', function (e) {
        e.preventDefault();
        const lang = $(this).data('lang');
        setActiveLang(lang);
        try {localStorage.setItem('site-lang', lang);} catch (err) {}
    });

    let savedLang = 'ua';
    try {savedLang = localStorage.getItem('site-lang') || 'ua';} catch (err) {}
    setActiveLang(savedLang);


    //Slick карусель новин
    const $slickElement = $('#news .news-cards');

    $slickElement.not('.slick-initialized').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: true,
        speed: 500,
        dots: true,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 3000,
        centerMode: true,
        centerPadding: '0',
        variableWidth: false,
        fade: false,
        cssEase: 'ease-in-out',
        prevArrow: "<button type='button' class='slick-prev pull-left' aria-label='Previous arrow'><i class='fa fa-angle-left'></i></button>",
        nextArrow: "<button type='button' class='slick-next pull-right' aria-label='Next arrow'><i class='fa fa-angle-right'></i></button>",
        responsive: [
            {
                breakpoint: 1200,
                settings: { slidesToShow: 4 }
            },
            {
                breakpoint: 992,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 576,
                settings: { slidesToShow: 1 }
            }
        ]
    });
});