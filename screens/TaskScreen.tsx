
import { useState } from "react";
import {
  Text,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useHeaderHeight } from "@react-navigation/elements";
import Card from "../components/Card";
import TaskCard from "../components/TaskCard";
import AddTaskBar from "../components/AddTaskBar";
import { Task } from "../models/Task";
import { RootStackParamList } from "../navigation/types";
import { reducer, initialState } from "../state/reducer";
import * as Crypto from "expo-crypto";
import { useReducer } from "react";

type Props = NativeStackScreenProps<RootStackParamList, "Task">;

export default function TaskScreen({ navigation }: Props) {
  const headerHeight = useHeaderHeight();
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Buy milk", desc: "2 liters", points: 5 },
    { id: 2, title: "Study", desc: "chapter 15", points: 10 },
]);

  const [state, dispatch] = useReducer(reducer, initialState);
  const game = state.games.find((g) => g.id === "demo")!;

  const points = tasks
    .filter((t) => t.done)
    .reduce((s, t) => s + t.points, 0);

    function addTask(title: string) {
      dispatch({
        type: "addTask",
        gameId: game.id,
        task: { id: Crypto.randomUUID(), title, desc: "Just added now", points: 5},
});
}

//  function addTask(title: string) {
//    setTasks((prev) => [
//      ...prev,
//      {id: Date.now(), title, desc: "added just now", points: 5}
//    ]);
//  }

  function toggleTask(id: number) {
    setTasks((prev) => 
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function removeTask(taskId: string) {
    dispatch({ type: "removeTask", gameId: game.id, taskId });
//setTasks((prev) => prev.filter((t) => t.id !== id));
}

  return (
    <KeyboardAvoidingView
      style={{ flex: 1}} 
      behavior={Platform.OS === "ios" ? "padding" : "heigh"}
      keyboardVerticalOffset={headerHeight}
    >
      <FlatList
        style={styles.list}
        contentContainterStyle={styles.listContent}
        data={game.tasks}
        keyExtractor={(t) => t.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <Card title={game.id}>
            <Text style={styles.points}>Points: {points}</Text>
          </Card>
        }
        renderItem={({ item }) => (
          <TaskCard 
            task={item}
            onToggle={toggleTask}
            onRemove={removeTask}
            style={styles.box}
          />
        )}
      />
      <AddTaskBar onAdd={addTask} />
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: "ghostwhite" },
  listContent: { padding: 16, gap: 12 },
  row: { justifyContent: "space-between" },
  box: { width: "48%", aspectRatio: 1, backgroundColor: "lightgray" },
  points: { fontWeight: "bold" },
});
