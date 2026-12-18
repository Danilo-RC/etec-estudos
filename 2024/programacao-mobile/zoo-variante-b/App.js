import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Carregamento from './src/pages/Carregamento';
import Login from './src/pages/Login';
import Cadastro from './src/pages/Cadastro';
import Menu from './src/pages/Menu';
import Mamiferos from './src/pages/Mamiferos';
import Aves from './src/pages/Aves';
import Repteis from './src/pages/Repteis';
import Peixes from './src/pages/Peixes';
import Insetos from './src/pages/Insetos';
import Anfibios from './src/pages/Anfibios';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Carregamento">
        <Stack.Screen 
          name="Carregamento" 
          component={Carregamento} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Login" 
          component={Login} 
          options={{ title: 'Login' }} 
        />
        <Stack.Screen 
          name="Cadastro" 
          component={Cadastro} 
          options={{ title: 'Cadastro' }} 
        />
        <Stack.Screen 
          name="Menu" 
          component={Menu} 
          options={{ title: 'Categorias de Animais' }} 
        />
        <Stack.Screen 
          name="Mamiferos" 
          component={Mamiferos} 
          options={{ title: 'Mamíferos' }} 
        />
        <Stack.Screen 
          name="Aves" 
          component={Aves} 
          options={{ title: 'Aves' }} 
        />
        <Stack.Screen 
          name="Repteis" 
          component={Repteis} 
          options={{ title: 'Répteis' }} 
        />
        <Stack.Screen 
          name="Peixes" 
          component={Peixes} 
          options={{ title: 'Peixes' }} 
        />
        <Stack.Screen 
          name="Insetos" 
          component={Insetos} 
          options={{ title: 'Insetos' }} 
        />
        <Stack.Screen 
          name="Anfibios" 
          component={Anfibios} 
          options={{ title: 'Anfíbios' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
