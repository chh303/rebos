import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useApp } from "../state/AppContext";
import { AdminTasks } from "./AdminTasks";
import { TeamsView } from "./TeamsView";
import { FeedView } from "./FeedView";

type Tab = "tasks" | "teams" | "feed";

const tabs: { key: Tab; label: string}[] =  [
  { key: "tasks", label: "Tasks" },
  { key: "teams", label: "Teams" },
  { key: "feed",  label: "Feed"},
];

type Props = {
  gameId: string;
  onAddTask: () => void;
  onOpenTeam: (playerId: string) => void;
}
export function AdminGame({ gameId, onAddTask, onOpenTeam }: Props) {
  const { state } = useApp();
  const [tab, setTab] = useState<Tab>("tasks");

  const pendingCount = state.submissions.filter(
    (s) => s.gameId === gameId && s.status === "pending"
  ).length;

  
  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <Pressable
              key={t.key}
              onPress={() => setTab(t.key)}
              style={({ pressed }) => [styles.tab, active && styles.activeTab, { opacity: pressed ? 0.5 : 1 }]}
            >
              <Text style={[styles.tabText, active && styles.activeTabText]}>
                {t.label}
                {t.key === "feed" && pendingCount > 0 ? ` (${pendingCount})` : ""}
              </Text>
            </Pressable>
          );
        })}
        </View>

        <View style={styles.container}>
          {tab === "tasks"  && <AdminTasks  gameId={gameId} onAddTask={onAddTask}  />}
          {tab === "teams"  && <TeamsView   gameId={gameId} onOpenTeam={onOpenTeam} />}
          {tab === "feed"   && <FeedView    gameId={gameId}   />}
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabBar: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#ddd", backgroundColor: "white" },
  tab: { flex: 1, paddingVertical: 12, alignItems: "center", borderBottomWidth: 2, borderColor: "transparent"},
  activeTab: { borderColor: "#2563eb" },
  tabText: { color: "slategrey", fontWeight: "600" },
  activeTabText: { color: "#2563eb" },
});
