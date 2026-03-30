export function renderFooter() {
  const footerContainer = document.getElementById('footer-container');
  if (!footerContainer) return;

  footerContainer.innerHTML = `
    <footer class="bg-card pt-16 pb-8 border-t border-line mt-20">
      <div class="container-app">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div class="col-span-1 md:col-span-2">
            <a href="index.html" class="flex items-center gap-2 group mb-6 inline-flex">
              <div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-heading font-bold text-xl group-hover:bg-primary-hover transition-colors">
                K
              </div>
              <span class="font-heading font-extrabold text-2xl tracking-tighter">KRETI</span>
            </a>
            <p class="text-secondary max-w-sm text-[15px] leading-relaxed mb-8">
              We specialize in creating exceptional digital experiences that drive growth, engage audiences, and build lasting relationships for ambitious brands.
            </p>
            <div class="flex items-center gap-4">
              <!-- Social Icons -->
              <a href="#" class="w-10 h-10 rounded-full bg-background flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" class="w-10 h-10 rounded-full bg-background flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" class="w-10 h-10 rounded-full bg-background flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 class="font-heading font-semibold text-lg mb-6">Quick Links</h4>
            <ul class="flex flex-col gap-4">
              <li><a href="about.html" class="text-secondary hover:text-primary transition-colors text-sm">About Us</a></li>
              <li><a href="services.html" class="text-secondary hover:text-primary transition-colors text-sm">Services</a></li>
              <li><a href="#" class="text-secondary hover:text-primary transition-colors text-sm">Portfolio</a></li>
              <li><a href="contact.html" class="text-secondary hover:text-primary transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-heading font-semibold text-lg mb-6">Contact Us</h4>
            <ul class="flex flex-col gap-4 text-sm text-secondary">
              <li class="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>123 Innovation Drive,<br>Tech City, TC 10010</span>
              </li>
              <li class="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:hello@kreti.com" class="hover:text-primary transition-colors">hello@kreti.com</a>
              </li>
              <li class="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+15551234567" class="hover:text-primary transition-colors">+1 (555) 123-4567</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div class="pt-8 border-t border-line flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-xs text-secondary">
            &copy; ${new Date().getFullYear()} KRETI. All rights reserved.
          </p>
          <div class="flex gap-4 text-xs text-secondary">
            <a href="#" class="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
