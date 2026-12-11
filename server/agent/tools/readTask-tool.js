import { tool } from "@langchain/core/tools";
import prisma from "../../config/db.js";
import z from "zod";

export const readTask = tool(
  async ({ message }) => {
    try {
      const allTask = await prisma.task.findMany();
      return JSON.stringify({
        success: true,
        message: "Read All Task",
        allTask,
      });
    } catch (error) {
      console.error("Read Task Error:", error.message);

      return JSON.stringify({
        success: false,
        message: "Failed to read task",
      });
    } finally {
      await prisma.$disconnect();
    }
  },
  {
    name: "readTask",
    description:
      "read all task from database with the provided title, description, status, and priority, and provide task format like anyone can identify each task easily",
    schema: z.object({
      message: z.string().describe("Read All task"),
    }),
  }
);
