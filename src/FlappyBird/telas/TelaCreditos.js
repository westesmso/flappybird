import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function TelaCreditos() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.emoji}>🐦</Text>
      <Text style={styles.titulo}>Flappy Bird</Text>

      <View style={styles.card}>
        <View style={styles.campo}>
          <Text style={styles.label}>DESENVOLVIDO POR</Text>
          <Text style={styles.valor}>Westes Mesquita da Silva Oliveira</Text>
        </View>

        <View style={styles.separador} />

        <View style={styles.campo}>
          <Text style={styles.label}>INSTITUIÇÃO</Text>
          <Text style={styles.valor}>FATEC Itaquera — Prof. Miguel Reale</Text>
        </View>

        <View style={styles.separador} />

        <View style={styles.campo}>
          <Text style={styles.label}>CURSO</Text>
          <Text style={styles.valor}>
            DSM — Desenvolvimento de Software Multiplataforma
          </Text>
        </View>

        <View style={styles.separador} />

        <View style={styles.campo}>
          <Text style={styles.label}>DISCIPLINA</Text>
          <Text style={styles.valor}>Programação para Dispositivos Móveis II</Text>
        </View>

        <View style={styles.separador} />

        <View style={styles.campo}>
          <Text style={styles.label}>PROFESSOR</Text>
          <Text style={styles.valor}>Jeferson</Text>
        </View>

        <View style={styles.separador} />

        <View style={styles.campo}>
          <Text style={styles.label}>ANO</Text>
          <Text style={styles.valor}>2026</Text>
        </View>
      </View>

      <View style={styles.avisoBox}>
        <Text style={styles.avisoIcone}>⚠️</Text>
        <Text style={styles.avisoTexto}>
          Este site é um projeto acadêmico da FATEC, criado apenas para fins de
          estudo. Não utilize as informações aqui para uso real.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#70C5CE',
  },
  content: {
    padding: 24,
    paddingBottom: 50,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 80,
    marginTop: 20,
    marginBottom: 8,
  },
  titulo: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#FFF',
    textShadowColor: '#2a6b75',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subtitulo: {
    fontSize: 17,
    color: '#e0f4f7',
    marginBottom: 24,
    marginTop: 4,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    marginBottom: 20,
    elevation: 4,
  },
  campo: {
    paddingVertical: 10,
  },
  separador: {
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  label: {
    fontSize: 11,
    color: '#888',
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 4,
  },
  valor: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  avisoBox: {
    backgroundColor: '#FFF8E1',
    borderRadius: 14,
    padding: 18,
    width: '100%',
    borderLeftWidth: 5,
    borderLeftColor: '#FFC107',
    flexDirection: 'row',
    alignItems: 'flex-start',
    elevation: 2,
  },
  avisoIcone: {
    fontSize: 20,
    marginRight: 10,
    marginTop: 2,
  },
  avisoTexto: {
    flex: 1,
    fontSize: 13,
    color: '#6D4C0A',
    fontWeight: 'bold',
    lineHeight: 22,
  },
});
