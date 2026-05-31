const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const products = [
  {
    title: "Premium Wireless Headphones",
    description: "Experience absolute acoustic bliss with our noise-cancelling wireless over-ear headphones. Features 40-hour battery life, ergonomic memory foam cushions, and studio-grade sound stage.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60",
    category: "Electronics",
    stock: 25,
    rating: 4.8
  },
  {
    title: "Minimalist Leather Watch",
    description: "A sleek, contemporary timepiece with a genuine Italian leather strap, scratch-resistant sapphire crystal glass, and Japanese quartz movement. Water-resistant up to 50m.",
    price: 129.50,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=60",
    category: "Accessories",
    stock: 15,
    rating: 4.6
  },
  {
    title: "Ultra-Lightweight Running Shoes",
    description: "Engineered for maximum speed and cushioning. These athletic shoes feature breathable mesh construction, supportive responsive midsoles, and high-traction carbon rubber outsoles.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=60",
    category: "Footwear",
    stock: 30,
    rating: 4.7
  },
  {
    title: "Ergonomic Mechanical Keyboard",
    description: "Increase your typing comfort and speed. Hot-swappable tactile switches, full RGB backlighting, custom double-shot PBT keycaps, and a solid aluminum top plate.",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=60",
    category: "Electronics",
    stock: 12,
    rating: 4.9
  },
  {
    title: "Organic Cotton Hoodie",
    description: "Crafted from 100% organic heavy French terry cotton. Ultra-soft feel, relaxed drop-shoulder silhouette, and double-lined hood. Perfect for premium casual comfort.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format&fit=crop&q=60",
    category: "Clothing",
    stock: 50,
    rating: 4.4
  },
  {
    title: "Anodized Aluminum Water Bottle",
    description: "Eco-friendly, vacuum-insulated double-wall bottle that keeps drinks ice-cold for 24 hours or steaming hot for 12 hours. Leak-proof leak-lock lid design.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=60",
    category: "Accessories",
    stock: 40,
    rating: 4.5
  },
  {
    title: "Smart Fitness Watch Tracker",
    description: "Track your health indicators with style. Features continuous heart-rate monitoring, blood-oxygen measurement, sleep analytics, built-in GPS, and seamless phone notifications.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&auto=format&fit=crop&q=60",
    category: "Electronics",
    stock: 20,
    rating: 4.3
  },
  {
    title: "Leather Travel Duffel Bag",
    description: "Timeless weekend duffel bag crafted from premium full-grain leather. Solid brass zippers, spacious main cabin, and removable padded shoulder strap. Airplane carry-on approved.",
    price: 249.00,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=60",
    category: "Accessories",
    stock: 8,
    rating: 4.8
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shopez');
    console.log("Connected to database for seeding...");

    // Clear existing collections
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log("Cleared database collections.");

    // Create default test accounts
    const testUser = await User.create({
      username: "john_doe",
      email: "user@shopez.com",
      password: "user123",
      role: "user"
    });

    const testAdmin = await User.create({
      username: "admin_shopez",
      email: "admin@shopez.com",
      password: "admin123",
      role: "admin"
    });

    console.log("Seeded default test accounts:");
    console.log(`- User:  user@shopez.com  | password: user123`);
    console.log(`- Admin: admin@shopez.com | password: admin123`);

    // Create default products
    await Product.insertMany(products);
    console.log("Seeded e-commerce product catalog.");

    console.log("Database successfully seeded!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedDB();
