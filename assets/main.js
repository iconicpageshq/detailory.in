// Mobile Search Toggle with GSAP Animation
const mobileSearchToggle = document.querySelector("[data-mobile-search-toggle]");
const mobileSearch = document.querySelector("[data-mobile-search]");

if (mobileSearchToggle && mobileSearch) {
  let isSearchOpen = false;
  
  mobileSearchToggle.addEventListener('click', (e) => {
    e.preventDefault();
    
    if (!isSearchOpen) {
      // Open animation
      mobileSearch.style.display = "block";
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(mobileSearch, 
          {
            opacity: 0,
            maxHeight: 0,
            marginTop: 0
          },
          {
            opacity: 1,
            maxHeight: "100px",
            marginTop: "1rem",
            duration: 0.4,
            ease: "power2.out"
          }
        );
      } else {
        mobileSearch.style.opacity = "1";
        mobileSearch.style.maxHeight = "100px";
        mobileSearch.style.marginTop = "1rem";
      }
      isSearchOpen = true;
    } else {
      // Close animation
      if (typeof gsap !== 'undefined') {
        gsap.to(mobileSearch, {
          opacity: 0,
          maxHeight: 0,
          marginTop: 0,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => {
            mobileSearch.style.display = "none";
          }
        });
      } else {
        mobileSearch.style.opacity = "0";
        mobileSearch.style.maxHeight = "0";
        mobileSearch.style.marginTop = "0";
        setTimeout(() => {
          mobileSearch.style.display = "none";
        }, 300);
      }
      isSearchOpen = false;
    }
  });
}

// Mobile Menu Toggle with GSAP Animation
const mobileMenuToggle = document.querySelector("[data-mobile-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-nav]");
const menuItems = document.querySelectorAll(".header__mobile-nav-item");

if (mobileMenuToggle && mobileMenu) {
  let isMenuOpen = false;
  
  mobileMenuToggle.addEventListener('click', (e) => {
    e.preventDefault();
    
    if (!isMenuOpen) {
      // Open menu animation
      mobileMenu.style.display = "block";
      
      if (typeof gsap !== 'undefined') {
        // Animate menu container
        gsap.fromTo(mobileMenu, 
          {
            opacity: 0,
            maxHeight: 0
          },
          {
            opacity: 1,
            maxHeight: "1000px",
            duration: 0.4,
            ease: "power2.out",
            onComplete: () => {
              // Animate menu items with stagger
              gsap.fromTo(menuItems,
                {
                  opacity: 0,
                  x: -20
                },
                {
                  opacity: 1,
                  x: 0,
                  duration: 0.3,
                  stagger: 0.05,
                  ease: "power2.out"
                }
              );
            }
          }
        );
      } else {
        mobileMenu.style.opacity = "1";
        mobileMenu.style.maxHeight = "1000px";
        menuItems.forEach((item, index) => {
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "translateX(0)";
          }, index * 50);
        });
      }
      isMenuOpen = true;
    } else {
      // Close menu animation
      if (typeof gsap !== 'undefined') {
        gsap.to(menuItems, {
          opacity: 0,
          x: -20,
          duration: 0.2,
          stagger: 0.03,
          ease: "power2.in",
          onComplete: () => {
            gsap.to(mobileMenu, {
              opacity: 0,
              maxHeight: 0,
              duration: 0.3,
              ease: "power2.in",
              onComplete: () => {
                mobileMenu.style.display = "none";
              }
            });
          }
        });
      } else {
        menuItems.forEach((item, index) => {
          setTimeout(() => {
            item.style.opacity = "0";
            item.style.transform = "translateX(-20px)";
          }, index * 30);
        });
        setTimeout(() => {
          mobileMenu.style.opacity = "0";
          mobileMenu.style.maxHeight = "0";
          setTimeout(() => {
            mobileMenu.style.display = "none";
          }, 300);
        }, 200);
      }
      isMenuOpen = false;
    }
  });
}

