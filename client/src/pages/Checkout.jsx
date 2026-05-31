import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { api } from '../context/AuthContext';
import { ClipboardCheck, MapPin, CreditCard, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  // If cart is empty, redirect back to cart page (unless order has just succeeded!)
  useEffect(() => {
    if (cartItems.length === 0 && !orderSuccess) {
      navigate('/cart');
    }
  }, [cartItems, navigate, orderSuccess]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!shippingAddress) {
      setErrorMsg('Please specify a shipping delivery address.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      // Structure the products array as expected by the Order schema
      const products = cartItems.map((item) => ({
        productId: item.productId._id,
        quantity: item.quantity,
        price: item.productId.price,
      }));

      const res = await api.post('/orders', {
        products,
        shippingAddress,
        paymentMethod,
      });

      if (res.data.success) {
        setPlacedOrder(res.data.data);
        setOrderSuccess(true);
        clearCart(); // Clear the context state locally
      }
    } catch (err) {
      console.error('Order creation error:', err);
      setErrorMsg(err.response?.data?.message || 'Error processing order.');
    } finally {
      setLoading(false);
    }
  };

  if (orderSuccess && placedOrder) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 sm:p-10 text-center bg-white border border-slate-100 rounded-[32px] shadow-xl space-y-6 animate-in zoom-in duration-300">
        <CheckCircle2 size={54} className="text-emerald-500 mx-auto animate-bounce" />
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Order Placed Successfully!</h2>
          <p className="text-xs text-slate-400 font-semibold">
            Thank you for purchasing! Your order hash is below.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-left space-y-2 text-xs font-semibold text-slate-500">
          <div className="flex justify-between">
            <span>Order ID:</span>
            <span className="text-slate-800 font-bold">{placedOrder._id}</span>
          </div>
          <div className="flex justify-between">
            <span>Status:</span>
            <span className="text-indigo-600 font-extrabold uppercase">{placedOrder.orderStatus}</span>
          </div>
          <div className="flex justify-between">
            <span>Total amount:</span>
            <span className="text-slate-800 font-bold">${placedOrder.totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Payment method:</span>
            <span className="text-slate-800 font-bold">{placedOrder.paymentMethod}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <Link
            to="/orders"
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl hover-glow transition-all"
          >
            Track Order History
          </Link>
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 py-2"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center md:text-left space-y-2">
        <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-2">
          <ClipboardCheck size={30} className="text-indigo-600" /> Checkout Order
        </h1>
        <p className="text-sm text-slate-400 font-medium">Input shipping address and choose your payment method.</p>
      </div>

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs font-semibold max-w-3xl">
          <AlertCircle className="shrink-0 text-rose-500" size={16} />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Form Details Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping address Box */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
              <MapPin size={18} className="text-indigo-600" /> Shipping Delivery Address
            </h3>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Address Details</label>
              <textarea
                rows="4"
                required
                placeholder="Enter complete shipping details (House No., Street name, City, Zipcode, State)"
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl p-4 text-sm text-slate-800 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Payment method selector Box */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
              <CreditCard size={18} className="text-indigo-600" /> Payment Information
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Cash On Delivery */}
              <label
                className={`border rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-all ${
                  paymentMethod === 'COD'
                    ? 'border-indigo-600 bg-indigo-50/40 text-indigo-700'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                  className="sr-only"
                />
                <span className="text-xs font-black">Cash On Delivery</span>
                <span className="text-[10px] font-bold text-slate-400">Pay on receipt</span>
              </label>

              {/* Card Gate */}
              <label
                className={`border rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-all ${
                  paymentMethod === 'Card'
                    ? 'border-indigo-600 bg-indigo-50/40 text-indigo-700'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="Card"
                  checked={paymentMethod === 'Card'}
                  onChange={() => setPaymentMethod('Card')}
                  className="sr-only"
                />
                <span className="text-xs font-black">Credit / Debit Card</span>
                <span className="text-[10px] font-bold text-slate-400">Visa / MasterCard</span>
              </label>

              {/* UPI */}
              <label
                className={`border rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-all ${
                  paymentMethod === 'UPI'
                    ? 'border-indigo-600 bg-indigo-50/40 text-indigo-700'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="UPI"
                  checked={paymentMethod === 'UPI'}
                  onChange={() => setPaymentMethod('UPI')}
                  className="sr-only"
                />
                <span className="text-xs font-black">UPI Gateway</span>
                <span className="text-[10px] font-bold text-slate-400">Instant QR scan</span>
              </label>
            </div>
          </div>
        </div>

        {/* Cart items list preview column */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="text-lg font-black text-slate-800 tracking-tight pb-4 border-b border-slate-100">
            Checkout Basket
          </h3>

          <div className="space-y-4 divide-y divide-slate-100 max-h-60 overflow-y-auto pr-1">
            {cartItems.map((item) => {
              const product = item.productId;
              if (!product) return null;
              return (
                <div key={item._id} className="flex gap-4 pt-4 first:pt-0">
                  <div className="h-12 w-12 bg-slate-50 border rounded-lg overflow-hidden shrink-0 flex items-center justify-center p-1">
                    <img src={product.image} alt={product.title} className="object-contain h-full w-full" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="text-xs font-bold text-slate-700 truncate">{product.title}</h4>
                    <span className="text-[10px] font-semibold text-slate-400">
                      Qty: {item.quantity} × ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <span className="text-xs font-black text-slate-800 self-center">
                    ${(product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-3.5 text-xs font-semibold text-slate-500">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-slate-800 font-bold">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (GST 18%)</span>
              <span className="text-slate-800 font-bold">${(cartTotal * 0.18).toFixed(2)}</span>
            </div>
            <div className="border-t border-slate-100 pt-4 flex justify-between text-sm font-black text-slate-900">
              <span>Total Amount</span>
              <span>${(cartTotal + cartTotal * 0.18).toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold py-3.5 px-4 rounded-xl hover-glow transition-all shadow-md focus:outline-none"
          >
            {loading ? (
              <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>Place Order via {paymentMethod}</>
            )}
          </button>

          <Link
            to="/cart"
            className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 py-1"
          >
            <ArrowLeft size={12} /> Return to Cart Basket
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
