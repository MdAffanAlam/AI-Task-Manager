import express from "express";
import "dotenv/config";
import { agent } from "./agent/task-agent.js";
import cors from "cors";

const app = express();
const port = process.env.PORT || 8001;

app.use(cors());
app.use(express.json());
const THREAD_ID = "ai-task-manager-chat";

app.post("/aiagent", async (req, res) => {
  try {
    const { message } = req.body;
    console.log(req.body);

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please provide a valid message",
      });
    }
    const result = await agent.invoke(
      {
        messages: [
          {
            role: "user",
            content: message.trim(),
          },
        ],
      },
      {
        configurable: {
          thread_id: THREAD_ID,
        },
      }
    );
    return res.status(200).json({
      response: result.messages.at(-1).content,
    });
  } catch (error) {
    console.error("AI Agent Error:", error);
    return res.status(error.status).json({
      message: error.message,
    });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
