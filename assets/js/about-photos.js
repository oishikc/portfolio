{
  const gallery = document.querySelector('.about-photos');

  if (gallery && window.bootstrap?.Carousel) {
    const controls = gallery.querySelector('.about-photo-controls');
    const content = gallery.querySelector('.carousel-inner');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const slider = new bootstrap.Carousel(gallery, { interval: false, pause: false });
    let visible = false;
    let hovering = false;
    let timer;

    function schedule() {
      window.clearTimeout(timer);
      const keyboardFocus = gallery.querySelector(':focus-visible');
      content.setAttribute('aria-live', keyboardFocus || motion.matches ? 'polite' : 'off');
      if (motion.matches || !visible || hovering || keyboardFocus || document.hidden) return;

      timer = window.setTimeout(() => slider.next(), 6500);
    }

    gallery.addEventListener('slide.bs.carousel', () => window.clearTimeout(timer));
    gallery.addEventListener('slid.bs.carousel', schedule);
    gallery.querySelector('.about-photo-previous').addEventListener('click', () => slider.prev());
    gallery.querySelector('.about-photo-next').addEventListener('click', () => slider.next());
    gallery.addEventListener('focusin', schedule);
    gallery.addEventListener('focusout', () => window.requestAnimationFrame(schedule));
    gallery.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      hovering = true;
      schedule();
    });
    gallery.addEventListener('pointerleave', () => {
      hovering = false;
      schedule();
    });
    motion.addEventListener('change', schedule);
    document.addEventListener('visibilitychange', schedule);
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .25;
      schedule();
    }, { threshold: .25 }).observe(gallery);

    controls.hidden = false;
  }
}
