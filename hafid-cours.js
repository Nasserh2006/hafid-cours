// 1. Révélation douce des sections sous la ligne de flottaison (jamais bloquante)
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  window.addEventListener('load', () => {
    setTimeout(() => {
      revealElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) {
          el.classList.add('is-visible');
        }
      });
    }, 350);
  });
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

// 2. Rail actif dans la colonne sticky "La méthode"
const methodSteps = document.querySelectorAll('.method-step[id]');
const railLinks = document.querySelectorAll('.rail-link[data-step]');

if ('IntersectionObserver' in window && methodSteps.length && railLinks.length) {
  const stepObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          railLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.step === id);
          });
        }
      });
    },
    { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
  );

  methodSteps.forEach((step) => stepObserver.observe(step));
}

// 3. FAQ : accordéon sur mobile/tablette, bascule au clic sur desktop tactile/clavier
const faqCards = document.querySelectorAll('.faq-card');
const mobileQuery = window.matchMedia('(max-width: 900px)');

faqCards.forEach((card) => {
  card.addEventListener('click', () => {
    if (mobileQuery.matches) {
      const willOpen = !card.classList.contains('is-open');
      faqCards.forEach((other) => {
        other.classList.remove('is-open');
        other.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        card.classList.add('is-open');
        card.setAttribute('aria-expanded', 'true');
      }
    } else {
      const isFlipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-expanded', String(isFlipped));
    }
  });
});

mobileQuery.addEventListener('change', () => {
  faqCards.forEach((card) => {
    card.classList.remove('is-open', 'is-flipped');
    card.setAttribute('aria-expanded', 'false');
  });
});
