import { useState } from "react";
import { Text, FlatList, StyleSheet } from "react-native";
import { useApp } from "../state/AppContext";
import { SubmissionCard } from "./SubmissionCard";
import { PhotoViewer } from "./PhotoViewer";
import { Submission } from "../models/types";

export function FeedView({ gameId }: {gameId: string }) {
  const { state } = useApp();
  const [viewing, setViewing] = useState<string | null>(null);

  const game = state.games.find((g) => g.id === gameId);
  if (!game) return <Text>Game not found.</Text>
  
  const feed = state.submissions.filter((s) => s.gameId === gameId)
                                .sort((a, b) => (b.submittedAt ?? 0) - (a.submittedAt ?? 0));

  const taskFor = (s: Submission) => game.tasks.find((t) => t.id === s.taskId);
  const playerName = (s: Submission) => state.users.find((u) => u.id === s.playerId)?.name ?? "Unknown player";

  if (feed.length === 0) {
    return <Text style={styles.empty}>No Submissions yet.</Text>;
  }

  return (
    <>
      <FlatList
        data={feed}
        keyExtractor={(s) => s.id}
        renderItem={({ item }) => (
          <SubmissionCard
            submission={item}
            task={taskFor(item)}
            playerName={playerName(item)}
            onViewPhoto={setViewing}
          />
        )}
      />
      <PhotoViewer uri={viewing} onClose={() => setViewing(null)} />
    </>
  );
}

const styles = StyleSheet.create({
  empty: { padding: 20, textAlign: "center", color: "slategrey" },
});

