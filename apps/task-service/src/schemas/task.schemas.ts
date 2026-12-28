import z from "zod/v3";

export const createTaskSchema = z.object({
  title: z.string().min(5, "Title is required"),
});

export const updateTaskSchema = z.object({
  status: z.enum(["CLOSED", "OPEN", "IN_PROGRESS", "RESOLVED"], {
    errorMap: () => ({
      message: "Please provide a valid task status",
    }),
  }),
});

export type createTaskInput = z.infer<typeof createTaskSchema>;
export type updateTaskInput = z.infer<typeof updateTaskSchema>;