// Mobile Submenu Toggle with GSAP Animation
function toggleMobileSubmenu(submenuId) {
  const submenu = document.getElementById(submenuId);
  const toggleButton = document.querySelector(`[data-mobile-submenu-toggle][data-target="${submenuId}"]`);
  
  if (submenu) {
    const submenuItems = submenu.querySelectorAll('.header__mobile-nav-sublink');
    const isOpen = submenu.style.display === "block";
    
    if (!isOpen) {
      // Open submenu
      submenu.style.display = "block";
      
      if (typeof gsap !== 'undefined') {
        // Animate submenu container
        gsap.fromTo(submenu,
          {
            opacity: 0,
            maxHeight: 0
          },
          {
            opacity: 1,
            maxHeight: "300px",
            duration: 0.3,
            ease: "power2.out",
            onComplete: () => {
              // Animate submenu items with stagger
              gsap.fromTo(submenuItems,
                {
                  opacity: 0,
                  x: -15
                },
                {
                  opacity: 1,
                  x: 0,
                  duration: 0.25,
                  stagger: 0.04,
                  ease: "power2.out"
                }
              );
            }
          }
        );
        
        // Rotate chevron if exists
        if (toggleButton) {
          const chevron = toggleButton.querySelector('.icon-chevron-down');
          if (chevron) {
            gsap.to(chevron, {
              rotation: 180,
              duration: 0.3,
              ease: "power2.out"
            });
          }
        }
      } else {
        submenu.style.opacity = "1";
        submenu.style.maxHeight = "300px";
        submenuItems.forEach((item, index) => {
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "translateX(0)";
          }, index * 40);
        });
      }
    } else {
      // Close submenu
      if (typeof gsap !== 'undefined') {
        gsap.to(submenuItems, {
          opacity: 0,
          x: -15,
          duration: 0.2,
          stagger: 0.02,
          ease: "power2.in",
          onComplete: () => {
            gsap.to(submenu, {
              opacity: 0,
              maxHeight: 0,
              duration: 0.25,
              ease: "power2.in",
              onComplete: () => {
                submenu.style.display = "none";
              }
            });
          }
        });
        
        // Rotate chevron back
        if (toggleButton) {
          const chevron = toggleButton.querySelector('.icon-chevron-down');
          if (chevron) {
            gsap.to(chevron, {
              rotation: 0,
              duration: 0.3,
              ease: "power2.out"
            });
          }
        }
      } else {
        submenuItems.forEach((item, index) => {
          setTimeout(() => {
            item.style.opacity = "0";
            item.style.transform = "translateX(-15px)";
          }, index * 20);
        });
        setTimeout(() => {
          submenu.style.opacity = "0";
          submenu.style.maxHeight = "0";
          setTimeout(() => {
            submenu.style.display = "none";
          }, 250);
        }, 200);
      }
    }
  }
}

// Initialize mobile submenu toggles
document.addEventListener('DOMContentLoaded', () => {
  const submenuToggles = document.querySelectorAll('[data-mobile-submenu-toggle]');
  submenuToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const target = toggle.getAttribute('data-target');
      if (target) {
        toggleMobileSubmenu(target);
      }
    });
  });
});

// Initialize Swiper after DOM and library are loaded
function initializeSwiper() {
  // Desktop Swiper
  const desktopSwiperEl = document.querySelector('.desktop-swiper');
  if (desktopSwiperEl && typeof Swiper !== 'undefined') {
    const desktopParams = {
      injectStyles: [`
        .swiper-pagination-bullet {
          width: 20px;
          height: 20px;
          text-align: center;
          line-height: 20px;
          font-size: 12px;
          color: #000;
          opacity: 1;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 50%;
          margin: 0 4px;
          cursor: pointer;
          transition: all 0.3s;
        }
        .swiper-pagination-bullet-active {
          color: #fff;
          background: #6366f1;
          font-weight: 600;
        }
        .swiper-button-next,
        .swiper-button-prev {
          color: #6366f1;
          background: white;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          transition: all 0.3s;
        }
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background: #6366f1;
          color: white;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
        }
        .swiper-button-next::after,
        .swiper-button-prev::after {
          font-size: 18px;
          font-weight: 700;
        }
      `],
      pagination: {
        clickable: true,
        renderBullet: function (index, className) {
          return '<span class="' + className + '">' + (index + 1) + "</span>";
        },
      },
      navigation: {
        enabled: true,
      },
    };
    Object.assign(desktopSwiperEl, desktopParams);
    if (typeof desktopSwiperEl.initialize === 'function') {
      desktopSwiperEl.initialize();
    }
  }

  // Mobile Swiper
  const mobileSwiperEl = document.querySelector('.mobile-swiper');
  if (mobileSwiperEl && typeof Swiper !== 'undefined') {
    const mobileParams = {
      injectStyles: [`
        .swiper-pagination-bullet {
          width: 18px;
          height: 18px;
          text-align: center;
          line-height: 18px;
          font-size: 11px;
          color: #000;
          opacity: 1;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 50%;
          margin: 0 3px;
          cursor: pointer;
          transition: all 0.3s;
        }
        .swiper-pagination-bullet-active {
          color: #fff;
          background: #6366f1;
          font-weight: 600;
        }
      `],
      pagination: {
        clickable: true,
        renderBullet: function (index, className) {
          return '<span class="' + className + '">' + (index + 1) + "</span>";
        },
      },
    };
    Object.assign(mobileSwiperEl, mobileParams);
    if (typeof mobileSwiperEl.initialize === 'function') {
      mobileSwiperEl.initialize();
    }
  }
}

