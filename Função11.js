//11º Função do código js
function abrirBau() {
    let numero = Math.floor(Math.random() * 101);

    if (numero < 5) {
        return "Item Lendário ✨";
    } else if (numero <= 20) {
        return "Item Raro ⚔️";
    } else {
        return "Item Comum 🪵";
    }
}

console.log(abrirBau());