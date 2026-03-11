let entrada = prompt("Digite sua data de nascimento (DD/MM/AAAA):");

let partes = entrada.split("/");
let nascimento = new Date(partes[2], partes[1] - 1, partes[0]);

let hoje = new Date();
let diferencaEmMilissegundos = hoje - nascimento;
let diasVividos = Math.floor(diferencaEmMilissegundos / (1000 * 60 * 60 * 24));

alert("Sua idade exata em dias é: " + diasVividos);
