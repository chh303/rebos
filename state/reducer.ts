import { Game, RebusTask, Submission, User } from "../models/types";

export type AppState = {
  users: User[];
  currentUserId: string | null;
  games: Game[];
  submissions: Submission[];
};

export type Action = 
| { type: "switchUser"; userId: string }
| { type: "logout" }
| { type: "createGame"; game: Game }
| { type: "addTask"; gameId: string; task: RebusTask }
| { type: "submitPhoto"; submission: Submission }
| { type: "review"; submissionId: string; status: "approved" | "rejected"; points: number }
| { type: "switchUser"; userId: string }
| { type: "load"; state: AppState };

// A test game
export const initialState: AppState = {
  users: [
    { id: "admin", name: "Admin", role: "admin" },
    { id: "red", name: "Team Red", role: "player" },
    { id: "blue", name: "Team Blue", role: "player"},
],
  corruentUserId: null,
  games: [{ id: "demo", title: "Demo game", adminId: "admin", tasks: [] }],
  submissions: [],
};

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "addTask":
      return {
        ...state,
        games: state.games.map((g) =>
          g.id === action.gameId ? { ...g, tasks: [...g.tasks, action.task] } : g
        ),
      }
    case "removeTask":
      return {
        ...state,
        games: state.games.map((g) =>
          g.id === action.gameId
            ? { ...g, tasks: g.tasks.filter((t) => t.id !== action.taskId) }
            : g
        ),
      }
    default:
      return state;
  }
}
