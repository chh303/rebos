export type Role = "admin" | "player";

export type User = { id: string; name: string; role: Role };

export type RebusTask = { id: string; title: string; desc: string; points: number };

export type Game = { id: string; title: string; adminId: string; tasks: RebusTask[] };

export type SubmissionStatus = "pending" | "approved" | "rejected";

export type Submission = {
    id: string;
    gameId: string;
    taskId: string;
    playerId: string;
    photoUri: string;
    status: SubmissionStatus;
    pointsAwarded: number;
    submittedAt: number; // use Date.now() when submit
};
