import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Modal, ScrollView, TouchableOpacity, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [heroi, setHeroi] = useState([{
    nome: 'Nome: Superman',
    ocupacao: 'Ocupacao: Heroi',
    esconderijo: 'Esconderijo: Fortaleza da Solidão',
    moradia: 'Moradia: Metrópolis',
    grupo: 'Grupo: Liga Da Justiça',
    real: 'Nome Real: Clark Kent / Kal-El',
    imagem: require('./assets/Liga da Justica/Superman.png')
  },
  {
    nome: 'Nome: Batman',
    ocupacao: 'Ocupacao: Heroi',
    esconderijo: 'Esconderijo: Bat Caverna',
    moradia: 'Moradia: Mansão Wayne',
    grupo: 'Grupo: Liga Da Justiça',
    real: 'Nome Real: Bruce Wayne',
    imagem: require('./assets/Liga da Justica/Batman.png') 
  },
  {
    nome: 'Nome: Flash',
    ocupacao: 'Ocupacao: Heroi',
    esconderijo: 'Esconderijo: Garagem dos pais',
    moradia: 'Moradia: Ohio e Missouri',
    grupo: 'Grupo: Liga Da Justiça',
    real: 'Nome Real: Barry Allen',
    imagem: require('./assets/Liga da Justica/Flash.png') 
  },
  {
    nome: 'Nome: Mulher Maravilha',
    ocupacao: 'Ocupacao: Heroi',
    esconderijo: 'Esconderijo: Temiscira',
    moradia: 'Moradia: Boston',
    grupo: 'Grupo: Liga Da Justiça',
    real: 'Nome Real: Diana Prince',
    imagem: require('./assets/Liga da Justica/Mulher.png')
  },
  {
    nome: 'Nome: Aquaman',
    ocupacao: 'Ocupacao: Heroi',
    esconderijo: 'Esconderijo: Atlantida',
    moradia: 'Moradia: Atlantida',
    grupo: 'Grupo: Liga Da Justiça',
    real: 'Nome Real: Arthur Curry',
    imagem: require('./assets/Liga da Justica/aquaman.png') 
  },
  {
    nome: 'Nome: Lanterna Verde',
    ocupacao: 'Ocupacao: Heroi',
    esconderijo: 'Esconderijo: Coast City',
    moradia: 'Moradia: Coast City',
    grupo: 'Grupo: Liga Da Justiça',
    real: 'Nome Real: Hal Jordan',
    imagem: require('./assets/Liga da Justica/Verde.png')
  },
  {
    nome: 'Nome: Ciborgue',
    ocupacao: 'Ocupacao: Heroi',
    esconderijo: 'Esconderijo: Fortaleza da Solidão',
    moradia: 'Moradia: Metrópolis',
    grupo: 'Grupo: Liga Da Justiça',
    real: 'Nome Real: Victor Stone',
    imagem: require('./assets/Liga da Justica/Cyborg.png')
  },
  {
    nome: 'Nome: Marciano',
    ocupacao: 'Ocupacao: Heroi',
    esconderijo: 'Esconderijo: Torre de Vigilância',
    moradia: 'Moradia: Colorado',
    grupo: 'Grupo: Liga Da Justiça',
    real: 'Nome Real: J\'onn J\'onzz',
    imagem: require('./assets/Liga da Justica/Marciano.png')
  }
  
  
  ]);

  const [visivel, setVisivel] = useState(false);
  const [indiceSelecionado, setIndiceSelecionado] = useState(0);

  const carregar = (indice) => {
    setIndiceSelecionado(indice);
    setVisivel(true);
  };

  const voltar = () => {
    setVisivel(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <StatusBar style="auto" />
        {heroi.map((heroi, index) => (
          <TouchableOpacity key={index} style={styles.botao} onPress={() => carregar(index)}>
            <Image source={heroi.imagem} style={styles.img} />
          </TouchableOpacity>
        ))}

        <Modal visible={visivel} animationType="fade">
          <View style={styles.modal}>
            <Image source={heroi[indiceSelecionado].imagem} style={styles.imgModal} />
            <Text>{heroi[indiceSelecionado].nome}</Text>
            <Text>{heroi[indiceSelecionado].ocupacao}</Text>
            <Text>{heroi[indiceSelecionado].esconderijo}</Text>
            <Text>{heroi[indiceSelecionado].moradia}</Text>
            <Text>{heroi[indiceSelecionado].grupo}</Text>
            <Text>{heroi[indiceSelecionado].conjuge}</Text>
            <Text>{heroi[indiceSelecionado].real}</Text>
            <Button title="Voltar" onPress={voltar} />
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botao: {
    justifyContent: 'center',
    marginTop: 40,
  },
  img: {
    height: 200,
    width: 200,
  },
  modal: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  imgModal: {
    height: 250,
    width: 250,
    marginBottom: 20,
  },
});