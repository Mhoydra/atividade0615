/* Portal VerdeViva - JavaScript de desenvolvimento legível
   Aula 6: este arquivo deve continuar legível para manutenção.
   A versão otimizada será criada separadamente como main.min.js. */
console.log('Portal VerdeViva: JavaScript carregado.');

document.documentElement.classList.add('js');

const botaoMenu = document.querySelector('.botao-menu');
const menuLista = document.querySelector('.menu-lista');
const linksMenu = document.querySelectorAll('#menu-principal a');
const formulario = document.querySelector('.formulario');
const campoNome = document.querySelector('#nome');
const campoEmail = document.querySelector('#email');
const campoMensagem = document.querySelector('#mensagem');
const erroNome = document.querySelector('#erro-nome');
const erroEmail = document.querySelector('#erro-email');
const erroMensagem = document.querySelector('#erro-mensagem');
const mensagemFormulario = document.querySelector('#mensagem-formulario');

function fecharMenu() {
  menuLista.classList.remove('menu-aberto');
  botaoMenu.setAttribute('aria-expanded', 'false');
  botaoMenu.textContent = 'Abrir menu';
}

if (botaoMenu && menuLista) {
  botaoMenu.addEventListener('click', function () {
    menuLista.classList.toggle('menu-aberto');
    const menuAberto = menuLista.classList.contains('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', String(menuAberto));
    botaoMenu.textContent = menuAberto ? 'Fechar menu' : 'Abrir menu';
  });
}

linksMenu.forEach(function (link) {
  link.addEventListener('click', fecharMenu);
});

function limparErros() {
  erroNome.textContent = '';
  erroEmail.textContent = '';
  erroMensagem.textContent = '';
  mensagemFormulario.textContent = '';
  campoNome.classList.remove('campo-invalido');
  campoEmail.classList.remove('campo-invalido');
  campoMensagem.classList.remove('campo-invalido');
}

function mostrarErro(campo, elementoErro, mensagem) {
  elementoErro.textContent = mensagem;
  campo.classList.add('campo-invalido');
}

if (formulario) {
  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    limparErros();

    let temErro = false;

    if (campoNome.value.trim() === '') {
      mostrarErro(campoNome, erroNome, 'Informe seu nome.');
      temErro = true;
    }

    if (campoEmail.value.trim() === '' || !campoEmail.value.includes('@')) {
      mostrarErro(campoEmail, erroEmail, 'Digite um e-mail válido com @.');
      temErro = true;
    }

    if (campoMensagem.value.trim() === '') {
      mostrarErro(campoMensagem, erroMensagem, 'Escreva uma mensagem.');
      temErro = true;
    }

    if (!temErro) {
      mensagemFormulario.textContent = 'Mensagem revisada com sucesso. Nesta aula, o envio é simulado.';
      formulario.reset();
    }
  });
}

if (window.VerdeVivaMobile) {
  window.VerdeVivaMobile.ativarFeedbackToque('.card-interativo');
}

/* TODO A4: gere uma versão minificada deste arquivo como main.min.js sem apagar esta versão legível. */
