# ShopEZ E-Commerce REST API Documentation

This document describes all REST API endpoints provided by the **ShopEZ** Express backend.

---

## Base URL
* **Development**: `http://localhost:5000`
* **API Prefix**: `/api`

---

## 1. Authentication Endpoints (`/api/auth`)

### Register User
* **Method**: `POST`
* **Route**: `/register`
* **Access**: Public
* **Request Body**:
  ```json
  {
    "username": "john_doe",
    "email": "user@shopez.com",
    "password": "user123"
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "603d2e389e1a8b1a8c08d5b1",
      "username": "john_doe",
      "email": "user@shopez.com",
      "role": "user",
      "token": "eyJhbGciOiJIUzI1NiIsIn..."
    }
  }
  ```

### Login User
* **Method**: `POST`
* **Route**: `/login`
* **Access**: Public
* **Request Body**:
  ```json
  {
    "email": "user@shopez.com",
    "password": "user123"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "603d2e389e1a8b1a8c08d5b1",
      "username": "john_doe",
      "email": "user@shopez.com",
      "role": "user",
      "token": "eyJhbGciOiJIUzI1NiIsIn..."
    }
  }
  ```

### Fetch User Profile
* **Method**: `GET`
* **Route**: `/profile`
* **Access**: Private (Requires `Authorization: Bearer <JWT_TOKEN>`)
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "603d2e389e1a8b1a8c08d5b1",
      "username": "john_doe",
      "email": "user@shopez.com",
      "role": "user"
    }
  }
  ```

---

## 2. Product Catalog Endpoints (`/api/products`)

### Fetch All Products
* **Method**: `GET`
* **Route**: `/`
* **Access**: Public
* **Query Parameters**:
  * `category` (Optional) - Filter by category tag (e.g. `Electronics`)
  * `search` (Optional) - Match keywords against product titles
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "count": 1,
    "data": [
      {
        "_id": "603d2e5b9e1a8b1a8c08d5c4",
        "title": "Premium Wireless Headphones",
        "description": "Ergonomicover-ear headphones with premium audio...",
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        "category": "Electronics",
        "price": 199.99,
        "stock": 25,
        "rating": 4.8
      }
    ]
  }
  ```

### Add Product (Admin Only)
* **Method**: `POST`
* **Route**: `/`
* **Access**: Private/Admin (Requires Admin JWT Token)
* **Request Body**:
  ```json
  {
    "title": "Sleek Water Bottle",
    "description": "Eco-friendly insulated aluminum bottle.",
    "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8",
    "category": "Accessories",
    "price": 34.99,
    "stock": 40,
    "rating": 4.5
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "603d2e7a9e1a8b1a8c08d5d9",
      "title": "Sleek Water Bottle",
      "description": "Eco-friendly insulated aluminum bottle.",
      "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8",
      "category": "Accessories",
      "price": 34.99,
      "stock": 40,
      "rating": 4.5
    }
  }
  ```

---

## 3. Cart Endpoints (`/api/cart`)

### Get Cart Items
* **Method**: `GET`
* **Route**: `/`
* **Access**: Private (Requires Customer JWT Token)
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "count": 1,
    "data": [
      {
        "_id": "603d2e9e9e1a8b1a8c08d5e1",
        "userId": "603d2e389e1a8b1a8c08d5b1",
        "productId": {
          "_id": "603d2e5b9e1a8b1a8c08d5c4",
          "title": "Premium Wireless Headphones",
          "price": 199.99,
          "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
          "stock": 25
        },
        "quantity": 2
      }
    ]
  }
  ```

### Add to Cart
* **Method**: `POST`
* **Route**: `/`
* **Access**: Private (Requires Customer JWT Token)
* **Request Body**:
  ```json
  {
    "productId": "603d2e5b9e1a8b1a8c08d5c4",
    "quantity": 1
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "Item added to cart",
    "data": [...]
  }
  ```

---

## 4. Order Endpoints (`/api/orders`)

### Create Order (Checkout)
* **Method**: `POST`
* **Route**: `/`
* **Access**: Private (Requires Customer JWT Token)
* **Request Body**:
  ```json
  {
    "products": [
      {
        "productId": "603d2e5b9e1a8b1a8c08d5c4",
        "quantity": 2,
        "price": 199.99
      }
    ],
    "shippingAddress": "123 Academic Way, CS Dept, Metropolitan",
    "paymentMethod": "COD"
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "Order placed successfully",
    "data": {
      "_id": "603d2ebe9e1a8b1a8c08d5f3",
      "userId": "603d2e389e1a8b1a8c08d5b1",
      "products": [...],
      "totalAmount": 399.98,
      "shippingAddress": "123 Academic Way, CS Dept, Metropolitan",
      "paymentMethod": "COD",
      "orderStatus": "Pending",
      "orderDate": "2026-05-30T12:00:00.000Z"
    }
  }
  ```

### Update Order Status (Admin Only)
* **Method**: `PUT`
* **Route**: `/:id/status`
* **Access**: Private/Admin
* **Request Body**:
  ```json
  {
    "status": "Shipped"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Order status updated to Shipped",
    "data": {
      "_id": "603d2ebe9e1a8b1a8c08d5f3",
      "orderStatus": "Shipped"
    }
  }
  ```

---

## 5. Admin Panel Endpoints (`/api/admin`)

### Get Dashboard Statistics
* **Method**: `GET`
* **Route**: `/dashboard`
* **Access**: Private/Admin
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "totalProducts": 8,
      "totalOrders": 14,
      "totalUsers": 22,
      "totalRevenue": 2490.50,
      "recentOrders": [...]
    }
  }
  ```
