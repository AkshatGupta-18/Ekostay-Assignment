# Ekostay – Full-Stack Assignment

A full-stack web application developed as part of the Ekostay assignment. The application allows users to submit accommodation enquiries and provides a secure admin dashboard to view submitted enquiries.

## Tech Stack

**Frontend**
- React 19
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- HTTP-only cookies
- bcryptjs

## Repository

[Ekostay Assignment – GitHub](https://github.com/AkshatGupta-18/Ekostay-Assignment)

## Project Structure

```text
Ekostay-Assignment/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Prerequisites

Ensure the following are installed:

- Node.js (20.19 or later)
- npm

The application uses MongoDB Atlas. Database connection details are provided separately for evaluation.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/AkshatGupta-18/Ekostay-Assignment.git
cd Ekostay-Assignment
```

### 2. Backend Setup

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory with the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
```

Configure the environment variables using the database connection details and JWT secret provided separately.

### 3. Start the Backend

From the `server` directory, run:

```bash
npm run dev
```

The backend server will run at:

`http://localhost:5000`

### 4. Frontend Setup

Open a new terminal at the project root and navigate to the client directory:

```bash
cd client
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

## Admin Login

The admin account has already been created. No additional registration or account creation is required.

After starting both the backend and frontend servers, open the following URL in your browser:

**Admin Login:** `http://localhost:5173/admin/login`

Log in using the admin credentials provided separately.

Upon successful authentication, you will be redirected to the admin dashboard, where you can view submitted accommodation enquiries.

## Application Features

### Public Interface
- Submit accommodation enquiries through the enquiry form.
- Store submitted enquiry details in MongoDB Atlas.

### Admin Dashboard
- Secure admin authentication.
- View submitted accommodation enquiries.
- Protected admin routes.
- Session persistence through HTTP-only authentication cookies.

## Authentication and Security

- Admin passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Authentication tokens are stored in HTTP-only cookies.
- Backend middleware verifies authentication before granting access to protected routes.
- Unauthenticated requests to protected endpoints receive an HTTP 401 Unauthorized response.

## Important Notes

- Ensure the backend is running before accessing the frontend.
- The backend connects to MongoDB Atlas using the `MONGO_URI` environment variable.
- The frontend communicates with the backend at `http://localhost:5000/api`.
- The admin login page is available at `http://localhost:5173/admin/login`.
- The `server/.env` file is excluded from version control and must be configured locally.
- Database connection details, JWT secret, and admin login credentials are shared separately for evaluation.

## Available Scripts

### Client (`client/`)

| Command | Description |
|---|---|
| `npm run dev` | Start the frontend development server |
| `npm run build` | Build the frontend |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

### Server (`server/`)

| Command | Description |
|---|---|
| `npm run dev` | Start the backend using Nodemon |
| `npm start` | Start the backend using Node.js |
| `npm run create-admin` | Execute the admin creation script (not required for evaluation) |

---

**Developed as part of the Ekostay Full-Stack Development Assignment.**