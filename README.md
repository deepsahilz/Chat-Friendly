# chatFriendly

A simple real-time chat app with 1:1 messaging, group chats, typing indicators, and basic user auth.

> **NOTE :** This is an older project of mine. It runs and works ALMOST. If you're running it locally, just keep in mind that bugs exist.

## Screenshots

### Chat
![Chat screen](./screenshot1.png)

### Login
![Login screen](./screenshot2.png)

## Stack

- **Client:** React, Vite, Tailwind CSS, Axios, Socket.IO Client
- **Server:** Node.js, Express, Socket.IO, Mongoose, JWT, bcryptjs
- **Database:** MongoDB (local or Atlas)

## Project Structure

```text
chatFriendly-app/
├── client/          # React + Vite frontend (http://localhost:5173)
├── server/          # Express + Socket.IO backend (http://localhost:5000)
│   └── .env.example # Template for required environment variables
├── scripts/
│   └── dev.mjs      # Runs both client and server in one terminal
└── package.json     # Root scripts to run everything together
```

## Getting Started

1. **Install dependencies** (for both `server` and `client`):
   ```bash
   npm run install:all
   ```

2. **Set up environment variables:**
   Copy `server/.env.example` to `server/.env` and fill in your values:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
   JWT_SECRET=your_jwt_secret_here
   ```

3. **Run the app:**
   ```bash
   npm run dev
   ```
   This starts both the backend (`http://localhost:5000`) and the frontend (`http://localhost:5173`) in one go with prefixed logs (`[server]` and `[client]`). Hit `Ctrl+C` to stop both.

### Other useful scripts

- `npm start` — runs the server with `node` and the client with `vite preview`
- `npm run build` — builds the frontend for production

## Database Note

The app uses **MongoDB** via Mongoose (`User`, `Chat`, and `Message` models).

If `MONGO_URI` isn't configured or MongoDB isn't reachable, the server will still start and the app will show a status banner at the top of the page letting you know what's wrong instead of failing silently. You can also check `GET http://localhost:5000/api/health` directly.

## Known Quirks

- It's an older build, so expect a few small bugs and rough UI spots here and there.
- Backend URL (`http://localhost:5000`) and CORS origin (`http://localhost:5173`) are hardcoded for local development.
- `client/src/prev/` still contains some old leftover components that aren't used anymore.
- No automated tests yet.
