export type taskStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";

export type Task = {
  id: string;
  title: string;
  status: taskStatus;
  created_by: string;
  created_at: Date;
  updated_at: Date;
};
