import {
  criarTabuleiroVazio,
  plantarBombas,
  calcularVizinhos,
  revelarVazios,
} from './UtilTabuleiro';

export const criarNovoJogo = (tamanho, bombas) => {
  let tabuleiro = criarTabuleiroVazio(tamanho);
  tabuleiro = plantarBombas(tabuleiro, bombas);
  tabuleiro = calcularVizinhos(tabuleiro);
  return { tabuleiro, minas: bombas };
};

export const verificarCondicaoVitoria = (tabuleiro, linha, coluna) => {
  let novoTabuleiro = tabuleiro.map((l) => l.map((c) => ({ ...c })));
  const celula = novoTabuleiro[linha][coluna];

  if (celula.bomba) {
    novoTabuleiro.forEach((l) =>
      l.forEach((c) => c.bomba && (c.revelada = true))
    );
    return { tabuleiro: novoTabuleiro, perdeu: true, ganhou: false };
  }

  revelarVazios(novoTabuleiro, linha, coluna);

  const total = novoTabuleiro.length ** 2;
  const reveladas = novoTabuleiro.flat().filter((c) => c.revelada).length;
  const bombas = novoTabuleiro.flat().filter((c) => c.bomba).length;

  const ganhou = reveladas === total - bombas;

  return { tabuleiro: novoTabuleiro, perdeu: false, ganhou };
};
