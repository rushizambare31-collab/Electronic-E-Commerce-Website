import { Search, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery } from "../redux/productsSlice";
import { useNavigate } from "react-router-dom";

const SearchBar = ({ mobile = false }) => {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products } = useSelector((s) => s.products);
  const { mode } = useSelector((s) => s.theme);
  const ref = useRef(null);
  const isDark = mode === "dark";

  const suggestions = query.trim()
    ? products
        .filter((p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          (p.brand && p.brand.toLowerCase().includes(query.toLowerCase()))
        )
        .slice(0, 6)
    : [];

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setShowSuggestions(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      dispatch(setSearchQuery(query));
      navigate("/products");
      setShowSuggestions(false);
    }
  };

  return (
    <div ref={ref} className={`relative ${mobile ? "w-full" : "w-72"}`}>
      <form onSubmit={handleSearch} className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setShowSuggestions(true); }}
          onFocus={() => setShowSuggestions(true)}
          className={`w-full pl-9 pr-8 py-2 border rounded-full text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 transition-all ${
            isDark
              ? "bg-gray-800/80 border-gray-700 text-white placeholder-gray-500"
              : "bg-gray-100 border-gray-300 text-gray-900 placeholder-gray-400"
          }`}
        />
        {query && (
          <button type="button" onClick={() => { setQuery(""); dispatch(setSearchQuery("")); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
            <X size={14} />
          </button>
        )}
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <div className={`absolute top-full mt-2 w-full border rounded-xl shadow-2xl z-50 overflow-hidden ${
          isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
        }`}>
          {suggestions.map((p) => (
            <div
              key={p.id}
              onClick={() => { navigate(`/product/${p.id}`); setShowSuggestions(false); setQuery(""); }}
              className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors ${
                isDark ? "hover:bg-gray-700/50" : "hover:bg-gray-100"
              }`}
            >
              <img src={p.thumbnail} alt={p.title} className="w-8 h-8 rounded object-cover" />
              <div className="flex-1 min-w-0">
                <p className={`text-sm truncate ${isDark ? "text-white" : "text-gray-900"}`}>{p.title}</p>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>${p.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
