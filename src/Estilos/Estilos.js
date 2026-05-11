import { StyleSheet } from 'react-native';

export const coresNumeros = {
  1: '#0000FF',
  2: '#008000',
  3: '#FF0000',
  4: '#000080',
  5: '#800000',
  6: '#008080',
  7: '#000000',
  8: '#808080',
};

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C0C0C0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  painel: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  contadorMinas: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'red',
    backgroundColor: 'black',
    paddingHorizontal: 5,
  },
  emoji: {
    fontSize: 28,
    marginLeft: 20,
  },
  tabuleiro: {
    borderWidth: 3,
    borderColor: '#808080',
  },
  linha: {
    flexDirection: 'row',
  },
  celula: {
    width: 35,
    height: 35,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  celulaCoberta: {
    backgroundColor: '#C0C0C0',
    borderTopColor: '#FFF',
    borderLeftColor: '#FFF',
    borderRightColor: '#808080',
    borderBottomColor: '#808080',
  },
  celulaRevelada: {
    backgroundColor: '#C0C0C0',
    borderColor: '#808080',
  },
  textoCelula: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  bomba: {
    fontSize: 20,
  },
  bandeira: {
    fontSize: 18,
  },
  rodape: {
    marginTop: 20,
  },
});
