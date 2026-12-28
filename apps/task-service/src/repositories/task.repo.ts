import { Task } from "./../utils/types";
import { AppError, getPool } from "shared";

export async function createTask(input: {
  title: string;
  createdBy: string;
}): Promise<Task> {
  const result = await getPool().query<Task>(
    `
        INSERT INTO tasks (title, created_by)
        VALUES ($1,$2)
        RETURNING id, title, status,created_by, created_at,updated_at
        `,
    [input.title, input.createdBy],
  );

  return result.rows[0];
}

function userTasks() {}
function adminTasks() {}

export async function listTasks(input: {
  userId: string;
  role: string;
}): Promise<Task[]> {
  if (input.role === "ADMIN") {
    const result = await getPool().query<Task>(
      `
        select  id, title, status, created_by, updated_at, created_at
        from tasks
        ORDER BY created_at DESC
        `,
    );
    return result.rows ?? null;
  }
  const result = await getPool().query<Task>(
    `
        select  id, title, status, created_by, updated_at, created_at
        from tasks
        where created_by = $1
        ORDER BY created_at DESC
        `,
    [input.userId],
  );
  return result.rows ?? null;
}

export async function findSingleTaskById(id: string): Promise<Task> {
  const result = await getPool().query<Task>(
    `
        select  id, title, status, created_by, updated_at, created_at
        from tasks
        where id = $1
        ORDER BY created_at DESC
        `,
    [id],
  );

  return result.rows[0];
}

export async function deleteTaskById(id: string): Promise<boolean> {
  const result = await getPool().query<Task>(
    `DELETE FROM tasks WHERE id = $1`,
    [id],
  );

  return (result.rowCount ?? 0) > 0;
}

export async function findSingleTaskByIdAndUpdate(
  id: string,
  status: string,
): Promise<Task> {
  try {
    const result = await getPool().query<Task>(
      `UPDATE tasks SET status = $2  WHERE id= $1 
    RETURNING id, title, status,created_by, created_at,updated_at`,
      [id, status],
    );

    return result.rows[0];
  } catch (error) {
    throw new AppError(500, "Internal server Error");
  }
}
