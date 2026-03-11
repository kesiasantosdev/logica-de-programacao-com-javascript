let quantidadeMacas = parseInt(prompt("Digite a quantidade de maçãs: "));
let maça = 1.30;

if(quantidadeMacas < 12) {
    let valorTotal = quantidadeMacas * maça;
    alert("O valor total a ser pago é: R$ " + valorTotal.toFixed(2));
}  else {
    let valorTotal = quantidadeMacas * 1.00;
    alert("O valor total a ser pago é: R$ " + valorTotal.toFixed(2));
}