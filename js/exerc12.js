// Crie um programa que leia 5 números inteiros e exiba-os em ordem decrescente e crescente
let nums = [];

for (let i = 0; i < 5; i++) {
    nums.push(Number(prompt("Digite um número:")));
}

nums.sort((a, b) => b - a);

document.write("Ordem decrescente:<br>" + nums.join("<br>"));
document.write("<br>Ordem crescente:<br>" + nums.reverse().join("<br>"));