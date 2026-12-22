// 1. Barre de progression de lecture en haut de l'écran
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgress) {
    scrollProgress.style.width = `${percent}%`;
  }
}, { passive: true });

// 2. Apparition douce des sections au scroll
const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach((el) => observer.observe(el));

// 3. FAQ : accordéon au clic sur mobile/tablette
const faqCards = document.querySelectorAll('.faq-card');

faqCards.forEach((card) => {
  card.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 900px)').matches) {
      const isOpen = card.classList.toggle('is-open');
      card.setAttribute('aria-expanded', String(isOpen));
    }
  });
});