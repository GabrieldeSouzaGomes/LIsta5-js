let positivos = 0;

for (let i = 0; i < 10; i++) {
    if (Number(prompt("Digite um número:")) > 0) positivos++;
}

document.write("Positivos: " + positivos);
