import { useLayoutEffect } from "react";
import { Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useApp } from "../state/AppContext";
import { RootStackParamList } from "../navigation/types";
import { PlayerTasks } from "../components/PlayerTask";
import { AdminGame } from "../components/AdminGame";

type Props = NativeStackScreenProps<RootStackParamList, "Game">;

export default function GameScreen({ route, navigation }: Props) {
  const { gameId } = route.params;
  const { state } = useApp();

  const user = state.users.find((u) => u.id === state.currentUserId);
  const game = state.games.find((g) => g.id === gameId);
  const isOwner = !!user && game?.adminId === user.id;

  useLayoutEffect(() => {
    if (game) navigation.setOptions({ title: game.title });
  }, [navigation, game?.title]);

  if (!game || !user) return <Text>Game not found.</Text>;

  return isOwner ? (
    <AdminGame
      gameId={gameId}
      onAddTask={() => navigation.navigate("AddTask", { gameId })}
      onOpenTeam={(playerId) => navigation.navigate("Team", { gameId, playerId })}
    />
  ) : (
    <PlayerTasks gameId={gameId} />
  );
}
