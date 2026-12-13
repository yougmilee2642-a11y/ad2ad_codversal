const operatorGallery = document.querySelector(".operator-gallery");

if (operatorGallery) {
  const gallerySlides = operatorGallery.querySelector(".operator-gallery-slides");
  const slides = [...gallerySlides.querySelectorAll("img")];
  const previous = operatorGallery.querySelector(".operator-gallery-prev");
  const next = operatorGallery.querySelector(".operator-gallery-next");
  const status = operatorGallery.querySelector(".operator-gallery-status");
  let current = 0;
  let swipeStart;

  function showSlide(index) {
    if (index < 0 || index >= slides.length || index === current) return;

    const focused = document.activeElement;
    slides[current].hidden = true;
    current = index;
    slides[current].hidden = false;
    previous.hidden = current === 0;
    next.hidden = current === slides.length - 1;
    status.textContent = `${slides[current].alt}. Скриншот ${current + 1} из ${slides.length}.`;

    if (focused === previous && previous.hidden) next.focus({ preventScroll: true });
    if (focused === next && next.hidden) previous.focus({ preventScroll: true });
  }

  next.hidden = slides.length < 2;
  previous.addEventListener("click", () => showSlide(current - 1));
  next.addEventListener("click", () => showSlide(current + 1));

  operatorGallery.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    showSlide(current + (event.key === "ArrowRight" ? 1 : -1));
  });

  gallerySlides.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    gallerySlides.setPointerCapture(event.pointerId);
  });

  gallerySlides.addEventListener("pointerup", event => {
    if (swipeStart?.id !== event.pointerId) return;
    const distanceX = event.clientX - swipeStart.x;
    const distanceY = event.clientY - swipeStart.y;

    if (Math.abs(distanceX) >= 48 && Math.abs(distanceX) > Math.abs(distanceY)) {
      showSlide(current + (distanceX < 0 ? 1 : -1));
    }
  });

  gallerySlides.addEventListener("lostpointercapture", event => {
    if (swipeStart?.id === event.pointerId) swipeStart = undefined;
  });
}
