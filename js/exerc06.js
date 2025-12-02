// Crie um programa que leia 10 números inteiros e exiba-os em ordem crescente e decrescente
let nums = [];

for (let i = 0; i < 10; i++) {
    nums.push(Number(prompt("Digite um número:")));
}

nums.sort((a, b) => a - b);

document.write("Ordem crescente:<br>" + nums.join("<br>"));
document.write("<br>Ordem decrescente:<br>" + nums.reverse().join("<br>"));