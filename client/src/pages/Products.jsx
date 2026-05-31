import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import { RefreshCw, FilterX } from 'lucide-react';

const Products = () => {
  const location = useLocation();
  
  // Read initial category from search query parameter (e.g. from Home page link clicks!)
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'All';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const categories = ['All', 'Electronics', 'Footwear', 'Accessories', 'Clothing'];

  // Sync category changes from navigation
  useEffect(() => {
    const category = new URLSearchParams(location.search).get('category') || 'All';
    setSelectedCategory(category);
  }, [location]);

  // Fetch products whenever search string or active category pill changes
  useEffect(() => {
    const fetchCatalog = async () => {
      setLoading(true);
      try {
        let endpoint = '/products';
        const params = [];
        if (selectedCategory && selectedCategory !== 'All') {
          params.push(`category=${selectedCategory}`);
        }
        if (searchQuery) {
          params.push(`search=${searchQuery}`);
        }
        if (params.length > 0) {
          endpoint += `?${params.join('&')}`;
        }

        const res = await api.get(endpoint);
        setProducts(res.data.data);
      } catch (err) {
        console.error('Error fetching catalog products:', err);
      } finally {
        setLoading(false);
      }
    };

    // Quick debounce for smooth user keyboard typing inside search box
    const delayDebounceFn = setTimeout(() => {
      fetchCatalog();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="text-center md:text-left space-y-2">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">Products Catalog</h1>
        <p className="text-sm text-slate-400 font-medium">Explore premium items with robust ratings and instant checkout.</p>
      </div>

      {/* Filter Options and Live Query Inputs */}
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categories}
      />

      {/* Results Section */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((id) => (
            <div key={id} className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4 animate-pulse">
              <div className="aspect-square bg-slate-100 rounded-xl" />
              <div className="h-4 bg-slate-100 rounded w-2/3" />
              <div className="h-4 bg-slate-100 rounded w-1/2" />
              <div className="h-8 bg-slate-100 rounded w-full mt-4" />
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-16 text-center border border-slate-100 space-y-4 max-w-lg mx-auto shadow-sm">
          <div className="h-12 w-12 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto border border-slate-100">
            <FilterX size={20} />
          </div>
          <h3 className="text-lg font-bold text-slate-800 font-sans leading-none">No Products Found</h3>
          <p className="text-xs text-slate-400 leading-normal font-medium max-w-[280px] mx-auto">
            We couldn't find any products matching your query or selected filters. Try clearing search fields.
          </p>
          <button
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all hover-glow"
          >
            <RefreshCw size={12} /> Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
