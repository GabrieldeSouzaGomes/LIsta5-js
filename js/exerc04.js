//  Crie um programa que leia 5 números inteiros e exiba a quantidade de números pares lidos
let pares = 0;

for (let i = 0; i < 5; i++) {
    let n = Number(prompt("Digite um número:"));
    if (n % 2 === 0) pares++;
}

document.write("Quantidade de números pares: " + pares);
