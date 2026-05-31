# ShopEZ E-Commerce Deployment Guide

This guide details the step-by-step procedure to deploy the **ShopEZ** application on **MongoDB Atlas** (Database), **Vercel** (Frontend client), and **Render** (Backend API server) for free-tier hosting.

---

## Part 1: Database Setup on MongoDB Atlas

MongoDB Atlas hosts your remote cloud database.

1. **Sign Up / Login**: Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and log in.
2. **Create a Shared Cluster**: Choose the free **M0 Sandbox** tier in your preferred region.
3. **Database User Security Credentials**:
   * Go to **Database Access** -> **Add New Database User**.
   * Choose Password Authentication. Let's create an admin account (e.g. `shopez_admin`). Keep track of the password.
   * Under User Privileges, select **Read and write to any database**.
4. **Configure Network Whitelist Access**:
   * Go to **Network Access** -> **Add IP Address**.
   * Click **Allow Access from Anywhere** (`0.0.0.0/0`) to allow Render and local dev endpoints to connect safely.
5. **Get Connection String**:
   * Go to the **Clusters** dashboard and click **Connect**.
   * Select **Connect your application (Drivers)**.
   * Copy the connection string (looks like: `mongodb+srv://shopez_admin:<password>@cluster0.abc.mongodb.net/?retryWrites=true&w=majority`).
   * Replace `<password>` with your database user password, and add `/shopez` before the query parameter to set the database name.

---

## Part 2: Backend API Server Deployment on Render

Render hosts Express backend apps.

1. **Sign Up / Log In**: Visit [Render.com](https://render.com) and log in using your GitHub/GitLab profile.
2. **Create a New Web Service**:
   * Click **New +** -> **Web Service**.
   * Connect your GitHub repository containing the ShopEZ code.
3. **Configure Environment Variables**:
   * Set the root directory of your project: `server` (or leave empty if it is a standalone repository).
   * **Build Command**: `npm install`
   * **Start Command**: `npm start`
4. **Specify Environment Variables**:
   * Go to the **Environment** tab and add:
     * `PORT` = `10000` (Render defaults to this, but good to define)
     * `MONGO_URI` = *[Your Atlas connection string copied in Part 1]*
     * `JWT_SECRET` = *[A strong custom secret string]*
     * `NODE_ENV` = `production`
5. **Deploy**: Render will automatically build the server. Copy the public URL generated (e.g. `https://shopez-api.onrender.com`).

---

## Part 3: Frontend Client SPA Deployment on Vercel

Vercel hosts React applications built with Vite.

1. **Sign Up / Log In**: Visit [Vercel.com](https://vercel.com) and log in using GitHub.
2. **Import Project**:
   * Click **Add New** -> **Project**.
   * Select the repository containing the ShopEZ code.
3. **Configure Build Settings**:
   * Set **Framework Preset**: `Vite` (Vercel automatically detects this).
   * Set **Root Directory**: `client`.
   * Under **Build and Development Settings**, confirm:
     * **Build Command**: `npm run build`
     * **Output Directory**: `dist`
     * **Install Command**: `npm install`
4. **Vite Reverse Proxy Redirection Configuration**:
   * Since Vite's reverse proxy in `vite.config.js` only works in development, we need to handle API routing in production.
   * Edit `client/src/context/AuthContext.jsx` or configure Axios to use your production Render URL.
   * Open `client/src/context/AuthContext.jsx` and replace:
     ```javascript
     export const api = axios.create({
       baseURL: 'https://shopez-api.onrender.com/api', // Render URL
     });
     ```
5. **Handling React Router Page Refreshes**:
   * To prevent "404 Not Found" errors when refreshing pages in React Router DOM, create a `vercel.json` file in the `client/` folder:
     ```json
     {
       "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
     }
     ```
6. **Deploy**: Click **Deploy**. Vercel will build the frontend assets and provide a public URL (e.g. `https://shopez-shop.vercel.app`).
