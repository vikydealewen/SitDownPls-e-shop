window.addEventListener('DOMContentLoaded', () => {
  const resizableSwiper = (breakpoint, swiperClass, swiperSettings) => {
    let swiper;

    breakpoint = window.matchMedia(breakpoint);

    const enableSwiper = function(className, settings) {
      swiper = new Swiper(className, settings);
    }

    const checker = function() {
      if (breakpoint.matches) {
        return enableSwiper(swiperClass, swiperSettings);
      } else {
        if (swiper !== undefined) {
          swiper.destroy(true, true);
        }
        return;
      }
    };

    breakpoint.addEventListener('change', checker);
    checker();
  }

  //swiper для секции offer
  resizableSwiper (
    '(min-width: 1023px)',
    '.offers__swiper',
    {
      spaceBetween: 32,
      slidesPerGroup: 3,
      slidesPerView: 3,
      navigation: {
        nextEl: '.offers__btn-next',
        prevEl: '.offers__btn-prev',
      },
    }
  );

  resizableSwiper(
    '(max-width: 1024px)',
    '.offers__swiper',
    {
      spaceBetween: 32,
      slidesPerGroup: 2,
      slidesPerView: 2,
      navigation: {
        nextEl: '.offers__btn-next',
        prevEl: '.offers__btn-prev',
      },
    }
  );

  resizableSwiper(
    '(max-width: 700px)',
    '.offers__swiper',
    {
      spaceBetween: 16,
      slidesPerGroup: 1,
      slidesPerView: 1,
      navigation: {
        nextEl: '.offers__btn-next',
        prevEl: '.offers__btn-prev',
      },
    }
  );

  //swiper для секции catalog

  resizableSwiper (
    '(min-width: 1023px)',
    '.catalog__swiper',
    {
      spaceBetween: 32,
      slidesPerGroup: 3,
      slidesPerView: 3,
      autoHeight: false,
      grid: {
        fill: 'row',
        rows: 3
      },
      pagination: {
        el: ".catalog__pagination",
        clickable: true,
        renderBullet: function (index, className) {
          return '<span class="' + className + '">' + (index + 1) + "</span>";
        },
      },
    }
  );

  resizableSwiper (
    '(max-width: 1024px)',
    '.catalog__swiper',
    {
      spaceBetween: 32,
      slidesPerGroup: 3,
      slidesPerView: 3,
      autoHeight: false,
      grid: {
        fill: 'row',
        rows: 3
      },
      pagination: {
        el: ".catalog__pagination",
        clickable: true,
        renderBullet: function (index, className) {
          return '<span class="' + className + '">' + (index + 1) + "</span>";
        },
      },
    }
  );

  resizableSwiper (
    '(max-width: 992px)',
    '.catalog__swiper',
    {
      spaceBetween: 32,
      slidesPerView: 2,
      slidesPerGroup: 2,
      grid: {
        fill: 'row',
        rows: 3
      },
      pagination: {
        el: ".catalog__pagination",
        clickable: true,
        renderBullet: function (index, className) {
          return '<span class="' + className + '">' + (index + 1) + "</span>";
        },
      },
    }
  );

  resizableSwiper (
    '(max-width: 576px)',
    '.catalog__swiper',
    {
      spaceBetween: 16,
      slidesPerView: 2,
      slidesPerGroup: 2,
      grid: {
        fill: 'row',
        rows: 3
      },
      pagination: {
        el: ".catalog__pagination",
        clickable: true,
        renderBullet: function (index, className) {
          return '<span class="' + className + '">' + (index + 1) + "</span>";
        },
      },
    }
  );
});
