let avaliacao01 = parseFloat(prompt("Digite a primeira avaliação:"));
let avaliacao02 = parseFloat(prompt("Digite a segunda avaliação:"));

let media = (avaliacao01 + avaliacao02) / 2;

if (media >= 6) {
  alert("Aluno aprovado com média: " + media);
} else {
  alert("Aluno reprovado com média: " + media);
}
