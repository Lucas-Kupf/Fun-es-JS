//4º Função do código js
function maiorValor(a, b, c) {
    a = Number(a);
    b = Number(b);
    c = Number(c);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        return "Todos os valores devem ser numéricos.";
    }

    return Math.max(a, b, c);
}

console.log("Maior valor:", maiorValor(n1, n2, n3));