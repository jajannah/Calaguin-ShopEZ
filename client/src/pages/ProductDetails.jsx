import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { Star, ShoppingCart, Check, ArrowLeft, RefreshCw, Layers, ShieldAlert, Sparkles } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [adding, setAdding] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data.data);
      } catch (err) {
        console.error('Error loading product details:', err);
        setErrorMsg('Error loading product details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    setAdding(true);
    setErrorMsg('');

    const result = await addToCart(product._id, quantity);

    setAdding(false);
    if (result.success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } else {
      setErrorMsg(result.error);
      setTimeout(() => setErrorMsg(''), 4000);
    }
  };

  const handleIncrement = () => {
    if (product && quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const floorRating = Math.floor(rating || 4.5);
    for (let i = 1; i <= 5; i++) {
      if (i <= floorRating) {
        stars.push(<Star key={i} size={16} className="fill-amber-400 text-amber-400" />);
      } else {
        stars.push(<Star key={i} size={16} className="text-slate-300" />);
      }
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-xs text-slate-500 font-semibold animate-pulse">Loading Product Details...</p>
        </div>
      </div>
    );
  }

  if (errorMsg && !product) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 text-center bg-white border border-slate-100 rounded-3xl shadow-sm space-y-4">
        <ShieldAlert size={40} className="text-rose-500 mx-auto" />
        <h3 className="text-lg font-bold text-slate-800">Oops! Product Not Found</h3>
        <p className="text-xs text-slate-400 font-semibold leading-relaxed">
          The requested product ID might be invalid or deleted from catalog data.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all"
        >
          <ArrowLeft size={12} /> Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Navigation breadcrumb */}
      <div className="flex">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 bg-white border border-slate-200/60 rounded-xl px-4 py-2 transition-all shadow-sm"
        >
          <ArrowLeft size={12} /> Back to Catalog
        </Link>
      </div>

      <div className="bg-white border border-slate-100 rounded-[32px] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative overflow-hidden">
        {/* Decorative corner visuals */}
        <div className="absolute top-0 right-0 h-40 w-40 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* 1. Product Image Frame */}
        <div className="overflow-hidden bg-slate-50 rounded-3xl aspect-square border border-slate-100 flex items-center justify-center p-4">
          <img
            src={product.image}
            alt={product.title}
            className="rounded-2xl object-contain max-h-[480px] w-full hover:scale-102 transition-transform duration-500"
          />
        </div>

        {/* 2. Details Column */}
        <div className="space-y-6">
          <div className="space-y-3">
            {/* Category tag and stock indicator */}
            <div className="flex flex-wrap gap-2.5 items-center">
              <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3.5 py-1 rounded-md self-start border border-indigo-100/50">
                {product.category}
              </span>
              
              {product.stock > 0 ? (
                <span className="text-[10px] font-bold text-emerald-600 uppercase bg-emerald-50 border border-emerald-100/40 px-2.5 py-1 rounded-md">
                  In Stock ({product.stock} units)
                </span>
              ) : (
                <span className="text-[10px] font-bold text-rose-600 uppercase bg-rose-50 border border-rose-100/40 px-2.5 py-1 rounded-md">
                  Out of Stock
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight leading-tight">
              {product.title}
            </h1>

            {/* Ratings row */}
            <div className="flex items-center gap-2">
              <div className="flex">{renderStars(product.rating || 4.5)}</div>
              <span className="text-xs text-slate-400 font-bold">
                ({product.rating || 4.5} Customer rating)
              </span>
            </div>
          </div>

          <p className="text-sm text-slate-500 leading-relaxed font-sans border-t border-b border-slate-100 py-6">
            {product.description}
          </p>

          {/* Pricing Row */}
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">${product.price.toFixed(2)}</span>
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider pl-1">VAT Included</span>
          </div>

          {product.stock > 0 && (
            <div className="space-y-6 pt-2">
              {/* Quantity Incrementor */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quantity:</span>
                <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl p-1">
                  <button
                    onClick={handleDecrement}
                    disabled={quantity <= 1}
                    className="h-8 w-8 text-xs font-extrabold text-slate-500 hover:text-slate-800 bg-white hover:bg-slate-100 border border-slate-200/40 rounded-lg flex items-center justify-center focus:outline-none disabled:opacity-50"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-extrabold text-slate-700">{quantity}</span>
                  <button
                    onClick={handleIncrement}
                    disabled={quantity >= product.stock}
                    className="h-8 w-8 text-xs font-extrabold text-slate-500 hover:text-slate-800 bg-white hover:bg-slate-100 border border-slate-200/40 rounded-lg flex items-center justify-center focus:outline-none disabled:opacity-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Trigger Button */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  disabled={adding}
                  className={`flex-grow flex items-center justify-center gap-2 font-bold py-4 px-6 rounded-2xl transition-all shadow-md focus:outline-none ${
                    added
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white hover-glow shadow-indigo-600/10'
                  }`}
                >
                  {adding ? (
                    <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : added ? (
                    <>
                      <Check size={18} /> Added to Shopping Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={18} /> Add to Cart Basket
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3 rounded-xl text-xs font-bold leading-normal mt-4">
              {errorMsg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
