import React, { useEffect, useState } from 'react';
import { api } from '../context/AuthContext';
import { ClipboardList, Calendar, MapPin, BadgePercent, ChevronDown, ChevronUp, PackageOpen, HelpCircle } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const fetchMyOrders = async () => {
    try {
      const res = await api.get('/orders/myorders');
      setOrders(res.data.data);
    } catch (err) {
      console.error('Error fetching user orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleExpandOrder = (id) => {
    if (expandedOrderId === id) {
      setExpandedOrderId(null);
    } else {
      setExpandedOrderId(id);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-50 text-amber-600 border-amber-200/50';
      case 'Processing':
        return 'bg-blue-50 text-blue-600 border-blue-200/50';
      case 'Shipped':
        return 'bg-purple-50 text-purple-600 border-purple-200/50';
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-600 border-emerald-200/50';
      case 'Cancelled':
        return 'bg-rose-50 text-rose-600 border-rose-200/50';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200/50';
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-xs text-slate-500 font-semibold animate-pulse">Loading Orders History...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center md:text-left space-y-2">
        <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-2">
          <ClipboardList size={30} className="text-indigo-600" /> My Orders History
        </h1>
        <p className="text-sm text-slate-400 font-medium">Review, track, and inspect details of all past orders.</p>
      </div>

      {orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order) => {
            const isExpanded = expandedOrderId === order._id;
            const formattedDate = new Date(order.orderDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={order._id}
                className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
              >
                {/* Visible Card Summary Header */}
                <div
                  onClick={() => toggleExpandOrder(order._id)}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                      Order Identifier
                    </span>
                    <h3 className="text-sm font-black text-slate-800 leading-none">#{order._id}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium pt-1">
                      <Calendar size={13} /> {formattedDate}
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-6 self-stretch sm:self-auto justify-between border-t sm:border-t-0 border-slate-50 pt-3 sm:pt-0">
                    <div className="space-y-0.5 text-left sm:text-right">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Total Amount</span>
                      <span className="text-base font-black text-slate-900">${order.totalAmount.toFixed(2)}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus}
                      </span>
                      {isExpanded ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
                    </div>
                  </div>
                </div>

                {/* Expandable Order Details Drawer */}
                {isExpanded && (
                  <div className="px-5 pb-6 sm:px-6 border-t border-slate-50 bg-slate-50/40 p-5 space-y-6">
                    {/* Products Grid */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider pl-0.5">Purchased Products</h4>
                      <div className="bg-white border border-slate-100 rounded-2xl divide-y divide-slate-100 overflow-hidden">
                        {order.products.map((item, idx) => {
                          const product = item.productId;
                          return (
                            <div key={idx} className="p-4 flex items-center gap-4">
                              <div className="h-12 w-12 bg-slate-50 border rounded-lg overflow-hidden shrink-0 flex items-center justify-center p-1">
                                <img
                                  src={product?.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'}
                                  alt={product?.title || 'Catalog item'}
                                  className="object-contain h-full w-full"
                                />
                              </div>
                              <div className="flex-grow min-w-0">
                                <h5 className="text-xs font-bold text-slate-800 truncate">
                                  {product?.title || 'Deleted Product Catalog'}
                                </h5>
                                <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase mt-1 inline-block">
                                  {product?.category || 'General'}
                                </span>
                              </div>
                              <div className="text-right shrink-0">
                                <span className="text-xs font-black text-slate-800 block">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </span>
                                <span className="text-[10px] font-semibold text-slate-400 block leading-none pt-0.5">
                                  {item.quantity} × ${item.price.toFixed(2)}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Shipping info */}
                      <div className="bg-white border border-slate-100 rounded-2xl p-4 space-y-2">
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <MapPin size={13} className="text-indigo-600" /> Delivery Address
                        </h4>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed">
                          {order.shippingAddress}
                        </p>
                      </div>

                      {/* Payment info */}
                      <div className="bg-white border border-slate-100 rounded-2xl p-4 space-y-2.5">
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <BadgePercent size={13} className="text-indigo-600" /> Payment & Invoicing
                        </h4>
                        <div className="space-y-1.5 text-xs font-semibold text-slate-500">
                          <div className="flex justify-between">
                            <span>Method chosen:</span>
                            <span className="text-slate-800 font-bold">{order.paymentMethod}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Fulfillment code:</span>
                            <span className="text-slate-800 font-bold">SHP-EZ-{order._id.substring(18).toUpperCase()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty History State Visual */
        <div className="bg-white rounded-3xl p-16 text-center border border-slate-100 space-y-5 max-w-lg mx-auto shadow-sm">
          <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto border border-indigo-100/50">
            <PackageOpen size={20} />
          </div>
          <h3 className="text-lg font-black text-slate-800 leading-none">No Orders Found</h3>
          <p className="text-xs text-slate-400 font-medium max-w-[280px] mx-auto leading-relaxed">
            You haven't placed any orders on ShopEZ yet. Start purchasing items from our catalog!
          </p>
          <a
            href="/products"
            className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-3 rounded-xl transition-all hover-glow"
          >
            Start Shopping Catalog
          </a>
        </div>
      )}
    </div>
  );
};

export default Orders;
