const grid = document.querySelector(".grid");

// 2. Cria as 100 células
for (let i = 0; i < 100; i++) {
  // cria uma div
  const cell = document.createElement("div");

  // adiciona a classe cell
  cell.classList.add("cell");

  cell.id = i;
  // 3. Adiciona evento de clique
  cell.addEventListener("click", clicou);
  cell.addEventListener("contextmenu", cliqueDireito);

  // adiciona a célula na grid
  grid.appendChild(cell);
  if (cell.id == 0) {
    cell.classList.add("corner-left-top");
  }
  if (cell.id == 9) {
    cell.classList.add("corner-right-top");
  }
  if (cell.id == 90) {
    cell.classList.add("corner-left-bottom");
  }
  if (cell.id == 99) {
    cell.classList.add("corner-right-bottom");
  }
  let linhaCell = cell.id;
  let colunaCell = cell.id;

  linhaCell = Math.floor(cell.id / 10);
  colunaCell = cell.id % 10;

  if ((linhaCell + colunaCell) % 2 === 0) {
    cell.classList.add("cell-dark");
  }
}
let nBombas = 0;
const qtdBandeiras = document.getElementById("qtdBandeiras");

basetime = 0;
let cronometro;
let segundos = 0;

function iniciarCronometro() {
  clearInterval(cronometro);

  segundos = 0;
  console.log("Cronômetro iniciado!");

  cronometro = setInterval(() => {
    segundos++;
    console.log(`Tempo decorrido: ${segundos} segundos`);

    document.getElementById("contador").innerText = segundos;
  }, 1000);
}

function pararCronometro() {
  clearInterval(cronometro);

  console.log(`Cronômetro parado! Tempo final: ${segundos} segundos.`);
}

function gerarBombas() {
  let bombasColocadas = 0;
  nBombas = Math.floor(Math.random() * (30 - 20) + 20);

  while (bombasColocadas < nBombas) {
    let pBombas = Math.floor(Math.random() * 100);
    let adicionarBomb = true;
    const inserirBomb = document.getElementById(pBombas);

    if (inserirBomb.classList.contains("active")) {
      adicionarBomb = false;
    }
    if (inserirBomb.classList.contains("bomb")) {
      adicionarBomb = false;
    }
    if (adicionarBomb == true) {
      inserirBomb.classList.add("bomb");
      bombasColocadas++;
    }
  }
  animarNumeroBombas(nBombas);
}

function animarNumeroBombas(valorFinal) {
  let valorAtual = 0;

  const intervalo = setInterval(() => {
    valorAtual++;

    qtdBandeiras.textContent = valorAtual;

    // reinicia animação
    qtdBandeiras.classList.remove("animar-numero");

    // força reflow
    void qtdBandeiras.offsetWidth;

    qtdBandeiras.classList.add("animar-numero");

    if (valorAtual >= valorFinal) {
      clearInterval(intervalo);
    }
  }, 40);
}

function bandeirasRest() {
  let bandeirasCol = nBombas;
  for (let i = 99; i >= 0; i--) {
    const cell = document.getElementById(i);

    if (cell.classList.contains("flag") && !cell.classList.contains("active")) {
      bandeirasCol--;
    }
  }
  const bandeirasRest = document.getElementById("qtdBandeiras");
  bandeirasRest.textContent = bandeirasCol;
}

function exBombas(nBombas) {
  const numBombas = document.getElementById("numBombas");
  numBombas.textContent = nBombas;
}

let firstClique = true;

function clicou(event) {
  const cell = event.currentTarget;
  if (cell.classList.contains("flag")) {
    return;
  }
  if (firstClique === true) {
    abrirArea(cell.id);
    gerarBombas();
    const cellAbertas = document.querySelectorAll(".active");
    for (const cell of cellAbertas) {
      contarBombas(cell);
    }
  } else {
    abrirCell(cell);
    contarBombas(cell);
    gameOver(cell);
  }
  firstClique = false;
}

