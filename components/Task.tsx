import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Button, Text, StatusBar, View, StyleSheet, ScrollView, TextInput } from "react-native";
import Card from "./Card";
import Navigations from "./Navigations";
import { useState } from "react";


type Props = NativeStackScreenProps<RootStackParamList>;


export default function Task({ navigation}: Props) {
  const [text, onChangeText] = useState('Useless Text');
  const [number, onChangeNumber] = useState('');
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Buy milk", desc: "2 liters", points: 5},
    { id: 2, title: "Study", desc: "chapter 15", points: 10},
]);
const points = tasks
  .filter((t) => t.done)
  .reduce((sum, t) => sum + t.points, 0);


  const [point, setPoints] = useState(0);
function addTask() {
  const newTask: Task = {
    id: Date.now(),
    title: "New Task",
    desc: "addes just now",
    points: 5
  };
  setTasks([...tasks, newTask]);
}

function toggleTask(id: number) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
}


  return (
    <ScrollView style={styles.conatiner}
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled">
      <StatusBar barStyle="dark-content" />
     <Card title="Task info">
      <Text>This is where tasks will be made or done!</Text>
      <Text>Welcome to my early stage app</Text>
     </Card>

    <Card title="Points:">
      <Text style={styles.points}>{points}</Text>
    </Card>

    {tasks.map((task) => (
      <Card key={task.id} title={task.title} style={styles.box}>
        <Text>{task.desc}</Text>
        <Text>{task.points}</Text>
        <Text>{task.done ? "✅ Finished" : "Not done"}</Text>
        <Button 
          title={task.done ? "Undo" : "Finish"} 
          onPress={() => toggleTask(task.id)} />
        </Card>
    ))}
      <TextInput style={styles.input} onChangeText={onChangeNumber} value={number} />
      <Button title="Add Task" onPress={addTask} />
    </ScrollView>
  );
}

function makeTask({ navigation}: Props) {


}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    alignItems: "center",
    padding: 16,
    gap: 12,
    backgroundColor: "ghostwhite",
  },
  box: { width: "48%", backgroundColor: "lightgray" },
  input: {
    margin: 10,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 44,
    backgroundColor: "white",
  },
  button: {
    margin: 10,
},
  points: {
    fontWeight: "bold",
}
});
