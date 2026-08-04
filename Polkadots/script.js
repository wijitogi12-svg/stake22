document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('nav[data-section="navbar"]');
  const menuToggle = document.querySelector('.relative.flex.items-center.justify-center.size-9.rounded.cursor-pointer.primary-button');
  const menuPanel = nav ? nav.querySelector('.fixed.inset-0.flex.flex-col.items-center.justify-center.bg-foreground') : null;
  const menuLinks = menuPanel ? Array.from(menuPanel.querySelectorAll('a')) : [];
  let menuOpen = false;

  const setMenuState = (open) => {
    if (!menuPanel || !menuToggle) return;
    menuOpen = open;
    menuPanel.style.clipPath = open
      ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
      : 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)';
    menuLinks.forEach((link, index) => {
      link.style.transform = open ? 'translateY(0)' : 'translateY(100%)';
      link.style.transitionDelay = `${open ? 0.05 * index : 0}s`;
    });
    const spans = menuToggle.querySelectorAll('span');
    if (spans.length >= 2) {
      spans[0].style.transform = open ? 'translateY(0) rotate(45deg)' : 'translateY(-0.25rem) rotate(0deg)';
      spans[1].style.transform = open ? 'translateY(0) rotate(-45deg)' : 'translateY(0.25rem) rotate(0deg)';
    }
    menuToggle.setAttribute('aria-expanded', String(open));
  };

  if (menuToggle) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.addEventListener('click', () => setMenuState(!menuOpen));
    menuToggle.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setMenuState(!menuOpen);
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (menuOpen) setMenuState(false);
    });
  });

  menuLinks.forEach((link) => link.addEventListener('click', () => setMenuState(false)));

  const revealTargets = Array.from(document.querySelectorAll('[data-reveal], #markets .group, #features .card, #testimonials > section *, #faq .card > div > div, #contact .card'))
    .filter((el, index, arr) => el instanceof HTMLElement && arr.indexOf(el) === index);
  revealTargets.forEach((el) => {
    if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  const faqItems = Array.from(document.querySelectorAll('#faq .cursor-pointer.select-none'));
  faqItems.forEach((item) => {
    const titleRow = item.querySelector('.flex.items-center.justify-between');
    const question = item.querySelector('h3');
    const icon = item.querySelector('svg');
    const answer = document.createElement('div');
    answer.className = 'faq-answer pt-3 text-base leading-relaxed opacity-75';
    const answerCopy = {
      'What is staking?': 'Staking is the process of committing eligible tokens to help secure a proof-of-stake network while remaining aligned with its governance and validator incentives.',
      'Are yields guaranteed?': 'No. Reward rates can change with network participation, validator performance, product structure, and market conditions, so outcomes should never be treated as fixed.',
      'How to stay updated?': 'Follow our daily briefings, market pages, and newsroom articles to monitor upgrades, validator shifts, and policy developments across staking ecosystems.',
      'Are ETPs secure?': 'Exchange-traded and packaged staking products can improve access, but they add issuer, custody, and disclosure considerations that should be reviewed carefully.',
      'Where to trade?': 'Always compare regulated venues, liquidity depth, and custody options before trading or delegating. Venue quality matters as much as quoted price.',
      'Who reports news?': 'Our editorial, market, and policy desks collaborate on coverage so readers get context on both technical and market-facing developments.'
    };
    answer.textContent = answerCopy[question ? question.textContent.trim() : ''] || 'More detail will be published soon.';
    answer.hidden = true;
    item.appendChild(answer);
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-expanded', 'false');
    const toggle = () => {
      const open = item.getAttribute('aria-expanded') === 'true';
      item.setAttribute('aria-expanded', String(!open));
      answer.hidden = open;
      if (icon) icon.style.transform = open ? 'rotate(0deg)' : 'rotate(45deg)';
    };
    item.addEventListener('click', toggle);
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
    if (titleRow) titleRow.setAttribute('aria-controls', question ? question.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'faq-answer');
  });
});
