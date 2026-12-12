import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AppProvider, useApp } from "./state/AppContext";
import { RootStackParamList } from "./navigation/types";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import GameScreen from "./screens/GameScreen";
import AddTaskScreen from "./screens/AddTaskScreen";
import TeamScreen from "./screens/TeamScreen";
// import SettingsScreen from "./screens/SettingsScreen";
//<Stack.Screen name="Settings" component={SettingsScreen} />
const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  const { state } = useApp();
  const loggedIn = state.users.some((u) => u.id === state.currentUserId);

  return (
    <Stack.Navigator>
      {loggedIn ? (
        <>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Game" component={GameScreen} />
          <Stack.Screen name="AddTask" component={AddTaskScreen} options={{ title: "New task"}} />
          <Stack.Screen name="Team" component={TeamScreen} />
        </>
      ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Who are you?"}} />
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AppProvider>
  );
}
