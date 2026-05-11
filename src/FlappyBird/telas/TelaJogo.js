import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableWithoutFeedback,
  StyleSheet,
  Dimensions,
} from 'react-native';

const { width: LARGURA, height: ALTURA } = Dimensions.get('window');

const PASSARO_X = LARGURA * 0.25;
const PASSARO_RAIO = 22;
const GRAVIDADE = 0.55;
const FORCA_PULO = -11;
const CANO_LARGURA = 72;
const CANO_ESPACO = 175;
const CANO_VELOCIDADE = 2.8;
const INTERVALO_CANO = 88; // frames
const CHAO_ALTURA = 80;
const TETO_Y = 30;

const criarCano = () => {
  const minAltura = 70;
  const maxAltura = ALTURA - CANO_ESPACO - CHAO_ALTURA - minAltura - TETO_Y;
  const topAltura =
    Math.floor(Math.random() * (maxAltura - minAltura) + minAltura) + TETO_Y;
  return {
    x: LARGURA,
    topAltura,
    bottomY: topAltura + CANO_ESPACO,
    pontuou: false,
    id: Math.random().toString(36),
  };
};

const estadoInicial = () => ({
  birdY: ALTURA / 2 - 60,
  birdVelocity: 0,
  pipes: [],
  score: 0,
  gameOver: false,
  started: false,
  frameCount: 0,
});

