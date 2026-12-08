
import { Button, Text,View, StyleProp, ViewStyle, StyleSheet} from "react-native";
import Card from "./Card";
import { Task } from "../models/Task";
type Props = {
  task: Task;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
  style?: StyleProp<ViewStyle>;
};

export default function TaskCard({ task, onToggle, onRemove, style}: Props) {
  return (
  <Card title={task.title} style={style}>
    <Text>{task.desc}</Text>
    <Text>{task.points}</Text>
    <Text>{task.done ? "✅ Finished" : "Not done"}</Text>
    <View style={styles.buttons}>
      <Button title={task.done ? "Undo" : "Finish"} onPress={() => onToggle(task.id)} />
      <Button title="Remove" color="red" onPress={() => onRemove(task.id)} />
    </View>
  </Card>
  );
}

const styles = StyleSheet.create({
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
});
