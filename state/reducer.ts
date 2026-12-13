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
| { type: "removeGame"; gameId: string }
| { type: "renameGame"; gameId: string, title: string }
| { type: "load"; state: AppState };

// A test game
export const initialState: AppState = {
  users: [
    { id: "admin", name: "Admin", role: "admin" },
    { id: "red", name: "Team Red", role: "player" },
    { id: "blue", name: "Team Blue", role: "player"},
    { id: "purple", name: "Team Purple", role: "player"},
],
  corruentUserId: null,
  games: [{ id: "demo", title: "Demo game", adminId: "admin", tasks: [] }],
  submissions: [], // TODO: move submissions into games.
};

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "switchUser":
      return { ...state, currentUserId: action.userId };
    
    case "logout":
      return { ...state, currentUserId: null };

    case "createGame":
      return { ...state, games: [...state.games, action.game ] };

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
        submissions: state.submissions.filter((s) => !(s.gameId === action.gameId && s.taskId === action.taskId)
        ),
      }
    case "removeGame":
      return {
        ...state,
        games: state.games.filter((t) => t.id !== action.gameId),
        submissions: state.submissions.filter((s) => !(s.gameId === action.gameId && s.taskId === action.taskId)
        ),
    }
    case "submitPhoto": {
      const s = action.submission;   // ✅ read it from the action
      return {
        ...state,
        submissions: [
          ...state.submissions.filter(
          (x) => !(x.gameId === s.gameId && x.taskId === s.taskId && x.playerId === s.playerId)
          ),
        s,
      ],
    };
  }
    case "review":
      return {
        ...state,
          submissions: state.submissions.map((s) => 
            s.id === action.submissionId
              ? { ...s, status: action.status, pointsAwarded: action.points }
              : s
          ),
      };
  
    case "renameGame":
      return {
        ...state,
        games: state.games.map((g) => 
          g.id === action.gameId ? { ...g, title: action.title } : g
        ),
      };
    case "load":
      return action.state;


    default:
      return state;
  }
}
