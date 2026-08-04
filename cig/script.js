document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector('[data-section="navbar"]');
  const offset = () => (nav ? nav.offsetHeight + 24 : 24);

  const smoothLinks = document.querySelectorAll('a[href^="#"], a[href*="index.html#"]');
  smoothLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href) return;
      const hash = href.includes("#") ? href.slice(href.indexOf("#")) : "";
      if (!hash || hash === "#") return;
      const samePage = href.startsWith("#") || href.startsWith(window.location.pathname.split('/').pop() + "#") || href.startsWith("index.html#");
      if (!samePage && window.location.pathname.endsWith("index.html") === false) return;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - offset();
      window.history.replaceState(null, "", hash);
      window.scrollTo({ top, behavior: "smooth" });
      closeMobileNav();
    });
  });

  const revealTargets = document.querySelectorAll('[data-section="features"] .card, [data-section="product"] .group, [data-section="testimonials"] .card, [data-section="metrics"] .card, [data-section="contact"] .card');
  revealTargets.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
  }

  document.querySelectorAll('[data-faq-item]').forEach((item, index) => {
    const trigger = item.querySelector('[data-faq-trigger]');
    const panel = item.querySelector('[data-faq-panel]');
    const icon = item.querySelector('svg');
    if (!trigger || !panel) return;
    panel.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', `faq-panel-${index}`);
    panel.id = `faq-panel-${index}`;
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
      panel.style.gridTemplateRows = expanded ? '0fr' : '1fr';
      if (icon) icon.style.transform = expanded ? 'rotate(0deg)' : 'rotate(45deg)';
    });
  });

  const sliders = document.querySelectorAll('[data-section="features"], [data-section="testimonials"]');
  sliders.forEach((section) => {
    const track = section.querySelector('.flex.w-full, .flex.gap-4.items-stretch');
    const viewport = track?.parentElement;
    const buttons = section.querySelectorAll('button[aria-label*="slide"], button[aria-label^="Previous"], button[aria-label^="Next"]');
    if (!track || !viewport || buttons.length < 2) return;
    const step = () => Math.max(viewport.clientWidth * 0.8, 320);
    buttons[0].addEventListener('click', () => viewport.scrollBy({ left: -step(), behavior: 'smooth' }));
    buttons[1].addEventListener('click', () => viewport.scrollBy({ left: step(), behavior: 'smooth' }));
  });

  const menuToggle = document.querySelector('[data-mobile-menu-toggle]');
  const mobileNav = document.querySelector('#mobile-nav');
  function closeMobileNav() {
    if (!menuToggle || !mobileNav) return;
    mobileNav.classList.add('hidden');
    mobileNav.classList.remove('flex');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('hidden', expanded);
      mobileNav.classList.toggle('flex', !expanded);
    });
  }

  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => {
        const top = target.getBoundingClientRect().top + window.scrollY - offset();
        window.scrollTo({ top, behavior: 'smooth' });
      }, 100);
    }
  }
});
