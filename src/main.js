import { renderHeader } from './components/Header.js';
import { renderFooter } from './components/Footer.js';
import { initAnimations } from './components/Animations.js';
import { initFAQ } from './components/FAQ.js';

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  
  // Initialize animations after a short delay to ensure DOM is ready
  setTimeout(() => {
    initAnimations();
    initFAQ();
  }, 100);
});
