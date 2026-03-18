//7º Função do código js
function formatarEmail(nomeCompleto) {
    let partes = nomeCompleto.toLowerCase().split(" ");
    let primeiroNome = partes[0];
    let sobrenome = partes[partes.length - 1];

    return "${primeiroNome}.${sobrenome}@escola.com.br";
}

let nome = prompt("Digite seu nome completo:");
console.log("Email gerado:", formatarEmail(nome));