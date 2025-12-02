// Crie um programa que leia 5 nomes e exiba-os em ordem alfabética e em ordem inversa
let nomes = [];

for (let i = 0; i < 5; i++) {
    nomes.push(prompt("Digite um nome:"));
}

nomes.sort();

document.write("Ordem alfabética:<br>" + nomes.join("<br>"));
document.write("<br>Ordem inversa:<br>" + nomes.reverse().join("<br>"));