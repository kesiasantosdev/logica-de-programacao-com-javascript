let numero01 = parseFloat(prompt("Digite o primeiro número:"));
let numero02 = parseFloat(prompt("Digite o segundo número:"));

if (numero01 > numero02) {
  alert("O maior número é: " + numero01);
} else if (numero02 > numero01) {
  alert("O maior número é: " + numero02);
} else {
  alert("Os números são iguais.");
}