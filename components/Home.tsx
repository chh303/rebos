import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Button, Text, StatusBar, View } from "react-native";
import Navigations from "./Navigations";


type Props = NativeStackScreenProps<RootStackParamList>;

export default function Home({ navigation}: Props) {
  return (
    <View>
      <StatusBar barStyle="dark-content" />
      <Text>Home Screen</Text>
      <Button title="Task" onPress={() => navigation.navigate("Task")} />
      <Button title="Settings" onPress={() => navigation.navigate("Settings")} />
    </View>
  );
}
