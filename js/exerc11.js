// Crie um programa que leia 10 números inteiros e exiba a soma dos números positivos e a soma dos números negativos lidos
let somaP = 0, somaN = 0;

for (let i = 0; i < 10; i++) {
    let n = Number(prompt("Digite um número:"));
    if (n > 0) somaP += n;
    else if (n < 0) somaN += n;
}

document.write("Soma dos positivos = " + somaP + "<br>");
document.write("Soma dos negativos = " + somaN);