// Wait for Swiper web components to be loaded
function waitForSwiper() {
  if (typeof Swiper !== 'undefined' || customElements.get('swiper-container')) {
    initializeSwiper();
  } else {
    setTimeout(waitForSwiper, 100);
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', waitForSwiper);
} else {
  waitForSwiper();
}

// Mega Menu Animations with GSAP
function initMegaMenuAnimations() {
  // Natural Fabrics Mega Menu
  const naturalMenuGroup = document.getElementById('natural-fabrics-menu');
  const naturalMegaMenu = document.getElementById('natural-mega-menu');
  const naturalChevron = document.getElementById('natural-chevron-desktop');
  
  if (naturalMenuGroup && naturalMegaMenu && typeof gsap !== 'undefined') {
    let naturalMenuTimeline = null;
    
    naturalMenuGroup.addEventListener('mouseenter', () => {
      // Kill any existing animation
      if (naturalMenuTimeline) naturalMenuTimeline.kill();
      
      naturalMegaMenu.style.display = 'block';
      
      // Create timeline for smooth animation
      naturalMenuTimeline = gsap.timeline();
      
      // Animate mega menu container
      naturalMenuTimeline.fromTo(naturalMegaMenu,
        {
          opacity: 0,
          y: -20
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out"
        }
      );
      
      // Animate columns with stagger
      const columns = naturalMegaMenu.querySelectorAll('.mega-menu-column');
      naturalMenuTimeline.fromTo(columns,
        {
          opacity: 0,
          y: 10
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.25,
          stagger: 0.05,
          ease: "power2.out"
        },
        "-=0.2"
      );
      
      // Animate menu items with stagger
      const menuItems = naturalMegaMenu.querySelectorAll('.mega-menu-item');
      naturalMenuTimeline.fromTo(menuItems,
        {
          opacity: 0,
          x: -10
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.2,
          stagger: 0.02,
          ease: "power2.out"
        },
        "-=0.15"
      );
      
      // Rotate chevron
      if (naturalChevron) {
        gsap.to(naturalChevron, {
          rotation: 180,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    });
    
    naturalMenuGroup.addEventListener('mouseleave', () => {
      // Kill any existing animation
      if (naturalMenuTimeline) naturalMenuTimeline.kill();
      
      // Create reverse timeline
      naturalMenuTimeline = gsap.timeline({
        onComplete: () => {
          naturalMegaMenu.style.display = 'none';
        }
      });
      
      // Animate menu items out
      const menuItems = naturalMegaMenu.querySelectorAll('.mega-menu-item');
      naturalMenuTimeline.to(menuItems, {
        opacity: 0,
        x: -10,
        duration: 0.15,
        stagger: 0.01,
        ease: "power2.in"
      });
      
      // Animate columns out
      const columns = naturalMegaMenu.querySelectorAll('.mega-menu-column');
      naturalMenuTimeline.to(columns, {
        opacity: 0,
        y: 10,
        duration: 0.2,
        stagger: 0.03,
        ease: "power2.in"
      }, "-=0.1");
      
      // Animate mega menu container out
      naturalMenuTimeline.to(naturalMegaMenu, {
        opacity: 0,
        y: -20,
        duration: 0.25,
        ease: "power2.in"
      }, "-=0.15");
      
      // Rotate chevron back
      if (naturalChevron) {
        gsap.to(naturalChevron, {
          rotation: 0,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    });
  }
  
  // Synthetic Fabrics Mega Menu
  const syntheticMenuGroup = document.getElementById('synthetic-fabrics-menu');
  const syntheticMegaMenu = document.getElementById('synthetic-mega-menu');
  const syntheticChevron = document.getElementById('synthetic-chevron-desktop');
  
  if (syntheticMenuGroup && syntheticMegaMenu && typeof gsap !== 'undefined') {
    let syntheticMenuTimeline = null;
    
    syntheticMenuGroup.addEventListener('mouseenter', () => {
      // Kill any existing animation
      if (syntheticMenuTimeline) syntheticMenuTimeline.kill();
      
      syntheticMegaMenu.style.display = 'block';
      
      // Create timeline for smooth animation
      syntheticMenuTimeline = gsap.timeline();
      
      // Animate mega menu container
      syntheticMenuTimeline.fromTo(syntheticMegaMenu,
        {
          opacity: 0,
          y: -20
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out"
        }
      );
      
      // Animate columns with stagger
      const columns = syntheticMegaMenu.querySelectorAll('.mega-menu-column');
      syntheticMenuTimeline.fromTo(columns,
        {
          opacity: 0,
          y: 10
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.25,
          stagger: 0.05,
          ease: "power2.out"
        },
        "-=0.2"
      );
      
      // Animate menu items with stagger
      const menuItems = syntheticMegaMenu.querySelectorAll('.mega-menu-item');
      syntheticMenuTimeline.fromTo(menuItems,
        {
          opacity: 0,
          x: -10
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.2,
          stagger: 0.02,
          ease: "power2.out"
        },
        "-=0.15"
      );
      
      // Rotate chevron
      if (syntheticChevron) {
        gsap.to(syntheticChevron, {
          rotation: 180,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    });
    
    syntheticMenuGroup.addEventListener('mouseleave', () => {
      // Kill any existing animation
      if (syntheticMenuTimeline) syntheticMenuTimeline.kill();
      
      // Create reverse timeline
      syntheticMenuTimeline = gsap.timeline({
        onComplete: () => {
          syntheticMegaMenu.style.display = 'none';
        }
      });
      
      // Animate menu items out
      const menuItems = syntheticMegaMenu.querySelectorAll('.mega-menu-item');
      syntheticMenuTimeline.to(menuItems, {
        opacity: 0,
        x: -10,
        duration: 0.15,
        stagger: 0.01,
        ease: "power2.in"
      });
      
      // Animate columns out
      const columns = syntheticMegaMenu.querySelectorAll('.mega-menu-column');
      syntheticMenuTimeline.to(columns, {
        opacity: 0,
        y: 10,
        duration: 0.2,
        stagger: 0.03,
        ease: "power2.in"
      }, "-=0.1");
      
      // Animate mega menu container out
      syntheticMenuTimeline.to(syntheticMegaMenu, {
        opacity: 0,
        y: -20,
        duration: 0.25,
        ease: "power2.in"
      }, "-=0.15");
      
      // Rotate chevron back
      if (syntheticChevron) {
        gsap.to(syntheticChevron, {
          rotation: 0,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    });
  }
}

// Initialize mega menu animations when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMegaMenuAnimations);
} else {
  initMegaMenuAnimations();
}

// Cart count update (Shopify compatible)
function updateCartCount() {
  if (typeof fetch !== 'undefined') {
    fetch('/cart.js')
      .then(response => response.json())
      .then(cart => {
        const cartCountElement = document.querySelector('[data-cart-count]');
        if (cartCountElement) {
          if (cart.item_count > 0) {
            cartCountElement.textContent = cart.item_count;
            cartCountElement.style.display = 'flex';
          } else {
            cartCountElement.style.display = 'none';
          }
        }
      })
      .catch(error => {
        console.error('Error fetching cart:', error);
      });
  }
}

// Update cart count on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', updateCartCount);
} else {
  updateCartCount();
}

