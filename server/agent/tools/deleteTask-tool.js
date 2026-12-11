import { tool } from "@langchain/core/tools";
import prisma from "../../config/db.js";
import z from "zod";

export const deleteTask=tool(
    async({taskId,title}) => {
        try {
            const deleteTask = await prisma.task.deleteMany({
                where: {
                    OR: [{ taskId: taskId }, { title: title }],
                  },
              });
            return deleteTask.count > 0 ? 
              JSON.stringify({
                  success:true,
                  message:"Task deleted successfully"
              }):
              JSON.stringify({
                success:false,
                message:"No matching task found"
            });
        } catch (error) {
            console.error("Delete Task Error:", error.message);

            return JSON.stringify({
              success: false,
              message: "Failed to delete task",
            });
        }finally{
            await prisma.$disconnect();
        }
    },
    {
        name:"deleteTask",
        description:"Delete the task based on either taskId or title in prompt ",
        schema:z.object({
            taskId:z.number().int().positive(),
            title:z.string()
        })
    }
)