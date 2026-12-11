# 🤖 AI Task Manager

An AI-powered Task Management application that allows users to manage their daily tasks through natural language conversations. Instead of manually creating, updating, or deleting tasks, users can interact with an AI Agent that understands their instructions and performs task operations automatically.

## 🚀 Features

- **AI-Powered Task Management:** Interact with an AI Agent using natural language.
- **Create Tasks:** Create tasks by providing a title, description, and priority.
- **Read Tasks:** Retrieve all tasks or specific tasks.
- **Update Tasks:** Modify existing task details and status.
- **Delete Tasks:** Delete tasks when explicitly requested.
- **Task Status Management:** Track tasks using PENDING, IN_PROGRESS, and COMPLETED statuses.
- **Priority Management:** Organize tasks by LOW, MEDIUM, and HIGH priority.
- **Real-Time Chat Interface:** Communicate with the AI Agent through a responsive chat interface.
- **Database Integration:** Store and manage tasks using MySQL and Prisma ORM.

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- JavaScript
- Vite

### Backend
- Node.js
- Express.js
- JavaScript (ES Modules)
- LangChain.js
- LangGraph
- Groq AI

### Database
- MySQL
- Prisma ORM

## 📂 Project Structure

```text
AI-Task-Manager/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env
│
├── server/
│   ├── agent/
│   │   ├── task-agent.js
│   │   └── tools/
│   │       ├── createTask-tool.js
│   │       ├── readTask-tool.js
│   │       ├── updateTask-tool.js
│   │       └── deleteTask-tool.js
│   │
│   ├── config/
│   ├── prisma/
│   ├── index.js
│   ├── package.json
│   └── .env
│
└── README.md
```

*Note: The folder structure above is illustrative. Adjust it to match the actual project.*

## ⚙️ Prerequisites

Before running this project, make sure you have installed:

1. [Node.js](https://nodejs.org/) (LTS version recommended)
2. [Git](https://git-scm.com/)
3. [MySQL](https://dev.mysql.com/downloads/) (MySQL Server)
4. [Groq API Key](https://console.groq.com/keys)
5. A code editor such as [Visual Studio Code](https://code.visualstudio.com/)

## 📥 Installation & Setup

### Step 1: Clone the repository

```bash
git clone https://github.com/MdAffanAlam/AI-Task-Manager.git
```

Navigate to the project directory:

```bash
cd AI-Task-Manager
```

### Step 2: Install frontend dependencies

Open a terminal inside the client directory:

```bash
cd client
npm install
```

### Step 3: Install backend dependencies

Open another terminal from the project root:

```bash
cd server
npm install
```

## 🔐 Environment Variables

Create a `.env` file inside the server directory.

**server/.env**

```env
PORT=8000

DATABASE_URL="mysql://USERNAME:PASSWORD@localhost:3306/task_manager"

GROQ_API_KEY=your_groq_api_key
```

Replace:
- `USERNAME` with your MySQL username.
- `PASSWORD` with your MySQL password.
- `task_manager` with your database name.
- `your_groq_api_key` with your actual Groq API key.

If your Prisma configuration uses a different database connection setup, follow the configuration in the server source code.

For the frontend, create a `.env` file if your application uses an environment variable for the backend URL.

**client/.env**

```env
VITE_API_URL=http://localhost:8000
```

Never upload your actual `.env` files or API keys to GitHub.

## 🗄️ Database Configuration

### Step 1: Create a MySQL database

Open MySQL Workbench or your MySQL terminal and execute:

```sql
CREATE DATABASE task_manager;
```

### Step 2: Configure Prisma

Navigate to the server directory:

```bash
cd server
```

Generate the Prisma Client:

```bash
npx prisma generate
```

Apply your Prisma schema to the database:

```bash
npx prisma db push
```

**Note:** If the project uses committed Prisma migrations, use `npx prisma migrate deploy` instead of `db push` for deployment.

Make sure your database connection is configured correctly before running these commands.

## ▶️ Run the Project

You need two terminals to run the frontend and backend simultaneously.

### Terminal 1: Start the Backend

```bash
cd server
npm run dev
```

Backend server:

```text
http://localhost:8000
```

### Terminal 2: Start the Frontend

```bash
cd client
npm run dev
```

Frontend application:

```text
http://localhost:5173
```

Open the frontend URL in your browser to start using the application.

*If your package.json scripts use different commands, execute the corresponding scripts from that file.*

## 💬 How to Use

Once the application is running, you can interact with the AI Agent through the chat interface.

Here are some example prompts:

**1. Create a Task**

```text
Create a task titled "Learn React"
with description "Practice React hooks"
and priority HIGH.
```

**2. Read All Tasks**

```text
Show me all my tasks.
```

**3. Read a Specific Task**

```text
Show me the details of task 3.
```

**4. Update a Task**

```text
Update task 3 status to COMPLETED.
```

**5. Delete a Task**

```text
Delete task 3.
```

**6. Get Pending Tasks**

```text
Show me all pending tasks.
```

## 📌 Task Status

| Status | Description |
|---|---|
| PENDING | Task has not been started. |
| IN_PROGRESS | Task is currently being worked on. |
| COMPLETED | Task has been finished. |

## 🎯 Task Priority

| Priority | Description |
|---|---|
| LOW | Less important tasks. |
| MEDIUM | Normal priority tasks. |
| HIGH | Important tasks requiring attention. |

## 🔄 How It Works

1. The user sends a natural language message through the React chat interface.
2. The frontend sends the message to the Express backend.
3. The LangChain/LangGraph AI Agent processes the user's request.
4. The AI Agent selects the appropriate task-management tool.
5. The selected tool performs the required database operation using Prisma.
6. The result is returned to the AI Agent.
7. The backend sends the response to the frontend.
8. The frontend displays the response in the chat interface.

## 🔒 Security Notes

- Keep API keys and database credentials inside environment variables.
- Never commit `.env` files to GitHub.
- Validate user inputs before performing database operations.
- Restrict task operations to the authenticated user's data if authentication is enabled.

## 🐛 Troubleshooting

**1. Database Connection Error**

- Verify that MySQL Server is running.
- Check your database credentials.
- Ensure the database exists.
- Verify Prisma configuration.

**2. Groq API Error**

- Verify your Groq API key.
- Check your API usage and rate limits.
- Ensure the selected model is available to your account.

**3. CORS Error**

- Check that the backend allows requests from your frontend origin.
- Verify the frontend URL and backend port.

**4. Dependencies Error**

Run the following command in the relevant directory:

```bash
npm install
```

**5. Prisma Client Error**

```bash
npx prisma generate
```

## 👨‍💻 Author

**MD Affan Alam**

- GitHub: https://github.com/MdAffanAlam
- Portfolio: https://affandevfolio.netlify.app

## ⭐ Support

If you find this project useful, consider giving it a star ⭐ on GitHub!

Contributions, suggestions, and feedback are always welcome.

---

**Made with ❤️ using React, Node.js, LangChain, Groq AI, Prisma, and MySQL.**
