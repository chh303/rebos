import { View, Text, FlatList, StyleSheet, Pressable } from "react-native";
import { useApp } from "../state/AppContext";

type Props = {
  gameId: string;
  onOpenTeam: (playerId: string) => void;
}

export function TeamsView({ gameId, onOpenTeam }: Props) {
  const { state } = useApp();
  const game = state.games.find((g) => g.id === gameId);
  if (!game) return <Text>Game not found.</Text>

  const teams = state.users
    .filter((u) => u.role === "player")
    .map((u) => {
      const subs = state.submissions.filter((s) => s.gameId === gameId && s.playerId === u.id);
      const approved = subs.filter((s) => s.status === "approved");
      return {
        id: u.id,
        name: u.name, 
        points: approved.reduce((sum, s) => sum + s.pointsAwarded, 0),
        approved: approved.length,
        pending: subs.filter((s) => s.status === "pending").length,
      };
    })
    .sort((a, b) => b.points - a.points || b.pending - a.pending);

  return (
    <FlatList
      data={teams}
      keyExtractor={(t) => t.id}
      renderItem={({ item, index }) => (
        <Pressable
          onPress={() => onOpenTeam(item.id)}
          style={({ pressed }) => [styles.row, { opacity: pressed ? 0.5 : 1 }]}
        >
          <Text style={styles.rank}>{index + 1}.</Text>
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.detail}>
               {item.approved}/{game.tasks.length} tasks approved - {item.pending} waiting
            </Text>
          </View>
          <Text style={styles.points}>{item.points} p</Text>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", padding: 14, borderBottomWidth: 1, borderColor: "#eee" },
  rank: { width: 30, fontSize: 18, fontWeight: "bold", color: "slategrey" },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: "600" },
  detail: { color: "slategrey" },
  points: { fontSize: 18, fontWeight: "bold"},
  chevron: { fontSize: 24, color: "#bbb", marginLeft: 8 },
});
