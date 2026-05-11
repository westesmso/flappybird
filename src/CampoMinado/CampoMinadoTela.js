import React, { useState, useEffect } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Tabuleiro from '../Componentes/Tabuleiro';
import { criarNovoJogo, verificarCondicaoVitoria } from '../Jogo/LogicaJogo';
import Estilo from '../Estilos/Estilos';

export default function CampoMinadoTela() {
  const [tabuleiro, setTabuleiro] = useState([]);
  const [estadoJogo, setEstadoJogo] = useState('jogando');
  const [minasRestantes, setMinasRestantes] = useState(10);

  const iniciarNovoJogo = () => {
    const { tabuleiro: novoTabuleiro, minas } = criarNovoJogo(8, 10);
    setTabuleiro(novoTabuleiro);
    setMinasRestantes(minas);
    setEstadoJogo('jogando');
  };

  useEffect(() => {
    iniciarNovoJogo();
  }, []);

  const aoPressionar = (linha, coluna) => {
    if (estadoJogo !== 'jogando') return;

    const resultado = verificarCondicaoVitoria(tabuleiro, linha, coluna);

    if (resultado.perdeu) {
      setTabuleiro(resultado.tabuleiro);
      setEstadoJogo('perdeu');
      Alert.alert('BOOM', 'Você perdeu');
      return;
    }

    setTabuleiro(resultado.tabuleiro);

    if (resultado.ganhou) {
      setEstadoJogo('ganhou');
      Alert.alert('Parabéns', 'Você venceu');
    }
  };

  const aoPresssionarLongo = (linha, coluna) => {
    if (estadoJogo !== 'jogando') return;

    const novoTabuleiro = tabuleiro.map((l) => l.map((c) => ({ ...c })));
    const celula = novoTabuleiro[linha][coluna];

    if (!celula.revelada) {
      celula.bandeira = !celula.bandeira;
      setMinasRestantes((prev) => prev + (celula.bandeira ? -1 : 1));
      setTabuleiro(novoTabuleiro);
    }
  };

  return (
    <SafeAreaView style={Estilo.container}>
      <Text style={Estilo.titulo}>Campo Minado</Text>
      <View style={Estilo.painel}>
        <Text style={Estilo.contadorMinas}>Minas: {minasRestantes}</Text>
        <Text style={Estilo.emoji}>
          {estadoJogo === 'jogando'
            ? '🙂'
            : estadoJogo === 'ganhou'
            ? '😎'
            : '😵'}
        </Text>
      </View>
      <Tabuleiro
        tabuleiro={tabuleiro}
        aoPressionar={aoPressionar}
        aoPresssionarLongo={aoPresssionarLongo}
      />
      <View style={Estilo.rodape}>
        <Button title="Reiniciar" onPress={iniciarNovoJogo} />
      </View>
    </SafeAreaView>
  );
}
