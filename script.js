function showPage(pageId) {

  const allPages = document.querySelectorAll('.page');
  allPages.forEach(function(page) {
    page.classList.remove('active');
  });

  const targetPage = document.getElementById('page-' + pageId);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  const allNavLinks = document.querySelectorAll('.nav-links a');
  allNavLinks.forEach(function(link) {
    link.classList.remove('active');
  });

  const activeLink = document.getElementById('nav-' + pageId);
  if (activeLink) {
    activeLink.classList.add('active');
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('scroll', function() {
  const navbar = document.getElementById('main-nav');
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

function openDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  drawer.classList.add('open');

  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  drawer.classList.remove('open');

  document.body.style.overflow = '';
}

function handleFormSubmit(e) {

  e.preventDefault();

  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {

    return;
  }

  const form = document.getElementById('contact-form');
  form.style.display = 'none';

  const successMsg = document.getElementById('form-success');
  successMsg.classList.add('show');

  const formPanel = document.querySelector('.contact-form-panel');
  if (formPanel) {
    formPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function setupScrollAnimations() {
  const targets = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {

        entry.target.classList.add('visible');

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  targets.forEach(function(target) {
    observer.observe(target);
  });
}

function setFooterYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

document.addEventListener('DOMContentLoaded', function() {
  setupScrollAnimations();
  setFooterYear();

});