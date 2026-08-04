document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector('nav button[aria-label="Toggle site menu"]');
  const menuPanel = document.querySelector('[data-menu-panel]');
  if (menuButton && menuPanel) {
    const spans = menuButton.querySelectorAll('span');
    const setMenu = (open) => {
      menuButton.setAttribute('aria-expanded', String(open));
      menuPanel.classList.toggle('opacity-0', !open);
      menuPanel.classList.toggle('invisible', !open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (spans[0] && spans[1]) {
        spans[0].style.transform = open ? 'translateY(0) rotate(45deg)' : 'translateY(-0.25rem)';
        spans[1].style.transform = open ? 'translateY(0) rotate(-45deg)' : 'translateY(0.25rem)';
      }
      menuPanel.querySelectorAll('a').forEach((link, index) => {
        link.style.transform = open ? 'translateY(0)' : 'translateY(100%)';
        link.style.opacity = open ? '1' : '';
        link.style.transitionDelay = `${index * 0.05}s`;
      });
    };
    setMenu(false);
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    menuPanel.addEventListener('click', (event) => {
      if (event.target === menuPanel) setMenu(false);
    });
    menuPanel.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('[data-section="faq"] .card.cursor-pointer').forEach((item) => {
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('svg');
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-expanded', 'false');
    const toggle = () => {
      const open = item.getAttribute('aria-expanded') === 'true';
      item.setAttribute('aria-expanded', String(!open));
      if (answer) answer.classList.toggle('hidden', open);
      if (icon) icon.style.transform = open ? '' : 'rotate(45deg)';
    };
    item.addEventListener('click', toggle);
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
  });

  const revealTargets = Array.from(document.querySelectorAll('[style*="opacity: 1"]')).filter((el) => !el.closest('nav'));
  revealTargets.forEach((el) => {
    el.dataset.reveal = 'true';
    el.style.opacity = '0';
    el.style.transform = el.style.transform && el.style.transform !== 'none' ? el.style.transform : 'translateY(24px)';
    el.style.filter = 'blur(8px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease, filter 0.6s ease';
  });
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.filter = 'blur(0px)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => observer.observe(el));
});