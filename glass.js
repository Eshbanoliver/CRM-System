// ===============================================
// GLASSMORPHISM ENHANCEMENT SCRIPT
// Provides intersection observer animations and smooth interactions
// ===============================================

(function() {
  'use strict';
  
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  // Early return if reduced motion is preferred
  if (prefersReducedMotion) {
    console.log('Glassmorphism animations disabled due to prefers-reduced-motion setting');
    return;
  }

  // Intersection Observer for reveal animations
  function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal, .glass-card, .dashboard-card');
    
    if (revealElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Add a small delay for staggered animation
          setTimeout(() => {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
          }, index * 100);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  // Enhanced button interactions
  function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn, .btn-glass, .btn-login');
    
    buttons.forEach(button => {
      button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
      });
      
      button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
      });
      
      button.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(0) scale(0.98)';
      });
      
      button.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-2px) scale(1)';
      });
    });
  }

  // Progress bar animations
  function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    progressBars.forEach(bar => {
      const width = bar.style.width || bar.getAttribute('style')?.match(/width:\s*([^;]+)/)?.[1] || '0%';
      bar.style.width = '0%';
      
      setTimeout(() => {
        bar.style.width = width;
      }, 300);
    });
  }

  // Card hover effects
  function initCardEffects() {
    const cards = document.querySelectorAll('.card, .dashboard-card, .glass-card');
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        if (!this.classList.contains('no-hover')) {
          this.style.transform = 'translateY(-4px)';
          this.style.boxShadow = '0 16px 48px rgba(0, 0, 0, 0.2)';
        }
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '';
      });
    });
  }

  // Smooth modal animations
  function initModalAnimations() {
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
      modal.addEventListener('show.bs.modal', function() {
        const dialog = this.querySelector('.modal-dialog');
        dialog.style.transform = 'translate(0, -50px) scale(0.9)';
        dialog.style.opacity = '0';
        
        setTimeout(() => {
          dialog.style.transform = 'translate(0, 0) scale(1)';
          dialog.style.opacity = '1';
        }, 10);
      });
    });
  }

  // Staggered table row animations
  function initTableAnimations() {
    const tables = document.querySelectorAll('.table tbody');
    
    tables.forEach(tbody => {
      const rows = tbody.querySelectorAll('tr');
      rows.forEach((row, index) => {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
          row.style.opacity = '1';
          row.style.transform = 'translateX(0)';
          row.style.transition = 'all 0.3s ease';
        }, index * 50);
      });
    });
  }

  // Add loading skeleton effect
  function addSkeletonLoaders() {
    const loadingElements = document.querySelectorAll('[data-loading="true"]');
    
    loadingElements.forEach(element => {
      element.classList.add('skeleton');
    });
  }

  // Theme detection and management
  function initThemeManagement() {
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    function updateTheme(e) {
      document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
    
    // Set initial theme
    updateTheme(darkModeQuery);
    
    // Listen for changes
    darkModeQuery.addEventListener('change', updateTheme);
  }

  // Performance optimization: debounced scroll handler
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // Parallax effect for background elements (subtle)
  function initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.parallax-bg');
    
    const handleScroll = debounce(() => {
      const scrollTop = window.pageYOffset;
      
      parallaxElements.forEach(element => {
        const speed = element.dataset.parallaxSpeed || 0.5;
        const yPos = -(scrollTop * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    }, 16); // ~60fps
    
    if (parallaxElements.length > 0) {
      window.addEventListener('scroll', handleScroll);
    }
  }

  // Add glassmorphism classes to existing elements
  function applyGlassmorphismClasses() {
    // Apply glass effects to existing components
    const elementsToEnhance = [
      { selector: '.card:not(.login-card)', classes: ['glass', 'glass-card', 'hover-float'] },
      { selector: '.navbar, .nav', classes: ['glass', 'glass-toolbar'] },
      { selector: '.modal-content', classes: ['glass-modal'] },
      { selector: '.dropdown-menu', classes: ['glass'] },
      { selector: '.alert', classes: ['glass'] },
      { selector: '.table', classes: ['glass-table'] },
      { selector: '.progress', classes: ['glass'] },
      { selector: '.badge', classes: ['glass'] },
      { selector: '.dashboard-card', classes: ['glass', 'glass-card', 'hover-float', 'reveal'] },
      { selector: '.login-card', classes: ['glass-solid'] }
    ];

    elementsToEnhance.forEach(({ selector, classes }) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(element => {
        classes.forEach(className => {
          element.classList.add(className);
        });
      });
    });

    // Add reveal class to sections for scroll animations
    const sections = document.querySelectorAll('.section, .dashboard-section, .content-section');
    sections.forEach(section => {
      section.classList.add('reveal');
    });
  }

  // Enhanced form interactions
  function initFormEnhancements() {
    const inputs = document.querySelectorAll('.form-control, .form-select');
    
    inputs.forEach(input => {
      input.addEventListener('focus', function() {
        this.parentNode.classList.add('input-focused');
      });
      
      input.addEventListener('blur', function() {
        this.parentNode.classList.remove('input-focused');
      });
    });
  }

  // Initialize all enhancements
  function init() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    console.log('Initializing glassmorphism enhancements...');

    // Apply glassmorphism classes first
    applyGlassmorphismClasses();

    // Initialize all animations and interactions
    initRevealAnimations();
    initButtonEffects();
    initCardEffects();
    initModalAnimations();
    initFormEnhancements();
    initThemeManagement();
    initParallaxEffects();
    
    // Animate existing progress bars
    setTimeout(animateProgressBars, 500);
    
    // Add skeleton loaders
    addSkeletonLoaders();

    console.log('Glassmorphism enhancements initialized successfully!');
  }

  // Auto-initialize when script loads
  init();

  // Expose some functions globally for dynamic content
  window.GlassmorphismEffects = {
    refreshAnimations: () => {
      initRevealAnimations();
      animateProgressBars();
    },
    applyToNewElement: (element, classes) => {
      classes.forEach(className => {
        element.classList.add(className);
      });
    }
  };

})();