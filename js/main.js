/**
 * Spätkauf Adanus - Main JavaScript
 * Professional interactive features with vanilla JavaScript ES6+
 */

'use strict';

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const Utils = {
  /**
   * Debounce function to limit function calls
   */
  debounce(func, wait = 150) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Throttle function to limit function calls
   */
  throttle(func, limit = 100) {
    let inThrottle;
    return function executedFunction(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  /**
   * Check if element is in viewport
   */
  isInViewport(element, offset = 0) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight) - offset &&
      rect.bottom >= offset
    );
  },

  /**
   * Smooth scroll to element
   */
  smoothScrollTo(target, duration = 800, offset = 0) {
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = ease(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return c / 2 * t * t + b;
      t--;
      return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
  }
};

// ============================================================================
// SMOOTH SCROLLING NAVIGATION
// ============================================================================

class SmoothScroll {
  constructor() {
    this.navHeight = 80; // Adjust based on your header height
    this.init();
  }

  init() {
    // Handle all anchor links with href starting with #
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');

        // Skip empty hash or just #
        if (!targetId || targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          Utils.smoothScrollTo(targetElement, 800, this.navHeight);

          // Update URL without jumping
          history.pushState(null, null, targetId);

          // Update active state
          this.updateActiveLink(anchor);

          // Close mobile menu if open
          if (window.MobileMenu) {
            window.MobileMenu.close();
          }
        }
      });
    });

    // Highlight current section on scroll
    this.highlightOnScroll();
  }

  highlightOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    if (sections.length === 0 || navLinks.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }, {
      threshold: 0.3,
      rootMargin: `-${this.navHeight}px 0px -50% 0px`
    });

    sections.forEach(section => observer.observe(section));
  }

  updateActiveLink(activeAnchor) {
    document.querySelectorAll('nav a[href^="#"]').forEach(link => {
      link.classList.remove('active');
    });
    activeAnchor.classList.add('active');
  }
}

// ============================================================================
// MOBILE MENU TOGGLE
// ============================================================================

class MobileMenu {
  constructor() {
    this.menuButton = document.querySelector('.mobile-menu-toggle, .menu-toggle, [data-menu-toggle]');
    this.menu = document.querySelector('.mobile-menu, nav.mobile, [data-mobile-menu]');
    this.overlay = document.querySelector('.menu-overlay, [data-menu-overlay]');
    this.isOpen = false;

    this.init();
  }

  init() {
    if (!this.menuButton) {
      console.warn('Mobile menu button not found. Creating default structure...');
      this.createDefaultStructure();
    }

    if (this.menuButton) {
      this.menuButton.addEventListener('click', () => this.toggle());

      // Handle escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.isOpen) {
          this.close();
        }
      });

      // Close on overlay click
      if (this.overlay) {
        this.overlay.addEventListener('click', () => this.close());
      }

      // Close on link click
      if (this.menu) {
        this.menu.querySelectorAll('a').forEach(link => {
          link.addEventListener('click', () => {
            // Small delay to allow navigation to complete
            setTimeout(() => this.close(), 300);
          });
        });
      }

      // Close on window resize to desktop size
      window.addEventListener('resize', Utils.debounce(() => {
        if (window.innerWidth > 768 && this.isOpen) {
          this.close();
        }
      }, 250));
    }
  }

  createDefaultStructure() {
    const nav = document.querySelector('nav');
    if (!nav) return;

    // Create menu button
    const button = document.createElement('button');
    button.className = 'mobile-menu-toggle';
    button.setAttribute('aria-label', 'Toggle menu');
    button.setAttribute('aria-expanded', 'false');
    button.innerHTML = `
      <span class="hamburger">
        <span></span>
        <span></span>
        <span></span>
      </span>
    `;

    nav.parentElement.insertBefore(button, nav);
    this.menuButton = button;
    this.menu = nav;
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.isOpen = true;
    document.body.classList.add('menu-open');
    if (this.menu) this.menu.classList.add('active', 'open');
    if (this.overlay) this.overlay.classList.add('active');
    if (this.menuButton) {
      this.menuButton.classList.add('active');
      this.menuButton.setAttribute('aria-expanded', 'true');
    }

    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.isOpen = false;
    document.body.classList.remove('menu-open');
    if (this.menu) this.menu.classList.remove('active', 'open');
    if (this.overlay) this.overlay.classList.remove('active');
    if (this.menuButton) {
      this.menuButton.classList.remove('active');
      this.menuButton.setAttribute('aria-expanded', 'false');
    }

    // Restore body scroll
    document.body.style.overflow = '';
  }
}

