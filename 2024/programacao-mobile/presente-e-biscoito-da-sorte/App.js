import { useState } from 'react';
import { StyleSheet, Text, View,TouchableOpacity,Image} from 'react-native';

export default function App() {

const [impressao, setimpressao] = useState("");
const [img, setImg ] = useState(0);

const frases = [
'Acredite em si mesmo e você será imparável.',
'Sonhos são caminhos construídos pelo coração.',
'Impossível é uma palavra que serve só de enfeite no dicionário.',
'Você é beleza, luz e força.',
'Dias nublados guardam o sol atrás deles.',
'Permita que o seu corpo descanse.',
'É tão bonita a força que você emana.',
'Olhe para o céu e escute as mensagens de Big Bang para hoje!'

];

function quebrar(){
if(img == 0){
  let numAleatorio = Math.floor(Math.random() * frases.length);
  setimpressao(frases[numAleatorio])
  setImg(1)
}
}

function novo(){
  setimpressao(frases[''])
  setImg(0)
}

function exibirimagem(numero){
if(numero==0){
  return(<Image source={require('./assets/presente fechado.png')} style={styles.img}/>)
}else{
  return (<Image source={require('./assets/presente aberto.png')} style={styles.img}/>)
}
}


  return (
    <View style={styles.container}>
      {exibirimagem(img)}
      <Text style={styles.textofrase}>{impressao}</Text>
      <TouchableOpacity style={styles.botao} onPress={()=>quebrar()}>
      <View style={styles.btnArea}>
      <Text style={styles.btnTexto}>Abrir Presente</Text>
      </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.botao} onPress={()=>novo()}>
      <View style={styles.btnArea}>
        <Text style={styles.btnTexto}>Novo Presente</Text>
      </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
img:{
  height:250,
  width:250,
},
textofrase:{
  fontSize:20,
  color:'#dd7b22',
  margin:30,
  fontStyle:'italic',
  textAlign:'center'
},
botao:{
  width:230,
  height:50,
  borderwidth:2,
  borderColor:'#dd7b22',
  borderRadius:25,
  margin:10
},
btnArea:{
  flex:1,
  alignItems: 'center',
  alignContent:'center'
},

btnTexto:{
  color:'#dd7b22',
  fontSize:18,
  fontWeight: 'bold'
},

});