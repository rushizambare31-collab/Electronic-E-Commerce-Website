import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchProducts, setCategory, setSortBy, setSearchQuery, clearFilters, loadMore } from "../redux/productsSlice";
import { CATEGORIES } from "../data/productGenerator";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import Loader from "../components/Loader";
import { SlidersHorizontal, X } from "lucide-react";

const Product = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { filteredProducts, loading, activeCategory, sortBy, searchQuery, page, perPage } = useSelector((s) => s.products);
  const { mode } = useSelector((s) => s.theme);
  const [showFilters, setShowFilters] = useState(false);
  const isDark = mode === "dark";

  useEffect(() => { dispatch(fetchProducts()); }, [dispatch]);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) dispatch(setCategory(cat));
  }, [searchParams, dispatch]);

  const visibleProducts = filteredProducts.slice(0, page * perPage);
  const hasMore = visibleProducts.length < filteredProducts.length;

  if (loading && filteredProducts.length === 0) return <Loader />;

  return (
    <div className={`min-h-screen ${isDark ? "bg-gray-950" : "bg-gray-50"}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              {activeCategory === "all" ? "All Products" : CATEGORIES.find((c) => c.slug === activeCategory)?.name || activeCategory}
            </h1>
            <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>{filteredProducts.length} products found</p>
          </div>
          <div className="flex items-center gap-3">
            <input type="text" placeholder="Search in results..." value={searchQuery} onChange={(e) => dispatch(setSearchQuery(e.target.value))} className={`px-4 py-2 border rounded-lg text-sm focus:outline-none focus:border-purple-500 w-48 md:w-64 ${isDark ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500" : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"}`} />
            <select value={sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))} className={`px-3 py-2 border rounded-lg text-sm focus:outline-none focus:border-purple-500 cursor-pointer ${isDark ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-300 text-gray-900"}`}>
              <option value="default">Default</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="rating-high">Rating: High → Low</option>
              <option value="rating-low">Rating: Low → High</option>
            </select>
            <button onClick={() => setShowFilters(!showFilters)} className={`md:hidden p-2 border rounded-lg ${isDark ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-300 text-gray-700"}`}>
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className={`${showFilters ? "fixed inset-0 z-50 p-6 overflow-y-auto" : "hidden"} md:block md:relative md:w-56 flex-shrink-0 ${isDark ? "bg-gray-950" : "bg-gray-50"}`}>
            {showFilters && (
              <button onClick={() => setShowFilters(false)} className={`md:hidden absolute top-4 right-4 ${isDark ? "text-white" : "text-gray-900"}`}><X size={24} /></button>
            )}
            <div className="sticky top-24">
              <h3 className={`font-semibold mb-4 text-sm uppercase tracking-wider ${isDark ? "text-white" : "text-gray-900"}`}>Categories</h3>
              <div className="space-y-1">
                <button onClick={() => { dispatch(setCategory("all")); setShowFilters(false); }} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${activeCategory === "all" ? "bg-purple-600 text-white" : isDark ? "text-gray-400 hover:bg-gray-800 hover:text-white" : "text-gray-500 hover:bg-gray-200 hover:text-gray-900"}`}>
                  All Products
                </button>
                {CATEGORIES.map((cat) => (
                  <button key={cat.slug} onClick={() => { dispatch(setCategory(cat.slug)); setShowFilters(false); }} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-2 ${activeCategory === cat.slug ? "bg-purple-600 text-white" : isDark ? "text-gray-400 hover:bg-gray-800 hover:text-white" : "text-gray-500 hover:bg-gray-200 hover:text-gray-900"}`}>
                    <span>{cat.icon}</span> {cat.name}
                  </button>
                ))}
              </div>
              {(activeCategory !== "all" || searchQuery || sortBy !== "default") && (
                <button onClick={() => dispatch(clearFilters())} className={`w-full mt-4 px-3 py-2 border rounded-lg text-sm transition-all ${isDark ? "border-gray-700 text-gray-400 hover:text-white hover:border-purple-500" : "border-gray-300 text-gray-500 hover:text-gray-900 hover:border-purple-500"}`}>
                  Clear All Filters
                </button>
              )}
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 && !loading ? (
              <div className="text-center py-20">
                <p className="text-4xl mb-4">😕</p>
                <h3 className={`text-xl font-semibold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>No products found</h3>
                <p className={`mb-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Try adjusting your filters or search query</p>
                <button onClick={() => dispatch(clearFilters())} className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500 transition-colors">Clear Filters</button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
                  {visibleProducts.map((product) => (<ProductCard key={product.id} product={product} />))}
                </div>
                {hasMore && (
                  <div className="text-center mt-10">
                    <button onClick={() => dispatch(loadMore())} className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-full hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all duration-300 hover:scale-105 active:scale-95">
                      Load More ({filteredProducts.length - visibleProducts.length} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;