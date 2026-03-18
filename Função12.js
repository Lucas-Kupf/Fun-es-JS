//12º Funcão do código js
function calcularMoedas(nivelDoMonstro) {
    let moedas = nivelDoMonstro * 1.5;
    return Math.round(moedas);
}

let nivel = prompt("Digite o nível do monstro:");
console.log("Moedas recebidas:", calcularMoedas(Number(nivel)));