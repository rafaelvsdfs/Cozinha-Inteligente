// classificaçao (estrelas)

document.addEventListener('DOMContentLoaded', function () {
  // Seleciona o container das estrelas
  const containerEstrelas = document.querySelector('.container-estrelas');

  // Seleciona todas as estrelas
  const estrelas = containerEstrelas.querySelectorAll('.fa-star');

  // Seleciona o span onde aparece o valor da avaliação
  const valorAvaliacaoSpan = document.querySelector('.valor-avaliacao');

  // Nota atual
  let notaAtual = 0;

  estrelas.forEach(estrela => {
      // Passar o mouse por cima
      estrela.addEventListener('mouseover', function () {
          limparVisualEstrelas();
          const valor = parseInt(this.dataset.valor);
          for (let i = 0; i < valor; i++) {
              estrelas[i].classList.add('passando-mouse');
              estrelas[i].classList.remove('fa-regular');
              estrelas[i].classList.add('fa-solid');
          }
      });

      // Tirar o mouse de cima
      estrela.addEventListener('mouseout', function () {
          limparVisualEstrelas();
          aplicarVisualNotaAtual();
      });

      // Clicar na estrela
      estrela.addEventListener('click', function () {
          notaAtual = parseInt(this.dataset.valor);
          aplicarVisualNotaAtual();
          valorAvaliacaoSpan.textContent = notaAtual.toFixed(1);
      });
  });

  function limparVisualEstrelas() {
      estrelas.forEach(e => {
          e.classList.remove('passando-mouse', 'preenchida', 'fa-solid');
          e.classList.add('fa-regular');
      });
  }

  function aplicarVisualNotaAtual() {
      limparVisualEstrelas();
      for (let i = 0; i < notaAtual; i++) {
          estrelas[i].classList.add('preenchida');
          estrelas[i].classList.remove('fa-regular');
          estrelas[i].classList.add('fa-solid');
      }
  }
});