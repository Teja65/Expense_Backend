# Expense Tracker

Full-stack Expense Tracker application with a React/Vite frontend and an Express/MongoDB backend. Authentication is handled with Firebase on the frontend and Firebase Admin plus JWT cookies on the backend.

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Redux Toolkit
- React Query
- Firebase Authentication
- Recharts
- Tailwind CSS

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- Firebase Admin
- JWT
- HTTP-only cookies
- CORS, Helmet, Morgan


## Project Requirements

- Node.js 18 or newer
- npm
- MongoDB database
- Firebase project
- Firebase Authentication enabled
- Firebase Email/Password provider enabled
- Firebase Google provider enabled, if Google login is used
- Firebase Admin service account credentials for the backend

## Backend Setup

Install backend dependencies:

```bash
cd Backend
npm install
```

Create a `.env` file in `Backend`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

For multiple frontend origins, use:

```env
CLIENT_URLS=http://localhost:5173,https://your-vercel-app.vercel.app
```

Configure Firebase Admin in one of these ways:

```env
FIREBASE_SERVICE_ACCOUNT={"type":"service_account","project_id":"..."}
```

Or:

```env
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_PRIVATE_KEY=your_private_key
```

For local development, you can also keep `serviceAccountKey.json` inside the `Backend` folder. Do not commit this file.

Start the backend:

```bash
npm run dev
```

The backend normally runs at:

```text
http://localhost:5000
```

## Frontend Setup

Install frontend dependencies:

```bash
cd Frontend
npm install
```

Create a `.env` file in `Frontend`:

```env
VITE_API_URL=http://localhost:5000

VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

`VITE_API_URL` should be the backend base URL without `/api`. The app adds `/api` automatically.

Start the frontend:

```bash
npm run dev
```

The Vite dev server normally runs at:

```text
http://localhost:5173
```

## Running Locally

Open two terminals.

Terminal 1:

```bash
cd Backend
npm run dev
```

Terminal 2:

```bash
cd Frontend
npm run dev
```

Visit:

```text
http://localhost:5173
```

## Available Scripts

### Backend

```bash
npm run dev
```

Starts the backend with Nodemon.

```bash
npm start
```

Starts the backend with Node.

### Frontend

```bash
npm run dev
```

Starts the Vite development server.

```bash
npm run build
```

Runs TypeScript checks and creates the production build in `dist`.

```bash
npm run preview
```

Serves the production build locally for testing.

```bash
npm run lint
```

Runs ESLint checks.

### Frontend on Vercel

Set these environment variables in Vercel:

```env
VITE_API_URL=https://your-backend-url.com
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

The frontend includes `Frontend/vercel.json` for client-side routing:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

In Firebase Authentication authorized domains, add the frontend domain:

```text
your-vercel-app.vercel.app
```

### Backend Deployment

Set these backend environment variables on your backend hosting platform:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=https://your-vercel-app.vercel.app
```
Also add Firebase Admin credentials using `FIREBASE_SERVICE_ACCOUNT` or the separate Firebase variables. -->

