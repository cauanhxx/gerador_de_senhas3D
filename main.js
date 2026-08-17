// ===== ESCAPE ROOM JS: GERADOR DE SENHAS COMPLETO =====

// 1. SELEÇÃO DE ELEMENTOS E VARIÁVEIS INICIAIS
const numeroSenha = document.querySelector('.parametro-senha__texto');
let tamanhoSenha = 12;
numeroSenha.textContent = tamanhoSenha;

const letrasMaiusculas = 'ABCDEFGHIJKLMNOPQRSTUVXYWZ';
const letrasMinusculas = 'abcdefghijklmnopqrstuvxywz';
const numeros = '0123456789';
const simbolos = '!@%*?';

// OPÇÃO CUSTOMIZADA: Lista de palavras temáticas
const cidades = ['Curitiba', 'Cascavel', 'Toledo', 'Londrina', 'Maringa'];

const campoSenha = document.querySelector('#campo-senha');
const checkbox = document.querySelectorAll('.parametro-senha__checkbox');
const botoes = document.querySelectorAll('.parametro-senha__botao');
const forcaSenha = document.querySelector('.forca');

// 2. CONTROLE DE TAMANHO DA SENHA
botoes[0].onclick = diminuiTamanho;
botoes[1].onclick = aumentaTamanho;

function diminuiTamanho() {
    if (tamanhoSenha > 1) {
        tamanhoSenha--;
    }
    numeroSenha.textContent = tamanhoSenha;
    geraSenha();
}

function aumentaTamanho() {
    if (tamanhoSenha < 20) {
        tamanhoSenha++;
    }
    numeroSenha.textContent = tamanhoSenha;
    geraSenha();
}

// 3. GERAÇÃO DA SENHA ALEATÓRIA (COM PALAVRA TEMÁTICA)
function geraSenha() {
    let alfabeto = '';
    if (checkbox[0].checked) { alfabeto += letrasMaiusculas; }
    if (checkbox[1].checked) { alfabeto += letrasMinusculas; }
    if (checkbox[2].checked) { alfabeto += numeros; }
    if (checkbox[3].checked) { alfabeto += simbolos; }

    // Evita erros se nenhum checkbox estiver marcado
    if (alfabeto.length === 0) {
        campoSenha.value = "Selecione uma opção";
        forcaSenha.classList.remove('fraca', 'media', 'forte');
        return;
    }

    let senha = '';
    for (let i = 0; i < tamanhoSenha; i++) {
        let numeroAleatorio = Math.floor(Math.random() * alfabeto.length);
        senha += alfabeto[numeroAleatorio];
    }

    // Inserção da palavra temática no início da senha
    let palavraAleatoria = cidades[Math.floor(Math.random() * cidades.length)];
    senha = palavraAleatoria + '-' + senha;

    campoSenha.value = senha;
    
    // O cálculo da entropia considera o tamanho real final da string gerada
    classificaSenha(alfabeto.length, senha.length);
}

// 4. CÁLCULO DE ENTROPIA E CLASSIFICAÇÃO DA FORÇA
function classificaSenha(tamanhoAlfabeto, comprimentoRealSenha) {
    // Atualizado para usar o comprimento real (Palavra + Caracteres)
    let entropia = comprimentoRealSenha * Math.log2(tamanhoAlfabeto);
    forcaSenha.classList.remove('fraca', 'media', 'forte');

    if (entropia > 57) {
        forcaSenha.classList.add('forte');
    } else if (entropia > 35) {
        forcaSenha.classList.add('media');
    } else {
        forcaSenha.classList.add('fraca');
    }
}

// Inicializa a primeira geração de senha
geraSenha();
