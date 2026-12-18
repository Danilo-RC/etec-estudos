import React, { useState } from 'react';
import { View, TextInput, Button, Text, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './styles';

export default function Cadastro({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleSubmit = async () => {
    if (email && senha) {
      try {
        // Armazenar os dados no AsyncStorage
        await AsyncStorage.setItem('email', email);
        await AsyncStorage.setItem('senha', senha);
        
        Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
        navigation.navigate('Login'); // Volta para a tela de Login após o cadastro
      } catch (error) {
        Alert.alert('Erro', 'Falha ao salvar os dados de cadastro.');
      }
    } else {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>E-mail</Text>
      <TextInput 
        style={styles.input} 
        value={email} 
        onChangeText={setEmail} 
        placeholder="Digite seu e-mail" 
        keyboardType="email-address" 
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput 
        style={styles.input} 
        value={senha} 
        onChangeText={setSenha} 
        placeholder="Digite sua senha" 
        secureTextEntry 
      />

      <Button title="Cadastrar" onPress={handleSubmit} />
      
      <Text style={styles.label}>Já tem uma conta?</Text>
      <Button title="Entrar" onPress={() => navigation.navigate('Login')} />
    </View>
  );
}
