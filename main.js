const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 821) {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
}, { passive: true });

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('.contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = document.querySelector('.form-feedback');
  const formData = new FormData(form);
  const subject = `Contato pelo site - ${formData.get('name')}`;
  const body = [
    `Nome: ${formData.get('name')}`,
    `E-mail: ${formData.get('email')}`,
    '',
    String(formData.get('message') || ''),
  ].join('\n');
  window.location.href = `mailto:circulomonarquicocaieiras@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  feedback.textContent = 'Seu aplicativo de e-mail foi aberto para enviar a mensagem.';
});