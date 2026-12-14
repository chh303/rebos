import { useLayoutEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useApp } from "../state/AppContext";
import { SubmissionCard } from "../components/SubmissionCard";
import { PhotoViewer } from "../components/PhotoViewer";

type Props = NativeStackScreenProps<RootStackParamList, "Team">;

export default function TeamScreen({ route, navigation }: Props) {
  const { gameId, playerId } = route.params;
  const { state } = useApp();
  const [viewing, setViewing] = useState<string | null>(null);

  const game = state.games.find((g) => g.id === gameId);
  const player = state.users.find((u) => u.id === playerId);

  useLayoutEffect(() => {
    if (player) navigation.setOptions({ title: player.name });
  }, [navigation, player?.name]);
  
  if (!game || !player) return <Text>Not found.</Text>
  
  const submissionFor = (taskId: string) =>
    state.submissions.find(
      (s) => s.gameId === gameId && s.taskId === taskId && s.playerId === playerId
    );
  
  return (
    <>
      <FlatList
        data={game.tasks}
        keyExtractor={(t) => t.id}
        ListEmptyComponent={<Text style={styles.empty}>This game has no tasks.</Text>}
        renderItem={({ item }) => {
          const sub = submissionFor(item.id);
          return sub ? (
            <SubmissionCard submission={sub} task={item} onViewPhoto={setViewing} />
          ) : (
            <View style={styles.missing}>
              <Text style={styles.title}>{item.title} ({item.points} p)</Text>
              <Text>{item.desc}</Text>
              <Text style={styles.muted}>Not submitted yet</Text>
            </View>
          );
        }}
      />
      <PhotoViewer uri={viewing} onClose={() => setViewing(null)} />
    </>
  );
}

const styles = StyleSheet.create({
  empty: { padding: 20, textAlign: "center", color: "slategrey" },
  missing: { padding: 12, margin: 12, borderRadius: 8, borderWidth: 1, borderColor: "#ddd", borderStyle: "dashed", gap: 4 },
  title: { fontWeight: "bold", fontSize: 16 },
  muted: { color: "slategrey" },
});
