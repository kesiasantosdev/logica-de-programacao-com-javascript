let salarioAtual = parseFloat(prompt("Digite o salário atual: "));
let percentualReajuste = parseFloat(
  prompt("Digite o percentual de reajuste: "),
);

let valorReajuste = (salarioAtual * percentualReajuste) / 100;
let novoSalario = salarioAtual + valorReajuste;

alert(
  "Salário atual: R$ " +
    salarioAtual.toFixed(2) +
    "\nPercentual de reajuste: " +
    percentualReajuste.toFixed(2) +
    "%" +
    "\nValor do reajuste: R$ " +
    valorReajuste.toFixed(2) +
    "\nNovo salário: R$ " +
    novoSalario.toFixed(2),
);