// ============================================================================
// LAZY LOADING IMAGES
// ============================================================================

class LazyLoader {
  constructor() {
    this.images = document.querySelectorAll('img[data-src], img[loading="lazy"]');
    this.init();
  }

  init() {
    if ('IntersectionObserver' in window) {
      this.observerInit();
    } else {
      // Fallback for older browsers
      this.loadAllImages();
    }
  }

  observerInit() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.loadImage(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '50px 0px',
      threshold: 0.01
    });

    this.images.forEach(img => imageObserver.observe(img));
  }

  loadImage(img) {
    const src = img.getAttribute('data-src');
    if (!src) return;

    // Create a temporary image to preload
    const tempImg = new Image();

    tempImg.onload = () => {
      img.src = src;
      img.removeAttribute('data-src');
      img.classList.add('loaded');

      // Fade in effect
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.3s ease-in-out';
      setTimeout(() => {
        img.style.opacity = '1';
      }, 10);
    };

    tempImg.onerror = () => {
      console.error(`Failed to load image: ${src}`);
      img.classList.add('error');
    };

    tempImg.src = src;
  }

  loadAllImages() {
    this.images.forEach(img => this.loadImage(img));
  }
}

// ============================================================================
// FORM VALIDATION
// ============================================================================

class FormValidator {
  constructor(formSelector = 'form[data-validate], .contact-form, form.contact') {
    this.forms = document.querySelectorAll(formSelector);
    this.init();
  }

