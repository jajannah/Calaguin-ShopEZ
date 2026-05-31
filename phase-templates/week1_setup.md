# Week 1: Project Setup and Configuration Report

## 1. Objective
The primary objective of Week 1 is to establish the core project structure, initialize separate development environments for the React frontend and Express backend, configure essential package dependencies, and set up the Tailwind CSS layout compiler.

## 2. Tasks Completed
* **Directory Initialization**: Created separate directories for the `client` and `server` applications to ensure clean concerns separation.
* **Backend Configurations**:
  * Initialized `server/package.json` with dependencies for Express, Mongoose, JWT, CORS, Dotenv, and bcryptjs.
  * Created `server/.env` to configure local server port (`5000`), JWT secret key, and MongoDB connection URI.
* **Frontend Configurations**:
  * Initialized `client/package.json` using Vite + React.
  * Installed Tailwind CSS, PostCSS, and Autoprefixer dependencies.
  * Configured `client/tailwind.config.js` to scan React source components.
  * Setup reverse proxy settings in `client/vite.config.js` to forward `/api` requests to port `5000` during development.
  * Configured `client/index.html` to integrate Google Fonts (Inter/Outfit).

## 3. Output
* The backend package manager is fully configured and ready for REST API routing.
* The React single-page frontend environment compiles cleanly and is styled with custom Tailwind themes.
* Reverse proxy routing avoids CORS issues during local development.

## 4. Screenshots Placeholder
> [!NOTE]
> * **Placeholder 1**: Screenshot of directory structure showing decoupled `client/` and `server/` folders in your IDE.
> * **Placeholder 2**: Screenshot of terminal console displaying a successful `npm run dev` compilation of the client.

## 5. Conclusion
All environment configurations and initialization milestones for Week 1 compiled successfully. The frontend and backend foundations are established, setting up database development in Week 2.
