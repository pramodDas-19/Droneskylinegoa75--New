// Mobile Menu Navigation Script for DroneSkylineGoa75
document.addEventListener('DOMContentLoaded', () => {
  
  // Use Event Delegation to listen on document clicks
  document.addEventListener('click', (event) => {
    
    // ─── NAV MOBILE MENU TOGGLE ──────────────────────────────────
    const toggleBtn = event.target.closest('.nav-toggle');
    if (toggleBtn) {
      const navMenu = document.querySelector('.nav-links');
      if (navMenu) {
        const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        toggleBtn.setAttribute('aria-expanded', String(!expanded));
        navMenu.classList.toggle('show');
      }
      return; // Handled
    }

    // ─── DROPDOWN TOGGLE ──────────────────────────────────────────
    const dropdownToggle = event.target.closest('.dropdown-toggle');
    if (dropdownToggle) {
      // Toggle dropdown on mobile
      const isMobile = window.innerWidth <= 900;
      if (isMobile) {
        event.preventDefault();
        const parentDropdown = dropdownToggle.closest('.nav-item-dropdown');
        const dropdownMenu = parentDropdown ? parentDropdown.querySelector('.dropdown-menu') : null;
        
        if (dropdownMenu) {
          const expanded = dropdownToggle.getAttribute('aria-expanded') === 'true';
          dropdownToggle.setAttribute('aria-expanded', String(!expanded));
          dropdownMenu.classList.toggle('show');
        }
      }
      return; // Handled
    }

    // ─── CLICK OUTSIDE TO CLOSE ───────────────────────────────────
    // Close dropdowns when clicking outside
    if (!event.target.closest('.nav-item-dropdown')) {
      const activeDropdownMenus = document.querySelectorAll('.dropdown-menu.show');
      activeDropdownMenus.forEach(menu => menu.classList.remove('show'));
      
      const activeDropdownToggles = document.querySelectorAll('.dropdown-toggle[aria-expanded="true"]');
      activeDropdownToggles.forEach(toggle => toggle.setAttribute('aria-expanded', 'false'));
    }

    // Close mobile nav menu when clicking outside header area
    if (!event.target.closest('nav')) {
      const navLinks = document.querySelector('.nav-links.show');
      const toggle = document.querySelector('.nav-toggle[aria-expanded="true"]');
      if (navLinks) {
        navLinks.classList.remove('show');
      }
      if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Re-adjust menus if window is resized above mobile threshold
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      const navLinks = document.querySelector('.nav-links');
      const toggle = document.querySelector('.nav-toggle');
      const dropdownMenus = document.querySelectorAll('.dropdown-menu');
      const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

      if (navLinks) navLinks.classList.remove('show');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
      dropdownMenus.forEach(menu => menu.classList.remove('show'));
      dropdownToggles.forEach(toggle => toggle.setAttribute('aria-expanded', 'false'));
    }
  });
});
