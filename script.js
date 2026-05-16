const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Nouvelle demande Soleyra Production');
  const body = encodeURIComponent(`
Nom: ${data.get('name')}
Société: ${data.get('company')}
Téléphone: ${data.get('phone')}
Email: ${data.get('email')}
Projet: ${data.get('project')}
Budget: ${data.get('budget')}
Message: ${data.get('message')}
  `);
  window.location.href = `mailto:contact.84@soleyraproduction.com?subject=${subject}&body=${body}`;
  status.textContent = 'Votre application email va s’ouvrir pour envoyer la demande.';
});
