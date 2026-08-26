// Task 2: Responsive Navigation Bar Logic
document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('mainHeader');
  const hamburger = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const dropdownTriggers = document.querySelectorAll('.has-dropdown');
  let clickNavigating = false;

  const themeBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  const themeText = document.getElementById('themeText');

  function updateThemeUI(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon) themeIcon.innerHTML = theme === 'light' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>' : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    if (themeText) themeText.textContent = theme === 'light' ? 'Light' : 'Dark';
  }

  // Check saved theme or parent frame theme
  const savedTheme = localStorage.getItem('site_theme') || document.documentElement.getAttribute('data-theme') || 'dark';
  updateThemeUI(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      updateThemeUI(next);
      localStorage.setItem('site_theme', next);
    });
  }

  // Listen for theme changes from parent hub
  window.addEventListener('message', (e) => {
    if (e.data && e.data.theme) {
      updateThemeUI(e.data.theme);
    }
  });

  // 1. Mobile Menu Toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
    const isOpen = navMenu.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Set active link by href
  function setActiveByHref(href) {
    navLinks.forEach(l => {
      if (l.getAttribute('href') === href) {
        l.classList.add('active');
      } else {
        l.classList.remove('active');
      }
    });
  }

  // Nav link click handlers
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      const targetSection = document.querySelector(href);

      clickNavigating = true;
      setActiveByHref(href);

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      setTimeout(() => { clickNavigating = false; }, 1000);

      if (window.innerWidth <= 900) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      }
    });
  });

  // Dropdown item clicks set parent nav link as active
  document.querySelectorAll('.dropdown-item a').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const href = item.getAttribute('href');
      const targetSection = document.querySelector(href);

      clickNavigating = true;
      setActiveByHref(href);

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      setTimeout(() => { clickNavigating = false; }, 1000);

      if (window.innerWidth <= 900) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      }
    });
  });

  // Mobile Accordion Dropdown Toggle
  dropdownTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        trigger.classList.toggle('open');
      }
    });
  });

  // 2. Scroll Detection for Sticky Elevation
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. Active Section Highlight using IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  const observerOptions = {
    root: null,
    rootMargin: '-10% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    if (clickNavigating) return;
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        setActiveByHref(`#${id}`);
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
});
