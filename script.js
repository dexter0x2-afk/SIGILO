const config = window.SIGILO_CASE;
const phase = Math.min(3, Math.max(1, Number(config.faseAtual) || 1));
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
let toastTimer;

function normalize(value) {
  return value.trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Z]/g, '');
}

function showToast(message) {
  clearTimeout(toastTimer);
  $('#toast').textContent = message;
  $('#toast').classList.add('visible');
  toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 3200);
}

function showSpecimen(index) {
  const observation = config.observacoes[index];
  if (!observation) return;
  $$('.specimen-switch button').forEach((button, buttonIndex) => {
    const active = buttonIndex === index;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  $('#monitor-state').textContent = observation.estado;
  $('#monitor-profile').textContent = observation.perfil;
  $('#monitor-note').textContent = observation.nota;
}

function scheduleSignalFailure() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const delay = 6500 + Math.random() * 7500;
  window.setTimeout(() => {
    document.body.classList.add('signal-glitch');
    window.setTimeout(() => document.body.classList.remove('signal-glitch'), 260);
    scheduleSignalFailure();
  }, delay);
}

function revealPhoto(isFinal = false) {
  $('#photo-lock').hidden = true;
  $('#photo-content').hidden = false;
  $('#photo-index-state').textContent = isFinal ? 'recuperado' : '16% íntegro';
  const image = $('#case-photo');
  const source = isFinal ? config.imagemCompleta : config.imagemCorrompida;
  if (source) {
    image.src = source;
    image.hidden = false;
    image.addEventListener('load', () => { $('#photo-placeholder').hidden = true; }, { once: true });
    image.addEventListener('error', () => { image.hidden = true; $('#photo-placeholder').hidden = false; }, { once: true });
  }
  if (isFinal) {
    $('#photo-frame').classList.remove('corrupted-photo');
    $('#photo-frame').classList.add('recovered-photo');
    $('#photo-stamp').textContent = '100% ÍNTEGRO';
    $('#photo-stamp').classList.add('recovered');
    $('#recovery-request').hidden = true;
    $('#final-reports').hidden = false;
  }
}

function configurePhase() {
  $('#phase-label').textContent = `ATUALIZAÇÃO ${phase}/3`;
  $('#progress-fill').style.width = `${phase * 33.333}%`;
  if (phase === 1) return;

  $('#naming-lock').hidden = true;
  $('#naming-content').hidden = false;
  $('#naming-index-state').textContent = phase === 2 ? 'corrompido' : 'recuperado';
  $('#alert-title').textContent = phase === 2 ? 'FALHA DE ÍNDICE DETECTADA' : 'ROTINA DE RECUPERAÇÃO CONCLUÍDA';
  $('#alert-copy').textContent = phase === 2
    ? 'Os nomes registrados sofreram deslocamento de caracteres. Uma prancha do caderno de campo foi localizada.'
    : 'As identificações e a prancha ilustrada foram recuperadas integralmente.';
  $('#integrity').textContent = phase === 2 ? 'INTEGRIDADE 61%' : 'INTEGRIDADE 100%';
  if (phase === 2) return;

  $('#identified-grid').hidden = false;
  $$('#cipher-form input').forEach((input, index) => { input.value = config.respostas[index]; input.disabled = true; });
  $('#cipher-form button').hidden = true;
  $('#cipher-message').textContent = 'IDENTIFICAÇÕES CONFIRMADAS · índice restaurado.';
  $('#cipher-message').classList.add('success');
  revealPhoto(true);
}

$('#cipher-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const received = [$('#answer-a').value, $('#answer-b').value, $('#answer-c').value].map(normalize);
  const expected = config.respostas.map(normalize);
  const correct = received.every((answer, index) => answer === expected[index]);
  if (!correct) {
    $('#cipher-message').textContent = 'IDENTIFICAÇÃO INCONSISTENTE · verifique o deslocamento +03.';
    $('#cipher-message').classList.remove('success');
    return;
  }
  $('#cipher-message').textContent = 'IDENTIFICAÇÕES CONFIRMADAS · prancha de campo localizada.';
  $('#cipher-message').classList.add('success');
  $('#identified-grid').hidden = false;
  revealPhoto(false);
  showToast('Anexo localizado. Recuperação solicitada ao SIGILO.');
  setTimeout(() => $('#photo-section').scrollIntoView({ behavior: 'smooth' }), 350);
});

$$('.index-item').forEach((button) => {
  button.addEventListener('click', () => {
    $$('.index-item').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    document.getElementById(button.dataset.target).scrollIntoView({ behavior: 'smooth' });
  });
});

$$('.specimen-switch button').forEach((button) => {
  button.addEventListener('click', () => showSpecimen(Number(button.dataset.specimen)));
});

let crestClicks = 0;
$('#crest').addEventListener('click', () => {
  crestClicks += 1;
  if (crestClicks === 3) { showToast('SELO VERIFICADO · assinatura residual: JBT'); crestClicks = 0; }
});

$('#dex-a').textContent = `REGISTRO ${config.numerosPokedex[0]}`;
$('#dex-b').textContent = `REGISTRO ${config.numerosPokedex[1]}`;
$('#dex-c').textContent = `REGISTRO ${config.numerosPokedex[2]}`;
showSpecimen(0);
configurePhase();
scheduleSignalFailure();
