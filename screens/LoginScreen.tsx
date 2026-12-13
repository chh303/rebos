import { FlatList, Pressable, Text, StyleSheet, Image } from "react-native";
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
          <Image
            source={{ uri: `https://api.dicebear.com/10.x/pixel-art/png?seed=${Math.random()}` }}
            style={styles.avatar}
          />
          <Text style={styles.name}>{item.name}</Text>
          <Text>{item.role === "admin" ? "Game master" : "Player"}</Text>
        </Pressable>
      )}
    />  
  );
}

const styles = StyleSheet.create({
    list:   { padding: 16, gap: 12 },
    user:   { flexDirection: "row", alignItems: "center", gap: 12, padding: 16, backgroundColor: "white", borderRadius: 8 },
    avatar: { width: 40, height: 40, backgroundColor: "lightgrey" },
    name:   { fontWeight: "bold", fontSize: 16 },
});
