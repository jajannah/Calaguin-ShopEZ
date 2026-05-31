import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../context/AuthContext';
import { Package, Trash2, Edit, PlusCircle, AlertCircle, Save, X, Search } from 'lucide-react';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Editing state variables for inline editing feature!
  const [editingId, setEditingId] = useState(null);
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');
  const [savingInline, setSavingInline] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/products');
      setProducts(res.data.data);
    } catch (err) {
      console.error('Error fetching admin products list:', err);
      setErrorMsg('Failed to load products list.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you absolutely sure you want to delete this product?')) {
      return;
    }
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      console.error('Deletion error:', err);
      setErrorMsg(err.response?.data?.message || 'Error deleting product.');
    }
  };

  const handleStartInlineEdit = (product) => {
    setEditingId(product._id);
    setEditPrice(product.price);
    setEditStock(product.stock);
  };

  const handleSaveInline = async (product) => {
    setSavingInline(true);
    setErrorMsg('');
    try {
      const res = await api.put(`/products/${product._id}`, {
        price: Number(editPrice),
        stock: Number(editStock),
      });

      if (res.data.success) {
        setProducts(
          products.map((p) =>
            p._id === product._id ? { ...p, price: Number(editPrice), stock: Number(editStock) } : p
          )
        );
        setEditingId(null);
      }
    } catch (err) {
      console.error('Inline editing save error:', err);
      setErrorMsg(err.response?.data?.message || 'Error updating product.');
    } finally {
      setSavingInline(false);
    }
  };

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-xs text-slate-500 font-semibold animate-pulse">Loading Products Catalog...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-2 leading-none">
            <Package size={28} className="text-indigo-600 animate-float" /> Manage Products Catalog
          </h1>
          <p className="text-sm text-slate-400 font-medium">Add, delete, or quickly modify pricing and stock values.</p>
        </div>
        <Link
          to="/admin/products/add"
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-3 rounded-xl transition-all shadow-md hover-glow shrink-0"
        >
          <PlusCircle size={14} /> Add Product
        </Link>
      </div>

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs font-semibold">
          <AlertCircle className="shrink-0 text-rose-500" size={16} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Roster Controls */}
      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6">
        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search catalog products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200/80 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:outline-none transition-colors"
          />
        </div>

        {/* Catalog Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="pb-3.5 pl-2">Product Thumbnail & Title</th>
                <th className="pb-3.5">Category</th>
                <th className="pb-3.5">Price</th>
                <th className="pb-3.5">Stock Levels</th>
                <th className="pb-3.5 text-center">Executive Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-semibold text-slate-600">
              {filteredProducts.map((p) => {
                const isEditing = editingId === p._id;

                return (
                  <tr key={p._id} className="hover:bg-slate-50/40 transition-colors">
                    {/* Thumbnail Image + Title */}
                    <td className="py-4 pl-2">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-slate-50 border rounded-lg overflow-hidden shrink-0 flex items-center justify-center p-0.5">
                          <img src={p.image} alt={p.title} className="object-contain h-full w-full" />
                        </div>
                        <span className="font-extrabold text-slate-800 line-clamp-1 max-w-[200px]" title={p.title}>
                          {p.title}
                        </span>
                      </div>
                    </td>

                    {/* Category tag */}
                    <td className="py-4">
                      <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                        {p.category}
                      </span>
                    </td>

                    {/* Price with Inline edit check */}
                    <td className="py-4 font-sans">
                      {isEditing ? (
                        <div className="relative max-w-[80px]">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 font-extrabold">$</span>
                          <input
                            type="number"
                            step="0.01"
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-5 pr-2 py-1 text-xs focus:outline-none focus:border-indigo-500 font-sans"
                          />
                        </div>
                      ) : (
                        `$${p.price.toFixed(2)}`
                      )}
                    </td>

                    {/* Stock level inline edit check */}
                    <td className="py-4">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editStock}
                          onChange={(e) => setEditStock(e.target.value)}
                          className="max-w-[70px] bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-indigo-500 font-sans"
                        />
                      ) : p.stock === 0 ? (
                        <span className="text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-100/40 px-2 py-0.5 rounded">
                          Out of stock
                        </span>
                      ) : p.stock <= 5 ? (
                        <span className="text-[10px] font-bold text-amber-600 bg-amber-50 border border-amber-100/40 px-2 py-0.5 rounded">
                          Low stock ({p.stock})
                        </span>
                      ) : (
                        `${p.stock} units`
                      )}
                    </td>

                    {/* Action buttons */}
                    <td className="py-4 text-center">
                      <div className="inline-flex items-center gap-2">
                        {isEditing ? (
                          <>
                            <button
                              onClick={() => handleSaveInline(p)}
                              disabled={savingInline}
                              className="p-1.5 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200/50"
                              title="Save Changes"
                            >
                              <Save size={14} />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="p-1.5 text-slate-400 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-200"
                              title="Cancel Edit"
                            >
                              <X size={14} />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleStartInlineEdit(p)}
                              className="p-1.5 text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200/50"
                              title="Quick Edit"
                            >
                              <Edit size={14} />
                            </button>
                            <button
                              onClick={() => handleDelete(p._id)}
                              className="p-1.5 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg border border-rose-200/50"
                              title="Delete Item"
                            >
                              <Trash2 size={14} />
                            </button>
                          </>
                        )}
                      </div>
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

export default ManageProducts;
