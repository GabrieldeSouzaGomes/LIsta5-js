// Crie um programa que leia 10 números inteiros e exiba a quantidade de números positivos e a quantidade de números negativos lidos    
let pos = 0, neg = 0;

for (let i = 0; i < 10; i++) {
    let n = Number(prompt("Digite um número:"));
    if (n > 0) pos++;
    else if (n < 0) neg++;
}

document.write("Positivos = " + pos + "<br>");
document.write("Negativos = " + neg);
