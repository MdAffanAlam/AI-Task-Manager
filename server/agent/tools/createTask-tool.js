import { tool } from "@langchain/core/tools";
import prisma from "../../config/db.js";
import z from "zod";
export const createTask = tool(
  async ({ title, description, status, priority }) => {
    try {
      const task = await prisma.task.create({
        data: {
            title,
            description,
            status,
            priority,
        },
      });

      return JSON.stringify({
        success: true,
        message: "Task created successfully",
        task,
      });
    } catch (error) {
        console.error("Create Task Error:", error.message);

        return JSON.stringify({
          success: false,
          message: "Failed to create task",
        });
    }finally{
      await prisma.$disconnect();
    }
  },
  {
    name: "createTask",
    description:
      "Create a new task in the database using the provided title, description, status, and priority.",
    schema: z.object({
      title: z.string().describe("Task title"),
      description: z.string().optional().describe("Task description"),
      status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]).default("PENDING"),
      priority: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
    }),

  }
);
