let porcentagemDistribuidor = 28;
let porcentagemImposto = 45;

let custoDeFabrica = parseFloat(prompt("Digite o valor de custo de fábrica do carro: "));

let valorDoCarro = custoDeFabrica + (((porcentagemDistribuidor + porcentagemImposto)*100) / 100);

alert(
  "Custo de fábrica: R$ " +
    custoDeFabrica.toFixed(2) +
    "\nPorcentagem do distribuidor: " +
    porcentagemDistribuidor +
    "%" +
    "\nPorcentagem do imposto: " +
    porcentagemImposto +
    "%" +
    "\nValor do carro novo: R$ " +
    valorDoCarro.toFixed(2),
);