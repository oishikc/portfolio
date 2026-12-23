{
  const gallery = document.querySelector('.about-photos');

  if (gallery && window.bootstrap?.Carousel) {
    const slides = gallery.querySelectorAll('.carousel-item');
    const controls = gallery.querySelector('.about-photo-controls');
    const toggle = gallery.querySelector('.about-photo-toggle');
    const count = gallery.querySelector('.about-photo-count');
    const content = gallery.querySelector('.carousel-inner');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const slider = new bootstrap.Carousel(gallery, { interval: false, pause: false });
    let playing = !motion.matches;
    let visible = false;
    let hovering = false;
    let automatic = false;
    let timer;

    function schedule() {
      window.clearTimeout(timer);
      if (!playing || !visible || hovering || document.hidden) return;

      timer = window.setTimeout(() => {
        automatic = true;
        slider.next();
        automatic = false;
      }, 6500);
    }

    function setPlaying(value) {
      playing = value;
      toggle.textContent = value ? 'Pause' : 'Play';
      toggle.setAttribute('aria-label', value ? 'Pause photo rotation' : 'Play photo rotation');
      content.setAttribute('aria-live', value ? 'off' : 'polite');
      schedule();
    }

    gallery.addEventListener('slide.bs.carousel', () => {
      if (!automatic) setPlaying(false);
    });
    gallery.addEventListener('slid.bs.carousel', (event) => {
      count.textContent = (event.to + 1) + ' / ' + slides.length;
      schedule();
    });
    gallery.querySelector('.about-photo-previous').addEventListener('click', () => slider.prev());
    gallery.querySelector('.about-photo-next').addEventListener('click', () => slider.next());
    toggle.addEventListener('click', () => setPlaying(!playing));

    gallery.addEventListener('focusin', (event) => {
      if (!gallery.contains(event.relatedTarget) && event.target.matches(':focus-visible')) {
        setPlaying(false);
      }
    });
    gallery.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      hovering = true;
      schedule();
    });
    gallery.addEventListener('pointerleave', () => {
      hovering = false;
      schedule();
    });
    motion.addEventListener('change', (event) => {
      if (event.matches) setPlaying(false);
    });
    document.addEventListener('visibilitychange', schedule);
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .25;
      schedule();
    }, { threshold: .25 }).observe(gallery);

    setPlaying(playing);
    controls.hidden = false;
  }
}
