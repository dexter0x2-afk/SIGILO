/*
  faseAtual: 1 = transporte
             2 = nomes corrompidos e cifra
             3 = prancha ilustrada completa e laudos finais

  Para publicar uma nova etapa, altere apenas o número abaixo.
  Os números da Pokédex ainda são provisórios.
*/
window.SIGILO_CASE = {
  faseAtual: 1,
  numerosPokedex: ['001', '004', '007'],
  respostas: ['TATUVERDIN', 'LOGUARÁ', 'ARIPINGO'],
  observacoes: [
    {
      estado: 'LAUDO JBT-001 · RECUPERADO PARCIALMENTE',
      perfil: 'ESPÉCIE: [NÃO HOMOLOGADA]',
      nota: 'Suas garras arejam o solo enquanto cava. As plantas que nascem em seus túneis crescem mais fortes e saudáveis.'
    },
    {
      estado: 'LAUDO JBT-004 · RECUPERADO PARCIALMENTE',
      perfil: 'ESPÉCIE: [NÃO HOMOLOGADA]',
      nota: 'Antes de dormir, aquece a cauda felpuda e a enrola ao redor do corpo. Usa pequenas chamas para assar frutas antes de comê-las.'
    },
    {
      estado: 'LAUDO JBT-007 · RECUPERADO PARCIALMENTE',
      perfil: 'ESPÉCIE: [NÃO HOMOLOGADA]',
      nota: 'Vive em águas doces, uma toxina suave em sua pele afasta predadores sem contaminar a água ao redor.'
    }
  ],
  imagemCorrompida: 'assets/prancha-jbt-iniciais-v1.png',
  imagemCompleta: 'assets/prancha-jbt-iniciais-v1.png'
};
