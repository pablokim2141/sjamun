/* Theme preference handling */
(function () {
  const themePreferenceKey = 'site-theme';
  const root = document.documentElement;
  const saved = localStorage.getItem(themePreferenceKey);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem(themePreferenceKey, next);
    });
  }
})();

/* Mobile navigation */
(function () {
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('primaryNav');
  if (!navToggle || !nav) return;

  const setExpanded = (expanded) => {
    navToggle.setAttribute('aria-expanded', String(expanded));
    nav.classList.toggle('open', expanded);
  };

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    setExpanded(!expanded);
  });

  // Close on link click (mobile)
  nav.addEventListener('click', (e) => {
    const target = e.target;
    if (target && target.tagName === 'A') setExpanded(false);
  });
})();

/* Year */
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

/* Contact form basic validation + demo submit */
(function () {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  const showError = (id, message) => {
    const out = form.querySelector(`small.error[data-for="${id}"]`);
    if (out) out.textContent = message || '';
  };

  const validate = () => {
    let ok = true;
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    if (!name.value.trim()) { showError('name', 'Please enter your name'); ok = false; } else showError('name', '');
    if (!email.validity.valid) { showError('email', 'Enter a valid email'); ok = false; } else showError('email', '');
    if (!message.value.trim()) { showError('message', 'Please enter a message'); ok = false; } else showError('message', '');

    return ok;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;

    status.textContent = 'Sending…';
    setTimeout(() => {
      status.textContent = 'Thanks! Your message has been sent.';
      showToast('Message sent ✅');
      form.reset();
    }, 700);
  });
})();

/* Simple toast */
function showToast(text) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}
