//9º Função do código js
function validarSenha(senha) {
    return senha.length >= 8;
}

let senha = prompt("Digite sua senha:");

console.log("Senha válida?", validarSenha(senha));