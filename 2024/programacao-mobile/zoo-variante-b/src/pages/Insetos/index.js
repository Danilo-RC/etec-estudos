import { StatusBar } from 'expo-status-bar';
import { Text, Pressable, View } from 'react-native';
import { Modal, ScrollView } from 'react-native-web';
import { Button, Image } from 'react-native-web';
import { useState } from 'react';
import styles from './styles';

export default function Insetos() {
  const [animal, setAnimal] = useState([
    {
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Bee_Collecting_Pollen_2004-08-14.jpg/280px-Bee_Collecting_Pollen_2004-08-14.jpg',
      nome: 'Nome: Abelha (Anthophila)',
      descrição: 'A abelha é um inseto importante para a polinização, essencial para a produção de muitas plantas e alimentos.',
      habitos: 'Hábitos: Vive em colônias organizadas e coletam néctar de flores.',
      reproducao: 'Reprodução: As abelhas rainhas depositam ovos que se transformam em operárias ou machos, dependendo das condições.',
      conservacao: 'Conservação: Em risco devido ao uso excessivo de pesticidas e perda de habitat.',
    },
    {
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Meat_eater_ant_feeding_on_honey02.jpg/220px-Meat_eater_ant_feeding_on_honey02.jpg',
      nome: 'Nome: Formiga (Hymenoptera: Formicidae)',
      descrição: 'As formigas são insetos sociais conhecidos por sua força e organização.',
      habitos: 'Hábitos: Vivas em grandes colônias ou ninhos, com hierarquias de trabalho definidas.',
      reproducao: 'Reprodução: As formigas rainhas são responsáveis pela reprodução e colocam ovos que dão origem à nova geração.',
      conservacao: 'Conservação: As formigas estão amplamente distribuídas e não estão em risco de extinção.',
    },
    {
      imagem: 'https://inaturalist-open-data.s3.amazonaws.com/photos/454770460/large.jpeg',
      nome: 'Nome: Joaninha (Coccinellidae)',
      descrição: 'Inseto pequeno e colorido, geralmente com coloração vermelha e manchas pretas.',
      habitos: 'Hábitos: Encontradas em várias regiões do mundo, as joaninhas se alimentam principalmente de pulgões e pequenos insetos.',
      reproducao: 'Reprodução: Depositam ovos em plantas infestadas de pulgões, garantindo alimento para as larvas ao eclodirem.',
      conservacao: 'Conservação: Não estão ameaçadas de extinção e são benéficas para a agricultura, ajudando no controle de pragas.',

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
      <StatusBar style="auto" />
      {animal.map((item, index) => (
        <View style={styles.botaoArea} key={index}>
          <Pressable style={styles.botao} onPress={() => carregar(index)}>
            <Text style={styles.nome}>{item.nome.split(':')[1].trim()}</Text>
          </Pressable>
        </View>
      ))}

      <Modal visible={visivel} animationType="fade">
        <View style={styles.modal}>
          <ScrollView>
            <Image style={styles.image} source={{ uri: animal[indiceSelecionado].imagem }} />
            <Text style={styles.animal}>{animal[indiceSelecionado].nome}</Text>
            <Text style={styles.animal}>{animal[indiceSelecionado].descrição}</Text>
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