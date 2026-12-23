{
  const gallery = document.querySelector('.about-photos');

  if (gallery && window.bootstrap?.Carousel) {
    const controls = gallery.querySelector('.about-photo-controls');
    const content = gallery.querySelector('.carousel-inner');
    const slider = new bootstrap.Carousel(gallery, { interval: false, pause: false });
    let visible = false;
    let timer;

    function schedule() {
      window.clearTimeout(timer);
      const keyboardFocus = gallery.querySelector(':focus-visible');
      content.setAttribute('aria-live', keyboardFocus ? 'polite' : 'off');
      if (!visible || keyboardFocus || document.hidden) return;

      timer = window.setTimeout(() => slider.next(), 5000);
    }

    gallery.addEventListener('slide.bs.carousel', () => window.clearTimeout(timer));
    gallery.addEventListener('slid.bs.carousel', schedule);
    gallery.querySelector('.about-photo-previous').addEventListener('click', () => slider.prev());
    gallery.querySelector('.about-photo-next').addEventListener('click', () => slider.next());
    gallery.addEventListener('focusin', schedule);
    gallery.addEventListener('focusout', () => window.requestAnimationFrame(schedule));
    document.addEventListener('visibilitychange', schedule);
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .15;
      if (visible) {
        content.querySelectorAll('img[loading="lazy"]').forEach((image) => { image.loading = 'eager'; });
      }
      schedule();
    }, { threshold: .15 }).observe(gallery);

    controls.hidden = false;
  }
}
