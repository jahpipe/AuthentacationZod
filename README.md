# 🧠 AI Auth Practice API (Zod + OpenRouter)

A practice backend project using **Node.js**, **Express**, **Zod**, and **OpenRouter** to explore:
- Zod-based input validation
- Token-based authentication structure (WIP)
- Simple OpenRouter AI chat integration

---

## 🔧 Features

- Express API for sending messages to an LLM
- Zod validation for structured and safe request bodies
- OpenRouter API integration (e.g., DeepSeek, GPT models)
- Designed for practice and experimentation with AI and auth

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/ai-auth-practice.git
cd ai-auth-practice
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file

```env
PORT=5000
MONGO_URL=mongodb://localhost:27017/AIAUTHDB
ACCESS_TOKEN_SECRET=YourAccessSecret
REFRESH_TOKEN_SECRET=YourRefreshSecret
ACCESS_EXPIRE=15m
REFRESH_EXPIRE=7d
OPENAI_API_KEY=sk-or-xxxxxxxxxxxxxxxxxxxxxxxx
SESSION_SECRET=yourSessionSecret
```

> You can get your OpenRouter API key at [https://openrouter.ai](https://openrouter.ai)

---

## 📡 API Usage

### POST `/api/ask`

Send a message to the AI model and receive a response.

#### Request Body

```json
{
  "message": "What is Zod used for?"
}
```

#### Response

```json
{
  "reply": "Zod is a TypeScript-first schema declaration and validation library."
}
```

---

## 📄 Example Controller: `openaiController.ts`

```ts
const response = await axios.post(
  "https://openrouter.ai/api/v1/chat/completions",
  {
    model: "deepseek-chat",
    messages: [{ role: "user", content: message }],
  },
  {
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost:5000",
      "X-Title": "AI Auth Practice",
    },
  }
);
```

---

## 📂 Folder Structure

```
src/
├── ai/
│   └── openaiController.ts  # AI interaction logic
├── routes/
│   └── aiRoutes.ts          # Defines /api/ask endpoint
├── index.ts                 # Express app entry point
```

---

## 🛠 Built With

- [Express.js](https://expressjs.com/)
- [Zod](https://zod.dev/)
- [Axios](https://axios-http.com/)
- [OpenRouter](https://openrouter.ai/)
- [TypeScript](https://www.typescriptlang.org/)

---

## 🧪 Notes

- Authentication is in progress. This project is meant to practice combining AI services with backend patterns.
- Make sure your model name is valid. You can list available models using:
```bash
curl https://openrouter.ai/api/v1/models
```

---

## 📃 License

MIT © 2025 Your Name
