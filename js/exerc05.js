// Crie um programa que leia 5 números inteiros e exiba o maior e o menor valor entre os números lidos
let nums = [];

for (let i = 0; i < 5; i++) {
    nums.push(Number(prompt("Digite um número:")));
}

let maior = Math.max(...nums);
let menor = Math.min(...nums);

document.write("Maior = " + maior + "<br>");
document.write("Menor = " + menor);
