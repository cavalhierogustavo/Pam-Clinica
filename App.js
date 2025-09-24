import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Importando as telas
import cadastro from "./src/Cadastro/cadastro";
import login from "./src/Login/login";
import aguinha from "./src/aguinha/aguinha";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="cadastro">
        <Stack.Screen name="cadastro" component={cadastro} />
        <Stack.Screen name="login" component={login} />
        <Stack.Screen name="aguinha" component={aguinha} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}