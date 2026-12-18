import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TouchableOpacity, Image, TextInput } from 'react-native';

export default function App() {
  const [resultado, setResultado] = useState('');
  const [playerwins, setPlayerwins] = useState(0);
  const [machinewins, setMachinewins] = useState(0);
  const [machineChoice, setMachineChoice] = useState(4);
  const [playerChoice, setPlayerChoice] = useState(4);
  const [gameCube, setgameCube] = useState(null);

  const minJogada = 1;
  const maxJogada = 3;

  const jogo = (playerSelection) => {
    const machineSelection = Math.floor(Math.random() * (maxJogada - minJogada + 1)) + minJogada;
    setPlayerChoice(playerSelection);
    setMachineChoice(machineSelection);
    setgameCube(null);


    if (playerSelection === machineSelection) { // EMPATE
      setResultado("    EMPATE!");
    } else if (
      playerSelection === 1 && machineSelection === 3 ||
      playerSelection === 2 && machineSelection === 1 ||
      playerSelection === 3 && machineSelection === 2 
    ) { // VITÓRIA
      setResultado("    Perdeu!");
      setPlayerwins(playerwins => playerwins + 1);    
    } else { // DERROTA
      setResultado("    Venceu!");
      setMachinewins(machinewins => machinewins + 1);
    }
  };
    
  const exibirImagem = (escolha) => {
    switch (escolha) {
      case 1:
        return <Image source={{ uri: 'assets/preda.png' }} style={styles.img} />;
      case 2:
        return <Image source={{ uri: 'assets/techoura.png' }} style={styles.img} />;
      case 3:
        return <Image source={{ uri: 'assets/palpel.png' }} style={styles.img} />;
        case 4:
        return <Image source={{ uri: 'assets/cube.png' }} style={styles.cube} />;
      default:
        return null;
    }
  };

  const reiniciarPartida = () => {
    setResultado('');
    setPlayerwins(0);
    setMachinewins(0);
    setMachineChoice(4);
    setPlayerChoice(4);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Image 
        style={{ width: 400, height: 200 }}
        source={{ uri: 'assets/jun ken po.jpg' }} 
      />

      {/* PLACAR */}
      <View style={styles.view}>
        <View style={styles.placar}>
          <Text> PLACAR </Text>
          <TextInput 
            style={{ fontSize: 20, marginLeft: '50%', color: 'red' }}
            value={resultado}
            placeholder=" RESULTADO"
            maxLength={25}
            editable={false}
          />
        </View>
      </View>

      {/* CONTAGEM */}
      <View style={styles.view}>
        <View style={{ width: 100, height: 100, marginRight: '10%' }}>
          <Text> Maquina </Text>
          <Text> {playerwins} </Text>
        </View>
        <View style={{ width: 100, height: 100, marginLeft: '10%' }}>
          <Text> Jogador </Text>
          <Text> {machinewins} </Text>
        </View>
      </View>

      {/* IMAGENS */}
      <View style={styles.view}>
        <View style={{ flex: 2, justifyContent: 'center', alignItems: 'center', width: '100%' }}>
       
        {exibirImagem(machineChoice)}
        </View>
        <Image 
          style={{ width: 100, height: 100 }}
          source={{ uri: 'assets/persus.png' }} 
        />
        <View style={{ flex: 2, justifyContent: 'center', alignItems: 'center', width: '100%' }}>
          
          {exibirImagem(playerChoice)}
        </View>
      </View>

      {/* JOGO */}
      <View style={styles.view}>
        <TouchableOpacity onPress={() => jogo(1)}>
          <Image 
            style={{ width: 100, height: 100, marginLeft: '0%' }}
            source={{ uri: 'assets/preda.png' }}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => jogo(2)}>
          <Image 
            style={{ width: 100, height: 100, marginLeft: '0%' }}
            source={{ uri: 'assets/techoura.png' }}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => jogo(3)}>
          <Image 
            style={{ width: 100, height: 100, marginLeft: '0%' }}
            source={{ uri: 'assets/palpel.png' }}
          />
        </TouchableOpacity>
      </View>

      {/* BOTÃO REINICIAR PARTIDA */}
      <View style={styles.view}>
        <Button
          title="Reiniciar Partida"
          color="#123456"
          onPress={reiniciarPartida}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  view: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: '0.5%',
  },
  placar: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: '5%',
  },
  img: {
    width: 100,
    height: 100,
  },
  cube: {
    width: 100,
    height: 100,
  },
});