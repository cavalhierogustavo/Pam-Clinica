import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Importando as telas
import Cadastro from "./src/Cadastro/cadastro";
import Login from "./src/Login/login";
import Aguinha from "./src/aguinha/aguinha";
import Calorias from "./src/calorias/calorias"

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Cadastro">
        <Stack.Screen name="Cadastro" component={Cadastro} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Aguinha" component={Aguinha} />
        <Stack.Screen name="Calorias" component={Calorias}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}