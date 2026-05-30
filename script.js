// Toggle mobile menu open/close and manage active nav styles.
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

// Close mobile menu when a nav link is clicked.
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

// Change navbar style when scrolling and highlight current section.
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  if (scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  document.querySelectorAll('section[id]').forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      document.querySelectorAll('.nav-link').forEach((navLink) => {
        navLink.classList.remove('active');
      });
      const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  });
});

// Animate sections as they enter the viewport.
const sections = document.querySelectorAll('.section');
const revealOptions = {
  threshold: 0.15,
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.setAttribute('data-visible', 'true');
      revealObserver.unobserve(entry.target);
    }
  });
}, revealOptions);

sections.forEach((section) => {
  revealObserver.observe(section);
});
