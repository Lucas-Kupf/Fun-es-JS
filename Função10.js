//10º Função do código js
function sortearNumero(maximo) {
    maximo = Number(maximo);
    return Math.floor(Math.random() * maximo) + 1;
}

let max = prompt("Digite o número máximo:");
console.log("Número sorteado:", sortearNumero(max));