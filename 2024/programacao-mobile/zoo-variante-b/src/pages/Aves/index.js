import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, Pressable, Modal, ScrollView, Image, Button } from 'react-native';
import styles from './styles';

export default function Aves() {
  const [animal, setAnimal] = useState([
    {
      imagem: 'https://zoologico.com.br/wp-content/uploads/2023/01/Arara-azul-grande.jpg',
      nome: 'Arara-azul (Anodorhynchus hyacinthinus)',
      descricao: 'A arara-azul é uma ave de grande porte, com plumagem azul vibrante.',
      habitos: 'Hábitos: Vive em áreas tropicais e se alimenta de frutas e sementes.',
      reproducao: 'Reprodução: A fêmea coloca de 1 a 2 ovos, que chocam por 25 dias.',
      conservacao: 'Conservação: Em perigo crítico de extinção devido à destruição de habitat.',
    },
    {
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Eagle_in_flight.jpg',
      nome: 'Águia-careca (Haliaeetus leucocephalus)',
      descricao: 'A águia-careca é uma ave de rapina nativa da América do Norte.',
      habitos: 'Hábitos: Alimenta-se de peixes e pequenos mamíferos.',
      reproducao: 'Reprodução: A fêmea põe 1 a 3 ovos em ninhos elevados.',
      conservacao: 'Conservação: Recuperada após quase ser extinta, mas ainda é monitorada.',
    },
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
      <StatusBar style="auto" />
      <View style={styles.botaoArea}>
        {animal.map((a, index) => (
          <Pressable key={index} style={styles.botao} onPress={() => carregar(index)}>
            <Text style={styles.nome}>{a.nome}</Text>
          </Pressable>
        ))}
      </View>

      <Modal visible={visivel} animationType="fade">
        <View style={styles.modal}>
          <ScrollView>
            <Image style={styles.image} source={{ uri: animal[indiceSelecionado].imagem }} />
            <Text style={styles.animal}>{animal[indiceSelecionado].nome}</Text>
            <Text style={styles.animal}>{animal[indiceSelecionado].descricao}</Text>
            <Text style={styles.animal}>{animal[indiceSelecionado].habitos}</Text>
            <Text style={styles.animal}>{animal[indiceSelecionado].reproducao}</Text>
            <Text style={styles.animal}>{animal[indiceSelecionado].conservacao}</Text>
            <Button title="Voltar" onPress={voltar} />
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}