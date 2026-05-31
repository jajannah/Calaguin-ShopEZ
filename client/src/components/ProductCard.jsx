import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { Star, ShoppingCart, Check, XCircle } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAddToCart = async (e) => {
    e.preventDefault(); // Prevent navigating to product details when clicking add to cart button
    setLoading(true);
    setErrorMsg('');
    
    const result = await addToCart(product._id, 1);
    
    setLoading(false);
    if (result.success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } else {
      setErrorMsg(result.error);
      setTimeout(() => setErrorMsg(''), 3000);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const floorRating = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= floorRating) {
        stars.push(<Star key={i} size={14} className="fill-amber-400 text-amber-400" />);
      } else {
        stars.push(<Star key={i} size={14} className="text-slate-300" />);
      }
    }
    return stars;
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full relative">
      {/* Stock warning ribbon */}
      {product.stock === 0 ? (
        <span className="absolute top-3 left-3 z-10 text-[10px] font-bold uppercase tracking-wider bg-rose-500 text-white px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
          <XCircle size={10} /> Out of Stock
        </span>
      ) : product.stock <= 5 ? (
        <span className="absolute top-3 left-3 z-10 text-[10px] font-bold uppercase tracking-wider bg-amber-500 text-white px-2.5 py-1 rounded-full shadow-md">
          Only {product.stock} Left!
        </span>
      ) : null}

      {/* Product Image Link */}
      <Link to={`/products/${product._id}`} className="block overflow-hidden bg-slate-100 relative aspect-square">
        <img
          src={product.image}
          alt={product.title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>

      {/* Card Info */}
      <div className="p-5 flex flex-col flex-grow">
        <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2.5 py-1 rounded-md self-start mb-3.5">
          {product.category}
        </span>
        
        <Link to={`/products/${product._id}`} className="hover:text-indigo-600 transition-colors">
          <h3 className="text-base font-bold text-slate-800 line-clamp-1 mb-1 font-sans">
            {product.title}
          </h3>
        </Link>

        {/* Rating Row */}
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex">{renderStars(product.rating || 4.5)}</div>
          <span className="text-xs text-slate-400 font-semibold">
            ({product.rating || 4.5})
          </span>
        </div>

        <p className="text-xs text-slate-400 line-clamp-2 mb-5">
          {product.description}
        </p>

        {/* Action Row */}
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-lg font-black text-slate-900 font-sans">
            ${product.price.toFixed(2)}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || loading}
            className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              added
                ? 'bg-emerald-600 text-white'
                : product.stock === 0
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/10'
            }`}
          >
            {loading ? (
              <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : added ? (
              <>
                <Check size={14} /> Added
              </>
            ) : (
              <>
                <ShoppingCart size={14} /> Buy
              </>
            )}
          </button>
        </div>

        {errorMsg && (
          <div className="absolute bottom-2 left-0 right-0 mx-4 text-center bg-rose-50 border border-rose-100 rounded-lg py-1 px-2">
            <span className="text-[10px] font-bold text-rose-600 leading-none">{errorMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
