import { tool } from "@langchain/core/tools";
import prisma from "../../config/db.js";
import z from "zod";


export const updateTask = tool(
  async ({ taskId, title, updateField, updatedata }) => {
    try {
      const allowedFields = ["title", "description", "status", "priority"];

      if (!allowedFields.includes(updateField)) {
        return "InvaltaskId field to update.";
      }
      const updatedTask = await prisma.task.updateMany({
        where: {
          OR: [{ taskId: taskId }, { title: title }],
        },
        data: {
          [updateField]: updatedata,
        },
      });

      return JSON.stringify({
        success: true,
        message: "Task Updated successfully",
        updatedTask,
      });
    } catch (error) {
      console.error("Update Task Error:", error.message);

      return JSON.stringify({
        success: false,
        message: "Failed to update task",
      });
    } finally {
      await prisma.$disconnect();
    }
  },
  {
    name: "updateTask",
    description:
      "update the task Based on prompt classified which field want update in updateField and the date in the updatedata and also check conditon",
    schema: z.object({
      tasktaskId: z.number().int().positive(),
      title: z.string().optional(),
      updateField: z.enum(["title", "description", "status", "priority"]),
      updatedata: z.string(),
    }),
  }
);
