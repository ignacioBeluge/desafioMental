import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { Provider as PaperProvider } from "react-native-paper";

import { GameProvider } from "./src/context/GameContext";

import HomeScreen    from "./src/screens/HomeScreen";
import ConfigScreen  from "./src/screens/ConfigScreen";
import GameScreen    from "./src/screens/GameScreen";
import ResultsScreen from "./src/screens/ResultsScreen";
import HistoryScreen from "./src/screens/HistoryScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <GameProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home"    component={HomeScreen} />
            <Stack.Screen name="Config"  component={ConfigScreen} />
            <Stack.Screen name="Game"    component={GameScreen} />
            <Stack.Screen name="Results" component={ResultsScreen} />
            <Stack.Screen name="History" component={HistoryScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </GameProvider>
    </PaperProvider>
  );
}