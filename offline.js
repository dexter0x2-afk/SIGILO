(() => {
  const modules = {
    cartografia: ['MAP/04', 'Cartografia regional', 'O servidor cartográfico deixou de responder durante a última sincronização.'],
    habitats: ['HAB/05', 'Banco de habitats', 'A tabela de habitats retorna referências circulares e blocos sem origem.'],
    comunicacoes: ['COM/06', 'Comunicações de campo', 'O nó de transmissão regional não confirma recebimento de pacotes.']
  };
  const key = new URLSearchParams(location.search).get('modulo');
  const moduleData = modules[key] || ['SYS/??', 'Subsistema desconhecido', 'O identificador solicitado não consta no diretório ativo.'];
  document.querySelector('#offline-code').textContent = moduleData[0];
  document.querySelector('#offline-title').textContent = moduleData[1];
  document.querySelector('#offline-copy').textContent = moduleData[2];

  document.querySelector('#retry-button').addEventListener('click', () => {
    const output = document.querySelector('#retry-output');
    output.textContent = 'NÓ NÃO RESPONDE · checksum ' + Math.random().toString(16).slice(2, 6).toUpperCase() + '-▒▒';
    output.classList.add('failed');
  });
})();
