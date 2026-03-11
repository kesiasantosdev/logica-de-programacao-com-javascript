let anoNacimento = parseInt(prompt("Digite o ano de nascimento:"));
let anoAtual = new Date().getFullYear();

let idade = anoAtual - anoNacimento;

if (idade >= 18) {
  alert("Idade: " + idade + " Pode votar.");
} else if (idade >= 16) {
  alert("Idade: " + idade + " Voto opcional.");
} else {
  alert("Idade: " + idade + "Não pode votar.");
}