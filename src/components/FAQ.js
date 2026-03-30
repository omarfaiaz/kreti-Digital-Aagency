export function initFAQ() {
  const faqButtons = document.querySelectorAll('.faq-button');
  
  faqButtons.forEach(button => {
    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      const contentId = button.getAttribute('aria-controls');
      const content = document.getElementById(contentId);
      const icon = button.querySelector('.fa-icon');

      // Close all others
      faqButtons.forEach(otherBtn => {
        if (otherBtn !== button) {
          otherBtn.setAttribute('aria-expanded', 'false');
          const otherContent = document.getElementById(otherBtn.getAttribute('aria-controls'));
          if (otherContent) {
            otherContent.style.maxHeight = '0';
            otherContent.style.opacity = '0';
          }
          const otherIcon = otherBtn.querySelector('.fa-icon');
          if (otherIcon) {
            otherIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />`;
          }
        }
      });

      // Toggle current
      button.setAttribute('aria-expanded', !isExpanded);
      
      if (!isExpanded) {
        content.style.maxHeight = content.scrollHeight + 'px';
        content.style.opacity = '1';
        if (icon) icon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />`;
      } else {
        content.style.maxHeight = '0';
        content.style.opacity = '0';
        if (icon) icon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />`;
      }
    });
  });
}
