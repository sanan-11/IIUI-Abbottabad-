/* ==========================================================================
   IIUI School & College Abbottabad Campus - Interaction Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
   * 1. Page Preloader Fade-out
   * --------------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  
  // Hide preloader once window is completely loaded
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      // Trigger initial scroll reveals
      triggerScrollReveal();
    }, 800); // Small delay to enjoy the preloader animations
  });

  // Fallback in case load event takes too long
  setTimeout(() => {
    if (!preloader.classList.contains('fade-out')) {
      preloader.classList.add('fade-out');
      triggerScrollReveal();
    }
  }, 3000);


  /* ---------------------------------------------------------
   * 2. Header Scroll Effect & Mobile Nav Toggle
   * --------------------------------------------------------- */
  const header = document.querySelector('.main-header');
  const navToggleBtn = document.getElementById('navToggleBtn');
  const navMenu = document.getElementById('navMenu');
  
  // Header scroll detection
  const handleScrollHeader = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScrollHeader);
  handleScrollHeader(); // Trigger initially
  
  // Mobile Nav Toggle
  navToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('nav-menu-open');
    navMenu.classList.toggle('active');
  });
  
  // Close menu when clicking navigation links
  const navLinks = document.querySelectorAll('.nav-menu a:not(.dropdown-toggle)');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      document.body.classList.remove('nav-menu-open');
      navMenu.classList.remove('active');
    });
  });

  // Mobile Dropdown toggles
  const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
  dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const parent = toggle.parentElement;
        parent.classList.toggle('open');
      }
    });
  });


  /* ---------------------------------------------------------
   * 3. Intersection Observer for Scroll Reveals
   * --------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal-fade, .reveal-up, .reveal-left, .reveal-right');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Once revealed, no need to track again
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  const triggerScrollReveal = () => {
    revealElements.forEach(el => revealObserver.observe(el));
  };


  /* ---------------------------------------------------------
   * 4. Interactive Counter Animations (Stats Section)
   * --------------------------------------------------------- */
  const statsGrid = document.getElementById('statsGrid');
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersAnimated = false;
  
  const animateCounters = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const duration = 2000; // Animation duration in ms
      const startTime = performance.now();
      
      const updateNumber = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing function (easeOutQuad)
        const easeProgress = progress * (2 - progress);
        const currentValue = Math.floor(easeProgress * target);
        
        stat.textContent = currentValue;
        
        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          stat.textContent = target; // Ensure exact final value
        }
      };
      
      requestAnimationFrame(updateNumber);
    });
  };
  
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        animateCounters();
        countersAnimated = true;
        statsObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });
  
  if (statsGrid) {
    statsObserver.observe(statsGrid);
  }


  /* ---------------------------------------------------------
   * 5. Academic Programs Tabs Switcher
   * --------------------------------------------------------- */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  window.switchAcademicTab = (tabId) => {
    // Deactivate all buttons and panes
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabPanes.forEach(pane => pane.classList.remove('active'));
    
    // Activate target
    const targetBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    const targetPane = document.getElementById(tabId);
    
    if (targetBtn && targetPane) {
      targetBtn.classList.add('active');
      targetPane.classList.add('active');
    }
  };

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      window.switchAcademicTab(tabId);
    });
  });


  /* ---------------------------------------------------------
   * 6. Testimonial Slider Carousel
   * --------------------------------------------------------- */
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('sliderDots');
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  let currentSlideIndex = 0;
  let slideInterval;
  
  const showSlide = (index) => {
    // Normalize slide index
    if (index >= slides.length) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = slides.length - 1;
    else currentSlideIndex = index;
    
    // Update slide classes
    slides.forEach((slide, idx) => {
      if (idx === currentSlideIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });
    
    // Update dots
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, idx) => {
      if (idx === currentSlideIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };
  
  const startAutoplay = () => {
    stopAutoplay();
    slideInterval = setInterval(() => {
      showSlide(currentSlideIndex + 1);
    }, 6000);
  };
  
  const stopAutoplay = () => {
    if (slideInterval) clearInterval(slideInterval);
  };
  
  // Navigation Event Listeners
  if (nextBtn && prevBtn && dotsContainer) {
    nextBtn.addEventListener('click', () => {
      stopAutoplay();
      showSlide(currentSlideIndex + 1);
      startAutoplay();
    });
    
    prevBtn.addEventListener('click', () => {
      stopAutoplay();
      showSlide(currentSlideIndex - 1);
      startAutoplay();
    });
    
    // Build dots and events
    dotsContainer.innerHTML = '';
    slides.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (idx === 0) dot.classList.add('active');
      dot.setAttribute('data-index', idx);
      dot.addEventListener('click', () => {
        stopAutoplay();
        showSlide(idx);
        startAutoplay();
      });
      dotsContainer.appendChild(dot);
    });
    
    startAutoplay();
  }


  /* ---------------------------------------------------------
   * 7. Lightbox Gallery Viewer
   * --------------------------------------------------------- */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const captionTitle = document.getElementById('lightboxCaptionTitle');
  const captionDesc = document.getElementById('lightboxCaptionDesc');
  
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.getAttribute('data-image');
      const imgTitle = item.getAttribute('data-title');
      const imgDesc = item.getAttribute('data-desc');
      
      lightboxImg.src = imgSrc;
      lightboxImg.alt = imgTitle;
      captionTitle.textContent = imgTitle;
      captionDesc.textContent = imgDesc;
      
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock body scrolling
    });
  });
  
  const closeLightbox = () => {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scroll
    setTimeout(() => {
      lightboxImg.src = '';
    }, 400);
  };
  
  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }
  
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }
  
  // Close lightbox with ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
      closeLightbox();
    }
  });


  /* ---------------------------------------------------------
   * 8. Admissions Timeline Progress & Scroll Indicator
   * --------------------------------------------------------- */
  const timelineProgress = document.getElementById('timelineProgress');
  const timelineSteps = document.querySelectorAll('.timeline-step');
  
  const handleScrollTimeline = () => {
    if (!timelineProgress || timelineSteps.length === 0) return;
    
    const timelineContainer = document.querySelector('.timeline-container');
    const containerRect = timelineContainer.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Calculate how far down the timeline container is scrolled relative to view
    const triggerOffset = windowHeight * 0.7; // Trigger timeline filling when 70% down screen
    const containerTopRelative = containerRect.top - triggerOffset;
    const containerHeight = containerRect.height;
    
    let progressPercent = 0;
    
    if (containerTopRelative < 0) {
      progressPercent = Math.min((Math.abs(containerTopRelative) / containerHeight) * 100, 100);
    }
    
    timelineProgress.style.height = `${progressPercent}%`;
    
    // Activate step markers when progress line passes them
    timelineSteps.forEach(step => {
      const stepRect = step.getBoundingClientRect();
      if (stepRect.top < windowHeight * 0.65) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });
  };
  
  window.addEventListener('scroll', handleScrollTimeline);
  handleScrollTimeline(); // Run initially


  /* ---------------------------------------------------------
   * 9. Form Submission Handler (Mock Process)
   * --------------------------------------------------------- */
  window.handleInquirySubmit = (event) => {
    event.preventDefault();
    const form = document.getElementById('inquiryForm');
    const statusMsg = document.getElementById('formStatusMsg');
    const submitBtn = form.querySelector('button[type="submit"]');
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting Details...';
    
    // Simulate API request delay
    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Inquiry Form';
      
      statusMsg.className = 'form-status-msg success';
      statusMsg.textContent = 'Thank you! Your inquiry was submitted. The Abbottabad Campus registration desk will contact you soon.';
      
      // Auto fadeout success message after 6 seconds
      setTimeout(() => {
        statusMsg.style.display = 'none';
      }, 6000);
    }, 1500);
  };
});
