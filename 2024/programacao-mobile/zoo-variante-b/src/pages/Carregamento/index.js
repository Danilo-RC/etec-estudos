import { StatusBar } from 'expo-status-bar';
import { Pressable, Text, View } from 'react-native';
import { Image } from 'react-native-web';
import { useNavigation } from '@react-navigation/native';
import * as Animatable from 'react-native-animatable';
import styles from './styles';

export default function Carregamento() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Animatable.View animation="fadeIn" duration={4000}>
        <Pressable onPress={() => navigation.navigate('Login')} style={styles.icon}>
          <Image
            style={{ width: 300, height: 300 }}
            source={require('./../../../assets/cat.gif')} // Usando o GIF local
          />
          <center>
            <Text style={styles.text}>Carregando . . .</Text>
          </center>
        </Pressable>
      </Animatable.View>
    </View>
  );
}
