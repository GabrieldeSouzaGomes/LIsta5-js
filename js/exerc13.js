// Crie um programa que leia 10 números inteiros e exiba a quantidade de números que estão no intervalo entre 10 e 50 (inclusive)
let cont = 0;

for (let i = 0; i < 10; i++) {
    let n = Number(prompt("Digite um número:"));
    if (n >= 10 && n <= 50) cont++;
}

document.write("Números entre 10 e 50 = " + cont);
