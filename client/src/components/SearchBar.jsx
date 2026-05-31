import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, categories }) => {
  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 p-6 shadow-sm mb-8 space-y-6">
      {/* Search Input Box */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          placeholder="Search products by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200/60 focus:border-indigo-500 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-slate-800 focus:outline-none transition-all placeholder:text-slate-400 font-sans"
        />
      </div>

      {/* Category Selection Filter Pills */}
      <div>
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3.5 px-1">
          Browse Categories
        </h4>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                selectedCategory === category
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
