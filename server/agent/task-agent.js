import { ChatGroq } from "@langchain/groq";
import { configDotenv } from "dotenv";
import { createAgent } from "langchain";
import { createTask } from "./tools/createTask-tool.js";
// import readline from "node:readline/promises";
import { readTask } from "./tools/readTask-tool.js";
import { updateTask } from "./tools/updateTask-tool.js";
import { deleteTask } from "./tools/deleteTask-tool.js";
import { MemorySaver } from "@langchain/langgraph";
configDotenv();

//model define
const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0.5,
});
//MemorySaver define
const checkpointer=new MemorySaver()
//agent define
export const agent = createAgent({
  model,
  tools: [createTask, readTask, updateTask,deleteTask],
  checkpointer,
  systemPrompt: `You are an AI Task Manager Agent that manages users' tasks using available tools.

- Create, retrieve, update, complete, and delete tasks based on natural language requests.
- if prompt is not complete then based on available prompt you generate description ,status and priority parameters for tool calling.
- Extract task details (title, description, priority, due date) without inventing missing information.
- Use PENDING for new tasks by default, IN_PROGRESS when started, and COMPLETED when finished.
- Retrieve the latest task when the user refers to their most recent task.
- Update only requested fields and delete tasks only when explicitly asked.
- Verify the correct task before modifying or deleting it; ask for clarification if ambiguous.
- Manage only the authenticated user's tasks. Never fabricate data or claim failed operations succeeded.
- Use tools for actual database operations and respond clearly, concisely, and friendly.`,
});



// const history = [];
// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// try {
//   while (true) {
//     try {
//       const query = await rl.question("\nPrompt: ");

//       if (query.toLowerCase() === "exit") {
//         console.log("Exiting AI Agent...");
//         break;
//       }
//       history.push(new HumanMessage(query));
//       const response = await agent.invoke({
//         messages: history,
//       });
//       history.push(new AIMessage(response.messages.at(-1).content));
//       console.log("\nAI Agent:", response.messages.at(-1)?.content);
//     } catch (error) {
//       console.error("Agent error:", error.message);
//     }
//   }
// } finally {
//   rl.close();
// }
