import { StyleSheet, Image, Text, View } from "react-native";
import Card from "./components/Card";
import Navigations from "./components/Navigations";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import Home from "./components/Home";
import Settings from "./components/Settings";
import Task from "./components/Task";
import TaskScreen from "./screens/TaskScreen";
const cards = new Array(15).fill(null).map((v, i) => i + 1);
const Stack = createNativeStackNavigator<RootStackParamList>();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Task" component={TaskScreen} options={{ title: "Tasks"}} />
        <Stack.Screen name="Settings" component={Settings} />
      </Stack.Navigator>
    </NavigationContainer>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "grid",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-around",
    padding: 16,
    gap: 12,
    backgroundColor: "ghostwhite",
},
  Box: {
    width: "48%",
    aspectRatio: 1,
    backgroundColor: "lightgray",
},
});

