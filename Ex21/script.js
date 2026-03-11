let horaInicioPartida = prompt("Digite o horário do inicio da partida (formato HH:MM):")
let horaFimPartida = prompt("Digite o horário do fim da partida (formato HH:MM):")
let tempoMaximo = 24

let [horasInicio, minutosInicio] = horaInicioPartida.split(':').map(Number);
let [horasFim, minutosFim] = horaFimPartida.split(':').map(Number);

let inicioTotalMinutos = (horasInicio * 60) + minutosInicio;
let fimTotalMinutos = (horasFim * 60) + minutosFim;

let duracaoEmMinutos = fimTotalMinutos - inicioTotalMinutos;

if (duracaoEmMinutos <= 0) {
    duracaoEmMinutos += 24 * 60; 
}

let horasResultado = Math.floor(duracaoEmMinutos / 60);
let minutosResultado = duracaoEmMinutos % 60;

alert(`A duração da partida foi de ${horasResultado} hora(s) e ${minutosResultado} minuto(s).`);