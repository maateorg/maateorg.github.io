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
