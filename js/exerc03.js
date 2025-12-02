//Crie um programa que leia 7 números inteiros e exiba a média aritmética dos valores lidos
let soma = 0;

for (let i = 0; i < 7; i++) {
    soma += Number(prompt("Digite um número:"));
}

document.write("Média = " + (soma / 7));
