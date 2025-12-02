// Crie um programa que leia 5 números inteiros e exiba a média aritmética dos números pares e a média aritmética dos números ímpares lidos
let somaP = 0, somaI = 0, contP = 0, contI = 0;

for (let i = 0; i < 5; i++) {
    let n = Number(prompt("Digite um número:"));

    if (n % 2 === 0) {
        somaP += n;
        contP++;
    } else {
        somaI += n;
        contI++;
    }
}

document.write("Média dos pares = " + (somaP / contP) + "<br>");
document.write("Média dos ímpares = " + (somaI / contI));
