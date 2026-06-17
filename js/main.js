/**
 * TopDeal Services Revamp - Main JS Core Layout Logic
 * Handlers: Sticky navbar shrinkage, active state class synchronization, mobile drawer events.
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initActiveNavLinks();
  initMobileMenu();
});

/**
 * Adds scroll listener to shrink header when page moves down
 */
function initStickyHeader() {
  const header = document.querySelector('.header-wrapper');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('shrunk');
    } else {
      header.classList.remove('shrunk');
    }
  };

  // Run on load in case of direct anchored scroll loading
  handleScroll();
  window.addEventListener('scroll', handleScroll);
}

/**
 * Automates active CSS class injection for matching header navigation links
 */
function initActiveNavLinks() {
  const path = window.location.pathname;
  const pageName = path.split('/').pop() || 'index.html';
  
  const navLinks = document.querySelectorAll('.nav-link, .dropdown-link');
  let activeFound = false;

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    
    const linkPage = href.split('/').pop();
    
    if (pageName === linkPage) {
      link.classList.add('active');
      activeFound = true;
      
      // If inside a dropdown, also highlight the parent dropdown toggle
      const parentDropdown = link.closest('.dropdown');
      if (parentDropdown) {
        const toggle = parentDropdown.querySelector('.dropdown-toggle');
        if (toggle) toggle.classList.add('active');
      }
    } else {
      link.classList.remove('active');
    }
  });

  // Default fallback to Home page link if nothing matched
  if (!activeFound) {
    const homeLinks = document.querySelectorAll('a[href="index.html"]');
    homeLinks.forEach(link => link.classList.add('active'));
  }
}

/**
 * Handles hamburger icon events, drawer sliders, and dim overlay layers
 */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const closeBtn = document.querySelector('.sidebar-close');
  const overlay = document.querySelector('.sidebar-overlay');
  const sidebar = document.querySelector('.sidebar-menu');

  if (!hamburger || !overlay || !sidebar) return;

  const openSidebar = () => {
    sidebar.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock scrolling
  };

  const closeSidebar = () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = ''; // Unlock scrolling
  };

  hamburger.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);

  // Auto-close drawer if desktop width triggers standard desktop boundaries
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && sidebar.classList.contains('active')) {
      closeSidebar();
    }
  });
}
