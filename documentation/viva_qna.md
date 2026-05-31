# ShopEZ E-Commerce Viva Voce Q&A Preparation Handbook

This handbook contains 30+ highly likely Viva Voce (oral examination) questions and answers for the **ShopEZ** Capstone project.

---

## Part 1: Architecture & Structural Decisions

### Q1: Why did you choose the MERN Stack instead of a traditional LAMP stack or Django?
* **Answer**: The MERN stack (MongoDB, Express, React, Node) offers several modern development benefits:
  1. **Single Language Development**: JavaScript is used across both the frontend and backend, making context switching easier.
  2. **High-Performance Routing**: Node's non-blocking, event-driven I/O model handles high numbers of concurrent requests quickly.
  3. **Vibrant UI/UX**: React's virtual DOM delivers smooth, responsive single-page interactions, outperforming Django or LAMP-rendered multi-page templates.

### Q2: Explain the MVC design pattern used in the Express backend.
* **Answer**: The MVC (Model-View-Controller) design pattern separates responsibilities cleanly:
  * **Model**: Defined in `models/` (using Mongoose schemas), enforcing schema structure and database validation rules.
  * **Controller**: Declared in `controllers/`, containing the core business logic, querying the database, and returning JSON payloads.
  * **Router**: Declared in `routes/`, mapping URL routes directly to specific controller methods.
  * *Note: The React SPA frontend acts as the View layer.*

### Q3: Why did you select MongoDB (NoSQL) instead of MySQL (SQL)?
* **Answer**: E-commerce catalog data is highly dynamic, often featuring varying product specifications. 
  1. MongoDB's flexible, document-oriented structure stores catalog data in JSON-like documents without requiring rigid schema migrations.
  2. It handles varying nested schemas—such as different product size/color options—efficiently.
  3. MongoDB provides fast document lookup speeds by eliminating complex database joins.

### Q4: What is a Decoupled Single Page Application (SPA)? What are its advantages?
* **Answer**: A decoupled SPA separates the frontend code (React assets compiled with Vite) from the backend API.
  * The frontend client fetches and posts raw data to the backend via REST endpoints.
  * **Advantages**:
    1. Lower server load (the client handles rendering).
    2. Fast page transitions (assets are loaded once).
    3. Seamless multi-platform integration (the same backend API can power mobile or third-party client apps).

---

## Part 2: Security & Authentication

### Q5: How does JWT Authentication work in ShopEZ?
* **Answer**: ShopEZ uses stateless JSON Web Token authentication:
  1. **Credentials verification**: The client POSTs user credentials to `/api/auth/login`.
  2. **Token generation**: The server validates the credentials and signs a JWT containing the user's ID using a secure `JWT_SECRET`.
  3. **Persistence**: The token is returned to the client and stored in `LocalStorage`.
  4. **Authorization headers**: The client attaches `Authorization: Bearer <TOKEN>` to subsequent secure Axios calls.
  5. **Middleware check**: The server's `authMiddleware` interceptor extracts, decodes, and verifies the token, attaching user details to `req.user`.

### Q6: What is bcrypt and how is it used in ShopEZ?
* **Answer**: Bcrypt is a secure, one-way password hashing algorithm that implements salting. In ShopEZ:
  * We use Mongoose's pre-save middleware (`userSchema.pre('save')`) to hash passwords before storing them in MongoDB.
  * This ensures that clear-text passwords are never stored in the database, protecting user credentials in the event of a database compromise.

### Q7: How do you secure administrative endpoints?
* **Answer**: We secure administrative routes using two layers of middleware:
  1. `protect`: Validates the JWT token and fetches user data, appending it to `req.user`.
  2. `admin`: Runs immediately after `protect` and checks if `req.user.role === 'admin'`. If the check fails, it returns `403 Forbidden`.

---

## Part 3: State Management & Database Operations

### Q8: What is React's Context API and why did you use it instead of Redux?
* **Answer**: The Context API provides a built-in way to share state globally across React components. 
  * We used `AuthContext` and `CartContext` to manage global user state and shopping cart lists.
  * **Why not Redux?** For a capstone-scale application, Redux introduces unnecessary boilerplate. The Context API provides clean, native state management without bloated dependencies.

### Q9: How do you handle stock levels when an order is placed?
* **Answer**: Our order processing logic in `orderController.js` handles inventory management transactionally:
  1. Loop through all checkout items.
  2. Verify if the database stock level is sufficient (`product.stock >= quantity`).
  3. Deduct the ordered quantity from the product's database record (`product.stock -= quantity`).
  4. Save the updated product record and clear the user's cart collection.

---

## Part 4: Testing & Deployment

### Q10: How did you test and verify your API endpoints?
* **Answer**: We used integration scripts that act as automated HTTP clients to test all key REST paths:
  1. Registering test accounts.
  2. Requesting JWT tokens.
  3. Querying catalogs.
  4. Testing administrative route blocks by simulating incorrect token permissions.

### Q11: Explain how you deployed the application.
* **Answer**: The system is hosted across three platforms:
  * **Database**: MongoDB Atlas hosting our remote database cluster.
  * **Backend**: Render.com hosting the Node/Express server and connecting to MongoDB Atlas via environment variables.
  * **Frontend**: Vercel compiling the React Vite build and serving the static assets.
