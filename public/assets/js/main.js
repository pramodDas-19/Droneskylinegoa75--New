// Global scripts and scroll animations for DroneSkylineGoa75
document.addEventListener('DOMContentLoaded', () => {
  
  // ─── NAV SCROLL STYLE ──────────────────────────────────────────
  const handleNavbarScroll = () => {
    const nav = document.querySelector('nav');
    if (!nav) return;
    
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  // Run on load and on scroll
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  setTimeout(handleNavbarScroll, 100); // safety fallback

  // ─── SCROLL REVEAL ANIMATIONS ─────────────────────────────────
  const initScrollReveal = () => {
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length === 0) return;

    // Use Intersection Observer for highly performant scroll triggers
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once animated, we don't need to observe it anymore
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12, // element is 12% visible
      rootMargin: '0px 0px -40px 0px' // offset bottom triggers slightly for better feel
    });

    revealElements.forEach(el => revealObserver.observe(el));
  };

  // Run scroll reveal setup
  if ('IntersectionObserver' in window) {
    initScrollReveal();
  } else {
    // Fallback for older browsers
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => el.classList.add('visible'));
  }
});
