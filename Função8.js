//8º Função do código js
function censurar(frase, palavraProibida) {
    return frase.replaceAll(palavraProibida, "****");
}

let frase = prompt("Digite uma frase:");
let palavra = prompt("Digite a palavra proibida:");

console.log("Frase censurada:", censurar(frase, palavra));