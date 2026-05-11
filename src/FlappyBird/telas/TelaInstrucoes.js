import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const instrucoes = [
  { icone: '👆', texto: 'Toque na tela para fazer o pássaro subir' },
  { icone: '🌿', texto: 'Evite colidir com os canos verdes' },
  { icone: '🏆', texto: 'Passe pelos canos para marcar pontos' },
  { icone: '💀', texto: 'O jogo termina ao bater nos canos ou no chão' },
  { icone: '🔄', texto: 'Toque para reiniciar após o Game Over' },
];

const dicas = [
  { icone: '💡', texto: 'Toque com ritmo constante e suave' },
  { icone: '💡', texto: 'Mantenha o pássaro no centro vertical' },
  { icone: '💡', texto: 'Antecipe os canos antes de chegar neles' },
];

export default function TelaInstrucoes({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.secaoTitulo}>Como Jogar</Text>

      <View style={styles.card}>
        {instrucoes.map((item, i) => (
          <View key={i} style={[styles.linha, i < instrucoes.length - 1 && styles.linhaBorda]}>
            <Text style={styles.icone}>{item.icone}</Text>
            <Text style={styles.linhaTexto}>{item.texto}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.secaoTitulo}>Dicas</Text>

      <View style={styles.card}>
        {dicas.map((item, i) => (
          <View key={i} style={[styles.linha, i < dicas.length - 1 && styles.linhaBorda]}>
            <Text style={styles.icone}>{item.icone}</Text>
            <Text style={styles.linhaTexto}>{item.texto}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Jogo')}
      >
        <Text style={styles.botaoTexto}>▶  Começar a Jogar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#70C5CE',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  secaoTitulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFF',
    alignSelf: 'flex-start',
    marginTop: 20,
    marginBottom: 10,
    textShadowColor: '#2a6b75',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 14,
    paddingHorizontal: 16,
    width: '100%',
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  linhaBorda: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.25)',
  },
  icone: {
    fontSize: 24,
    marginRight: 12,
    width: 32,
    textAlign: 'center',
  },
  linhaTexto: {
    flex: 1,
    fontSize: 15,
    color: '#FFF',
    lineHeight: 22,
  },
  botao: {
    backgroundColor: '#F5A623',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginTop: 30,
    width: '85%',
    alignItems: 'center',
    borderBottomWidth: 5,
    borderBottomColor: '#C8811A',
    elevation: 4,
  },
  botaoTexto: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
