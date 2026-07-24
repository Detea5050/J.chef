document.addEventListener('DOMContentLoaded', () => {
  const zoomImages = document.querySelectorAll('.scroll-zoom');

  const handleScroll = () => {
    zoomImages.forEach(img => {
      const rect = img.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Check if image is in viewport
      if (rect.top < windowHeight && rect.bottom > 0) {
        // Calculate how far the image has scrolled through the viewport
        const scrollPercentage = (windowHeight - rect.top) / (windowHeight + rect.height);
        
        // Map to a scale (e.g., 1 to 1.15)
        // Ensure scale changes smoothly based on scroll direction
        const scale = 1 + (scrollPercentage * 0.15);
        const clampedScale = Math.max(1, Math.min(1.15, scale));
        
        img.style.transform = `scale(${clampedScale})`;
        img.style.transformOrigin = 'center center';
        img.style.transition = 'transform 0.1s ease-out';
      }
    });
  };

  // Initial call
  handleScroll();

  // Listen for scroll
  window.addEventListener('scroll', () => {
    requestAnimationFrame(handleScroll);
  });

  // Reservation form handler
  const form = document.getElementById('reservationForm');
  const message = document.getElementById('reservationMessage');
  const errorBox = document.getElementById('reservationError');
  const errorText = errorBox?.querySelector('.reservation-error__text');
  const errorClose = errorBox?.querySelector('.reservation-error__close');
  
  const showError = (text) => {
    if (!errorBox || !errorText) return;
    errorText.textContent = text;
    errorBox.classList.remove('hidden');
  };

  const hideError = () => {
    if (!errorBox) return;
    errorBox.classList.add('hidden');
  };
  
  errorClose?.addEventListener('click', hideError);
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      hideError();
      
      const emailInput = document.getElementById('email').value.trim();
      const dateInput = document.getElementById('date').value;
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput)) {
        showError('Please enter a valid email address.');
        return;
      }
      
      const selectedDate = new Date(dateInput);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (!dateInput || isNaN(selectedDate.getTime()) || selectedDate < today) {
        showError('Please select a valid future date for your reservation.');
        return;
      }

      form.style.display = 'none';
      if (message) {
        message.classList.remove('hidden');
      }
    });
  }

  // Newsletter form validation
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterError = document.getElementById('newsletterError');
  const newsletterMessage = document.getElementById('newsletterMessage');

  const clearNewsletterFeedback = () => {
    if (newsletterError) {
      newsletterError.textContent = '';
      newsletterError.classList.add('hidden');
    }
    if (newsletterMessage) {
      newsletterMessage.classList.add('hidden');
    }
  };

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearNewsletterFeedback();

      const emailField = document.getElementById('newsletter-email');
      const subscribeCheckbox = document.getElementById('newsletter-subscribe');
      const emailValue = emailField?.value.trim() || '';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(emailValue)) {
        if (newsletterError) {
          newsletterError.textContent = 'Please enter a valid email address to subscribe.';
          newsletterError.classList.remove('hidden');
        }
        return;
      }

      if (!subscribeCheckbox?.checked) {
        if (newsletterError) {
          newsletterError.textContent = 'Please confirm subscription by checking the box.';
          newsletterError.classList.remove('hidden');
        }
        return;
      }

      if (newsletterMessage) {
        newsletterMessage.classList.remove('hidden');
      }
      newsletterForm.reset();
    });
  }

  // Mobile menu toggle
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const primaryNav = document.getElementById('primary-navigation');
  
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const visibility = primaryNav.getAttribute('data-visible');
      if (visibility === "false" || !visibility) {
        primaryNav.setAttribute('data-visible', true);
        navToggle.setAttribute('aria-expanded', true);
        document.body.classList.add('nav-open');
      } else {
        primaryNav.setAttribute('data-visible', false);
        navToggle.setAttribute('aria-expanded', false);
        document.body.classList.remove('nav-open');
      }
    });

    // Close menu when clicking a link
    const navLinks = primaryNav.querySelectorAll('.main-nav__link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        primaryNav.setAttribute('data-visible', false);
        navToggle.setAttribute('aria-expanded', false);
        document.body.classList.remove('nav-open');
      });
    });
  }
});
