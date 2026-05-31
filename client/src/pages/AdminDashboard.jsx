import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../context/AuthContext';
import {
  TrendingUp,
  Package,
  Layers,
  Users,
  Settings,
  PlusCircle,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const res = await api.get('/admin/dashboard');
      setStats(res.data.data);
    } catch (err) {
      console.error('Error fetching admin dashboard statistics:', err);
    } finally {
      setLoading(false);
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
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600"></div>
          <p className="mt-4 text-xs text-slate-500 font-semibold animate-pulse">Loading Admin Analytical Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* 1. Header with Admin Role Validation Stamp */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 h-40 w-40 bg-purple-500/10 rounded-full blur-2xl" />
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold uppercase tracking-wider">
            <ShieldCheck size={11} /> Admin Panel Authorized
          </span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight font-sans">
            ShopEZ Executive Dashboard
          </h1>
          <p className="text-xs text-slate-400 font-semibold">
            Track business aggregates, sales volumes, and registered customer rosters.
          </p>
        </div>

        {/* Shortcuts pills */}
        <div className="flex flex-wrap gap-2 pt-2 sm:pt-0">
          <Link
            to="/admin/products/add"
            className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md"
          >
            <PlusCircle size={14} /> Add Catalog Product
          </Link>
          <Link
            to="/admin/products"
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition-all"
          >
            <Settings size={14} /> Manage Catalogs
          </Link>
        </div>
      </div>

      {/* 2. Analytical Aggregate Cards */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Revenue */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100">
              <TrendingUp size={22} />
            </div>
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Gross Revenue</span>
              <h3 className="text-2xl font-black text-slate-800 leading-none mt-1">${stats.totalRevenue.toFixed(2)}</h3>
              <span className="text-[9px] font-bold text-emerald-600 pt-0.5 block">Excluding Cancelled</span>
            </div>
          </div>

          {/* Orders count */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-100">
              <ShoppingBag size={22} />
            </div>
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Total Checkouts</span>
              <h3 className="text-2xl font-black text-slate-800 leading-none mt-1">{stats.totalOrders}</h3>
              <Link to="/admin/orders" className="text-[9px] font-bold text-indigo-600 hover:underline pt-0.5 block flex items-center gap-0.5">
                Inspect order statuses <ArrowRight size={8} />
              </Link>
            </div>
          </div>

          {/* Products count */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl border border-purple-100">
              <Layers size={22} />
            </div>
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Catalog Items</span>
              <h3 className="text-2xl font-black text-slate-800 leading-none mt-1">{stats.totalProducts}</h3>
              <Link to="/admin/products" className="text-[9px] font-bold text-purple-600 hover:underline pt-0.5 block flex items-center gap-0.5">
                Update stock levels <ArrowRight size={8} />
              </Link>
            </div>
          </div>

          {/* Users count */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl border border-amber-100">
              <Users size={22} />
            </div>
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Roster Accounts</span>
              <h3 className="text-2xl font-black text-slate-800 leading-none mt-1">{stats.totalUsers}</h3>
              <span className="text-[9px] font-bold text-slate-400 pt-0.5 block">Role: User Only</span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Recent Transactions and Quick links grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders List Panel */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <h3 className="text-lg font-black text-slate-800 tracking-tight">Recent Checkouts</h3>
            <Link to="/admin/orders" className="text-xs font-bold text-purple-600 hover:underline flex items-center gap-0.5">
              View all orders <ArrowRight size={12} />
            </Link>
          </div>

          {stats && stats.recentOrders.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {stats.recentOrders.map((order) => (
                <div key={order._id} className="py-4 first:pt-0 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-800">#{order._id.substring(16).toUpperCase()}</h4>
                    <span className="text-[10px] text-slate-400 block leading-none">
                      by <span className="font-semibold">{order.userId?.username || 'Guest user'}</span>
                    </span>
                  </div>
                  
                  <div className="text-right shrink-0 space-y-1 flex flex-col items-end">
                    <span className="text-xs font-black text-slate-800 block">${order.totalAmount.toFixed(2)}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold border inline-block ${getStatusColor(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 font-semibold text-center py-6">No recent checkouts found.</p>
          )}
        </div>

        {/* Executive Management Shortcuts Sidebar Panel */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="text-lg font-black text-slate-800 tracking-tight pb-4 border-b border-slate-100">
            Fulfillment Anchors
          </h3>

          <div className="flex flex-col gap-3">
            <Link
              to="/admin/products"
              className="flex items-center justify-between p-4 bg-slate-50 hover:bg-indigo-50/50 border border-slate-200/60 hover:border-indigo-200 rounded-2xl transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-100 text-indigo-600 rounded-xl">
                  <Package size={16} />
                </div>
                <div>
                  <span className="text-xs font-black text-slate-800 block">Modify Catalog</span>
                  <span className="text-[9px] text-slate-400 font-semibold leading-none block">In-line edit & stock checks</span>
                </div>
              </div>
              <ArrowRight size={14} className="text-slate-400" />
            </Link>

            <Link
              to="/admin/orders"
              className="flex items-center justify-between p-4 bg-slate-50 hover:bg-purple-50/50 border border-slate-200/60 hover:border-purple-200 rounded-2xl transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-purple-100 text-purple-600 rounded-xl">
                  <ShoppingBag size={16} />
                </div>
                <div>
                  <span className="text-xs font-black text-slate-800 block">Manage Fulfilment</span>
                  <span className="text-[9px] text-slate-400 font-semibold leading-none block">Change status & tracking</span>
                </div>
              </div>
              <ArrowRight size={14} className="text-slate-400" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
