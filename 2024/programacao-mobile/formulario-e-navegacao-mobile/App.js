import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Carregamento from './src/pages/Carregamento';
import Form from './src/pages/Form';
import Menu from './src/pages/Menu';
import DescAnimais from './src/pages/DescAnimais';
import Animais from './src/pages/Animais';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Carregamento" component={Carregamento} options={{ headerShown: false }} />
        <Stack.Screen name="Form" component={Form} />
        <Stack.Screen name="Menu" component={Menu} />
        <Stack.Screen name="DescAnimais" component={DescAnimais} />
        <Stack.Screen name="Animais" component={Animais} />
      </Stack.Navigator>

      </NavigationContainer>
  );
}