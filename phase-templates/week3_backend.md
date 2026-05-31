# Week 3: Backend Development Report

## 1. Objective
The primary objective of Week 3 is to implement the logical API controllers, configure authentication and authorization middleware gates, mount Express routers, and set up a global exception handler in the main server file.

## 2. Tasks Completed
* **Security Middlewares**:
  * Created `authMiddleware.js` to extract, decode, and verify JWT token signatures.
  * Created `adminMiddleware.js` to restrict administrative paths to users with the `admin` role.
* **Controller Implementation**:
  * Built `authController.js` (registration, login, profile updates).
  * Built `productController.js` (product searching, category filtering, admin CRUD).
  * Built `cartController.js` (shopping cart item additions, quantity changes, and removals).
  * Built `orderController.js` (checkout transactions, stock synchronization, and tracking updates).
  * Built `adminController.js` (dashboard sales aggregates and user management).
* **API Routing**: Connected all controller logic to express routes.
* **Server Entrypoint**: Created `server/server.js` to initialize database connections, mount CORS/JSON parsers, route API paths, and handle global exceptions cleanly.

## 3. Output
* Production-ready REST API engine.
* Decoupled controller layer separating routing from business logic.
* Secure endpoints protected by stateless JWT authentication gates.
* Transactional checkout safety that decrements stock levels automatically.

## 4. Screenshots Placeholder
> [!NOTE]
> * **Placeholder 1**: Screenshot of server console displaying a successful connection: `Server running on port 5000` and `MongoDB Connected`.
> * **Placeholder 2**: Screenshot of an API client testing login credentials and receiving a signed JWT token.

## 5. Conclusion
The REST API engine compiles cleanly and handles all data operations reliably. The backend layer is fully prepared for React client integration in Week 4.
