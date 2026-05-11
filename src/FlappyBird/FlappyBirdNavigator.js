import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TelaBoasVindas from './telas/TelaBoasVindas';
import TelaInstrucoes from './telas/TelaInstrucoes';
import TelaJogo from './telas/TelaJogo';
import TelaCreditos from './telas/TelaCreditos';

const Stack = createNativeStackNavigator();

export default function FlappyBirdNavigator() {
  return (
    <Stack.Navigator initialRouteName="BoasVindas">
      <Stack.Screen
        name="BoasVindas"
        component={TelaBoasVindas}
        options={{ title: 'Flappy Bird', headerShown: false }}
      />
      <Stack.Screen
        name="Instrucoes"
        component={TelaInstrucoes}
        options={{ title: 'Instruções', headerTintColor: '#FFF', headerStyle: { backgroundColor: '#4a9eba' } }}
      />
      <Stack.Screen
        name="Jogo"
        component={TelaJogo}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Creditos"
        component={TelaCreditos}
        options={{ title: 'Créditos', headerTintColor: '#FFF', headerStyle: { backgroundColor: '#4a9eba' } }}
      />
    </Stack.Navigator>
  );
}