export default function TelaJogo({ navigation }) {
  const gsRef = useRef(estadoInicial());

  const [display, setDisplay] = useState({
    birdY: ALTURA / 2 - 60,
    birdVelocity: 0,
    pipes: [],
    score: 0,
    gameOver: false,
    started: false,
  });

  const rafRef = useRef(null);

  const gameLoop = useCallback(() => {
    const gs = gsRef.current;
    if (gs.gameOver || !gs.started) return;

    // Física do pássaro
    gs.birdVelocity += GRAVIDADE;
    gs.birdY += gs.birdVelocity;

    // Mover e filtrar canos
    gs.pipes = gs.pipes
      .map((p) => ({ ...p, x: p.x - CANO_VELOCIDADE }))
      .filter((p) => p.x > -CANO_LARGURA);

    // Criar novo cano
    gs.frameCount++;
    if (gs.frameCount % INTERVALO_CANO === 0) {
      gs.pipes.push(criarCano());
    }

    // Pontuação
    gs.pipes.forEach((p) => {
      if (!p.pontuou && p.x + CANO_LARGURA < PASSARO_X - PASSARO_RAIO) {
        p.pontuou = true;
        gs.score++;
      }
    });

    // Bordas da hitbox do pássaro
    const birdTop = gs.birdY - PASSARO_RAIO;
    const birdBottom = gs.birdY + PASSARO_RAIO;
    const birdLeft = PASSARO_X - PASSARO_RAIO;
    const birdRight = PASSARO_X + PASSARO_RAIO;

    // Colisão com chão / teto
    if (birdBottom >= ALTURA - CHAO_ALTURA || birdTop <= TETO_Y) {
      gs.gameOver = true;
    }

    // Colisão com canos
    if (!gs.gameOver) {
      for (const pipe of gs.pipes) {
        if (birdRight > pipe.x && birdLeft < pipe.x + CANO_LARGURA) {
          if (birdTop < pipe.topAltura || birdBottom > pipe.bottomY) {
            gs.gameOver = true;
            break;
          }
        }
      }
    }

    setDisplay({
      birdY: gs.birdY,
      birdVelocity: gs.birdVelocity,
      pipes: gs.pipes.map((p) => ({ ...p })),
      score: gs.score,
      gameOver: gs.gameOver,
      started: gs.started,
    });

    if (!gs.gameOver) {
      rafRef.current = requestAnimationFrame(gameLoop);
    }
  }, []);

  const reiniciar = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const novo = estadoInicial();
    novo.started = true;
    gsRef.current = novo;
    setDisplay({
      birdY: novo.birdY,
      birdVelocity: 0,
      pipes: [],
      score: 0,
      gameOver: false,
      started: true,
    });
    rafRef.current = requestAnimationFrame(gameLoop);
  }, [gameLoop]);

  const handleTap = useCallback(() => {
    const gs = gsRef.current;

    if (gs.gameOver) {
      reiniciar();
      return;
    }

    if (!gs.started) {
      gs.started = true;
      setDisplay((prev) => ({ ...prev, started: true }));
      rafRef.current = requestAnimationFrame(gameLoop);
    }

    gs.birdVelocity = FORCA_PULO;
  }, [gameLoop, reiniciar]);

  // Limpar RAF ao desmontar
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Rotação do pássaro baseada na velocidade
  const birdRotation = Math.min(Math.max(display.birdVelocity * 3, -30), 90);

  return (
    <TouchableWithoutFeedback onPress={handleTap}>
      <View style={styles.container}>
        {/* Fundo do céu */}
        <View style={styles.ceu} />

        {/* Canos */}
        {display.pipes.map((pipe) => (
          <React.Fragment key={pipe.id}>
            {/* Cano superior */}
            <View
              style={[
                styles.cano,
                {
                  left: pipe.x,
                  top: TETO_Y,
                  height: pipe.topAltura - TETO_Y,
                },
              ]}
            />
            {/* Cano inferior */}
            <View
              style={[
                styles.cano,
                {
                  left: pipe.x,
                  top: pipe.bottomY,
                  height: ALTURA - pipe.bottomY - CHAO_ALTURA,
                },
              ]}
            />
          </React.Fragment>
        ))}

        {/* Chão */}
        <View style={styles.chao} />

        {/* Pássaro */}
        <View
          style={[
            styles.passaro,
            {
              top: display.birdY - PASSARO_RAIO,
              left: PASSARO_X - PASSARO_RAIO,
              transform: [{ rotate: `${birdRotation}deg` }],
            },
          ]}
        >
          <Text style={styles.passaroEmoji}>🐦</Text>
        </View>

        {/* Pontuação */}
        <Text style={styles.pontuacao}>{display.score}</Text>

        {/* Mensagem inicial */}
        {!display.started && !display.gameOver && (
          <View style={styles.mensagemBox}>
            <Text style={styles.mensagemTitulo}>🐦 Flappy Bird</Text>
            <Text style={styles.mensagemSub}>Toque para começar</Text>
          </View>
        )}

        {/* Game Over */}
        {display.gameOver && (
          <View style={styles.gameOverBox}>
            <Text style={styles.gameOverTitulo}>💀 Game Over</Text>
            <Text style={styles.gameOverPontuacao}>
              Pontuação: {display.score}
            </Text>
            <Text style={styles.gameOverDica}>Toque para reiniciar</Text>
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#70C5CE',
  },
  ceu: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: CHAO_ALTURA,
    backgroundColor: '#70C5CE',
  },
  cano: {
    position: 'absolute',
    width: CANO_LARGURA,
    backgroundColor: '#5EA025',
    borderWidth: 3,
    borderColor: '#3D6B1A',
    borderRadius: 4,
  },
  chao: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: CHAO_ALTURA,
    backgroundColor: '#DEB887',
    borderTopWidth: 5,
    borderTopColor: '#8B6914',
  },
  passaro: {
    position: 'absolute',
    width: PASSARO_RAIO * 2,
    height: PASSARO_RAIO * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  passaroEmoji: {
    fontSize: PASSARO_RAIO * 1.8,
  },
  pontuacao: {
    position: 'absolute',
    top: 55,
    alignSelf: 'center',
    fontSize: 52,
    fontWeight: 'bold',
    color: '#FFF',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  mensagemBox: {
    position: 'absolute',
    top: ALTURA * 0.3,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  mensagemTitulo: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#FFF',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  mensagemSub: {
    fontSize: 20,
    color: '#e0f4f7',
    marginTop: 12,
  },
  gameOverBox: {
    position: 'absolute',
    top: ALTURA * 0.28,
    left: 30,
    right: 30,
    backgroundColor: 'rgba(0,0,0,0.78)',
    borderRadius: 18,
    padding: 28,
    alignItems: 'center',
  },
  gameOverTitulo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FF5555',
  },
  gameOverPontuacao: {
    fontSize: 24,
    color: '#FFF',
    marginTop: 12,
  },
  gameOverDica: {
    fontSize: 15,
    color: '#AAA',
    marginTop: 12,
  },
});
