const palavras = [
    'PROGRAMACAO',
    'COMPUTADOR',
    'JAVASCRIPT',
    'DESENVOLVEDOR',
    'BANCO',
    'SISTEMA',
    'INTERNET',
    'TECLADO',
    'ALGORITMO',
    'VARIAVEL',
    'FUNCAO',
    'CLASSE',
    'OBJETO',
    'BIBLIOTECA',
    'FRAMEWORK',
    'SERVIDOR',
    'BANCO DE DADOS',
    'APLICACAO',
    'INTERFACE',
    'USUARIO',
    'PASSAPORTE',
    'AVENTURA',
    'ELETRONICO',
    'WINDOWS',
    'LINGUAGEM',
    'COMPILADOR',
    'DEBUGER',
    'AUTENTICACAO',
    'CRIPTOGRAFIA',
    'VIRTUALIZACAO',
    'CONTAINERIZACAO',
    'MICROSERVICOS',
    'NUVEM',
    'ELASTICSEARCH',
    'DOCKER',
    'KUBERNETES',
    'ARQUITETURA',
    'PERFORMANCE',
    'OTIMIZACAO',
    'REFATORACAO',
    'DOCUMENTACAO',
    'TESTE UNITARIO',
    'INTEGRADO',
    'QUALIDADE',
    'REVISAO',
    'COLABORACAO',
    'VERSIONAMENTO',
    'REPOSITORIO',
    'BRANCH',
    'COMMIT'
];

const palavraEl = document.getElementById('palavra');
const errosEl = document.getElementById('erros');
const letrasUsadasEl = document.getElementById('letras-usadas');
const mensagemEl = document.getElementById('mensagem');
const desenhoEl = document.getElementById('desenho');
const inputLetra = document.getElementById('letra');
const btnTentar = document.getElementById('btn-tentar');
const btnReiniciar = document.getElementById('btn-reiniciar');

let palavraSecreta = '';
let letrasUsadas = [];
let erros = 0;
const maxErros = 6;

function sortearPalavra() {
    const indice = Math.floor(Math.random() * palavras.length);
    return palavras[indice];
}

function iniciarJogo() {
    palavraSecreta = sortearPalavra();
    letrasUsadas = [];
    erros = 0;
    mensagemEl.textContent = '';
    inputLetra.disabled = false;
    btnTentar.disabled = false;
    atualizarTela();
    inputLetra.focus();
}

function montarPalavra() {
    return palavraSecreta
        .split('')
        .map(letra => letrasUsadas.includes(letra) ? letra : '_')
        .join(' ');
}

function montarDesenho() {
    const cabeca = erros > 0 ? 'O' : ' ';
    const corpo = erros > 1 ? '|' : ' ';
    const bracoEsquerdo = erros > 2 ? '/' : ' ';
    const bracoDireito = erros > 3 ? '\\' : ' ';
    const pernaEsquerda = erros > 4 ? '/' : ' ';
    const pernaDireita = erros > 5 ? '\\' : ' ';

    return `
  +---+
  |   |
  ${cabeca}   |
 ${bracoEsquerdo}${corpo}${bracoDireito}  |
 ${pernaEsquerda} ${pernaDireita}  |
      |
=========`;
}

function atualizarTela() {
    palavraEl.textContent = montarPalavra();
    errosEl.textContent = `Erros: ${erros} de ${maxErros}`;
    letrasUsadasEl.textContent = `Letras usadas: ${letrasUsadas.length ? letrasUsadas.join(', ') : 'Nenhuma'}`;
    desenhoEl.textContent = montarDesenho();

    const venceu = !montarPalavra().includes('_');
    const perdeu = erros >= maxErros;

    if (venceu) {
        mensagemEl.textContent = 'Parabéns! Você venceu!';
        finalizarJogo();
    } else if (perdeu) {
        mensagemEl.textContent = `Você perdeu! A palavra era: ${palavraSecreta}`;
        finalizarJogo();
    }
}

function finalizarJogo() {
    inputLetra.disabled = true;
    btnTentar.disabled = true;
}

function tentarLetra() {
    const letra = inputLetra.value.trim().toUpperCase();
    inputLetra.value = '';

    if (!/^[A-Z]$/.test(letra)) {
        mensagemEl.textContent = 'Digite apenas uma letra.';
        return;
    }

    if (letrasUsadas.includes(letra)) {
        mensagemEl.textContent = 'Essa letra já foi usada.';
        return;
    }

    letrasUsadas.push(letra);
    mensagemEl.textContent = '';

    if (!palavraSecreta.includes(letra)) {
        erros++;
    }

    atualizarTela();
}

btnTentar.addEventListener('click', tentarLetra);
btnReiniciar.addEventListener('click', iniciarJogo);

inputLetra.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
        tentarLetra();
    }
});

iniciarJogo();
