import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../context/AuthContext';
import { PackagePlus, ArrowLeft, Save, AlertCircle, Sparkles } from 'lucide-react';

const AddProduct = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [rating, setRating] = useState('4.5');
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const categories = ['Electronics', 'Footwear', 'Accessories', 'Clothing'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !image || !category || price === '' || stock === '') {
      setErrorMsg('Please populate all required fields.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await api.post('/products', {
        title,
        description,
        image,
        category,
        price: Number(price),
        stock: Number(stock),
        rating: Number(rating) || 4.5,
      });

      if (res.data.success) {
        navigate('/admin/products');
      }
    } catch (err) {
      console.error('Product registration error:', err);
      setErrorMsg(err.response?.data?.message || 'Error adding new product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          to="/admin/products"
          className="p-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all shadow-sm shrink-0"
        >
          <ArrowLeft size={16} className="text-slate-500" />
        </Link>
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-2 leading-none">
            <PackagePlus size={28} className="text-indigo-600 animate-float" /> Add New Catalog Product
          </h1>
          <p className="text-sm text-slate-400 font-medium">Input fields below to add new inventory products.</p>
        </div>
      </div>

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs font-semibold">
          <AlertCircle className="shrink-0 text-rose-500" size={16} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Form Panel */}
      <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 h-32 w-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Title */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Product Title</label>
              <input
                type="text"
                required
                placeholder="Enter elegant catalog title (e.g. Mechanical Studio Pro Keyboard)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none transition-colors"
              />
            </div>

            {/* Description */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Product Description</label>
              <textarea
                rows="4"
                required
                placeholder="Describe product highlights, dimensions, and unique performance specs..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl p-4 text-sm text-slate-800 focus:outline-none transition-colors"
              />
            </div>

            {/* Image URL */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Product Image URL</label>
              <input
                type="url"
                required
                placeholder="Enter absolute web link of the picture (e.g. Unsplash URL)"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none transition-colors font-mono text-xs"
              />
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Product Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Price ($)</label>
              <input
                type="number"
                step="0.01"
                required
                placeholder="e.g. 199.99"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none transition-colors font-sans"
              />
            </div>

            {/* Stock */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Inventory Stock Level</label>
              <input
                type="number"
                required
                placeholder="e.g. 25"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none transition-colors font-sans"
              />
            </div>

            {/* Review rating */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Initial Rating Review</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                placeholder="e.g. 4.5"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none transition-colors font-sans"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="flex justify-center items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold py-3.5 px-6 rounded-xl hover-glow transition-all focus:outline-none"
            >
              {loading ? (
                <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <Save size={16} /> Save Product
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
