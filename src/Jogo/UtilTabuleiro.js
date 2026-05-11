export const criarTabuleiroVazio = (tamanho) => {
  return Array.from({ length: tamanho }, (_, linha) =>
    Array.from({ length: tamanho }, (_, coluna) => ({
      linha,
      coluna,
      bomba: false,
      revelada: false,
      bandeira: false,
      vizinhos: 0,
    }))
  );
};

export const plantarBombas = (tabuleiro, bombas) => {
  const novo = tabuleiro.map((l) => l.map((c) => ({ ...c })));
  let plantadas = 0;

  while (plantadas < bombas) {
    const l = Math.floor(Math.random() * novo.length);
    const c = Math.floor(Math.random() * novo.length);

    if (!novo[l][c].bomba) {
      novo[l][c].bomba = true;
      plantadas++;
    }
  }

  return novo;
};

export const calcularVizinhos = (tabuleiro) => {
  const novo = tabuleiro.map((l) => l.map((c) => ({ ...c })));

  for (let l = 0; l < novo.length; l++) {
    for (let c = 0; c < novo.length; c++) {
      if (novo[l][c].bomba) continue;

      let total = 0;

      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          if (novo[l + i]?.[c + j]?.bomba) total++;
        }
      }

      novo[l][c].vizinhos = total;
    }
  }

  return novo;
};

export const revelarVazios = (tabuleiro, linha, coluna) => {
  const celula = tabuleiro[linha][coluna];

  if (celula.revelada || celula.bandeira) return;

  celula.revelada = true;

  if (celula.vizinhos === 0) {
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        if (tabuleiro[linha + i]?.[coluna + j]) {
          revelarVazios(tabuleiro, linha + i, coluna + j);
        }
      }
    }
  }
};
