/* Biblioteca mobile simples - Aula 5/6
   Função didática para adicionar feedback rápido de toque em elementos. */
window.VerdeVivaMobile = {
  ativarFeedbackToque: function (seletor) {
    const elementos = document.querySelectorAll(seletor);
    elementos.forEach(function (elemento) {
      elemento.addEventListener('touchstart', function () {
        elemento.classList.add('toque-ativo');
      });
      elemento.addEventListener('touchend', function () {
        setTimeout(function () {
          elemento.classList.remove('toque-ativo');
        }, 140);
      });
    });
  }
};
