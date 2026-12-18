import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Picker } from 'react-native';

export default function Calculadora() {
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [operacao, setOperacao] = useState('');
  const [resultado, setResultado] = useState(null);

  const handleCalcular = () => {
    let resultadoCalculado;

    switch (operacao) {
      case '+':
        resultadoCalculado = parseFloat(numero1) + parseFloat(numero2);
        break;
      case '-':
        resultadoCalculado = parseFloat(numero1) - parseFloat(numero2);
        break;
      case 'x':
        resultadoCalculado = parseFloat(numero1) * parseFloat(numero2);
        break;
      case '÷':
        resultadoCalculado = parseFloat(numero1) / parseFloat(numero2);
        break;
      default:
        return;
    }

    setResultado(resultadoCalculado);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.table}>
        <View style={styles.row}>
          <Text style={styles.cell}>Calculadora</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cell}>Numero:</Text>
          <TextInput
            style={[styles.cell, styles.input]}
            value={numero1}
            onChangeText={setNumero1}
            placeholder=""
            keyboardType="numeric"
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.cell}>Numero:</Text>
          <TextInput
            style={[styles.cell, styles.input]}
            value={numero2}
            onChangeText={setNumero2}
            placeholder=""
            keyboardType="numeric"
          />
        </View>
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Operação:</Text>
          <Picker
            style={styles.input}
            selectedValue={operacao}
            onValueChange={(itemValue) => setOperacao(itemValue)}
          >
            <Picker.Item label="Selecione a operação:" value="" />
            <Picker.Item label="+" value="+" />
            <Picker.Item label="-" value="-" />
            <Picker.Item label="x" value="x" />
            <Picker.Item label="÷" value="÷" />
          </Picker>
        </View>
        <TouchableOpacity onPress={handleCalcular}>
          <View style={styles.button}>
            <Text style={styles.buttonText}>Calcular</Text>
          </View>
        </TouchableOpacity>
        {resultado !== null && (
          <View style={styles.table}>
            <View style={styles.row}>
              <Text style={[styles.cell, styles.headerCell]}>Resultado:</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.cell}>{resultado}</Text>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#211E1E',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  table: {
    borderWidth: 1,
    borderColor: 'orange',
    backgroundColor: 'black',
    padding: 5,
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'orange',
    backgroundColor: 'white',
    padding: 5,
    textAlign: 'center',
  },
  input: {
    height: 40,
    paddingHorizontal: 5,
  },
  button: {
    backgroundColor: 'orange',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 10,
    alignSelf: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  headerCell: {
    fontWeight: 'bold',
  },
});