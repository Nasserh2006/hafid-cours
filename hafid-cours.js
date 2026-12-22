// 1. Bordure subtile sur le header translucide au scroll
const siteHeader = document.getElementById('siteHeader');
if (siteHeader) {
  const onScroll = () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 10);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// 2. Menu mobile compact
const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');

if (menuToggle && mobileDrawer) {
  const closeMenu = () => {
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.hidden = true;
  };

  menuToggle.addEventListener('click', () => {
    const willOpen = mobileDrawer.hidden;
    mobileDrawer.hidden = !willOpen;
    menuToggle.classList.toggle('is-open', willOpen);
    menuToggle.setAttribute('aria-expanded', String(willOpen));
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && !mobileDrawer.hidden) {
      closeMenu();
    }
  });
}

// 3. Révélation douce des blocs au scroll (non-bloquante)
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
    { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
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
    }, 300);
  });
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

// 4. Rail actif dans la colonne sticky "Ma méthode"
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
    { rootMargin: '-28% 0px -58% 0px', threshold: 0 }
  );

  methodSteps.forEach((step) => stepObserver.observe(step));
}

// 5. FAQ : accordéon sur mobile/tablette, flip 3D sur desktop
const faqCards = document.querySelectorAll('.faq-card');
const mobileQuery = window.matchMedia('(max-width: 960px)');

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
