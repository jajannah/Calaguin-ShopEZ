# Week 4: Frontend Development Report

## 1. Objective
The primary objective of Week 4 is to build the React single-page frontend. This involves implementing global state providers using the Context API, configuring the router, building responsive navigation components, and designing pages for both customers and administrators.

## 2. Tasks Completed
* **Global State Management**:
  * Created `AuthContext.jsx` to persist JWT tokens in LocalStorage and inject authorization headers into Axios calls.
  * Created `CartContext.jsx` to manage shopping cart state and sync items with the database.
* **Component Framework**:
  * Built sticky glassmorphic navigation (`Navbar.jsx`) with mobile hamburger menus and interactive dropdowns.
  * Built styled product listing blocks (`ProductCard.jsx`) with hover scale zoom and purchase buttons.
  * Created search filters (`SearchBar.jsx`) and route guards (`ProtectedRoute.jsx`).
* **View Layers Pages**:
  * Designed public pages: `Home.jsx`, `Products.jsx` (with debounced search), and `ProductDetails.jsx`.
  * Designed secure customer pages: `Cart.jsx`, `Checkout.jsx` (with payment selection), `Orders.jsx`, and `Profile.jsx`.
  * Designed administrative pages: `AdminDashboard.jsx`, `ManageProducts.jsx`, `ManageOrders.jsx`, and `AddProduct.jsx`.

## 3. Output
* A highly responsive React frontend styled with modern Tailwind CSS themes.
* Clear visual states for both regular customers and administrators.
* Smooth, reactive page transitions and cart interactions.

## 4. Screenshots Placeholder
> [!NOTE]
> * **Placeholder 1**: Screenshot of the responsive home landing page showing hero banners and featured products.
> * **Placeholder 2**: Screenshot of the administrative dashboard panel showing sales aggregates, orders count, and recent activity.

## 5. Conclusion
The frontend UI compiles cleanly and integrates seamlessly with the backend REST API. The complete e-commerce application is fully functional and ready for final testing in Week 5.
