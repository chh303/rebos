import {Image, Text, Button, View, StatusBar } from "react-native";
import Card from "./Card";

type Props = NativeStackScreenProps<RootStackParamList>;

export default function Settings({ navigation }: Props) {
  return (
    <View>
      <StatusBar barStyle="dark-content" />
      <Text>Settings Screen</Text>
      <Button title="Home" onPress={() => navigation.navigate("Home")} />

      <Button title="nei" onPress={() => navigation.navigate("Home")} />
      <Text>Dette er en settings side</Text>
      <Card title="First card">
    <Text>Hello i am the first card</Text>
    <Image source={require('../assets/icon.png')}   style={{width: 100, height: 100}} />
    <Text style={{ fontWeight: "bold", fontSize: 28, color: "grey"}} >199kr</Text>
    </Card>
    </View>
  );
}
