// Global JavaScript for Shopify theme

(function() {
  'use strict';

  // Initialize theme
  document.addEventListener('DOMContentLoaded', function() {
    // Update cart count function (can be called from other scripts)
    window.updateCartCount = function() {
      fetch('/cart.js')
        .then(response => response.json())
        .then(cart => {
          const cartCountElements = document.querySelectorAll('[data-cart-count]');
          cartCountElements.forEach(el => {
            el.textContent = cart.item_count;
            el.style.display = cart.item_count > 0 ? 'flex' : 'none';
          });
        })
        .catch(error => {
          console.error('Error updating cart count:', error);
        });
    };

    // Cart notification function
    window.showCartNotification = function() {
      // Create or show cart notification
      let notification = document.getElementById('cart-notification');
      if (!notification) {
        notification = document.createElement('div');
        notification.id = 'cart-notification';
        notification.className = 'cart-notification';
        notification.textContent = 'Item added to cart';
        document.body.appendChild(notification);
      }
      notification.style.display = 'block';
      setTimeout(() => {
        notification.style.display = 'none';
      }, 3000);
    };

    // Lazy load images if enabled
    if (typeof window.Shopify !== 'undefined' && window.Shopify.settings && window.Shopify.settings.enable_lazy_loading !== false) {
      if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading supported
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
          if (img.complete) {
            img.classList.add('loaded');
          } else {
            img.addEventListener('load', function() {
              this.classList.add('loaded');
            });
          }
        });
      } else {
        // Fallback for browsers without native lazy loading
        if ('IntersectionObserver' in window) {
          const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
              }
            });
          });

          document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
          });
        }
      }
    }

    // Initialize cart count on page load
    if (typeof updateCartCount === 'function') {
      updateCartCount();
    }
  });

  // Handle form submissions
  document.addEventListener('submit', function(e) {
    const form = e.target;
    if (form.method === 'post' && form.action.includes('/cart')) {
      // Cart form submissions are handled by individual sections
      return;
    }
  });

  // Accessibility: Skip to content
  const skipLink = document.querySelector('.skip-to-content-link');
  if (skipLink) {
    skipLink.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.focus();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
})();
