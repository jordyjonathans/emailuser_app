import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from "react-native-safe-area-context";
import { createStackNavigator } from "@react-navigation/stack";
import HomeRoute from "./homeRoute";
import GlobalDialog from "@presentation/components/globalDialog";

const Stack = createStackNavigator<RootStackParamList>();

export type RootStackParamList = {
  // Login: undefined;
  Home: undefined;
};

function RootRoute() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {/* <Stack.Screen name="Login" component={LoginNavigator} /> */}
          <Stack.Screen name="Home" component={HomeRoute} />
        </Stack.Navigator>
      </NavigationContainer>
      <GlobalDialog />
    </SafeAreaProvider>
  );
}

export default RootRoute;
