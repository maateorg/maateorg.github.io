/** Theme toggle, solid nav after the hero, hero fade on scroll and reveal-on-scroll. */

export function initTheme(button: HTMLButtonElement, labels: { light: string; dark: string }) {
  const root = document.documentElement;
  const render = () => {
    // The button names the theme you switch to.
    button.textContent = root.dataset.theme === 'light' ? labels.dark : labels.light;
  };
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {}
    render();
  });
  render();
}

export function initScroll(nav: HTMLElement, hero: HTMLElement, intro: HTMLElement, canvas: HTMLElement) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const onScroll = () => {
    const y = scrollY;
    const h = hero.clientHeight;
    nav.toggleAttribute('data-solid', y > h - 80);
    if (still) return;
    const k = Math.min(1, y / (h * 0.7));
    intro.style.opacity = String(1 - k);
    intro.style.transform = `translateY(${y * 0.3}px)`;
    canvas.style.opacity = String(1 - k * 0.6);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

export function initReveal() {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

/** "Read more" dialogs: open from the card, play the video while open, close on backdrop click. */
export function initDialogs() {
  document.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((button) => {
    const dialog = document.getElementById(button.dataset.open!) as HTMLDialogElement;
    const video = dialog.querySelector('video');
    // The tours were recorded at a calm pace; default rate survives the lazy load of preload="none".
    if (video) video.defaultPlaybackRate = video.playbackRate = 1.25;
    button.addEventListener('click', () => {
      dialog.showModal();
      if (video && !matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
    });
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => video?.pause());
  });
}

/**
 * Keeps the reading position when switching language. Texts differ in length, so it stores the
 * section at the top of the screen and how far into it you are, not a pixel offset.
 * The other page restores it with an inline script in Portfolio.astro, before its first paint.
 */
export function initLangSwitch(link: HTMLAnchorElement) {
  const key = 'lang-scroll';
  link.addEventListener('click', () => {
    const blocks = [...document.querySelectorAll<HTMLElement>('header[id], section[id], footer[id]')];
    const current = blocks.filter((el) => el.getBoundingClientRect().top <= 0).pop();
    if (!current) return;
    const box = current.getBoundingClientRect();
    sessionStorage.setItem(key, JSON.stringify([current.id, -box.top / box.height]));
  });

}
