# ShopEZ E-Commerce Capstone Project Video Demo Script

This script outlines a **5-7 minute** demonstration video of the **ShopEZ** application, showcasing both customer and administrator features.

---

## Video Outline & Timings

```
| Section | Feature Area Tested | Timing | Target Screen / Component |
| :--- | :--- | :--- | :--- |
| **1** | Introduction & Project Brand | 0:00 - 0:45 | Home Landing Page / Hero Banner / Category Grid |
| **2** | Catalog Searching & Filters | 0:45 - 1:30 | Products Catalog / Live Search / Category Pills |
| **3** | Registration & Demo Login | 1:30 - 2:30 | Register / Login / Quick Demo Fill Buttons |
| **4** | Cart Basket Operations | 2:30 - 3:30 | Product Details Page / Quantity adjustment / Cart |
| **5** | Checkout (Transaction COD) | 3:30 - 4:15 | Checkout Shipping Form / Place Order Screen |
| **6** | Orders History Tracking | 4:15 - 5:00 | My Orders Page / Expandable product list details |
| **7** | Admin Panel & Metrics | 5:00 - 6:00 | Admin Dashboard / Revenue Statistics / Recent table |
| **8** | Catalog Editing & Fulfillment | 6:00 - 7:00 | Manage Products (Inline edit) / Manage Orders (Status update) |
```

---

## Detailed Scene-by-Scene Script

### Scene 1: Introduction & Landing Page (0:00 - 0:45)
* **Screen Actions**:
  * Open the browser at `http://localhost:3000`.
  * Scroll through the landing page, showing the hero banner, category pills, and top-rated product cards.
  * Hover over product cards to show the zoom transitions and "Buy" button micro-animations.
* **Audio Voiceover**:
  * *"Hello evaluators. Welcome to the project demonstration of ShopEZ, a premium e-commerce capstone application built using the modern MERN stack. We are currently on the home landing page. As you can see, the interface is highly polished, utilizing glassmorphic navigation headers, modern Outfit typography, and responsive grid layouts. The landing page highlights our key categories and showcases our top-rated catalog items seeded directly from the database."*

### Scene 2: Product Catalog & Searching (0:45 - 1:30)
* **Screen Actions**:
  * Click on the **Products** link in the navigation bar.
  * Inside the search bar, type `Wireless` to filter for headphones.
  * Click on the `Electronics` category pill, then `Accessories`.
  * Click **Clear Filters** to show all products again.
* **Audio Voiceover**:
  * *"Let's explore the products catalog page. Here, users can discover items using our instant search filter. As I type 'Wireless', the catalog updates immediately without reloading the page. We can also filter items using the category pills, allowing users to browse through electronics, accessories, or footwear easily."*

### Scene 3: Registration & Login (1:30 - 2:30)
* **Screen Actions**:
  * Click **Sign Up** in the navbar to open the registration form.
  * Click **Sign In** to navigate to the Login page.
  * Highlight the **Academic Review Demo Credentials** box.
  * Click **Test User** to auto-populate user credentials, then click **Sign In**.
* **Audio Voiceover**:
  * *"To purchase items, users must create a secure account. Our platform uses state-of-the-art JSON Web Tokens for authentication and encrypts passwords using bcrypt before saving them to MongoDB. For convenience during grading, we've included quick demo fill buttons. Clicking 'Test User' auto-populates our seeded credentials. Let's sign in."*

### Scene 4: Cart Operations (2:30 - 3:30)
* **Screen Actions**:
  * Click on the **Premium Wireless Headphones** product card.
  * Use the quantity selector to change the amount to `2`, then click **Add to Cart**.
  * Click the **Cart Icon** in the navigation bar.
  * Inside the cart, adjust quantity levels and point out the real-time subtotal updates.
* **Audio Voiceover**:
  * *"Now that we are authenticated, let's select a product. We are now on the Product Details page. Here, we can inspect product ratings, reviews, stock status, and adjust quantities. Let's add 2 headphones. The cart badge updates immediately. Opening our cart reveals our items, where we can modify quantities or remove items in real-time. Subtotals, GST tax, and total pricing are calculated instantly."*

### Scene 5: Checkout (3:30 - 4:15)
* **Screen Actions**:
  * Click **Proceed to Checkout**.
  * Enter a mock shipping address: `100 E-Commerce Dr, Suite 300, San Francisco, CA`.
  * Select the **Cash On Delivery** payment option, and click **Place Order**.
* **Audio Voiceover**:
  * *"Let's checkout. The shipping form collects delivery details and supports multiple payment methods. We'll select Cash on Delivery and place our order. The system processes the order, decrements stock levels in the database to prevent over-purchasing, clears the shopping cart, and displays a secure receipt."*

### Scene 6: Orders Tracking (4:15 - 5:00)
* **Screen Actions**:
  * Click **Track Order History** to open the user orders list.
  * Click the recent order card to expand the details.
* **Audio Voiceover**:
  * *"We are redirected to the Orders history page. Here, customers can review their purchase history and track active orders. Clicking an order card expands it to reveal items details, pricing, delivery addresses, and payment methods."*

### Scene 7: Admin Panel (5:00 - 6:00)
* **Screen Actions**:
  * Click **Sign Out** in the user dropdown.
  * Go to the Login page, click **Test Admin** to populate credentials, and click **Sign In**.
  * Explore the **Executive Dashboard** summary cards: revenue, orders, catalog items, and users.
* **Audio Voiceover**:
  * *"Let's sign out and log back in using our administrator account. The admin dashboard is secured by a double middleware layer that checks both user authentication and roles. The dashboard displays key business metrics: gross revenue, total checkouts, catalog items, and user accounts. It also lists recent transactions and provides shortcuts to management tools."*

### Scene 8: Administrative Management (6:00 - 7:00)
* **Screen Actions**:
  * Click **Manage Catalogs** to open the products list.
  * Click **Quick Edit** on a product card, adjust the price and stock levels, and save.
  * Go to **Manage Fulfillment Orders** in the sidebar, choose a pending order, and update the status dropdown to `Shipped`.
  * Highlight the project's completed status.
* **Audio Voiceover**:
  * *"Administrators have full control over the e-commerce catalog. We can delete products or modify pricing and stock levels directly on the list page. Additionally, the Order Management page allows admins to track and update order fulfillment statuses. That concludes our demonstration. ShopEZ provides a highly secure, scalable, and responsive e-commerce solution. Thank you."*
