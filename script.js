const form = document.querySelector('#deletion-form');
const emailInput = document.querySelector('#email');
const reasonInput = document.querySelector('#reason');
const messageInput = document.querySelector('#message');
const confirmInput = document.querySelector('#confirm');
const emailError = document.querySelector('#email-error');
const confirmError = document.querySelector('#confirm-error');
const charCount = document.querySelector('#char-count');
const copyButton = document.querySelector('#copy-email');
const toast = document.querySelector('#toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

messageInput.addEventListener('input', () => {
  charCount.textContent = String(messageInput.value.length);
});

emailInput.addEventListener('input', () => {
  emailError.textContent = '';
});

confirmInput.addEventListener('change', () => {
  confirmError.textContent = '';
});

copyButton.addEventListener('click', async () => {
  const email = copyButton.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast('E-mail copiado.');
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  let valid = true;

  if (!isValidEmail(email)) {
    emailError.textContent = 'Informe um e-mail válido.';
    valid = false;
  }

  if (!confirmInput.checked) {
    confirmError.textContent = 'Confirme que você compreende os efeitos da exclusão.';
    valid = false;
  }

  if (!valid) return;

  const subject = 'Solicitação de exclusão de conta — Wallmix IA';
  const body = [
    'Olá, equipe Wallmix IA.',
    '',
    'Solicito a exclusão da minha conta e dos dados pessoais associados.',
    '',
    `E-mail cadastrado: ${email}`,
    `Motivo: ${reasonInput.value}`,
    `Observação: ${messageInput.value.trim() || 'Não informada'}`,
    '',
    'Estou ciente de que a exclusão é definitiva e poderá exigir confirmação da titularidade.'
  ].join('\n');

  window.location.href = `mailto:loogsoftware@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  showToast('Abrindo seu aplicativo de e-mail…');
});
