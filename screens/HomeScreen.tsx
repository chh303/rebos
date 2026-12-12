import { useLayoutEffect } from "react";
import { Button, FlatList, Pressable, Text, StyleSheet, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import * as Crypto from "expo-crypto";
import { useApp } from "../state/AppContext";
import { RootStackParamList } from "../navigation/types";
import AddTaskBar from "../components/AddTaskBar";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { state, dispatch } = useApp();
  const user = state.users.find((u) => u.id === state.currentUserId)!;
  if(!user) return null;
  const isAdmin = user.role === "admin";

  const games = isAdmin
    ? state.games.filter((g) => g.adminId === user.id)
    : state.games;

    // Log out button isn the header
  useLayoutEffect(() => {
    navigation.setOptions({
      title: `Hi, ${user.name}`,
      headerRight: () => (
        <Button title="Log out" onPress={() => dispatch({ type: "logout" })} />
      ),
    });
  }, [navigation, user.name]);
  
  function createGame(title: string) {
    dispatch({
      type: "createGame",
      game: { id: Crypto.randomUUID(), title, adminId: user.id, tasks: [] },
    });
  }
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        contentContainerStyle={styles.list}
        data={games}
        keyExtractor={(g) => g.id}
        ListEmptyComponent={<Text>No Games yet.</Text>}
        renderItem={({ item }) => (
          <Pressable
            style={styles.game}
            onPress={() => navigation.navigate("Game", { gameId: item.id })}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.tasks.length} tasks</Text>
          </Pressable>
        )}
      />
      {isAdmin && <AddTaskBar onAdd={createGame} placeholder="New game name" />}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  game: { padding: 16, backgroundColor: "white", borderRadius: 8 },
  title:{ fontWeight: "bold", fontSize: 16 },
});
