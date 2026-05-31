import React, { useEffect, useState } from 'react';
import { api } from '../context/AuthContext';
import { ClipboardList, Trash2, Calendar, AlertCircle, RefreshCw } from 'lucide-react';

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  useEffect(() => {
    fetchGlobalOrders();
  }, []);

  const fetchGlobalOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get('/orders'); // Admin route gets all orders
      setOrders(res.data.data);
    } catch (err) {
      console.error('Error fetching admin global orders:', err);
      setErrorMsg('Failed to load global orders.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await api.put(`/orders/${orderId}/status`, { status: newStatus });
      if (res.data.success) {
        setOrders(
          orders.map((o) => (o._id === orderId ? { ...o, orderStatus: newStatus } : o))
        );
      }
    } catch (err) {
      console.error('Status updating error:', err);
      setErrorMsg(err.response?.data?.message || 'Error updating order status.');
      setTimeout(() => setErrorMsg(''), 4000);
    }
  };

  const handleDelete = async (orderId) => {
    if (!window.confirm('Are you sure you want to delete this order?')) {
      return;
    }
    try {
      await api.delete(`/orders/${orderId}`);
      setOrders(orders.filter((o) => o._id !== orderId));
    } catch (err) {
      console.error('Order deletion error:', err);
      setErrorMsg(err.response?.data?.message || 'Error deleting order.');
      setTimeout(() => setErrorMsg(''), 4000);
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
          <p className="mt-4 text-xs text-slate-500 font-semibold animate-pulse">Loading Global Transactions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-2 leading-none">
          <ClipboardList size={28} className="text-indigo-600" /> Manage Fulfillment Orders
        </h1>
        <p className="text-sm text-slate-400 font-medium">Verify customer purchases and dispatch order statuses.</p>
      </div>

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs font-semibold">
          <AlertCircle className="shrink-0 text-rose-500" size={16} />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="pb-3.5 pl-2">Order Hash ID</th>
                <th className="pb-3.5">Customer details</th>
                <th className="pb-3.5">Placed Date</th>
                <th className="pb-3.5">Total Revenue</th>
                <th className="pb-3.5">Update Status</th>
                <th className="pb-3.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-semibold text-slate-600">
              {orders.map((order) => {
                const formattedDate = new Date(order.orderDate).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <tr key={order._id} className="hover:bg-slate-50/40 transition-colors">
                    {/* Order ID */}
                    <td className="py-4 pl-2 font-mono font-bold text-slate-800">
                      #{order._id.substring(16).toUpperCase()}
                    </td>

                    {/* Customer email details */}
                    <td className="py-4">
                      <div className="space-y-0.5">
                        <span className="font-extrabold text-slate-800 block">
                          {order.userId?.username || 'Guest Customer'}
                        </span>
                        <span className="text-[10px] text-slate-400 block font-medium">
                          {order.userId?.email || 'unregistered@email.com'}
                        </span>
                      </div>
                    </td>

                    {/* Placed Date */}
                    <td className="py-4 text-slate-400 flex items-center gap-1.5 pt-6 sm:pt-4">
                      <Calendar size={13} /> {formattedDate}
                    </td>

                    {/* Total Revenue */}
                    <td className="py-4 font-sans font-extrabold text-slate-800">
                      ${order.totalAmount.toFixed(2)}
                    </td>

                    {/* Status updater */}
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold border shrink-0 ${getStatusColor(order.orderStatus)}`}>
                          {order.orderStatus}
                        </span>
                        <select
                          value={order.orderStatus}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          className="bg-slate-50 border border-slate-200/80 rounded-lg py-1 px-1.5 text-[10px] focus:outline-none focus:border-indigo-500 font-sans cursor-pointer"
                        >
                          {statuses.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-4 text-center">
                      <button
                        onClick={() => handleDelete(order._id)}
                        className="p-1.5 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg border border-rose-200/50"
                        title="Delete Order Record"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageOrders;
