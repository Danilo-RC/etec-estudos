import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Pressable, View } from 'react-native';
import { Modal, ScrollView } from 'react-native-web';
import { Button, Image } from 'react-native-web';
import { useState } from 'react';
import styles from './styles';

export default function Repteis() {
  const [animal, setAnimal] = useState([
    {
      imagem: 'https://static.biologianet.com/conteudo/images/a-jiboia-uma-serpente-pertencente-familia-boidae-essa-especie-apresenta-habitos-terrestres-arboricolas-5ca608821c6e3.jpg',
      nome: 'Jiboia (Boa constrictor)',
      descrição: 'Serpente de grande porte, que pode atingir até 4 metros de comprimento. Possui coloração que varia entre o marrom, verde-oliva e cinza, com padrões geométricos pelo corpo.',
      habitos: 'Hábitos: Vive em florestas tropicais, savanas e áreas semidesérticas. Alimenta-se de pequenos mamíferos, aves e répteis, matando suas presas por constrição (aperto).',
      reproducao: 'Reprodução: É ovovivípara, ou seja, os ovos se desenvolvem dentro do corpo da fêmea, que dá à luz filhotes vivos. O período de gestação dura cerca de 6 a 8 meses, e a ninhada pode ter de 10 a 65 filhotes.',
      conservacao: 'Conservação: Pouco preocupante (LC), mas sofre com a destruição de habitat e o comércio ilegal de animais exóticos.',
    },
    {
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLZNf5iwHTy3qTuHTVZOIoN8BA4HNp3GTMjA&s',
      nome: 'Crocodilo-de-água-salgada (Crocodylus porosus)',
      descrição: 'O maior réptil do mundo, pode alcançar até 7 metros de comprimento e pesar mais de 1 tonelada. Possui pele grossa e escamosa, de cor acinzentada ou marrom.',
      habitos: 'Hábitos: Vive em estuários, manguezais e zonas costeiras tropicais. É um predador oportunista que se alimenta de peixes, aves, mamíferos e até outros répteis.',
      reproducao: 'Reprodução: A fêmea constrói um ninho em margens de rios ou áreas pantanosas, onde deposita entre 40 e 60 ovos. O período de incubação é de cerca de 90 dias, e a mãe protege o ninho até a eclosão.',
      conservacao: 'Conservação: Pouco preocupante (LC), mas algumas populações são ameaçadas pela perda de habitat e caça ilegal para obtenção de couro.',
    },
    {
      imagem: 'https://zoologico.com.br/wp-content/uploads/2023/01/Jararaca-ilhoa.jpg',
      nome: 'Jararaca (Bothrops jararaca)',
      descrição: 'Serpente venenosa de médio porte, medindo entre 1 e 1,6 metros. Apresenta coloração marrom com manchas mais claras e um padrão em forma de "V" invertido na cabeça.',
      habitos: 'Hábitos: Habita florestas, matas ciliares e áreas rurais. Alimenta-se de pequenos mamíferos, aves e anfíbios.',
      reproducao: 'Reprodução: É vivípara, ou seja, dá à luz filhotes vivos. Cada ninhada pode ter entre 10 e 20 filhotes.',
      conservacao: 'Conservação: Pouco preocupante (LC), mas está sujeita a ataques humanos por medo ou desinformação.',
    },
    {
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Komodo_dragon_with_tongue.jpg/220px-Komodo_dragon_with_tongue.jpg',
      nome: 'Dragão-de-Komodo (Varanus komodoensis)',
      descrição: 'O maior lagarto do mundo, podendo atingir até 3 metros e pesar 70 kg. Possui corpo robusto, patas fortes e língua bifurcada.',
      habitos: 'Hábitos: Habita ilhas da Indonésia, como Komodo e Flores. É um predador ágil que se alimenta de cervos, porcos e carniça.',
      reproducao: 'Reprodução: É ovíparo, com a fêmea colocando de 15 a 30 ovos por vez. Os ovos incubam por cerca de 8 meses.',
      conservacao: 'Conservação: Vulnerável (VU), devido à perda de habitat e à caça.',
    },
    {
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/LeatherbackTurtle.jpg/280px-LeatherbackTurtle.jpg',
      nome: 'Tartaruga-de-couro (Dermochelys coriacea)',
      descrição: 'A maior espécie de tartaruga marinha, pode medir até 2 metros de comprimento e pesar mais de 900 kg. Possui casco flexível e pele coriácea.',
      habitos: 'Hábitos: Habita oceanos tropicais e subtropicais, realizando migrações extensas. Alimenta-se principalmente de águas-vivas.',
      reproducao: 'Reprodução: A fêmea deposita seus ovos em praias arenosas, enterrando-os para proteção. Cada ninhada tem entre 60 e 150 ovos.',
      conservacao: 'Conservação: Vulnerável (VU), devido à poluição, pesca acidental e destruição de habitats de desova.',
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
      {animal.map((item, index) => (
        <View key={index} style={styles.botaoArea}>
          <Pressable style={styles.botao} onPress={() => carregar(index)}>
            <Text style={styles.nome}>{item.nome.split('(')[0].trim()}</Text>
          </Pressable>
        </View>
      ))}
      <Modal visible={visivel} animationType="fade">
        <View style={styles.modal}>
          <ScrollView>
            <Image
              style={styles.image}
              source={{ uri: animal[indiceSelecionado].imagem }}
            />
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
