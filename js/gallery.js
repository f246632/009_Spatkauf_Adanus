/**
 * Spätkauf Adanus - Gallery & Lightbox Module
 * Advanced image gallery with lightbox, zoom, and keyboard navigation
 */

'use strict';

// ============================================================================
// GALLERY LIGHTBOX
// ============================================================================

class GalleryLightbox {
  constructor(options = {}) {
    this.options = {
      gallerySelector: options.gallerySelector || '.gallery, [data-gallery]',
      imageSelector: options.imageSelector || 'img, [data-lightbox]',
      animationDuration: options.animationDuration || 300,
      enableZoom: options.enableZoom !== false,
      enableSwipe: options.enableSwipe !== false,
      enableKeyboard: options.enableKeyboard !== false,
      closeOnBackdropClick: options.closeOnBackdropClick !== false,
      showCounter: options.showCounter !== false,
      preloadImages: options.preloadImages !== false,
      ...options
    };

    this.galleries = [];
    this.currentGallery = null;
    this.currentIndex = 0;
    this.isOpen = false;
    this.lightboxElement = null;
    this.touchStartX = 0;
    this.touchEndX = 0;
    this.isZoomed = false;
    this.scale = 1;

    this.init();
  }

  init() {
    this.createLightboxHTML();
    this.initializeGalleries();
    this.attachEventListeners();
  }

