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

function gerarBombas() {
  let bombasColocadas = 0;
  const nBombas = Math.floor(Math.random() * (30 - 20) + 20);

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
}

let firstClique = true;

function clicou(event) {
  const cell = event.target;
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
  if (cell.classList.contains("flag")) {
    return;
  }
}

function cliqueDireito(event) {
  event.preventDefault();

  const cell = event.currentTarget;
  if (!cell.classList.contains("active")) {
    cell.classList.toggle("flag");

    if (cell.classList.contains("flag")) {
      cell.innerHTML = '<i class="bi bi-flag-fill"></i>';
    } else {
      cell.innerHTML = "";
    }
  }
}

function abrirCell(cell) {
  if (!cell.classList.contains("bomb")) {
    cell.classList.add("active");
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

  // transforma o id em linha e coluna
  const linhaCentro = Math.floor(idCentro / tamanho);
  const colunaCentro = idCentro % tamanho;

  // percorre ao redor do centro
  for (let linha = -2; linha <= 2; linha++) {
    for (let coluna = -2; coluna <= 2; coluna++) {
      // regra do losango
      const distancia = Math.abs(linha) + Math.abs(coluna);

      if (distancia <= 2) {
        // posição final
        const novaLinha = linhaCentro + linha;
        const novaColuna = colunaCentro + coluna;

        // evita sair do tabuleiro
        if (
          novaLinha >= 0 &&
          novaLinha < 10 &&
          novaColuna >= 0 &&
          novaColuna < 10
        ) {
          // converte de volta para id
          const novoId = novaLinha * tamanho + novaColuna;

          // pega a célula
          const cell = document.getElementById(novoId);

          // abre a célula
          abrirCell(cell);
        }
      }
    }
  }
}

function gameOver(cell) {
  if (cell.classList.contains("bomb")) {
    cell.innerHTML = '<i class="bi bi-fire"></i>';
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
