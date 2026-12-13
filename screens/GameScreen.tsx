import { useLayoutEffect } from "react";
import { Text, Button, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useApp } from "../state/AppContext";
import { RootStackParamList } from "../navigation/types";
import { PlayerTasks } from "../components/PlayerTask";
import { AdminGame } from "../components/AdminGame";

type Props = NativeStackScreenProps<RootStackParamList, "Game">;

export default function GameScreen({ route, navigation }: Props) {
  const { gameId } = route.params;
  const { state, dispatch } = useApp();

  const user = state.users.find((u) => u.id === state.currentUserId);
  const game = state.games.find((g) => g.id === gameId);
  const isOwner = !!user && game?.adminId === user.id;

  function renameGame() {
    Alert.prompt(
      "Rename game",
      undefined,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Save",
          onPress: (title) => {
            const trimmed = title?.trim();
            if (trimmed) dispatch({ type: "renameGame", gameId, title: trimmed });
          },
        },
      ],
      "plain-text",
      game!.title   // the field starts out with the current name
    );
  }

  function confirmDelete() {
    Alert.alert("Delete game?", "Are you sure you want to delete the game?", [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: () => { navigation.goBack(); dispatch({ type: "removeGame", gameId });
    },
  },
]);
}
  function openMenu() {
    Alert.alert(game!.title, undefined, [
      { text: "Rename game", onPress: () => renameGame() },
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => confirmDelete() },
    ]); 
  }
  useLayoutEffect(() => {
    if (game) navigation.setOptions({
      title: game.title, 
      headerRight: isOwner 
        ? () =>
        <Button color="black" title="..." onPress={openMenu} />
        : undefined,
    });
  }, [navigation, game?.title, isOwner]);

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
