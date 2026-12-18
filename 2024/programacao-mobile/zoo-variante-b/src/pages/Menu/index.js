import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Animated,
} from 'react-native';
import styles from './styles'; // Certifique-se de que o arquivo está correto

const sections = [
  {
    id: '1',
    title: 'Mamiferos',
    image:  'https://img.freepik.com/fotos-premium/um-leao-com-um-leao-em-seu-rosto-e-mostrado_985118-801.jpg?semt=ais_hybrid',
  },
  {
    id: '2',
    title: 'Aves',
    image:  'https://img.freepik.com/fotos-premium/um-passaro-voando-no-ceu-com-um-bando-de-passaros-ao-fundo_961936-4.jpg',
  },
  {
    id: '3',
    title: 'Repteis',
    image:  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRdp-jBIZlEZELl8So9w1Kr0hgSy_J6j1XDw&s',
  },
  {
    id: '4',
    title: 'Anfibios',
    image:  'https://img.freepik.com/fotos-premium/um-sapo-com-fundo-preto-e-fundo-preto_391229-2525.jpg',
  },
  {
    id: '5',
    title: 'Peixes',
    image:  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA7b40xH6IJWYmsCZj3vDywNYFE9UwVyS1-Q&s',
  },
  {
    id: '6',
    title: 'Insetos',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOiQ_xUPeXDNBVEPe20Y6ooXl6AGpAsa1FWA&s',
  },
];

export default function Territorios({ navigation }) {
  const animations = useRef(
    sections.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    const animationsSequence = sections.map((_, index) =>
      Animated.timing(animations[index], {
        toValue: 1,
        duration: 800,
        delay: index * 300,
        useNativeDriver: true,
      })
    );

    Animated.stagger(300, animationsSequence).start();
  }, [animations]);

  const renderCard = ({ item, index }) => (
    <TouchableOpacity
      style={[styles.cardPressable]}
      onPress={() => navigation.navigate(item.title)}
    >
      <Animated.View
        style={[
          {
            opacity: animations[index],
            transform: [
              {
                translateY: animations[index].interpolate({
                  inputRange: [0, 1],
                  outputRange: [30, 0], // Movimento de baixo para cima
                }),
              },
            ],
          },
        ]}
      >
        <Image source={{ uri: item.image }} style={styles.cardImage} />
        <Text style={styles.cardText}>{item.title}</Text>
      </Animated.View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={sections}
        renderItem={renderCard}
        keyExtractor={(item) => item.id}
        numColumns={2} // Ajuste para duas colunas
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}