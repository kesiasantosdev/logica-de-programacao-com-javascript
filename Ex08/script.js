let totalEleitores = parseInt(prompt("Digite o total de eleitores: "));
let votosBrancos = parseInt(prompt("Digite o total de votos brancos: "));
let votosNulos = parseInt(prompt("Digite o total de votos nulos: "));

let votosValidos = totalEleitores - (votosBrancos + votosNulos);

let percentualBrancos = (votosBrancos / totalEleitores) * 100;
let percentualNulos = (votosNulos / totalEleitores) * 100;
let percentualValidos = (votosValidos / totalEleitores) * 100;

alert(
  "Total de eleitores: " +
    totalEleitores +
    "\nVotos brancos: " +
    votosBrancos +
    " (" +
    percentualBrancos.toFixed(2) +
    "%)" +
    "\nVotos nulos: " +
    votosNulos +
    " (" +
    percentualNulos.toFixed(2) +
    "%)" +
    "\nVotos válidos: " +
    votosValidos +
    " (" +
    percentualValidos.toFixed(2) +
    "%)",
);
