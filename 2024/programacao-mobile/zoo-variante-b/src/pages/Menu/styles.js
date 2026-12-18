import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#120a8f',
    padding: 10,
  },
  cardPressable: {
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 5,
    margin: 10, // Espaço entre os cards
    width: '40%', // Ajusta largura para 40% (duas colunas)
  },
  cardImage: {
    width: '100%',
    height: 120, // Altura fixa para manter o visual uniforme
    resizeMode: 'cover',
  },
  cardText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 10,
    backgroundColor: '#6200ea',
    color: '#fff',
  },
});
