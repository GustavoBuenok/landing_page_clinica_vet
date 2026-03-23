import './style.css'

const mobileMenu = document.getElementById('mobile-menu');
const nav = document.getElementById('nav');
const header = document.getElementById('header');
const contactForm = document.getElementById('contact-form');

mobileMenu.addEventListener('click', () => {
  nav.classList.toggle('active');

  const spans = mobileMenu.querySelectorAll('span');
  spans[0].style.transform = nav.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : '';
  spans[1].style.opacity = nav.classList.contains('active') ? '0' : '1';
  spans[2].style.transform = nav.classList.contains('active') ? 'rotate(-45deg) translate(6px, -6px)' : '';
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = header.offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      if (nav.classList.contains('active')) {
        nav.classList.remove('active');
        const spans = mobileMenu.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
      }
    }
  });
});

let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
  }

  lastScroll = currentScroll;
});

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.service-card, .stat, .info-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    pet: document.getElementById('pet').value,
    message: document.getElementById('message').value
  };

  console.log('Form submitted:', formData);

  const submitButton = contactForm.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;
  submitButton.textContent = 'Enviando...';
  submitButton.disabled = true;

  setTimeout(() => {
    alert('Mensagem enviada com sucesso! Em breve entraremos em contato.');
    contactForm.reset();
    submitButton.textContent = originalText;
    submitButton.disabled = false;
  }, 1500);
});

document.querySelectorAll('.stat-number').forEach(stat => {
  const updateCount = () => {
    const target = stat.textContent;
    const isPercentage = target.includes('%');
    const isPlus = target.includes('+');
    const numericValue = parseInt(target.replace(/\D/g, ''));

    if (isNaN(numericValue)) return;

    let current = 0;
    const increment = numericValue / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        current = numericValue;
        clearInterval(timer);
      }

      let displayValue = Math.floor(current);
      if (numericValue >= 1000) {
        displayValue = (displayValue / 1000).toFixed(0) + 'k';
      }
      if (isPlus) displayValue += '+';
      if (isPercentage) displayValue += '%';

      stat.textContent = displayValue;
    }, 30);
  };

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        updateCount();
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statObserver.observe(stat);
});
