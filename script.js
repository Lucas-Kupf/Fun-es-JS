// 1º Função
function verificarTipo() {
    let valor = document.getElementById("valorTipo").value;
    document.getElementById("resultadoTipo").innerText = typeof valor;
}

// 2º Função
function menorValor() {
    let a = Number(document.getElementById("num1Menor").value);
    let b = Number(document.getElementById("num2Menor").value);

    if (isNaN(a) || isNaN(b)) {
        document.getElementById("resultadoMenor").innerText = "Valores inválidos";
        return;
    }

    document.getElementById("resultadoMenor").innerText = Math.min(a, b);
}

// 3º Função
function aplicarDesconto() {
    let valor = Number(document.getElementById("valorDesconto").value);
    let desconto = Number(document.getElementById("percentualDesconto").value);

    let resultado = valor - (valor * desconto / 100);
    document.getElementById("resultadoDesconto").innerText = resultado;
}

// 4º Função
function maiorValor() {
    let a = Number(document.getElementById("num1Maior").value);
    let b = Number(document.getElementById("num2Maior").value);
    let c = Number(document.getElementById("num3Maior").value);

    document.getElementById("resultadoMaior").innerText = Math.max(a, b, c);
}

// 5º Função
function verificarNumero() {
    let valor = Number(document.getElementById("numeroTipo").value);
    let resultado = "";

    if (isNaN(valor)) resultado = "Não é um número";
    else if (valor > 0) resultado = "Número positivo";
    else if (valor < 0) resultado = "Número negativo";
    else resultado = "Zero";

    document.getElementById("resultadoNumero").innerText = resultado;
}

// 6º Função
function gerarNome() {
    let mes = Number(document.getElementById("mesNascimento").value);
    let ano = document.getElementById("anoNascimento").value;

    const nomes = [
        "", "Miguel", "Porto", "Lucas", "Luan", "Samuel",
        "Kratos", "Lucas", "Zeus", "Leo", "Asno",
        "Arthuzia", "Felps"
    ];

    let nome = mes >= 1 && mes <= 12 ? nomes[mes] + " " + ano : "Mês inválido";

    document.getElementById("resultadoNome").innerText = nome;
}

// 7º Função
function formatarEmail() {
    let nome = document.getElementById("nomeCompleto").value.toLowerCase().split(" ");
    let email = `${nome[0]}.${nome[nome.length - 1]}@escola.com.br`;

    document.getElementById("resultadoEmail").innerText = email;
}

// 8º Função
function censurar() {
    let frase = document.getElementById("fraseCensura").value;
    let palavra = document.getElementById("palavraProibida").value;

    let resultado = frase.replaceAll(palavra, "****");
    document.getElementById("resultadoCensura").innerText = resultado;
}

// 9º Função
function validarSenha() {
    let senha = document.getElementById("senha").value;
    let resultado = senha.length >= 8 ? "Senha válida" : "Senha inválida";

    document.getElementById("resultadoSenha").innerText = resultado;
}

// 10º Função
function sortearNumero() {
    let max = Number(document.getElementById("maxSorteio").value);
    let numero = Math.floor(Math.random() * max) + 1;

    document.getElementById("resultadoSorteio").innerText = numero;
}

// 11º Função
function abrirBau() {
    let numero = Math.floor(Math.random() * 101);
    let resultado = "";

    if (numero < 5) resultado = "Item Lendário ✨";
    else if (numero <= 20) resultado = "Item Raro ⚔️";
    else resultado = "Item Comum 🪵";

    document.getElementById("resultadoLoot").innerText = resultado;
}

// 12º Função
function calcularMoedas() {
    let nivel = Number(document.getElementById("nivelMonstro").value);
    let moedas = Math.round(nivel * 1.5);

    document.getElementById("resultadoMoedas").innerText = moedas;
}