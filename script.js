// Portfólio: João Pedro Livino Bernardino (@un.dashed)

const ARTWORKS = [
  {
    src: 'assets/express-show.jpg',
    tag: 'Elgaly Express',
    title: 'Sem Tempo Para Descanso',
    desc: 'Pôster promocional do Elgaly Express combinando estética de quadrinhos, texturas halftone, tipografia expressiva e personagens em plena correria de entregas.'
  },
  {
    src: 'assets/helltower-show.jpg',
    tag: 'Projeto Mestre',
    title: 'Assault on the Helltower',
    desc: 'Pôster conceitual (Primordial) do meu projeto mestre em desenvolvimento, explorando paleta roxa atmosférica, silhuetas fortes e arquitetura monumental.'
  },
  {
    src: 'assets/unnamed-show.jpg',
    tag: 'Arte Mista',
    title: 'Unnamed Creatures',
    desc: 'Composição que mistura fotografia real, ilustração em estilo sticker, retícula halftone e narrativa visual inspirada em caixas de diálogo de jogos.'
  },
  {
    src: 'assets/woods-show.jpg',
    tag: 'Pôster',
    title: 'Creature in the Woods',
    desc: 'Pôster minimalista de alto contraste construído com formas geométricas chapadas, textura sutil e composição vertical.'
  }
];

// Menu mobile
const navMenuBtn = document.getElementById('navMenuBtn');
const navLinks = document.getElementById('navLinks');
const navLinkItems = Array.from(document.querySelectorAll('.nav-link'));

if (navMenuBtn && navLinks) {
  navMenuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinkItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (event) => {
    if (!navLinks.contains(event.target) && !navMenuBtn.contains(event.target)) {
      navLinks.classList.remove('open');
      navMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

// Scroll reveal suave
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );

  revealElements.forEach((el) => {
    if (!el.classList.contains('is-revealed')) {
      revealObserver.observe(el);
    }
  });
} else {
  revealElements.forEach((el) => el.classList.add('is-revealed'));
}

// Seção ativa na navegação
const sectionIds = ['sobre', 'artes', 'elgaly-express', 'helltower', 'musica', 'contato'];
const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinkItems.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.38 }
  );

  sections.forEach((section) => spyObserver.observe(section));
}

// Lightbox da galeria
const lightbox = document.getElementById('artLightbox');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTag = document.getElementById('lightboxTag');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const lightboxCounter = document.getElementById('lightboxCounter');

let currentArtIndex = 0;

function renderLightbox(index) {
  currentArtIndex = (index + ARTWORKS.length) % ARTWORKS.length;
  const art = ARTWORKS[currentArtIndex];
  lightboxImg.src = art.src;
  lightboxImg.alt = art.title;
  lightboxTag.textContent = art.tag;
  lightboxTitle.textContent = art.title;
  lightboxDesc.textContent = art.desc;
  lightboxCounter.textContent = `${currentArtIndex + 1} / ${ARTWORKS.length}`;
}

function openLightbox(index) {
  renderLightbox(index);
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('.poster-card').forEach((card) => {
  card.addEventListener('click', () => {
    openLightbox(Number(card.dataset.artIndex || 0));
  });
});

const openHelltowerPoster = document.getElementById('openHelltowerPoster');
if (openHelltowerPoster) {
  openHelltowerPoster.addEventListener('click', () => openLightbox(1));
}

lightboxBackdrop.addEventListener('click', closeLightbox);
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => renderLightbox(currentArtIndex - 1));
lightboxNext.addEventListener('click', () => renderLightbox(currentArtIndex + 1));

document.addEventListener('keydown', (event) => {
  if (lightbox.hidden) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') renderLightbox(currentArtIndex - 1);
  if (event.key === 'ArrowRight') renderLightbox(currentArtIndex + 1);
});

// Controle do vídeo de fundo do Helltower
const helltowerVideo = document.getElementById('helltowerVideo');
const videoToggleBtn = document.getElementById('videoToggleBtn');

if (helltowerVideo && videoToggleBtn) {
  helltowerVideo.muted = true;
  helltowerVideo.defaultMuted = true;
  helltowerVideo.playsInline = true;

  const updateToggleUI = (isPaused) => {
    videoToggleBtn.textContent = isPaused ? 'Reproduzir vídeo' : 'Pausar vídeo';
    videoToggleBtn.setAttribute('aria-pressed', String(isPaused));
    videoToggleBtn.setAttribute('aria-label', isPaused ? 'Reproduzir vídeo de fundo' : 'Pausar vídeo de fundo');
  };

  helltowerVideo.addEventListener('play', () => updateToggleUI(false));
  helltowerVideo.addEventListener('pause', () => updateToggleUI(true));

  const tryPlay = () => {
    const promise = helltowerVideo.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => updateToggleUI(true));
    }
  };

  tryPlay();

  videoToggleBtn.addEventListener('click', () => {
    if (helltowerVideo.paused) {
      tryPlay();
    } else {
      helltowerVideo.pause();
    }
  });
}

// Copiar @un.dashed
const copyInstaBtn = document.getElementById('copyInstaBtn');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

if (copyInstaBtn) {
  copyInstaBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('@un.dashed');
      showToast('@un.dashed copiado!');
    } catch {
      showToast('Instagram: @un.dashed');
    }
  });
}
