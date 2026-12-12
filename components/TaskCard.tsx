
import { Button, Text, View, StyleSheet, StyleProp, ViewStyle } from "react-native";
import Card from "./Card";
import { RebusTask } from "../models/types";

type Props = {
  task: RebusTask;
  onRemove?: (id: string) => void;
  style?: StyleProp<ViewStyle>;
};

export default function TaskCard({ task, onToggle, onRemove, style}: Props) {
  return (
  <Card title={task.title} style={style}>
    <Text numberOfLines={2}>{task.desc}</Text>
    <Text>{task.points} points</Text>
    {onRemove && (
      <View style={styles.buttons}>
        <Button title="Remove" color="red" onPress={() => onRemove(task.id)} />
      </View>
    )}
  </Card>
  );
}

const styles = StyleSheet.create({
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
});
