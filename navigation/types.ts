export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Game: { gameId: string };
  AddTask: { gameId: string };
  Settings: undefined;
  Team: { gameId: string; playerId: string };
}
