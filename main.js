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

const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = form.querySelector('.form-feedback');
  const button = form.querySelector('button[type="submit"]');
  const formData = new FormData(form);
  feedback.textContent = 'Enviando...';
  button.disabled = true;
  try {
    const response = await fetch('https://formsubmit.co/ajax/circulomonarquicocaieiras@outlook.com', {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success === 'false') throw new Error('send-failed');
    feedback.textContent = 'Mensagem enviada com sucesso. Obrigado pelo contato.';
    form.reset();
  } catch {
    feedback.textContent = 'Não foi possível enviar agora. Tente novamente ou use o Instagram.';
  } finally {
    button.disabled = false;
  }
});