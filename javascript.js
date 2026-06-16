let rodadas = 0;
let humanScore = 0;
let computerScore = 0;
let empate = 0;

const mensagemInicial = document.querySelector("#mensagem");
mensagemInicial.textContent = "Escolha entre pedra, papel ou tesoura.";

function getComputerChoice() {
  const opcoes = ["pedra", "papel", "tesoura"];
  const randomIndice = Math.floor(Math.random() * opcoes.length);

  return opcoes[randomIndice];
}
const score = document.querySelector("#score");
const resultado = document.querySelector("#resultado");

function playRound(humanChoice, computerChoice) {
  const lowerHumanChoice = humanChoice.toLowerCase();
  const humanWins = lowerHumanChoice === "pedra" && computerChoice === "tesoura" ||
    lowerHumanChoice === "papel" && computerChoice === "pedra" ||
    lowerHumanChoice === "tesoura" && computerChoice === "papel";

  if (lowerHumanChoice === computerChoice) {
    empate++
    resultado.textContent = `Empate! Ambos escolheram ${computerChoice}.`;
  } else if (humanWins) {
    humanScore++;
    resultado.textContent = `Você ganhou! ${lowerHumanChoice} ganha de ${computerChoice}.`;
  } else {
    computerScore++;
    resultado.textContent = `Você perdeu! ${computerChoice} ganha de ${lowerHumanChoice}.`;
  }
  rodadas++;

  const frasePlacar = `Rodada: ${rodadas}. Sua Pontuação: ${humanScore}. Pontuação da máquina: ${computerScore}. Empates: ${empate}`;
  score.textContent = frasePlacar;

  if (rodadas === 5) {
    playGame();
  }
}

const btnPedra = document.querySelector("#pedra");
const btnPapel = document.querySelector("#papel");
const btnTesoura = document.querySelector("#tesoura");

function playGame() {
  const placar = `${humanScore} x ${computerScore}`;

  if (humanScore === computerScore) {
    resultado.textContent = `Empate!!\nPlacar: ${placar}`;
  } else if (humanScore > computerScore) {
    resultado.textContent = `Você ganhou o jogo, parabéns!!\nPlacar: ${placar}`;
  } else {
    resultado.textContent = `Você perdeu o jogo!!\nPlacar: ${placar}`;
  }

  btnPedra.disabled = true;
  btnPapel.disabled = true;
  btnTesoura.disabled = true;
  
}


btnPedra.addEventListener("click", () => playRound("pedra", getComputerChoice()));
btnPapel.addEventListener("click", () => playRound("papel", getComputerChoice()));
btnTesoura.addEventListener("click", () => playRound("tesoura", getComputerChoice()));

/*
for (let i = 0; i < 5; i++) {
  playRound(getHumanChoice(), getComputerChoice());
  const fraseAlerta = `Rodpedraada ${i + 1}:\nSua Pontuação: ${humanScore}.\nPontuação da máquina: ${computerScore}.\nEmpates: ${empate}`
  alert(fraseAlerta);
  console.log(fraseAlerta);
}
*/