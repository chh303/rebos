import { useState } from "react";
import { ScrollView, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import * as Crypto from "expo-crypto";
import { RootStackParamList } from "../navigation/types";
import { useApp } from "../state/AppContext";

type Props = NativeStackScreenProps<RootStackParamList, "AddTask">;

export default function AddTaskScreen({ route, navigation}: Props) {
  const { gameId }    = route.params;
  const { dispatch }  = useApp();
  
  const [title, setTitle]   = useState("");
  const [desc, setDesc]     = useState("");
  const [points, setPoints] = useState("5");
  
  const pointsNumber = Number(points);
  const valid = title.trim().length > 0 && Number.isInteger(pointsNumber) && pointsNumber > 0 && pointsNumber < 999;

  function save() {
    if (!valid) return;
    dispatch({
      type: "addTask",
      gameId,
      task: {
        id:     Crypto.randomUUID(),
        title:  title.trim(),
        desc:   desc.trim(),
        points: pointsNumber,
      },
    });
    navigation.goBack();
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="E.g. Find a set of twins"
        autofocus
        />

        <Text style={styles.label}>Description</Text>
        <TextInput 
          style={[styles.input, styles.multiline]}
          value={desc}
          onChangeText={setDesc}
          placeholder="Hints or rules (optional)"
          multiline
          />

          <Text style={styles.label}>Points</Text>
          <TextInput
            style={styles.input}
            value={points}
            onChangeText={setPoints}
            keyboardType="numeric"
            maxLength={3} // limits the points to 3 digits
            />

            <Pressable
              disabled={!valid}
              onPress={save}
              style={({ pressed }) => [styles.button, { opacity : !valid ? 0.4 : pressed ? 0.5 : 1 }]}
              >
              <Text style={styles.buttonText}>Add Task</Text>
            </Pressable>
          </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 6 },
  label: { fontWeight: "600", marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    backgroundColor: "white",
  },
  mulitline: { minHeight: 90, textAlignVertical: "top" },
  button: {
    marginTop: 20,
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: { color: "white", fontWeight: "600"},
});
