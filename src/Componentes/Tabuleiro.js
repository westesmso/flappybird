import React from 'react';
import { View } from 'react-native';
import Celula from './Celula';
import Estilos from '../Estilos/Estilos';

export default function Tabuleiro({
  tabuleiro,
  aoPressionar,
  aoPresssionarLongo,
}) {
  return (
    <View style={Estilos.tabuleiro}>
      {tabuleiro.map((linha, i) => (
        <View key={i} style={Estilos.linha}>
          {linha.map((celula, j) => (
            <Celula
              key={`${i}-${j}`}
              celula={celula}
              aoPressionar={() => aoPressionar(i, j)}
              aoPresssionarLongo={() => aoPresssionarLongo(i, j)}
            />
          ))}
        </View>
      ))}
    </View>
  );
}
