let salarioFixo = parseFloat(prompt("Digite o salário fixo do funcionário: "));
let comissaoFixa = parseFloat(prompt("Digite o valor da comissão fixa: "));
let valorVendas = parseFloat(prompt("Digite o valor total das vendas realizadas: "));

let salarioTotal = salarioFixo + comissaoFixa + (valorVendas * 0.05);
alert("O salário total do funcionário é: R$ " + salarioTotal.toFixed(2));