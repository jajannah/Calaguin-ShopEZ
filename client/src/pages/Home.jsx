import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Sparkles, Laptop, Footprints, Watch, Shirt } from 'lucide-react';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/products');
        // Sort by rating desc, grab first 4
        const products = res.data.data;
        const sorted = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
        setFeaturedProducts(sorted);
      } catch (err) {
        console.error('Error fetching featured products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const categories = [
    { name: 'Electronics', icon: <Laptop size={20} />, count: '3 Products', color: 'from-blue-500 to-indigo-600' },
    { name: 'Footwear', icon: <Footprints size={20} />, count: '1 Product', color: 'from-rose-500 to-orange-600' },
    { name: 'Accessories', icon: <Watch size={20} />, count: '3 Products', color: 'from-amber-500 to-yellow-600' },
    { name: 'Clothing', icon: <Shirt size={20} />, count: '1 Product', color: 'from-emerald-500 to-teal-600' }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-tr from-slate-900 via-slate-900 to-indigo-950 text-white rounded-b-[40px] shadow-2xl py-24 px-6 md:px-12 lg:px-24">
        {/* Subtle decorative mesh background glow */}
        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 h-[300px] w-[300px] rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-bold uppercase tracking-wider">
              <Sparkles size={12} className="animate-pulse" /> Staging Academic Showcase
            </span>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight font-sans tracking-tight">
              One-Stop Shop for{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent bg-size-200 animate-pulse">
                Online Purchases
              </span>
            </h1>
            
            <p className="text-base text-slate-300 max-w-xl mx-auto lg:mx-0 font-medium">
              Discover ShopEZ, a premium academic Capstone MERN e-commerce application. Experience secure login routes, real-time checkout, and interactive analytical dashboard statistics.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/products"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-7 py-4 rounded-2xl hover-glow transition-all"
              >
                Shop the Catalog <ArrowRight size={16} />
              </Link>
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-300 bg-slate-800/80 hover:bg-slate-800 hover:text-white px-7 py-4 rounded-2xl border border-slate-700/60 transition-all"
              >
                Sign In Demo Accounts
              </Link>
            </div>
          </div>

          {/* Featured Visual Component */}
          <div className="hidden lg:block relative justify-self-center animate-float">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-[50px] blur-[30px] opacity-25" />
            <div className="relative bg-slate-800/60 backdrop-blur-md rounded-[40px] border border-slate-700 p-8 w-[400px] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60"
                alt="Featured Hero product"
                className="rounded-3xl w-full aspect-square object-cover shadow-lg mb-6 border border-slate-700"
              />
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase">Hot Seller</span>
                  <h4 className="text-white font-extrabold text-lg mt-0.5">Wireless Studio Pro</h4>
                </div>
                <span className="text-white font-black text-xl">$199.99</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* 2. Shop by Category Grid */}
        <section className="space-y-8">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Shop by Category</h2>
            <p className="text-sm text-slate-400 font-medium">Browse through our curated collection of categories.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${cat.name}`}
                className="group relative bg-white border border-slate-100 hover:shadow-xl rounded-3xl p-6 transition-all duration-300 overflow-hidden flex items-center gap-4"
              >
                <div className={`p-4 bg-gradient-to-tr ${cat.color} text-white rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                  {cat.icon}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-bold mt-0.5">{cat.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Featured Products section */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left space-y-2">
              <h2 className="text-3xl font-black text-slate-800 tracking-tight">Top Rated Products</h2>
              <p className="text-sm text-slate-400 font-medium">Handpicked stellar products with supreme customer reviews.</p>
            </div>
            <Link
              to="/products"
              className="flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2.5 rounded-xl transition-all"
            >
              View Full Catalog <ArrowRight size={15} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((id) => (
                <div key={id} className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4 animate-pulse">
                  <div className="aspect-square bg-slate-100 rounded-xl" />
                  <div className="h-4 bg-slate-100 rounded w-2/3" />
                  <div className="h-4 bg-slate-100 rounded w-1/2" />
                  <div className="h-8 bg-slate-100 rounded w-full mt-4" />
                </div>
              ))}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-100">
              <p className="text-sm text-slate-400 font-medium">No products found. Please seed the database first!</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;
