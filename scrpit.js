const roles = [
  "Full-Stack Developer in Progress",
  "BCA Student",
  "AI & Web Enthusiast",
  "Backend Fundamentals Learner"
];

const typingTarget = document.querySelector('.typing');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {
  if (!typingTarget) return;

  const currentRole = roles[roleIndex];
  typingTarget.textContent = currentRole.slice(0, charIndex);

  if (!isDeleting) {
    charIndex += 1;
    if (charIndex > currentRole.length) {
      isDeleting = true;
      setTimeout(typeRole, 1200);
      return;
    }
  } else {
    charIndex -= 1;
    if (charIndex < 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      charIndex = 0;
    }
  }

  setTimeout(typeRole, isDeleting ? 45 : 85);
}

typeRole();

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18
  }
);

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}

if (lightbox && lightboxImage && lightboxClose) {
  document.querySelectorAll('.cert-card').forEach(card => {
    card.tabIndex = 0;

    const openCard = () => {
      const imagePath = card.dataset.image;
      if (!imagePath) return;
      lightboxImage.src = imagePath;
      lightboxImage.alt = card.querySelector('h3')?.textContent || 'Certificate preview';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    };

    card.addEventListener('click', openCard);
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCard();
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
}

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav a').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  });
});

const marksGraph = document.getElementById('marks-graph');

if (marksGraph) {
  const graphObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          marksGraph.classList.add('is-animated');
          graphObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.35
    }
  );

  graphObserver.observe(marksGraph);
}
