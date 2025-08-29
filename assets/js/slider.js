const swiper = new Swiper(".exporSlider", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: {
      rotate: 65,
      stretch: 0,
      depth: 100,
      modifier: 1,
       slideShadows: false,
    },
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    speed: 1000, // transition speed in ms (1s here)
  });
  