import { View, Text, Image, Pressable, Alert, StyleSheet } from "react-native";
import { useApp } from "../state/AppContext";
import { RebusTask, Submission } from "../models/types";
import { PhotoViewer } from "./PhotoViewer";

const statusLabel = { pending: "Waiting", approved: "Approved", rejected: "Rejected" };

type Props = {
  submission: Submission;
  task?: RebusTask;
  playerName?: string;
  onViewPhoto: (uri: string) => void;
};

export function SubmissionCard({ submission, task, playerName, onViewPhoto }: Props) {
  const { dispatch } = useApp();
  const s = submission;

  function approve() {
    dispatch({ type: "review", submissionId: s.id, status: "approved", points: task?.points ?? 0 });
  }
  
  function reject() {
    Alert.alert("Reject photo?", "The team will be able to submit a new photo.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Reject",
        style: "destructive",
        onPress: () => dispatch({ type: "review", submissionId: s.id, status: "rejected", points: 0}), 
      },
    ]);
  }
  
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{playerName ?? (task ? task.title : "Delete task")}</Text>
        <Text style={styles.time}>
          {s.submittedAt
            ? new Date(s.submittedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit"})
            : ""}
        </Text>
      </View>
      {playerName && <Text>{task ? `${task.title} (${task.points} p)` : "Delete task"}</Text>}
      
      <Pressable onPress={() => onViewPhoto(s.photoUri)}>
        <Image source={{ uri: s.photoUri }} style={styles.photo} />
      </Pressable>
    
      {s.status === "pending" ? (
        <View style={styles.row}>
          <Pressable
            onPress={reject}
            style={({ pressed }) => [styles.button, styles.reject, { opacity: pressed ? 0.5 : 1 }]}>
            <Text style={styles.buttonText}>Reject</Text>
            </Pressable>
            <Pressable
              onPress={approve}
              style={({ pressed }) => [styles.button, styles.approve, { opacity : pressed ? 0.5 : 1}]}>
              <Text style={styles.buttonText}>Approve</Text>
            </Pressable>
          </View>
        ) : (
          <Text style={[styles.status, s.status === "approved" ? styles.approvedText : styles.rejectedText]}>
            {statusLabel[s.status]}
            {s.status === "approved" ? ` - +${s.pointsAwarded} p` : ""}
          </Text>
        )}
      </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, margin: 10, borderRadius: 8, backgroundColor: "#f2f2f2", gap: 6 },
  header: { flexDirection: "row", justifyContent: "space-between" },
  title: { fontWeight: "bold", fontSize: 16 },
  time: { color: "slategrey" },
  photo: { width: "100%", height: 200, borderRadius: 6 },
  row: { flexDirection: "row", gap: 10 },
  button: { flex: 1, padding: 10, borderRadius: 6, alignItems: "center" },
  approve: { backgroundColor: "#16a34a" },
  reject: { backgroundColor: "#dc2626" },
  buttonText: { color: "white", fontWeight: "600" },
  status: { fontWeight: "600" },
  approvedText: { color: "#16a34a" },
  rejectedText: { color: "#dc2626" },
})
