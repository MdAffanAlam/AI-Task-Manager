import { SqliteSaver } from "@langchain/langgraph-checkpoint-sqlite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const databaseDir = path.resolve(__dirname, "../database");

fs.mkdirSync(databaseDir, { recursive: true });

const databasePath = path.join(
  databaseDir,
  "chat_history.sqlite"
);

console.log("SQLite Database:", databasePath);

export const checkpointer =
  SqliteSaver.fromConnString(databasePath);