import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RefreshCw, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-800 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="p-3 bg-slate-800 text-indigo-400 rounded-2xl">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="text-white font-bold text-base">Free Staging Delivery</h4>
              <p className="text-xs text-slate-500 mt-0.5">Complimentary express shipping on orders over $50.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="p-3 bg-slate-800 text-indigo-400 rounded-2xl">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-white font-bold text-base">100% Secure Checkout</h4>
              <p className="text-xs text-slate-500 mt-0.5">State-of-the-art secure transactions & credentials safety.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="p-3 bg-slate-800 text-indigo-400 rounded-2xl">
              <RefreshCw size={24} />
            </div>
            <div>
              <h4 className="text-white font-bold text-base">30-Day Capstone Returns</h4>
              <p className="text-xs text-slate-500 mt-0.5">Zero hassle returns and full refund policy guarantee.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-black text-white">
              ShopEZ
            </Link>
            <p className="text-sm text-slate-500">
              A premium, full-stack MERN e-commerce application serving as an academic Capstone project demonstrating advanced system architecture, secure JWT routing, and robust MVC database operations.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Explore</h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Home Page</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Catalog Products</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">User Sign In</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition-colors">User Sign Up</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-indigo-400 shrink-0" />
                <span className="truncate">support@shopez.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-indigo-400 shrink-0" />
                <span>+1 (555) 019-9000</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-indigo-400 mt-0.5 shrink-0" />
                <span>100 E-Commerce Dr, Suite 300, San Francisco, CA</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-5">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Stay Updated</h4>
            <p className="text-sm text-slate-500">Subscribe to receive special sales notifications, custom discount coupons, and hot items notifications.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-600"
              />
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all shadow-lg hover:shadow-indigo-600/20">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 font-medium">
          <p>© {new Date().getFullYear()} ShopEZ Inc. All academic and submission rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
