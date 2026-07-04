const html = document.documentElement;

function applyInitialTheme() {
  const stored = localStorage.getItem('theme');

  // Par défaut : mode light propre.
  // Le dark ne s’active que si l’utilisateur l’a choisi.
  if (stored === 'dark') {
    html.classList.add('dark');
  } else {
    html.classList.remove('dark');
  }
}

function setThemeColorOverride(hex) {
  let meta = document.getElementById('theme-color-override');

  if (!meta) {
    meta = document.createElement('meta');
    meta.id = 'theme-color-override';
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }

  meta.setAttribute('content', hex);
}

function refreshThemeUI() {
  const isDark = html.classList.contains('dark');
  const btn = document.getElementById('themeBtn');
  const icon = document.getElementById('themeIcon');

  if (icon) {
    icon.textContent = isDark ? '☀' : '☾';
  }

  if (btn) {
    btn.setAttribute('aria-pressed', String(isDark));
  }

  setThemeColorOverride(isDark ? '#0b1120' : '#f7f1e8');
}

function initThemeButton() {
  const btn = document.getElementById('themeBtn');

  if (!btn || btn.dataset.ready === 'true') return;

  btn.dataset.ready = 'true';

  btn.addEventListener('click', () => {
    const isDark = html.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    refreshThemeUI();
  });

  refreshThemeUI();
}

function initMobileMenu() {
  const navBtn = document.getElementById('navBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (!navBtn || !mobileNav || navBtn.dataset.ready === 'true') return;

  navBtn.dataset.ready = 'true';

  navBtn.addEventListener('click', () => {
    const isHidden = mobileNav.classList.toggle('hidden');
    navBtn.setAttribute('aria-expanded', String(!isHidden));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.add('hidden');
      navBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

function initYear() {
  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

function initContactForm() {
  const contactForm = document.getElementById('contactForm');

  if (!contactForm || contactForm.dataset.ready === 'true') return;

  contactForm.dataset.ready = 'true';

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const form = new FormData(contactForm);
    const nom = form.get('nom') || '';
    const email = form.get('email') || '';
    const message = form.get('message') || '';

    const subject = encodeURIComponent(`Portfolio — Message de ${nom}`);
    const body = encodeURIComponent(
      `Nom : ${nom}\nEmail : ${email}\n\nMessage :\n${message}`
    );

    window.location.href = `mailto:mwilambweesther532@gmail.com?subject=${subject}&body=${body}`;
  });
}

function initSite() {
  initThemeButton();
  initMobileMenu();
  initYear();
  initContactForm();
}

applyInitialTheme();

document.addEventListener('DOMContentLoaded', initSite);
document.addEventListener('site:components-loaded', initSite);