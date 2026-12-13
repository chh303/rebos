import { FlatList, Pressable, StyleSheet, Text, Alert } from "react-native";
import { useApp } from "../state/AppContext";
import TaskCard from "./TaskCard";

type Props = {
  gameId: string;
  onAddTask: () => void;
}

export function AdminTasks({gameId, onAddTask }: Props) {

  const { state, dispatch } = useApp();
  const game = state.games.find((g) => g.id === gameId);

  if (!game) return <Text>Game not found.</Text>;

  function removeTask(taskId: string) {
    Alert.alert("Delete task?", "Task and submissions will be deleted permamently.", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => { dispatch({ type: "removeTask", gameId, taskId });
        },
      },
    ]); 
}

return (
  <>
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.listContent}
      data={game.tasks}
      keyExtractor={(t) => t.id}
      ListEmptyComponent={<Text>No tasks yet.</Text>}
      renderItem={({ item }) => (
        <TaskCard task={item} onRemove={removeTask} style={styles.card} />
      )}
    />

    <Pressable
      onPress={onAddTask}
      style={({ pressed }) => [styles.addButton, { opacity: pressed ? 0.5 : 1 }]}
    >
      <Text style={styles.addButtonText}>+ Add task</Text>
    </Pressable>
 </>
);
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: "ghostwhite" },
  listContent: { padding: 16, gap: 12 },
  card: { backgroundColor: "lightgrey" },
  addButton: {
    margin: 16,
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 6,
  alignItems: "center",
  },
  addButtonText: { color: "white", fontWeight: "600" },
});
