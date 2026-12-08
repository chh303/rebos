import { useState } from "react";
import { Button, TextInput, View, StyleSheet } from "react-native";

export default function AddTaskBar({ onAdd }: { onAdd: (title: string) => void}) {
  const [title, setTitle] = useState("");

  function submit() {
    if(!title.trim()) return;
    onAdd(title.trim());
    setTitle("");
  }

  return (
    <View style={styles.bar}>
      <TextInput style={styles.input} value={title} onChangeText={setTitle}
        placeholder="New task title" returnKeyType="done" onSubmitEditing={submit} />
      <Button title="Add" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12,
         borderTopWidth: 1, borderColor: "#ddd", backgroundColor: "white" },
  input: { flex: 1, borderWidth: 1, borderColor: "#999", borderRadius: 6,
           paddingHorizontal: 10, height: 44 },
})
