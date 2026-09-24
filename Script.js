// Vansh Sharma - Portfolio script

document.addEventListener('DOMContentLoaded', function () {
  const root = document.documentElement;

  // ---------- theme toggle ----------
  const themeBtn = document.getElementById('themeToggle');

  themeBtn.addEventListener('click', function () {
    const newTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

    function changeTheme() {
      root.setAttribute('data-theme', newTheme);
    }

    // fade between themes if the browser supports it
    if (document.startViewTransition) {
      document.startViewTransition(changeTheme);
    } else {
      changeTheme();
    }

    try {
      localStorage.setItem('theme', newTheme);
    } catch (e) {
      // storage can be blocked, the theme still changes
    }
  });

  // ---------- mobile menu ----------
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');

  function closeMenu() {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  menuBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // close the menu after clicking a link, clicking outside, or pressing Escape
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  // ---------- highlight the nav link of the section on screen ----------
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  // ---------- mouse light on tiles and project cards ----------
  document.querySelectorAll('.tile, .project').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - box.left) + 'px');
      card.style.setProperty('--my', (e.clientY - box.top) + 'px');
    });
  });

  // ---------- count-up numbers ----------
  // the final number is already written in the HTML, this only animates it
  const counters = document.querySelectorAll('[data-count]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function countUp(el) {
    const end = parseFloat(el.dataset.count);
    const decimals = Number(el.dataset.dec) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // slows down at the end
      el.textContent = (end * eased).toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && !reduceMotion) {
    const counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        counterObserver.unobserve(entry.target);
        countUp(entry.target);
      });
    }, { threshold: 0.6 });

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  // ---------- contact form ----------
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = document.getElementById('submitBtn');
  const statusText = document.getElementById('formStatus');

  const nameInput = document.getElementById('nameInput');
  const emailInput = document.getElementById('emailInput');
  const messageInput = document.getElementById('messageInput');

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // show or clear the error under a field
  function setError(input, message) {
    const errorBox = document.getElementById(input.id.replace('Input', 'Error'));
    input.classList.toggle('invalid', message !== '');
    errorBox.textContent = message;
  }

  function setStatus(message, type) {
    statusText.textContent = message;
    statusText.className = type ? 'status ' + type : 'status';
  }

  // remove the error as soon as the user starts typing again
  [nameInput, emailInput, messageInput].forEach(function (input) {
    input.addEventListener('input', function () {
      setError(input, '');
    });
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    setStatus('', '');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    let valid = true;

    if (name === '') {
      setError(nameInput, 'Please enter your name.');
      valid = false;
    }

    if (email === '') {
      setError(emailInput, 'Please enter your email.');
      valid = false;
    } else if (!isValidEmail(email)) {
      setError(emailInput, 'Please enter a valid email address.');
      valid = false;
    }

    if (message === '') {
      setError(messageInput, 'Please write a message.');
      valid = false;
    }

    if (!valid) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        form.reset();
        setStatus("Thanks, your message was sent. I'll reply soon.", 'ok');
      } else {
        setStatus('Something went wrong. Please try again or email me directly.', 'fail');
      }
    } catch (error) {
      setStatus('Network error. Check your connection and try again.', 'fail');
    }

    submitBtn.disabled = false;
    submitBtn.textContent = 'Send message';
  });
});