import { useState } from "react";
import { Text, FlatList } from "react-native";
import { useApp } from "../state/AppContext";
import { usePhotoSubmission } from "../hooks/usePhotoSubmission";
import { PlayerTaskCard } from "./PlayerTaskCard";
import { PhotoViewer } from "./PhotoViewer";

export function PlayerTasks({ gameId }: { gameId: string }) {
  const { state } = useApp();
  const playerId = state.currentUserId;
  const { busy, submissionFor, chooseSource } = usePhotoSubmission(gameId, playerId);
  const [viewing, setViewing] = useState<string | null>(null);

  const game = state.games.find((g) => g.id === gameId); 
  if(!game || !playerId) return <Text>Game not found</Text>
  
  return (
    <>
      <FlatList
        data={game.tasks}
        keyExtractor={(t) => t.id}
        renderItem={({ item }) => (
          <PlayerTaskCard
            task={item}
            submission={submissionFor(item.id)}
            busy={busy}
            onSubmit={() => chooseSource(item)}
            onViewPhoto={setViewing}
          />
        )}
      />
      <PhotoViewer uri={viewing} onClose={() => setViewing(null)} />
    </>
  );
}
