/* Site scripts */
const CONTACTS = {
  telegram: 'https://t.me/r1mans',
  whatsapp: 'https://wa.me/79937661598',
  name: 'CalKit',
  city: 'Online'
};

function applyContacts() {
  if (CONTACTS.telegram) {
    document.querySelectorAll('[data-telegram]').forEach(function (el) {
      el.setAttribute('href', CONTACTS.telegram);
    });
  }
  if (CONTACTS.whatsapp) {
    document.querySelectorAll('[data-whatsapp]').forEach(function (el) {
      el.setAttribute('href', CONTACTS.whatsapp);
    });
  }
  if (CONTACTS.name) {
    document.querySelectorAll('[data-name]').forEach(function (el) {
      el.textContent = CONTACTS.name;
    });
  }
  if (CONTACTS.city) {
    document.querySelectorAll('[data-city]').forEach(function (el) {
      el.textContent = CONTACTS.city;
    });
  }
}

function initSmoothScroll() {
  document.querySelectorAll('.js-scroll').forEach(function (link) {
    link.addEventListener('click', function (event) {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
}

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { observer.observe(el); });
}

document.addEventListener('DOMContentLoaded', function () {
  applyContacts();
  initSmoothScroll();
  initReveal();
});
