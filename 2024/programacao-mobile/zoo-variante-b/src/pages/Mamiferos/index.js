import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, Pressable, Modal, ScrollView, Image, Button } from 'react-native';
import styles from './styles';

export default function Mamiferos() {
  const [animal, setAnimal] = useState([
    {
      imagem: 'https://images.unsplash.com/reserve/wrev1ljvQ6KlfyljCQG0_lion.jpg?fm=jpg&q=60&w=3000',
      nome: 'Leão (Panthera leo)',
      descricao: 'O leão é um dos maiores felinos, com uma juba característica nos machos.',
      habitos: 'Hábitos: Os leões vivem em grupos sociais chamados de alcateias.',
      reproducao: 'Reprodução: O período de gestação é de cerca de 110 dias.',
      conservacao: 'Conservação: Vulnerável devido à perda de habitat e caça.',
    },
    {
      imagem: 'https://inaturalist-open-data.s3.amazonaws.com/photos/449478394/large.jpeg',
      nome: 'Urso-polar (Ursus maritimus)',
      descricao: 'Habitante das regiões árticas, o urso-polar é um excelente nadador.',
      habitos: 'Hábitos: Alimenta-se principalmente de focas e habita áreas geladas.',
      reproducao: 'Reprodução: O urso-polar dá à luz a filhotes em tocas subterrâneas.',
      conservacao: 'Conservação: Espécie ameaçada devido ao derretimento do gelo ártico.',
    },
    {
      imagem: 'https://static.inaturalist.org/photos/450597664/large.jpeg',
      nome: 'Castor-europeu (Castor fiber)',
      descricao: 'Famoso por sua habilidade de construir represas e tocas nas margens de rios.',
      habitos: 'Hábitos: Vegetariano, alimenta-se de plantas aquáticas e cascas de árvore.',
      reproducao: 'Reprodução: Vive em grupos familiares, com uma gestação de cerca de 120 dias.',
      conservacao: 'Conservação: Espécie protegida, mas com populações que estão se recuperando.',
    },
    {
      imagem: 'https://inaturalist-open-data.s3.amazonaws.com/photos/454213643/large.jpeg',
      nome: 'Elefante-africano (Loxodonta africana)',
      descricao: 'O maior mamífero terrestre, conhecido por sua memória e complexas estruturas sociais.',
      habitos: 'Hábitos: Herbívoro, formando grandes manadas em regiões africanas.',
      reproducao: 'Reprodução: A fêmea tem uma gestação de aproximadamente 22 meses.',
      conservacao: 'Conservação: Espécie ameaçada devido à caça ilegal.',
    },
    {
      imagem: 'https://inaturalist-open-data.s3.amazonaws.com/photos/454267312/large.jpeg',
      nome: 'Coala (Phascolarctos cinereus)',
      descricao: 'Mamífero marsupial, nativo da Austrália, que vive nas árvores e se alimenta de folhas de eucalipto.',
      habitos: 'Hábitos: Principalmente noturno e alimenta-se exclusivamente de folhas de eucalipto.',
      reproducao: 'Reprodução: A fêmea dá à luz a filhotes que se desenvolvem no marsúpio.',
      conservacao: 'Conservação: Em risco devido à perda de habitat.',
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