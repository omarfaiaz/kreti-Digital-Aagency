export function renderHeader() {
  const headerContainer = document.getElementById('header-container');
  if (!headerContainer) return;

  headerContainer.innerHTML = `
    <header class="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-line transition-all duration-300">
      <div class="container-app mx-auto flex items-center justify-between py-5">
        <!-- Logo -->
        <a href="index.html" class="flex items-center gap-2 group">
          <div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-heading font-bold text-xl group-hover:bg-primary-hover transition-colors">
            K
          </div>
          <span class="font-heading font-extrabold text-2xl tracking-tighter">KRETI</span>
        </a>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-8">
          <a href="about.html" class="nav-link font-semibold text-[15px]">About us</a>
          <a href="services.html" class="nav-link font-semibold text-[15px]">Our services</a>
          <a href="#" class="nav-link font-semibold text-[15px]">Our work</a>
        </nav>

        <!-- CTA & Mobile Toggle -->
        <div class="flex items-center gap-4">
          <a href="contact.html" class="hidden md:flex bg-main text-white px-6 py-2.5 rounded-pill font-medium text-sm transition-transform hover:-translate-y-0.5 hover:bg-gray-800 items-center justify-center gap-2">
            Work with us
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          
          <button id="mobile-menu-btn" class="md:hidden p-2 text-main focus:outline-none" aria-label="Toggle Navigation">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Menu -->
      <div id="mobile-menu" class="hidden md:hidden bg-background border-t border-line absolute w-full left-0 top-full flex-col shadow-lg pb-6">
        <a href="about.html" class="block px-6 py-4 border-b border-line text-main font-medium hover:text-primary transition-colors">About us</a>
        <a href="services.html" class="block px-6 py-4 border-b border-line text-main font-medium hover:text-primary transition-colors">Our services</a>
        <a href="#" class="block px-6 py-4 border-b border-line text-main font-medium hover:text-primary transition-colors">Our work</a>
        <div class="px-6 pt-6">
          <a href="contact.html" class="flex w-full justify-center btn-primary py-3 px-6">
            Work with us
          </a>
        </div>
      </div>
    </header>
  `;

  // Mobile Menu Logic
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex');
      
      const iconPath = mobileMenu.classList.contains('hidden') 
        ? "M4 6h16M4 12h16M4 18h16" 
        : "M6 18L18 6M6 6l12 12";
        
      mobileMenuBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${iconPath}" />
        </svg>
      `;
    });
  }
}
