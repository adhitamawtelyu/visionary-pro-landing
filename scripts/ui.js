
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('mobileMenu');
  const backdrop = menu?.querySelector('.mobile-menu__backdrop');
  const links = menu ? menu.querySelectorAll('a') : [];

  const closeMenu = () => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    body.classList.remove('menu-open');
  };

  const openMenu = () => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', 'true');
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    body.classList.add('menu-open');
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) closeMenu(); else openMenu();
    });

    backdrop?.addEventListener('click', closeMenu);
    links.forEach(link => link.addEventListener('click', closeMenu));

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const faq = document.querySelector('[data-faq]');
  if (faq) {
    const items = Array.from(faq.querySelectorAll('.faq-item'));

    const collapse = (item) => {
      const button = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      item.classList.remove('is-open');
      button?.setAttribute('aria-expanded', 'false');
      if (answer) {
        answer.style.maxHeight = '0px';
        answer.hidden = true;
      }
    };

    const expand = (item) => {
      const button = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      item.classList.add('is-open');
      button?.setAttribute('aria-expanded', 'true');
      if (answer) {
        answer.hidden = false;
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    };

    items.forEach(item => {
      const button = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!button || !answer) return;
      answer.style.maxHeight = '0px';
      answer.hidden = true;
      button.addEventListener('click', () => {
        const open = item.classList.contains('is-open');
        items.forEach(collapse);
        if (!open) expand(item);
      });
    });

    window.addEventListener('resize', () => {
      items.forEach(item => {
        if (!item.classList.contains('is-open')) return;
        const answer = item.querySelector('.faq-answer');
        if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
      });
    });
  }
});
