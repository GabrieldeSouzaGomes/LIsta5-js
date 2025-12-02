// Crie um programa que leia 5 números inteiros e exiba se há pelo menos um número igual a zero entre os números lidos
let temZero = false;

for (let i = 0; i < 5; i++) {
    if (Number(prompt("Digite um número:")) === 0) {
        temZero = true;
    }
}

document.write(temZero ? "Há pelo menos um zero." : "Nenhum número é zero.");
