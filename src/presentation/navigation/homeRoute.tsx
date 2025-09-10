import HomeScreen from "@presentation/screens/home/homeScreen";
import { createStackNavigator } from "@react-navigation/stack";

export type HomeStackParamList = {
  Dashboard: undefined;
};

const Stack = createStackNavigator<HomeStackParamList>();

function HomeRoute() {
  return (
    <Stack.Navigator>
      <Stack.Screen name={"Dashboard"} component={HomeScreen} />
    </Stack.Navigator>
  );
}

export default HomeRoute;
