import { View, Text, Image, Pressable, ActivityIndicator, StyleSheet } from "react-native";
import { RebusTask, Submission } from "../models/types";

const statusLabel = {
  pending: "Waiting for review",
  approved: "Approved",
  rejected: "Rejected - try again",
};

type Props = {
  task: RebusTask;
  Submission?: Submission;
  busy: boolean;
  onSubmit: () => void;
  onViewPhoto: (uri: string) => void;
};

export function PlayerTaskCard({ task, submission, busy, onSubmit, onViewPhoto }: Props) {
  const sub = submission; 
  const canSubmit = sub?.status !== "approved";
  const buttonLabel = !sub ? "Submit photo" : sub.status === "pending" ? "Replace photo" : "Resubmit";

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{task.title} ({task.points} p)</Text>
      {task.desc ? <Text>{task.desc}</Text> : null}
      
      {sub && (
        <>
          <Pressable onPress={() => onViewPhoto(sub.photoUri)}>
            <Image source={{ uri: sub.photoUri }} style={styles.photo} />
          </Pressable>
          <Text>{statusLabel[sub.status]}</Text>
        </>
      )}
      
      {canSubmit && (
        <Pressable
          disabled={busy}
          onPress={onSubmit}
          style={({ pressed }) => [styles.button, { opacity: pressed || busy ? 0.5 : 1}]}>
          {busy ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>{buttonLabel}</Text>}
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, margin: 10, borderRadius: 8, backgroundColor: "#f2f2f2", gap: 6 },
  title: { fontWeight: "bold", fontSize: 16 },
  photo: { width: "100%", height: 180, borderRadius: 6 },
  button: { backgroundColor: "#2563eb", padding: 10, borderRadius: 6, alignItems: "center" },
  buttonText: { color: "white", fontWeight: "600" },
})