  init() {
    this.forms.forEach(form => {
      // Disable HTML5 validation to use custom
      form.setAttribute('novalidate', '');

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.validateForm(form);
      });

      // Real-time validation on blur
      form.querySelectorAll('input, textarea, select').forEach(field => {
        field.addEventListener('blur', () => this.validateField(field));
        field.addEventListener('input', () => this.clearError(field));
      });
    });
  }

  validateForm(form) {
    let isValid = true;
    const fields = form.querySelectorAll('input, textarea, select');

    fields.forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });

    if (isValid) {
      this.submitForm(form);
    } else {
      // Focus first invalid field
      const firstError = form.querySelector('.error, .invalid');
      if (firstError) {
        firstError.focus();
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    return isValid;
  }

  validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const required = field.hasAttribute('required');
    let isValid = true;
    let errorMessage = '';

    // Clear previous error
    this.clearError(field);

    // Required validation
    if (required && !value) {
      isValid = false;
      errorMessage = 'Dieses Feld ist erforderlich';
    }
    // Email validation
    else if (type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Bitte geben Sie eine gültige E-Mail-Adresse ein';
      }
    }
    // Phone validation
    else if (type === 'tel' && value) {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(value) || value.length < 6) {
        isValid = false;
        errorMessage = 'Bitte geben Sie eine gültige Telefonnummer ein';
      }
    }
    // URL validation
    else if (type === 'url' && value) {
      try {
        new URL(value);
      } catch {
        isValid = false;
        errorMessage = 'Bitte geben Sie eine gültige URL ein';
      }
    }
    // Min length validation
    else if (field.hasAttribute('minlength') && value) {
      const minLength = parseInt(field.getAttribute('minlength'));
      if (value.length < minLength) {
        isValid = false;
        errorMessage = `Mindestens ${minLength} Zeichen erforderlich`;
      }
    }

    // Custom validation attribute
    if (field.hasAttribute('data-validate-pattern') && value) {
      const pattern = new RegExp(field.getAttribute('data-validate-pattern'));
      if (!pattern.test(value)) {
        isValid = false;
        errorMessage = field.getAttribute('data-validate-message') || 'Ungültiges Format';
      }
    }

    if (!isValid) {
      this.showError(field, errorMessage);
    }

    return isValid;
  }

  showError(field, message) {
    field.classList.add('error', 'invalid');
    field.setAttribute('aria-invalid', 'true');

    // Create or update error message
    let errorElement = field.parentElement.querySelector('.error-message');
    if (!errorElement) {
      errorElement = document.createElement('span');
      errorElement.className = 'error-message';
      errorElement.setAttribute('role', 'alert');
      field.parentElement.appendChild(errorElement);
    }
    errorElement.textContent = message;
  }

  clearError(field) {
    field.classList.remove('error', 'invalid');
    field.removeAttribute('aria-invalid');

    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
      errorElement.remove();
    }
  }

  async submitForm(form) {
    const submitButton = form.querySelector('button[type="submit"], input[type="submit"]');
    const originalText = submitButton ? submitButton.textContent : '';

    try {
      // Disable submit button
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Wird gesendet...';
      }

      // Collect form data
      const formData = new FormData(form);

      // Show loading state
      form.classList.add('submitting');

      // Simulate form submission (replace with actual endpoint)
      const response = await fetch(form.action || '/api/contact', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        this.showSuccess(form, 'Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.');
        form.reset();
      } else {
        throw new Error('Submission failed');
      }

    } catch (error) {
      console.error('Form submission error:', error);
      this.showSuccess(form, 'Es gab ein Problem beim Senden. Bitte versuchen Sie es später erneut.', 'error');
    } finally {
      // Re-enable submit button
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      }
      form.classList.remove('submitting');
    }
  }

  showSuccess(form, message, type = 'success') {
    let messageElement = form.querySelector('.form-message');
    if (!messageElement) {
      messageElement = document.createElement('div');
      messageElement.className = 'form-message';
      form.insertBefore(messageElement, form.firstChild);
    }

    messageElement.className = `form-message ${type}`;
    messageElement.textContent = message;
    messageElement.setAttribute('role', type === 'error' ? 'alert' : 'status');

    // Scroll to message
    messageElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Auto-hide after 5 seconds
    setTimeout(() => {
      messageElement.classList.add('fade-out');
      setTimeout(() => messageElement.remove(), 300);
    }, 5000);
  }
}

// ============================================================================
// SCROLL ANIMATIONS
// ============================================================================

class ScrollAnimations {
  constructor() {
    this.animatedElements = document.querySelectorAll('[data-animate], .animate-on-scroll, .fade-in, .slide-in');
    this.init();
  }

  init() {
    if ('IntersectionObserver' in window) {
      this.observerInit();
    } else {
      // Fallback: show all elements immediately
      this.animatedElements.forEach(el => el.classList.add('animated'));
    }
  }

  observerInit() {
    const options = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          const delay = element.getAttribute('data-delay') || 0;

          setTimeout(() => {
            element.classList.add('animated', 'visible');

            // Trigger custom animation event
            element.dispatchEvent(new CustomEvent('animated', {
              detail: { element }
            }));
          }, parseInt(delay));

          // Unobserve after animation (optional - remove if you want repeating animations)
          observer.unobserve(element);
        }
      });
    }, options);

    this.animatedElements.forEach(el => {
      // Add initial state
      el.classList.add('animate-ready');
      observer.observe(el);
    });
  }
}

// ============================================================================
// INTERACTIVE MAP ENHANCEMENTS
// ============================================================================

class MapEnhancer {
  constructor() {
    this.mapContainer = document.querySelector('.map-container, [data-map], #map');
    this.init();
  }

  init() {
    if (!this.mapContainer) return;

    // Make iframe responsive
    const iframe = this.mapContainer.querySelector('iframe');
    if (iframe) {
      this.enhanceIframe(iframe);
    }

    // Add directions button
    this.addDirectionsButton();

    // Add click-to-activate for embedded maps
    this.addClickToActivate();
  }