function cliqueDireito(event) {
  event.preventDefault();

  const cell = event.currentTarget;
  if (!cell.classList.contains("active")) {
    cell.classList.toggle("flag");

    if (cell.classList.contains("flag")) {
      cell.innerHTML = "<img src='./img/flag.png' />";
    } else {
      cell.innerHTML = "";
    }
  }
  bandeirasRest();
}

function contarBandeiras() {
  let bandeirasCol = 0;
  for (let i = 99; i >= 0; i--) {
    const cell = document.getElementById(i);

    if (cell.classList.contains("flag") && !cell.classList.contains("active")) {
      bandeirasCol++;
    }
  }
  const bandeiras = document.getElementById("nBandeirasCol");
  bandeiras.textContent = bandeirasCol;
}

function abrirCell(cell) {
  if (!cell.classList.contains("bomb")) {
    cell.classList.add("active");
  }
  if (cell.classList.contains("flag")) {
    cell.classList.remove("flag");
  }

  pintarCell();
}

function contarBombas(cell) {
  const linhaClick = Math.floor(cell.id / 10);
  const colunaClick = cell.id % 10;
  let bombasRedor = 0;

  for (let linha = -1; linha <= 1; linha++) {
    for (let coluna = -1; coluna <= 1; coluna++) {
      // ignora a própria célula
      if (linha === 0 && coluna === 0) {
        continue;
      }

      // calcula vizinho
      const novaLinha = linhaClick + linha;
      const novaColuna = colunaClick + coluna;

      // verifica limites
      if (
        novaLinha >= 0 &&
        novaLinha < 10 &&
        novaColuna >= 0 &&
        novaColuna < 10
      ) {
        const idVizinho = novaLinha * 10 + novaColuna;

        const cellVizinha = document.getElementById(idVizinho);

        // verifica bomba
        if (cellVizinha.classList.contains("bomb")) {
          bombasRedor++;
        }
      }
    }
  }
  if (bombasRedor > 0) {
    if (bombasRedor == 1) {
      cell.classList.add("bombas1");
    }
    if (bombasRedor == 2) {
      cell.classList.add("bombas2");
    }
    if (bombasRedor == 3) {
      cell.classList.add("bombas3");
    }
    if (bombasRedor == 4) {
      cell.classList.add("bombas4");
    }
    if (bombasRedor == 5) {
      cell.classList.add("bombas5");
    }

    cell.textContent = bombasRedor;
  }
}

function abrirArea(idCentro) {
  const tamanho = 10;
  iniciarCronometro();

  // tamanho da área
  const tamanhoArea = Math.floor(Math.random() * 8) + 14;

  // centro
  const linhaCentro = Math.floor(idCentro / tamanho);
  const colunaCentro = idCentro % tamanho;

  // raio da área
  const raio = Math.sqrt(tamanhoArea) * 0.5;

  for (let linha = 0; linha < 10; linha++) {
    for (let coluna = 0; coluna < 10; coluna++) {
      // distância circular até o centro
      const distancia = Math.sqrt(
        (linha - linhaCentro) ** 2 + (coluna - colunaCentro) ** 2,
      );

      // borda suave e aleatória
      const ruido = Math.random() * 0.8;

      // formato arredondado
      if (distancia <= raio + ruido) {
        const id = linha * tamanho + coluna;

        const cell = document.getElementById(id);

        abrirCell(cell);
      }
    }
  }
}

function gameOver(cell) {
  const GOoverlay = document.getElementById("gameOverOverlay");
  if (cell.classList.contains("bomb")) {
    cell.innerHTML = '<i class="bi bi-fire"></i>';
    GOoverlay.classList.add("show");
    exBombas(nBombas);
    contarBandeiras();
    pararCronometro();
    const restartGame = document.getElementById("restartButton");
    restartGame.addEventListener("click", () => {
      location.reload();
    });
  }
}

function pintarCell() {
  const cellAbertas = document.querySelectorAll(".active");
  for (const cell of cellAbertas) {
    let linhaCell = Math.floor(cell.id / 10);
    let colunaCell = cell.id % 10;

    if ((linhaCell + colunaCell) % 2 === 0) {
      cell.classList.add("active-dark");
    }
  }
}
