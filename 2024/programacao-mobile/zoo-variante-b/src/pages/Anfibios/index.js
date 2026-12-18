import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, Pressable, Modal, ScrollView, Image, Button } from 'react-native';
import styles from './styles';

export default function Anfibios() {
  const [animal, setAnimal] = useState([
    {
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Bufo_bufo_2015_G3.jpg/280px-Bufo_bufo_2015_G3.jpg',
      nome: 'Sapo-comum (Bufo bufo)',
      descricao: 'O sapo-comum é um anfíbio que possui uma pele áspera e vive em áreas úmidas.',
      habitos: 'Hábitos: Prefere ambientes de água doce para reprodução.',
      reproducao: 'Reprodução: Desova em água, com larvas aquáticas que se transformam em sapos.',
      conservacao: 'Conservação: Não está ameaçado.',
    },
    {
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Salamandra_salamandra_MHNT_1.jpg/280px-Salamandra_salamandra_MHNT_1.jpg',
      nome: 'Salamandra-comum (Salamandra salamandra)',
      descricao: 'A salamandra é um anfíbio que vive em florestas e terrenos úmidos.',
      habitos: 'Hábitos: Noturna, alimenta-se de insetos e pequenos invertebrados.',
      reproducao: 'Reprodução: Ovo depositado em locais úmidos, larvas aquáticas.',
      conservacao: 'Conservação: Em risco devido à destruição de seu habitat.',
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