  createLightboxHTML() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Image gallery');
    lightbox.innerHTML = `
      <div class="lightbox-backdrop"></div>
      <div class="lightbox-content">
        <button class="lightbox-close" aria-label="Close gallery">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <button class="lightbox-prev" aria-label="Previous image">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <button class="lightbox-next" aria-label="Next image">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>

        <div class="lightbox-image-container">
          <img class="lightbox-image" src="" alt="" />
          <div class="lightbox-loader">
            <div class="spinner"></div>
          </div>
        </div>

        <div class="lightbox-info">
          <div class="lightbox-caption"></div>
          <div class="lightbox-counter"></div>
        </div>

        <div class="lightbox-toolbar">
          <button class="lightbox-zoom" aria-label="Toggle zoom" title="Zoom in/out">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
              <line x1="8" y1="11" x2="14" y2="11"></line>
              <line x1="11" y1="8" x2="11" y2="14"></line>
            </svg>
          </button>
          <button class="lightbox-download" aria-label="Download image" title="Download">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </button>
          <button class="lightbox-fullscreen" aria-label="Toggle fullscreen" title="Fullscreen">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
            </svg>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(lightbox);
    this.lightboxElement = lightbox;

    // Cache element references
    this.elements = {
      backdrop: lightbox.querySelector('.lightbox-backdrop'),
      close: lightbox.querySelector('.lightbox-close'),
      prev: lightbox.querySelector('.lightbox-prev'),
      next: lightbox.querySelector('.lightbox-next'),
      image: lightbox.querySelector('.lightbox-image'),
      imageContainer: lightbox.querySelector('.lightbox-image-container'),
      loader: lightbox.querySelector('.lightbox-loader'),
      caption: lightbox.querySelector('.lightbox-caption'),
      counter: lightbox.querySelector('.lightbox-counter'),
      zoom: lightbox.querySelector('.lightbox-zoom'),
      download: lightbox.querySelector('.lightbox-download'),
      fullscreen: lightbox.querySelector('.lightbox-fullscreen'),
      toolbar: lightbox.querySelector('.lightbox-toolbar')
    };
  }

  initializeGalleries() {
    const galleryContainers = document.querySelectorAll(this.options.gallerySelector);

    galleryContainers.forEach((container, galleryIndex) => {
      const images = container.querySelectorAll(this.options.imageSelector);
      const galleryImages = [];

      images.forEach((img, imageIndex) => {
        const imageData = {
          src: img.getAttribute('data-lightbox-src') || img.src || img.getAttribute('data-src'),
          thumb: img.src || img.getAttribute('data-src'),
          alt: img.alt || '',
          caption: img.getAttribute('data-caption') || img.alt || '',
          element: img,
          galleryIndex,
          imageIndex
        };

        galleryImages.push(imageData);

        // Make image clickable
        this.makeImageClickable(img, galleryIndex, imageIndex);
      });

      this.galleries.push(galleryImages);
    });
  }

  makeImageClickable(img, galleryIndex, imageIndex) {
    // Wrap in clickable container if needed
    if (!img.parentElement.classList.contains('gallery-item-link')) {
      const wrapper = document.createElement('div');
      wrapper.className = 'gallery-item-link';
      wrapper.setAttribute('role', 'button');
      wrapper.setAttribute('tabindex', '0');
      wrapper.setAttribute('aria-label', `Open image: ${img.alt || 'Gallery image'}`);

      img.parentNode.insertBefore(wrapper, img);
      wrapper.appendChild(img);

      // Add click handler
      wrapper.addEventListener('click', (e) => {
        e.preventDefault();
        this.open(galleryIndex, imageIndex);
      });

      // Add keyboard handler
      wrapper.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.open(galleryIndex, imageIndex);
        }
      });

      // Add hover effect class
      wrapper.classList.add('gallery-item-interactive');
    }
  }

  attachEventListeners() {
    // Close button
    this.elements.close.addEventListener('click', () => this.close());

    // Navigation buttons
    this.elements.prev.addEventListener('click', () => this.prev());
    this.elements.next.addEventListener('click', () => this.next());

    // Backdrop click
    if (this.options.closeOnBackdropClick) {
      this.elements.backdrop.addEventListener('click', () => this.close());
    }

    // Keyboard navigation
    if (this.options.enableKeyboard) {
      document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    // Touch gestures
    if (this.options.enableSwipe) {
      this.setupTouchGestures();
    }

    // Zoom controls
    if (this.options.enableZoom) {
      this.elements.zoom.addEventListener('click', () => this.toggleZoom());
      this.elements.imageContainer.addEventListener('click', (e) => {
        if (e.target === this.elements.image && this.isZoomed) {
          this.resetZoom();
        }
      });
      this.setupZoomGestures();
    }

    // Download button
    this.elements.download.addEventListener('click', () => this.downloadImage());

    // Fullscreen button
    this.elements.fullscreen.addEventListener('click', () => this.toggleFullscreen());

    // Image load event
    this.elements.image.addEventListener('load', () => this.hideLoader());
    this.elements.image.addEventListener('error', () => this.handleImageError());
  }

  setupTouchGestures() {
    this.elements.imageContainer.addEventListener('touchstart', (e) => {
      this.touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    this.elements.imageContainer.addEventListener('touchend', (e) => {
      this.touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe();
    }, { passive: true });
  }

  handleSwipe() {
    const swipeThreshold = 50;
    const diff = this.touchStartX - this.touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        this.next();
      } else {
        this.prev();
      }
    }
  }

  setupZoomGestures() {
    let startDistance = 0;

    this.elements.imageContainer.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        startDistance = this.getDistance(e.touches[0], e.touches[1]);
      }
    }, { passive: true });

    this.elements.imageContainer.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const currentDistance = this.getDistance(e.touches[0], e.touches[1]);
        const scale = currentDistance / startDistance;

        if (scale > 1.1) {
          this.zoomIn();
          startDistance = currentDistance;
        } else if (scale < 0.9) {
          this.zoomOut();
          startDistance = currentDistance;
        }
      }
    }, { passive: false });

    // Double-tap to zoom
    let lastTap = 0;
    this.elements.image.addEventListener('touchend', (e) => {
      const currentTime = new Date().getTime();
      const tapLength = currentTime - lastTap;

      if (tapLength < 300 && tapLength > 0) {
        e.preventDefault();
        this.toggleZoom();
      }

      lastTap = currentTime;
    });
  }

  getDistance(touch1, touch2) {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  handleKeyboard(e) {
    if (!this.isOpen) return;

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        this.close();
        break;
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
        this.goTo(0);
        break;
      case 'End':
        e.preventDefault();
        this.goTo(this.currentGallery.length - 1);
        break;
      case '+':
      case '=':
        e.preventDefault();
        this.zoomIn();
        break;
      case '-':
      case '_':
        e.preventDefault();
        this.zoomOut();
        break;
      case '0':
        e.preventDefault();
        this.resetZoom();
        break;
    }
  }

  open(galleryIndex, imageIndex) {
    this.currentGallery = this.galleries[galleryIndex];
    this.currentIndex = imageIndex;
    this.isOpen = true;

    this.lightboxElement.classList.add('active', 'opening');
    document.body.style.overflow = 'hidden';

    // Trap focus
    this.trapFocus();

    // Load image
    this.loadImage();

    // Update navigation visibility
    this.updateNavigation();

    // Remove opening class after animation
    setTimeout(() => {
      this.lightboxElement.classList.remove('opening');
    }, this.options.animationDuration);

    // Preload adjacent images
    if (this.options.preloadImages) {
      this.preloadAdjacentImages();
    }

    // Announce to screen readers
    this.announce(`Gallery opened. Image ${this.currentIndex + 1} of ${this.currentGallery.length}`);
  }

  close() {
    if (!this.isOpen) return;

    this.lightboxElement.classList.add('closing');
    this.lightboxElement.classList.remove('active');
    this.isOpen = false;

    // Reset zoom
    this.resetZoom();

    // Restore body scroll
    document.body.style.overflow = '';

    // Release focus trap
    this.releaseFocus();

    setTimeout(() => {
      this.lightboxElement.classList.remove('closing');
      this.elements.image.src = '';
    }, this.options.animationDuration);

    // Announce to screen readers
    this.announce('Gallery closed');
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.currentGallery.length) % this.currentGallery.length;
    this.resetZoom();
    this.loadImage();
    this.updateNavigation();
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.currentGallery.length;
    this.resetZoom();
    this.loadImage();
    this.updateNavigation();
  }

  goTo(index) {
    if (index >= 0 && index < this.currentGallery.length) {
      this.currentIndex = index;
      this.resetZoom();
      this.loadImage();
      this.updateNavigation();
    }
  }

  loadImage() {
    const imageData = this.currentGallery[this.currentIndex];

    this.showLoader();
    this.elements.image.classList.add('loading');

    // Update image
    this.elements.image.src = imageData.src;
    this.elements.image.alt = imageData.alt;

    // Update caption
    this.elements.caption.textContent = imageData.caption;

    // Update counter
    if (this.options.showCounter) {
      this.elements.counter.textContent = `${this.currentIndex + 1} / ${this.currentGallery.length}`;
    }

    // Preload adjacent images
    if (this.options.preloadImages) {
      this.preloadAdjacentImages();
    }

    // Announce image change
    this.announce(`Image ${this.currentIndex + 1} of ${this.currentGallery.length}: ${imageData.caption || imageData.alt}`);
  }

  preloadAdjacentImages() {
    const preloadIndexes = [
      (this.currentIndex + 1) % this.currentGallery.length,
      (this.currentIndex - 1 + this.currentGallery.length) % this.currentGallery.length
    ];

    preloadIndexes.forEach(index => {
      const img = new Image();
      img.src = this.currentGallery[index].src;
    });
  }

  updateNavigation() {
    // Show/hide navigation buttons based on gallery length
    const showNav = this.currentGallery.length > 1;
    this.elements.prev.style.display = showNav ? '' : 'none';
    this.elements.next.style.display = showNav ? '' : 'none';
    this.elements.counter.style.display = showNav && this.options.showCounter ? '' : 'none';
  }

  showLoader() {
    this.elements.loader.classList.add('active');
  }

  hideLoader() {
    this.elements.loader.classList.remove('active');
    this.elements.image.classList.remove('loading');
  }

  handleImageError() {
    this.hideLoader();
    this.elements.caption.textContent = 'Error loading image';
    this.announce('Error loading image');
  }

  toggleZoom() {
    if (this.isZoomed) {
      this.resetZoom();
    } else {
      this.zoomIn();
    }
  }

  zoomIn() {
    this.scale = Math.min(this.scale * 1.5, 3);
    this.applyZoom();
  }

  zoomOut() {
    this.scale = Math.max(this.scale / 1.5, 1);
    this.applyZoom();
  }

  resetZoom() {
    this.scale = 1;
    this.isZoomed = false;
    this.applyZoom();
  }

  applyZoom() {
    this.elements.image.style.transform = `scale(${this.scale})`;
    this.elements.image.style.cursor = this.scale > 1 ? 'zoom-out' : 'zoom-in';
    this.isZoomed = this.scale > 1;

    // Update zoom button icon
    const zoomSvg = this.elements.zoom.querySelector('svg line:last-child');
    if (zoomSvg) {
      zoomSvg.style.display = this.isZoomed ? 'none' : '';
    }

    // Enable panning when zoomed
    if (this.isZoomed) {
      this.enablePanning();
    } else {
      this.disablePanning();
    }
  }

  enablePanning() {
    let isPanning = false;
    let startX, startY, translateX = 0, translateY = 0;

    const handleMouseDown = (e) => {
      isPanning = true;
      startX = e.clientX - translateX;
      startY = e.clientY - translateY;
      this.elements.image.style.cursor = 'grabbing';
    };

    const handleMouseMove = (e) => {
      if (!isPanning) return;
      e.preventDefault();

      translateX = e.clientX - startX;
      translateY = e.clientY - startY;

      this.elements.image.style.transform = `scale(${this.scale}) translate(${translateX}px, ${translateY}px)`;
    };

    const handleMouseUp = () => {
      isPanning = false;
      this.elements.image.style.cursor = 'zoom-out';
    };

    this.elements.imageContainer.addEventListener('mousedown', handleMouseDown);
    this.elements.imageContainer.addEventListener('mousemove', handleMouseMove);
    this.elements.imageContainer.addEventListener('mouseup', handleMouseUp);
    this.elements.imageContainer.addEventListener('mouseleave', handleMouseUp);

    // Store handlers for cleanup
    this._panHandlers = { handleMouseDown, handleMouseMove, handleMouseUp };
  }

  disablePanning() {
    if (this._panHandlers) {
      this.elements.imageContainer.removeEventListener('mousedown', this._panHandlers.handleMouseDown);
      this.elements.imageContainer.removeEventListener('mousemove', this._panHandlers.handleMouseMove);
      this.elements.imageContainer.removeEventListener('mouseup', this._panHandlers.handleMouseUp);
      this.elements.imageContainer.removeEventListener('mouseleave', this._panHandlers.handleMouseUp);
      this._panHandlers = null;
    }
    this.elements.image.style.transform = '';
  }

  downloadImage() {
    const imageData = this.currentGallery[this.currentIndex];
    const link = document.createElement('a');
    link.href = imageData.src;
    link.download = imageData.caption || `image-${this.currentIndex + 1}`;
    link.click();

    this.announce('Image download started');
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      this.lightboxElement.requestFullscreen().catch(err => {
        console.error('Error attempting to enable fullscreen:', err);
      });
      this.announce('Entered fullscreen mode');
    } else {
      document.exitFullscreen();
      this.announce('Exited fullscreen mode');
    }
  }

  trapFocus() {
    const focusableElements = this.lightboxElement.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    this.firstFocusable = focusableElements[0];
    this.lastFocusable = focusableElements[focusableElements.length - 1];

    // Focus first element
    this.firstFocusable.focus();

    // Trap focus
    this.lightboxElement.addEventListener('keydown', this._focusTrapHandler = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === this.firstFocusable) {
            e.preventDefault();
            this.lastFocusable.focus();
          }
        } else {
          if (document.activeElement === this.lastFocusable) {
            e.preventDefault();
            this.firstFocusable.focus();
          }
        }
      }
    });
  }

  releaseFocus() {
    if (this._focusTrapHandler) {
      this.lightboxElement.removeEventListener('keydown', this._focusTrapHandler);
      this._focusTrapHandler = null;
    }
  }

  announce(message) {
    // Create or use existing live region
    let liveRegion = document.getElementById('lightbox-live-region');
    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.id = 'lightbox-live-region';
      liveRegion.className = 'sr-only';
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      document.body.appendChild(liveRegion);
    }

    liveRegion.textContent = message;
    setTimeout(() => {
      liveRegion.textContent = '';
    }, 1000);
  }

  destroy() {
    // Remove event listeners and DOM elements
    if (this.lightboxElement) {
      this.lightboxElement.remove();
    }
  }
}

// ============================================================================
// GALLERY GRID LAYOUT
// ============================================================================

class GalleryGrid {
  constructor(selector = '.gallery-grid') {
    this.grid = document.querySelector(selector);
    if (!this.grid) return;

    this.init();
  }

  init() {
    this.setupMasonry();
    this.setupFiltering();
    this.setupLoadMore();
  }

  setupMasonry() {
    // Simple masonry-style layout
    const items = this.grid.querySelectorAll('.gallery-item');

    if (items.length === 0) return;

    // Use CSS Grid with auto-flow dense for masonry effect
    this.grid.style.display = 'grid';
    this.grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';
    this.grid.style.gridAutoRows = '10px';
    this.grid.style.gridAutoFlow = 'dense';
    this.grid.style.gap = '16px';

    // Calculate row span for each item
    const updateLayout = () => {
      items.forEach(item => {
        const image = item.querySelector('img');
        if (image && image.complete) {
          const rowHeight = parseInt(getComputedStyle(this.grid).gridAutoRows);
          const gap = parseInt(getComputedStyle(this.grid).gap);
          const rowSpan = Math.ceil((image.height + gap) / (rowHeight + gap));
          item.style.gridRowEnd = `span ${rowSpan}`;
        }
      });
    };

    // Update layout on image load
    items.forEach(item => {
      const image = item.querySelector('img');
      if (image) {
        if (image.complete) {
          updateLayout();
        } else {
          image.addEventListener('load', updateLayout);
        }
      }
    });

    // Update on window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(updateLayout, 250);
    });
  }

  setupFiltering() {
    const filters = document.querySelectorAll('[data-filter]');
    if (filters.length === 0) return;

    filters.forEach(filter => {
      filter.addEventListener('click', (e) => {
        e.preventDefault();

        // Update active state
        filters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');

        const category = filter.getAttribute('data-filter');
        this.filterItems(category);
      });
    });
  }

  filterItems(category) {
    const items = this.grid.querySelectorAll('.gallery-item');

    items.forEach(item => {
      const itemCategory = item.getAttribute('data-category');

      if (category === 'all' || itemCategory === category) {
        item.style.display = '';
        item.classList.add('visible');
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
        item.classList.remove('visible');

        // Hide after animation
        setTimeout(() => {
          if (item.classList.contains('hidden')) {
            item.style.display = 'none';
          }
        }, 300);
      }
    });
  }

  setupLoadMore() {
    const loadMoreBtn = document.querySelector('[data-load-more]');
    if (!loadMoreBtn) return;

    loadMoreBtn.addEventListener('click', () => {
      this.loadMoreItems();
    });
  }

  async loadMoreItems() {
    // Placeholder for loading more items
    // In a real implementation, this would fetch from an API
    console.log('Loading more gallery items...');
  }
}

// ============================================================================
// PRODUCT IMAGE VIEWER
// ============================================================================

class ProductImageViewer {
  constructor(selector = '.product-images') {
    this.container = document.querySelector(selector);
    if (!this.container) return;

    this.mainImage = this.container.querySelector('.main-image img');
    this.thumbnails = this.container.querySelectorAll('.thumbnail');
    this.currentIndex = 0;

    this.init();
  }

  init() {
    if (!this.mainImage || this.thumbnails.length === 0) return;

    this.thumbnails.forEach((thumb, index) => {
      thumb.addEventListener('click', () => {
        this.switchImage(index);
      });

      thumb.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.switchImage(index);
        }
      });

      // Make thumbnail focusable
      thumb.setAttribute('tabindex', '0');
      thumb.setAttribute('role', 'button');
    });

    // Set first thumbnail as active
    this.updateActiveThumbnail();
  }

  switchImage(index) {
    if (index < 0 || index >= this.thumbnails.length) return;

    this.currentIndex = index;
    const thumbnail = this.thumbnails[index];
    const newSrc = thumbnail.getAttribute('data-large') || thumbnail.src;

    // Fade out
    this.mainImage.style.opacity = '0';

    setTimeout(() => {
      this.mainImage.src = newSrc;
      this.mainImage.alt = thumbnail.alt || '';

      // Fade in
      this.mainImage.style.opacity = '1';

      this.updateActiveThumbnail();
    }, 150);
  }

  updateActiveThumbnail() {
    this.thumbnails.forEach((thumb, index) => {
      thumb.classList.toggle('active', index === this.currentIndex);
      thumb.setAttribute('aria-selected', index === this.currentIndex ? 'true' : 'false');
    });
  }
}

// ============================================================================
// INITIALIZATION
// ============================================================================

let galleryLightbox = null;

document.addEventListener('DOMContentLoaded', () => {
  // Initialize gallery lightbox
  galleryLightbox = new GalleryLightbox({
    enableZoom: true,
    enableSwipe: true,
    enableKeyboard: true,
    showCounter: true,
    preloadImages: true
  });

  // Initialize gallery grid
  new GalleryGrid('.gallery-grid, .products-grid');

  // Initialize product image viewer
  new ProductImageViewer('.product-images');

  console.log('Gallery features initialized ✓');
});

// Export for use in other modules
export { GalleryLightbox, GalleryGrid, ProductImageViewer };
