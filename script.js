document.getElementById('form-problema').addEventListener('submit', function (event) {
  event.preventDefault();

  // Captura o valor do formulário
  const numero = parseInt(document.getElementById('numero').value);

  // Cria objeto do problema
  const problema = {
    valor: numero,
    condicao: numero >= 0 ? 'positiva' : 'negativa',
    mensagem: numero >= 0 ? `O número ${numero} é positivo.` : `O número ${numero} é negativo.`
  };

  // Cria nova div para a resposta
  const novaDiv = document.createElement('div');
  novaDiv.classList.add('resposta', problema.condicao);
  novaDiv.textContent = problema.mensagem;

  // Adiciona a nova resposta ao container de todas as respostas
  document.getElementById('todas-respostas').appendChild(novaDiv);

  // Atualiza a "última resposta"
  const ultima = document.getElementById('ultima-resposta');
  ultima.textContent = problema.mensagem;
  ultima.className = `resposta ${problema.condicao}`;
});
