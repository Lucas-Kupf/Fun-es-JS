//6º Função do código js
function gerarNomeProgramador(mes, ano) {
    mes = Number(mes);

    let prefixo;

    switch (mes) {
        case 1: prefixo = "Janeiro"; break;
        case 2: prefixo = "Fevereiro"; break;
        case 3: prefixo = "Março"; break;
        case 4: prefixo = "Abril"; break;
        case 5: prefixo = "Maio"; break;
        case 6: prefixo = "Junho"; break;
        case 7: prefixo = "Julho"; break;
        case 8: prefixo = "Agosto"; break;
        case 9: prefixo = "Setembro"; break;
        case 10: prefixo = "Outubro"; break;
        case 11: prefixo = "Novembro"; break;
        case 12: prefixo = "Dezembro"; break;
        default: return "Mês inválido";
    }

    return `${prefixo} ${ano}`;
}

let mes = prompt("Digite o mês de nascimento (1-12):");
let ano = prompt("Digite o último número do ano de nascimento:");

console.log("Seu nome programador é:", gerarNomeProgramador(mes, ano));