document.addEventListener('DOMContentLoaded', () => {
  // 1. Joriy sahifaga qarab active class qo'yish
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    }
  });

  // 2. Mobil menyu toggle
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  toggle?.addEventListener('click', () => menu?.classList.toggle('active'));

  // 3. Scroll Progress Bar
  const scrollBar = document.querySelector('.scroll-bar');
  function updateScrollProgress() {
    if (!scrollBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : '0%';
  }
  window.addEventListener('scroll', updateScrollProgress);
  updateScrollProgress();

  // 4. Skills sahifasida progress bar animatsiyasi
  const skillFills = document.querySelectorAll('.skill-fill');
  if (skillFills.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillFills.forEach((fill, i) => {
            setTimeout(() => {
              fill.style.width = `${fill.dataset.level || '85'}%`;
            }, i * 80);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    observer.observe(document.querySelector('.skills-grid') || document.body);
  }

  // 5. Contact form submit animatsiyasi
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...';
    btn.disabled = true;
    
    await new Promise(r => setTimeout(r, 1800));
    btn.innerHTML = '<i class="fas fa-check"></i> Muvaffaqiyatli yuborildi!';
    btn.style.background = 'linear-gradient(135deg, #8fd69a, #6dc6a8)';
    contactForm.reset();
    
    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  });

  // 6. Yilni avtomatik yangilash
  document.getElementById('year').textContent = new Date().getFullYear();
});