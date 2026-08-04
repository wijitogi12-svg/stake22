const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('DOMContentLoaded', () => {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  const revealSections = document.querySelectorAll('[aria-label="Features image bento section"] .group, [aria-label="Features section"] .group, [aria-label="Features section"] > div > div[style*="opacity: 1"]');
  revealSections.forEach((item, index) => {
    item.dataset.reveal = 'pending';
    item.style.opacity = '0';
    item.style.transform = 'translateY(24px)';
    item.style.transition = `opacity 0.6s ease ${index * 0.06}s, transform 0.6s ease ${index * 0.06}s`;
  });

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealSections.forEach((item) => observer.observe(item));
  } else {
    revealSections.forEach((item) => {
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    });
  }

  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const toggle = item.querySelector('.faq-toggle');
    const panel = item.querySelector('.faq-panel');
    const icon = item.querySelector('svg');
    if (!toggle || !panel) return;
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('hidden', expanded);
      if (icon) {
        icon.style.transform = expanded ? 'rotate(0deg)' : 'rotate(45deg)';
      }
    });
  });

  const menuButton = document.querySelector('[data-menu-toggle], .menu-toggle, .mobile-menu-button, button[aria-controls="mobile-nav"]');
  const menu = document.querySelector('[data-mobile-nav], #mobile-nav, .mobile-nav');
  if (menuButton && menu) {
    menu.classList.add('hidden');
    menuButton.addEventListener('click', () => {
      const isOpen = !menu.classList.contains('hidden');
      menu.classList.toggle('hidden', isOpen);
      menuButton.setAttribute('aria-expanded', String(!isOpen));
    });
  }
});
