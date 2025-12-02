//Ler 5 números e exibir em ordem inversa
let nums = [];

for (let i = 0; i < 5; i++) {
    nums.push(Number(prompt("Digite um número:")));
}

document.write("Ordem inversa:<br>");
for (let i = nums.length - 1; i >= 0; i--) {
    document.write(nums[i] + "<br>");
}
