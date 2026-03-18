//5º Função do código js
function verificarNumero(valor) {
    valor = Number(valor);

    if (isNaN(valor)) {
        console.log("Não é um número");
    } else if (valor > 0) {
        console.log("Número positivo");
    } else if (valor < 0) {
        console.log("Número negativo");
    } else {
        console.log("Zero");
    }
}

let numero = prompt("Digite um número:");
verificarNumero(numero);