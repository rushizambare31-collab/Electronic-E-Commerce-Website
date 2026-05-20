import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productsSlice";
import { CATEGORIES } from "../data/productGenerator";
import Carousel from "../components/Carousel";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import Loader from "../components/Loader";
import { useNavigate } from "react-router-dom";
import { Zap, Shield, Truck, RotateCcw } from "lucide-react";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading } = useSelector((state) => state.products);
  const { mode } = useSelector((state) => state.theme);
  const isDark = mode === "dark";

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  const featuredProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  const dealProducts = [...products]
    .sort((a, b) => b.discountPercentage - a.discountPercentage)
    .slice(0, 4);

  const getCategoryCount = (slug) =>
    products.filter((p) => p.category === slug).length;

  return (
    <div className={`min-h-screen ${isDark ? "bg-gray-950" : "bg-gray-50"}`}>
      {/* Hero Carousel */}
      <Carousel />

      {/* Features Bar */}
      <div className={`border-y ${isDark ? "bg-gray-900/80 border-gray-800" : "bg-white/80 border-gray-200"}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Truck size={20} />, title: "Free Shipping", desc: "On orders over $50" },
            { icon: <Shield size={20} />, title: "Secure Payment", desc: "100% protected" },
            { icon: <RotateCcw size={20} />, title: "Easy Returns", desc: "30 day guarantee" },
            { icon: <Zap size={20} />, title: "Fast Delivery", desc: "2-3 business days" },
          ].map((f, i) => (
            <div key={i} className={`flex items-center gap-3 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              <div className="text-purple-400">{f.icon}</div>
              <div>
                <p className={`text-sm font-medium ${isDark ? "text-white" : "text-gray-900"}`}>{f.title}</p>
                <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className={`text-3xl md:text-4xl font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>
            Shop by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Category</span>
          </h2>
          <p className={isDark ? "text-gray-400" : "text-gray-500"}>Browse our extensive collection of electronics</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.slug} category={cat} count={getCategoryCount(cat.slug)} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              Top <span className="text-purple-400">Rated</span>
            </h2>
            <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Our highest rated products</p>
          </div>
          <button onClick={() => navigate("/products")} className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors">
            View All →
          </button>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Deals Banner */}
      <section className={`py-16 ${isDark ? "bg-gradient-to-r from-purple-900/30 via-gray-900 to-blue-900/30" : "bg-gradient-to-r from-purple-50 via-white to-blue-50"}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>🔥 Deals of the Day</h2>
              <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Don&apos;t miss these amazing discounts</p>
            </div>
            <button onClick={() => navigate("/products")} className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors">
              See All Deals →
            </button>
          </div>
          {loading ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {dealProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Promo Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`relative rounded-2xl p-8 border overflow-hidden group cursor-pointer ${isDark ? "bg-gradient-to-br from-purple-600/20 to-purple-900/40 border-purple-500/20" : "bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200"}`} onClick={() => navigate("/products?category=laptops")}>
            <div className="relative z-10">
              <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">New Arrivals</span>
              <h3 className={`text-2xl md:text-3xl font-bold mt-2 ${isDark ? "text-white" : "text-gray-900"}`}>Latest Laptops</h3>
              <p className={`mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>Performance meets elegance</p>
              <span className="inline-block mt-4 text-purple-400 font-medium group-hover:translate-x-2 transition-transform">
                Explore Now →
              </span>
            </div>
            <div className="absolute right-0 bottom-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
          </div>

          <div className={`relative rounded-2xl p-8 border overflow-hidden group cursor-pointer ${isDark ? "bg-gradient-to-br from-blue-600/20 to-blue-900/40 border-blue-500/20" : "bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200"}`} onClick={() => navigate("/products?category=smartphones")}>
            <div className="relative z-10">
              <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">Trending</span>
              <h3 className={`text-2xl md:text-3xl font-bold mt-2 ${isDark ? "text-white" : "text-gray-900"}`}>Smartphones</h3>
              <p className={`mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>Flagship phones at best prices</p>
              <span className="inline-block mt-4 text-blue-400 font-medium group-hover:translate-x-2 transition-transform">
                Shop Now →
              </span>
            </div>
            <div className="absolute right-0 bottom-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;