  enhanceIframe(iframe) {
    // Ensure iframe is responsive
    iframe.style.width = '100%';
    iframe.style.border = '0';

    // Add loading state
    iframe.setAttribute('loading', 'lazy');
  }

  addDirectionsButton() {
    const address = this.mapContainer.getAttribute('data-address') || 'Spätkauf Adanus, Berlin';
    const encodedAddress = encodeURIComponent(address);

    const button = document.createElement('a');
    button.href = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;
    button.target = '_blank';
    button.rel = 'noopener noreferrer';
    button.className = 'map-directions-btn';
    button.innerHTML = '📍 Wegbeschreibung';
    button.setAttribute('aria-label', 'Get directions to Spätkauf Adanus');

    this.mapContainer.appendChild(button);
  }

  addClickToActivate() {
    const iframe = this.mapContainer.querySelector('iframe');
    if (!iframe) return;

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'map-overlay';
    overlay.innerHTML = '<p>Klicken um Karte zu aktivieren</p>';

    overlay.addEventListener('click', () => {
      overlay.style.display = 'none';
      iframe.style.pointerEvents = 'auto';
    });

    this.mapContainer.style.position = 'relative';
    iframe.style.pointerEvents = 'none';
    this.mapContainer.appendChild(overlay);
  }
}

// ============================================================================
// REVIEW CAROUSEL/SLIDER
// ============================================================================

class ReviewCarousel {
  constructor(selector = '.reviews-carousel, [data-carousel="reviews"]') {
    this.carousel = document.querySelector(selector);
    if (!this.carousel) return;

    this.track = this.carousel.querySelector('.carousel-track, .reviews-track');
    this.slides = this.carousel.querySelectorAll('.review-item, .review-card, [data-slide]');
    this.prevBtn = this.carousel.querySelector('.carousel-prev, [data-carousel-prev]');
    this.nextBtn = this.carousel.querySelector('.carousel-next, [data-carousel-next]');

    this.currentIndex = 0;
    this.autoPlayInterval = null;
    this.autoPlayDelay = 5000;

    this.init();
  }

  init() {
    if (this.slides.length === 0) return;

    this.createControls();
    this.createIndicators();
    this.attachEventListeners();
    this.startAutoPlay();
    this.setupTouchGestures();
    this.setupKeyboardNavigation();
  }

  createControls() {
    if (!this.prevBtn || !this.nextBtn) {
      const controls = document.createElement('div');
      controls.className = 'carousel-controls';
      controls.innerHTML = `
        <button class="carousel-prev" aria-label="Previous review">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <button class="carousel-next" aria-label="Next review">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      `;
      this.carousel.appendChild(controls);
      this.prevBtn = controls.querySelector('.carousel-prev');
      this.nextBtn = controls.querySelector('.carousel-next');
    }
  }

  createIndicators() {
    const indicators = document.createElement('div');
    indicators.className = 'carousel-indicators';
    indicators.setAttribute('role', 'tablist');

    this.slides.forEach((_, index) => {
      const indicator = document.createElement('button');
      indicator.className = 'carousel-indicator';
      indicator.setAttribute('aria-label', `Go to review ${index + 1}`);
      indicator.setAttribute('role', 'tab');
      indicator.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
      indicator.addEventListener('click', () => this.goToSlide(index));
      indicators.appendChild(indicator);
    });

    this.carousel.appendChild(indicators);
    this.indicators = indicators.querySelectorAll('.carousel-indicator');
  }

