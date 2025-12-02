//Ler 10 números e exibir a soma e a média dos números
let nums = [];
let soma = 0;

for (let i = 0; i < 10; i++) {
    let n = Number(prompt("Digite um número:"));
    nums.push(n);
    soma += n;
}

document.write("Soma = " + soma);
document.write("<br>Média = " + (soma / nums.length));