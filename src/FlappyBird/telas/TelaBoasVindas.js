import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

export default function TelaBoasVindas({ navigation }) {
  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.titulo}>Flappy Bird</Text>
        <Text style={styles.subtitulo}>Clone Acadêmico — FATEC</Text>

        <Text style={styles.birdEmoji}>🐦</Text>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => navigation.navigate('Jogo')}
        >
          <Text style={styles.botaoTexto}>▶  Jogar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botao, styles.botaoVerde]}
          onPress={() => navigation.navigate('Instrucoes')}
        >
          <Text style={styles.botaoTexto}>📋  Instruções</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botao, styles.botaoRoxo]}
          onPress={() => navigation.navigate('Creditos')}
        >
          <Text style={styles.botaoTexto}>ℹ️  Créditos</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#70C5CE',
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFF',
    textShadowColor: '#2a6b75',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 6,
  },
  subtitulo: {
    fontSize: 16,
    color: '#e0f4f7',
    marginTop: 6,
    marginBottom: 10,
  },
  birdEmoji: {
    fontSize: 90,
    marginVertical: 28,
  },
  botao: {
    backgroundColor: '#F5A623',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginVertical: 8,
    width: '85%',
    alignItems: 'center',
    borderBottomWidth: 5,
    borderBottomColor: '#C8811A',
    elevation: 4,
  },
  botaoVerde: {
    backgroundColor: '#4CAF50',
    borderBottomColor: '#2E7D32',
  },
  botaoRoxo: {
    backgroundColor: '#7E57C2',
    borderBottomColor: '#4527A0',
  },
  botaoTexto: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
