const form = document.querySelector('#access-form');
const input = document.querySelector('#access-password');
const message = document.querySelector('#access-message');

function normalize(value) {
  return value.trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Z]/g, '');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (normalize(input.value) !== 'FLORDEIPE') {
    message.textContent = 'CREDENCIAL INVÁLIDA · acesso ao processo negado.';
    message.classList.remove('success');
    input.select();
    return;
  }
  try { sessionStorage.setItem('sigilo_jbt_ini', 'liberado'); } catch (_) { /* file:// pode bloquear o armazenamento */ }
  message.textContent = 'CREDENCIAL ACEITA · recuperando processo JBT-INI...';
  message.classList.add('success');
  window.setTimeout(() => { window.location.href = 'processo-jbt-ini.html#JBT-R01'; }, 650);
});
