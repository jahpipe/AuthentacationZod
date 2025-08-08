# Secure Node.js Backend with RBAC, Zod Validation & AI Chatbot

This is a **TypeScript + Express** backend project designed with real-world authentication, role-based access control (RBAC), input validation using **Zod**, and an AI chatbot powered by the **OpenRouter API**.

---

## 🚀 Features

- ✅ Role-based access: `admin` & `user`
- 🔐 JWT Authentication: access + refresh tokens
- 🍪 HTTP-only cookies for refresh token
- 🧾 Zod validation for all input (login, register, chatbot)
- 🤖 AI chatbot using OpenRouter (supports models like `gpt-3.5-turbo`)
- 🧱 Clean, maintainable folder structure for scalability

---

## 📁 Folder Structure

```
src/
├── ai/              # Chatbot controller using OpenRouter
├── config/
│   └── jwt.ts       # JWT-related secret/config management
├── controller/      # Handles request logic (auth, chatbot, etc.)
├── database/        # MongoDB connection setup
├── middleware/      # Auth, RBAC, error handling
├── models/          # Mongoose models (User, etc.)
├── routes/          # API route handlers
├── schema/          # Zod schemas for validation
├── services/        # Token issuance, session logic
├── utils/           # Helper functions (e.g., error formatter)
└── index.ts         # App entry point
```

---

## 🔐 JWT Auth Flow

- **Access Token**  
  Short-lived, sent in headers (used for protected routes)

- **Refresh Token**  
  Long-lived, stored in **HTTP-only cookies**

- **Session Handling**  
  When the access token expires, the client uses the refresh token to get a new one.

---

## 📨 Chatbot Flow

- Users send messages to the chatbot endpoint.
- Zod validates the input.
- The request is forwarded to OpenRouter API using your `OPENAI_API_KEY`.
- The model (e.g. `gpt-3.5-turbo`) responds and the reply is sent back to the client.

---

## ⚙️ Environment Variables (`.env`)

```env
PORT=5000
MONGO_URL=mongodb://localhost:27017/your-db-name
ACCESS_TOKEN_SECRET=your-access-secret
REFRESH_TOKEN_SECRET=your-refresh-secret
ACCESS_EXPIRE=15m
REFRESH_EXPIRE=7d
OPENAI_API_KEY=your-openrouter-api-key
SESSION_SECRET=your-session-secret
```

---

## 🧾 Input Validation (Zod)

Zod schemas validate:
- User registration
- User login
- Chatbot prompt input

Example (`schema/userSchema.ts`):

```ts
export const RegisterSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
  role: z.enum(['user', 'admin']),
});
```

---

## 🔐 RBAC Middleware

Example usage:

```ts
router.get("/admin", verifyAccessToken, checkRole("admin"), adminController);
```

---

## 🧠 Technologies Used

- Node.js
- Express
- TypeScript
- MongoDB + Mongoose
- Zod
- JWT
- Cookie-parser
- Axios (for OpenRouter)
- Dotenv

---

## 📦 Setup

```bash
git init
npm install
```

Create `.env` and paste your secrets.

Then run:

```bash
npm run dev
```
