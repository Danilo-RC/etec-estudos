import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Text, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './styles';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  useEffect(() => {
    const clearStorage = async () => {
      await AsyncStorage.removeItem('email');
      await AsyncStorage.removeItem('senha');
    };
    clearStorage();

    navigation.setOptions({
      headerLeft: () => null,
    });
  }, [navigation]);

  const handleSubmit = async () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    try {
      const emailTeste = await AsyncStorage.getItem('email');
      const senhaTeste = await AsyncStorage.getItem('senha');

      if (!emailTeste || !senhaTeste) {
        Alert.alert('Erro', 'Usuário não encontrado. Faça o cadastro.');
      } else if (emailTeste === email && senhaTeste === senha) {
        navigation.navigate('Menu');
      } else {
        Alert.alert('Erro', 'Usuário ou senha incorretos.');
      }
    } catch (error) {
      console.error('Erro ao verificar os dados:', error);
      Alert.alert('Erro', 'Ocorreu um erro ao tentar realizar o login.');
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

      <Button title="Entrar" onPress={handleSubmit} />

      <Text style={styles.label}>Não tem uma conta?</Text>
      <Button title="Registrar" onPress={() => navigation.navigate('Cadastro')} />
    </View>
  );
}