  attachEventListeners() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prev());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.next());
    }

    // Pause on hover
    this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
    this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());

    // Pause on focus (accessibility)
    this.carousel.addEventListener('focusin', () => this.stopAutoPlay());
    this.carousel.addEventListener('focusout', () => this.startAutoPlay());
  }

  setupTouchGestures() {
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    this.carousel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
      this.stopAutoPlay();
    }, { passive: true });

    this.carousel.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      currentX = e.touches[0].clientX;
    }, { passive: true });

    this.carousel.addEventListener('touchend', () => {
      if (!isDragging) return;

      const diff = startX - currentX;
      const threshold = 50;

      if (Math.abs(diff) > threshold) {
        if (diff > 0) {
          this.next();
        } else {
          this.prev();
        }
      }

      isDragging = false;
      this.startAutoPlay();
    });
  }

  setupKeyboardNavigation() {
    this.carousel.setAttribute('tabindex', '0');

    this.carousel.addEventListener('keydown', (e) => {
      switch(e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          this.prev();
          break;
        case 'ArrowRight':
          e.preventDefault();
          this.next();
          break;
        case 'Home':
          e.preventDefault();
          this.goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          this.goToSlide(this.slides.length - 1);
          break;
      }
    });
  }

  goToSlide(index) {
    this.currentIndex = index;
    this.updateCarousel();
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
    this.updateCarousel();
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
    this.updateCarousel();
  }

  updateCarousel() {
    // Update slides
    this.slides.forEach((slide, index) => {
      slide.classList.remove('active', 'prev', 'next');
      slide.setAttribute('aria-hidden', 'true');

      if (index === this.currentIndex) {
        slide.classList.add('active');
        slide.setAttribute('aria-hidden', 'false');
      }
    });

    // Update indicators
    if (this.indicators) {
      this.indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === this.currentIndex);
        indicator.setAttribute('aria-selected', index === this.currentIndex ? 'true' : 'false');
      });
    }

    // Transform track if it exists
    if (this.track) {
      const slideWidth = this.slides[0].offsetWidth;
      const gap = parseInt(getComputedStyle(this.track).gap) || 0;
      const offset = -(slideWidth + gap) * this.currentIndex;
      this.track.style.transform = `translateX(${offset}px)`;
    }

    // Announce to screen readers
    this.announceSlideChange();
  }

  announceSlideChange() {
    const announcement = document.createElement('div');
    announcement.className = 'sr-only';
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.textContent = `Review ${this.currentIndex + 1} of ${this.slides.length}`;

    this.carousel.appendChild(announcement);
    setTimeout(() => announcement.remove(), 1000);
  }

  startAutoPlay() {
    this.stopAutoPlay();
    this.autoPlayInterval = setInterval(() => this.next(), this.autoPlayDelay);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }
}

// ============================================================================
// PERFORMANCE OPTIMIZATIONS
// ============================================================================

class PerformanceOptimizer {
  constructor() {
    this.init();
  }

  init() {
    this.prefetchLinks();
    this.optimizeImages();
    this.deferNonCriticalCSS();
    this.setupServiceWorker();
  }

  prefetchLinks() {
    // Prefetch important pages on hover
    const links = document.querySelectorAll('a[href^="/"], a[data-prefetch]');

    links.forEach(link => {
      link.addEventListener('mouseenter', () => {
        const href = link.getAttribute('href');
        if (href && !link.dataset.prefetched) {
          const linkElement = document.createElement('link');
          linkElement.rel = 'prefetch';
          linkElement.href = href;
          document.head.appendChild(linkElement);
          link.dataset.prefetched = 'true';
        }
      }, { once: true });
    });
  }

  optimizeImages() {
    // Add loading=lazy to all images that don't have it
    document.querySelectorAll('img:not([loading])').forEach(img => {
      if (!img.hasAttribute('loading')) {
        img.setAttribute('loading', 'lazy');
      }
    });

    // Add decoding=async for better performance
    document.querySelectorAll('img').forEach(img => {
      if (!img.hasAttribute('decoding')) {
        img.setAttribute('decoding', 'async');
      }
    });
  }

  deferNonCriticalCSS() {
    // Convert non-critical stylesheets to load async
    const stylesheets = document.querySelectorAll('link[rel="stylesheet"][data-defer]');

    stylesheets.forEach(link => {
      link.setAttribute('media', 'print');
      link.addEventListener('load', function() {
        this.media = 'all';
      });
    });
  }

  setupServiceWorker() {
    // Register service worker if available
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(
          registration => console.log('SW registered:', registration),
          err => console.log('SW registration failed:', err)
        ).catch(err => console.log('SW error:', err));
      });
    }
  }
}

// ============================================================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================================================

class AccessibilityEnhancer {
  constructor() {
    this.init();
  }

