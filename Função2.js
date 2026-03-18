//2º Função do código js
function menorValor(a, b) {
    if (isNaN(a) || isNaN(b)) {
        return "Ambos os parâmetros devem ser numéricos.";
    }

    return Number(a) < Number(b) ? a : b;
}

let n1 = prompt("Digite o primeiro número:");
let n2 = prompt("Digite o segundo número:");
let n3 = prompt("Digite o terceiro número:");

console.log("Menor valor:", menorValor(n1, n2));