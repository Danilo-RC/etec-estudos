import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

class App extends Component {
  // Método para exibir a imagem do biscoito

  render() {
    return (
      <View style={styles.container}>
        <View style={{ borderWidth: 1, flex: 2, justifyContent: 'center', width: '100%', alignItems: 'center' }}>
          {/* Renderiza a imagem chamando o método da classe */}
          {this.exibirimagem(img)}
        </View>
        <View style={{ borderWidth: 1, flex: 2, justifyContent: 'center', width: '100%', alignItems: 'center' }}>
          <Text style={styles.textoFrase}>{impressao}</Text>
        </View>
        <View style={{ borderWidth: 1, flex: 2, justifyContent: 'center', width: '100%', alignItems: 'center' }}>
          <TouchableOpacity style={styles.botao} onPress={() => quebrar()}>
            <View style={styles.btnArea}>
              <Text style={styles.btnTexto}>Quebrar Biscoito</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => novo()}>
            <View style={styles.btnArea}>
              <Text style={styles.btnTexto}>Novo Biscoito</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  function exibirimagem(numero) {
    if (numero == 0) {
      return (<Image source={require('./assets/biscoito.png')} style={styles.img} />);
    } else {
      return (<Image source={require('./assets/biscoitoAberto.png')} style={styles.img} />);
    }
  }
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#000000",
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  img: {
    height: 250,
    width: 250,
  },
  textoFrase: {
    fontSize: 20,
    color: '#dd7b22',
    margin: 30,
    fontStyle: 'italic',
    textAlign: 'center'
  },
  botao: {
    width: 230,
    height: 50,
    borderWidth: 2,
    borderColor: '#dd7b22',
    borderRadius: 25,
    margin: 10
  },
  btnArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  btnTexto: {
    color: '#dd7b22',
    fontSize: 18,
    fontWeight: 'bold'
  }
});

//frase que está na tela
const [impressao, setImpressao] = useState("");
//número da imagem que esta na tela const [img, setImg] = useState(0)
const frases = [
  'A vida favorece os corajosos.',
  'Grandes desafios trazem grandes recompensas.',
  'Seja a mudança que você deseja ver no mundo.',
  'A persistência leva à realização dos sonhos.',
  'Acredite no poder dos seus sonhos.',
  'A sorte segue aqueles que trabalham duro.',
  'O sucesso começa com uma atitude positiva.'
];

function quebrar() {
  if (img == 0) {
    let numAleatorio = Math.floor(Math.random() * frases.length);
    setImpressao(frases[numAleatorio]);
    setImg(1);
  }
}

function novo() {
  setImpressao("");
  setImg(0);
}

export default App;