# Week 2: Database Development Report

## 1. Objective
The primary objective of Week 2 is to set up a secure connection to the MongoDB database using Mongoose ODM, design schemas for users, products, carts, and orders, and write a database seed script to initialize test data.

## 2. Tasks Completed
* **Mongoose Connection**: Created `server/config/db.js` to manage secure MongoDB database connections.
* **Schema Implementations**:
  * Designed `User.js` model with unique constraints, email formatting rules, and a pre-save hook for bcrypt password encryption.
  * Designed `Product.js` model to store title, description, category, price, stock, and rating.
  * Designed `Cart.js` model using ref relations to link Users and Products.
  * Designed `Order.js` model to store shipping details, payment methods, transaction amounts, and order statuses.
  * Created `Admin.js` model to manage administrator roles.
* **Database Seeding**: Created `server/seed.js` to clear collections and seed mock products and default user/admin credentials for testing.

## 3. Output
* Secure connections to local or remote MongoDB clusters.
* Decoupled models with strong data validation rules.
* Populated test data containing 8 high-quality products and default user/admin test accounts.

## 4. Screenshots Placeholder
> [!NOTE]
> * **Placeholder 1**: Screenshot of database models folder in your IDE showing all Mongoose schema files.
> * **Placeholder 2**: Screenshot of terminal console displaying a successful `node seed.js` execution seeding user and product records.

## 5. Conclusion
All database models and seeding scripts compiled successfully. The persistence layer is fully prepared for API endpoint routing in Week 3.
