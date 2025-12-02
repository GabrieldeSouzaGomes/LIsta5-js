// Crie um programa que leia 7 números inteiros e exiba os números pares e ímpares separadamente
let nums = [];

for (let i = 0; i < 7; i++) {
    nums.push(Number(prompt("Digite um número:")));
}

document.write("Números pares:<br>");
nums.forEach(n => {
    if (n % 2 === 0) document.write(n + "<br>");
});
document.write("Números ímpares:<br>");
nums.forEach(n => {
    if (n % 2 !== 0) document.write(n + "<br>");
}); 