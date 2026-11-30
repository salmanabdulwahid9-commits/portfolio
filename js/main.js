/**
 * ENGINEERED PRECISION — Portfolio Core Script (js/main.js)
 * Adheres strictly to Rules.md:
 * - Pure lightweight vanilla JavaScript
 * - Mobile navbar menu toggle
 * - FAQ open/close accordion
 * - Simple contact form validation
 * - Simple project filter & smooth scroll
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initFaqAccordion();
  initProjectFilters();
  initContactFormValidation();
  initBackToTop();
});

/**
 * 1. Mobile Navbar Menu Toggle
 * Handles mobile hamburger expand/collapse with accessibility attributes (aria-expanded).
 */
function initMobileNav() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navDrawer = document.getElementById('mobileNavDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!menuBtn || !navDrawer) return;

  function toggleMenu(isOpen) {
    const currentState = menuBtn.getAttribute('aria-expanded') === 'true';
    const nextState = typeof isOpen === 'boolean' ? isOpen : !currentState;

    menuBtn.setAttribute('aria-expanded', String(nextState));
    navDrawer.classList.toggle('is-open', nextState);

    // Prevent body scrolling when mobile drawer is open
    if (nextState) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close when clicking any navigation link
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleMenu(false);
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      toggleMenu(false);
      menuBtn.focus();
    }
  });

  // Close when clicking outside drawer
  document.addEventListener('click', (e) => {
    if (
      menuBtn.getAttribute('aria-expanded') === 'true' &&
      !navDrawer.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      toggleMenu(false);
    }
  });
}

/**
 * 2. FAQ Accordion Open/Close
 * Supports smooth, accessible toggle for technical Q&A.
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isCurrentlyActive = item.classList.contains('is-active');

      // Optional: Close sibling items for clean single-expanded view
      faqItems.forEach((sibling) => {
        if (sibling !== item) {
          sibling.classList.remove('is-active');
          const siblingBtn = sibling.querySelector('.faq-trigger');
          if (siblingBtn) siblingBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle targeted item
      item.classList.toggle('is-active', !isCurrentlyActive);
      trigger.setAttribute('aria-expanded', String(!isCurrentlyActive));
    });
  });
}

/**
 * 3. Project Filter Tabs
 * Filters project cards by architectural category (all, distributed, storage, infra).
 */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterValue = btn.getAttribute('data-filter');

      // Update active state on buttons
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter cards
      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

/**
 * 4. Simple Contact Form Validation
 * Validates required inputs, email regex, and scope length with clear feedback.
 */
function initContactFormValidation() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('workEmail');
  const scopeInput = document.getElementById('projectScope');
  const formStatus = document.getElementById('formStatus');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateInput(input, condition) {
    if (!condition) {
      input.classList.add('has-error');
      return false;
    } else {
      input.classList.remove('has-error');
      return true;
    }
  }

  // Live input cleanup on user typing
  if (nameInput) {
    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim().length > 0) nameInput.classList.remove('has-error');
    });
  }

  if (emailInput) {
    emailInput.addEventListener('input', () => {
      if (emailRegex.test(emailInput.value.trim())) emailInput.classList.remove('has-error');
    });
  }

  if (scopeInput) {
    scopeInput.addEventListener('input', () => {
      if (scopeInput.value.trim().length >= 15) scopeInput.classList.remove('has-error');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateInput(nameInput, nameInput.value.trim().length > 1);
    const isEmailValid = validateInput(emailInput, emailRegex.test(emailInput.value.trim()));
    const isScopeValid = validateInput(scopeInput, scopeInput.value.trim().length >= 15);

    if (isNameValid && isEmailValid && isScopeValid) {
      if (formStatus) {
        formStatus.style.display = 'block';
        formStatus.textContent = '[STATUS: 200 OK] Inquiry received. An architectural response will follow within 24 hours.';
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Reset fields
      form.reset();
    } else {
      if (formStatus) {
        formStatus.style.display = 'none';
      }
    }
  });
}

/**
 * 5. Return to Top Functionality
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
