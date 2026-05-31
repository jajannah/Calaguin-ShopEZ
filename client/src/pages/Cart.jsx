import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, Trash2, ArrowRight, ArrowLeft, RefreshCw, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const { cartItems, loading, cartTotal, updateQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleQtyChange = async (cartId, currentQty, increment, stock) => {
    const newQty = increment ? currentQty + 1 : currentQty - 1;
    if (newQty < 1) return;
    if (newQty > stock) return;

    await updateQuantity(cartId, newQty);
  };

  const handleCheckoutRedirect = () => {
    navigate('/checkout');
  };

  if (loading && cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-xs text-slate-500 font-semibold animate-pulse">Loading Cart Items...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center md:text-left space-y-2">
        <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-2">
          <ShoppingCart size={30} className="text-indigo-600" /> Shopping Cart
        </h1>
        <p className="text-sm text-slate-400 font-medium">Review your items before proceeding to checkout.</p>
      </div>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Items Table Panel */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              const product = item.productId;
              if (!product) return null;

              return (
                <div
                  key={item._id}
                  className="bg-white border border-slate-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
                >
                  {/* Thumbnail Image */}
                  <div className="h-20 w-20 bg-slate-50 border border-slate-100 rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-1.5">
                    <img src={product.image} alt={product.title} className="object-contain h-full w-full" />
                  </div>

                  {/* Title & Category Column */}
                  <div className="text-center sm:text-left flex-grow space-y-1">
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">
                      {product.category}
                    </span>
                    <Link to={`/products/${product._id}`} className="hover:text-indigo-600 transition-colors block">
                      <h3 className="text-sm font-bold text-slate-800 line-clamp-1">{product.title}</h3>
                    </Link>
                    <span className="text-xs font-bold text-slate-400 block sm:inline">
                      Price: ${product.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Incrementor */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleQtyChange(item._id, item.quantity, false, product.stock)}
                      disabled={item.quantity <= 1}
                      className="h-8 w-8 text-xs font-extrabold text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center disabled:opacity-50"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-xs font-extrabold text-slate-700">{item.quantity}</span>
                    <button
                      onClick={() => handleQtyChange(item._id, item.quantity, true, product.stock)}
                      disabled={item.quantity >= product.stock}
                      className="h-8 w-8 text-xs font-extrabold text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center disabled:opacity-50"
                    >
                      +
                    </button>
                  </div>

                  {/* Price aggregation */}
                  <div className="text-center sm:text-right shrink-0">
                    <span className="text-sm font-black text-slate-900 block">
                      ${(product.price * item.quantity).toFixed(2)}
                    </span>
                    {product.stock <= 5 && (
                      <span className="text-[9px] font-bold text-amber-500">Only {product.stock} left</span>
                    )}
                  </div>

                  {/* Remove Anchor */}
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="p-2 text-slate-300 hover:text-rose-600 transition-colors shrink-0 sm:self-center"
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Checkout Summary panel */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="text-lg font-black text-slate-800 tracking-tight pb-4 border-b border-slate-100">
              Order Summary
            </h3>
            
            <div className="space-y-4 text-xs font-semibold text-slate-500">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-slate-700 font-bold">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping fee</span>
                <span className="text-emerald-600 font-bold">FREE Delivery</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (GST 18%)</span>
                <span className="text-slate-700 font-bold">${(cartTotal * 0.18).toFixed(2)}</span>
              </div>
              <div className="border-t border-slate-100 pt-4 flex justify-between text-sm font-black text-slate-900">
                <span>Total Amount</span>
                <span>${(cartTotal + cartTotal * 0.18).toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckoutRedirect}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-4 rounded-xl hover-glow transition-all shadow-md focus:outline-none"
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>

            <Link
              to="/products"
              className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 py-2 border border-slate-200/60 rounded-xl transition-all"
            >
              <ArrowLeft size={12} /> Continue Shopping
            </Link>
          </div>
        </div>
      ) : (
        /* Empty Cart State Visual */
        <div className="bg-white rounded-3xl p-16 text-center border border-slate-100 space-y-5 max-w-lg mx-auto shadow-sm">
          <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto border border-indigo-100/50">
            <ShoppingBag size={20} />
          </div>
          <h3 className="text-lg font-black text-slate-800 leading-none">Your Cart is Empty</h3>
          <p className="text-xs text-slate-400 font-medium max-w-[280px] mx-auto leading-relaxed">
            Looks like you haven't added any products to your basket yet. Go explore the catalog to find items!
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-3 rounded-xl transition-all hover-glow"
          >
            Explore Catalog Products
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
