import { FlatList, Pressable, Text, StyleSheet } from "react-native";
import { useApp } from "../state/AppContext";

export default function LoginScreen() {
  const { state, dispatch } = useApp();

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={state.users}
      keyExtractor={(u) => u.id}
renderItem={({ item }) => (
        <Pressable
          style={styles.user}
          onPress={() => dispatch({ type: "switchUser", userId: item.id })}
        >
          <Text style={styles.name}>{item.name}</Text>
          <Text>{item.role === "admin" ? "Game master" : "Player"}</Text>
        </Pressable>
      )}
    />  
  );
}

const styles = StyleSheet.create({
    list: { padding: 16, gap: 12 },
    user: { padding: 16, backgroundColor: "white", borderRadius: 8 },
    name: { fontWeight: "bold", fontSize: 16 },
});
