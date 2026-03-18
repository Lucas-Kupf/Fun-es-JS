//3º Função do código js
function aplicarDesconto(valor, desconto) {
    valor = Number(valor);
    desconto = Number(desconto);

    let valorFinal = valor - (valor * (desconto / 100));
    return valorFinal;
}

let valor = prompt("Digite o valor:");
let desconto = prompt("Digite o desconto (%):");

console.log("Valor com desconto:", aplicarDesconto(valor, desconto));