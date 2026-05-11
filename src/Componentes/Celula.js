import React from 'react';
import { Pressable, Text } from 'react-native';
import Bandeira from './Bandeira';
import Bomba from './Bomba';
import Estilos, { coresNumeros } from '../Estilos/Estilos';

export default function Celula({ celula, aoPressionar, aoPresssionarLongo }) {
  return (
    <Pressable
      style={[
        Estilos.celula,
        celula.revelada ? Estilos.celulaRevelada : Estilos.celulaCoberta,
      ]}
      onPress={aoPressionar}
      onLongPress={aoPresssionarLongo}
      delayLongPress={200}
    >
      {celula.bandeira && !celula.revelada && <Bandeira />}
      {celula.revelada && celula.bomba && <Bomba />}
      {celula.revelada && celula.vizinhos > 0 && (
        <Text
          style={[
            Estilos.textoCelula,
            { color: coresNumeros[celula.vizinhos] },
          ]}
        >
          {celula.vizinhos}
        </Text>
      )}
    </Pressable>
  );
}