  init() {
    this.addSkipLinks();
    this.enhanceFocusVisible();
    this.setupKeyboardNavigation();
    this.announcePageChanges();
  }

  addSkipLinks() {
    const skipLink = document.querySelector('.skip-link, [href="#main-content"]');
    if (!skipLink) {
      const link = document.createElement('a');
      link.href = '#main-content';
      link.className = 'skip-link';
      link.textContent = 'Skip to main content';
      document.body.insertBefore(link, document.body.firstChild);
    }
  }

  enhanceFocusVisible() {
    // Add focus-visible polyfill behavior
    let hadKeyboardEvent = true;

    document.addEventListener('keydown', () => {
      hadKeyboardEvent = true;
    });

    document.addEventListener('mousedown', () => {
      hadKeyboardEvent = false;
    });

    document.addEventListener('focusin', (e) => {
      if (hadKeyboardEvent) {
        e.target.classList.add('focus-visible');
      }
    });

    document.addEventListener('focusout', (e) => {
      e.target.classList.remove('focus-visible');
    });
  }

  setupKeyboardNavigation() {
    // Ensure all interactive elements are keyboard accessible
    const interactiveElements = document.querySelectorAll('[onclick]:not([tabindex])');

    interactiveElements.forEach(el => {
      if (!el.hasAttribute('tabindex') && !el.matches('a, button, input, select, textarea')) {
        el.setAttribute('tabindex', '0');
        el.setAttribute('role', 'button');

        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            el.click();
          }
        });
      }
    });
  }

  announcePageChanges() {
    // Create live region for dynamic announcements
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.id = 'live-region';
    document.body.appendChild(liveRegion);

    // Expose global announce function
    window.announceToScreenReader = (message) => {
      liveRegion.textContent = message;
      setTimeout(() => {
        liveRegion.textContent = '';
      }, 1000);
    };
  }
}

// ============================================================================
// HEADER SCROLL EFFECT
// ============================================================================

class HeaderScroll {
  constructor() {
    this.header = document.querySelector('header, .header, [role="banner"]');
    this.lastScroll = 0;
    this.scrollThreshold = 100;

    this.init();
  }

  init() {
    if (!this.header) return;

    window.addEventListener('scroll', Utils.throttle(() => {
      const currentScroll = window.pageYOffset;

      // Add/remove scrolled class
      if (currentScroll > this.scrollThreshold) {
        this.header.classList.add('scrolled');
      } else {
        this.header.classList.remove('scrolled');
      }

      // Add/remove hidden class (hide on scroll down, show on scroll up)
      if (currentScroll > this.lastScroll && currentScroll > this.scrollThreshold * 2) {
        this.header.classList.add('hidden');
      } else {
        this.header.classList.remove('hidden');
      }

      this.lastScroll = currentScroll;
    }, 100));
  }
}

// ============================================================================
// INITIALIZATION
// ============================================================================

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Core navigation features
  new SmoothScroll();
  window.MobileMenu = new MobileMenu();
  new HeaderScroll();

  // Content features
  new LazyLoader();
  new FormValidator();
  new ScrollAnimations();

  // Interactive features
  new MapEnhancer();
  new ReviewCarousel();

  // Enhancements
  new PerformanceOptimizer();
  new AccessibilityEnhancer();

  // Announce page ready to screen readers
  setTimeout(() => {
    if (window.announceToScreenReader) {
      window.announceToScreenReader('Page loaded and ready');
    }
  }, 500);

  console.log('Spätkauf Adanus - All interactive features initialized ✓');
});

// Handle page visibility changes for performance
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations/timers when page is hidden
    console.log('Page hidden - pausing background tasks');
  } else {
    // Resume when page is visible
    console.log('Page visible - resuming tasks');
  }
});

// Export for use in other modules
export {
  Utils,
  SmoothScroll,
  MobileMenu,
  LazyLoader,
  FormValidator,
  ScrollAnimations,
  MapEnhancer,
  ReviewCarousel,
  PerformanceOptimizer,
  AccessibilityEnhancer,
  HeaderScroll
};
