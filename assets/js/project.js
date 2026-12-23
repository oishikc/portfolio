const sectionNav = document.querySelector('.project-jump');
const sections = document.querySelectorAll('.project-body h2[id]');

if (sectionNav && sections.length > 1) {
  const list = sectionNav.querySelector('ul');

  for (const heading of sections) {
    const link = document.createElement('a');
    const item = document.createElement('li');

    link.href = '#' + encodeURIComponent(heading.id);
    link.textContent = heading.textContent.trim();
    heading.tabIndex = -1;
    item.append(link);
    list.append(item);
  }

  sectionNav.hidden = false;

  // Restore the fragment position if the newly visible index moved the heading.
  const linkedHeading = [...sections].find((heading) => '#' + encodeURIComponent(heading.id) === location.hash);
  linkedHeading?.scrollIntoView();
}

const viewer = document.querySelector('#project-image-viewer');

if (viewer && typeof viewer.showModal === 'function') {
  const fullImage = viewer.querySelector('img');
  const original = viewer.querySelector('.image-original');
  const caption = viewer.querySelector('figcaption');
  const imageSelector = '.project-cover img, .project-body figure img, .project-body p > img:only-child';
  let opener;

  for (const image of document.querySelectorAll(imageSelector)) {
    // Keep the camera photo’s on-page annotations attached to the image.
    if (image.closest('.position-relative')) continue;

    let trigger = image.closest('a');
    if (trigger && !/\.(?:png|jpe?g|webp|avif|gif|svg)$/i.test(new URL(trigger.href).pathname)) continue;

    if (!trigger) {
      trigger = document.createElement('a');
      trigger.href = image.src;
      image.before(trigger);
      trigger.append(image);
    }

    trigger.classList.add('figure-media-link');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-label', image.alt ? 'Enlarge image: ' + image.alt : 'Enlarge project image');

    trigger.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      opener = trigger;
      fullImage.alt = image.alt;
      fullImage.src = trigger.href;
      original.href = trigger.href;
      caption.textContent = image.closest('figure')?.querySelector('figcaption')?.textContent.trim() || '';
      viewer.showModal();
    });
  }

  viewer.addEventListener('click', (event) => {
    if (event.target !== viewer) return;

    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      viewer.close();
    }
  });

  viewer.addEventListener('close', () => {
    fullImage.removeAttribute('src');
    opener?.focus();
  });
}
