import { useSelector, useDispatch } from "react-redux";
import { toggleWishlist, clearWishlist } from "../redux/wishlistSlice";
import { addToCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react";
import StarRating from "../components/StarRating";

const Wishlist = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((s) => s.wishlist);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center px-6">
          <div className="w-32 h-32 mx-auto mb-6 bg-gray-800/50 rounded-full flex items-center justify-center">
            <Heart size={56} className="text-gray-600" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Your wishlist is empty</h2>
          <p className="text-gray-400 mb-8 max-w-sm mx-auto">Save products you love by clicking the heart icon</p>
          <button onClick={() => navigate("/products")} className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium px-8 py-3 rounded-full hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:scale-105 active:scale-95 transition-all">
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-2 transition-colors text-sm"><ArrowLeft size={16} /> Back</button>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">My <span className="text-purple-400">Wishlist</span></h1>
            <p className="text-gray-400 text-sm mt-1">{items.length} saved item{items.length !== 1 ? "s" : ""}</p>
          </div>
          <button onClick={() => dispatch(clearWishlist())} className="text-sm text-gray-500 hover:text-red-400 transition-colors">Clear All</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {items.map((item) => (
            <div key={item.id} className="group bg-gray-800/60 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:-translate-y-2">
              <div className="relative overflow-hidden bg-gray-900/50 h-52 cursor-pointer" onClick={() => navigate(`/product/${item.id}`)}>
                <img src={item.thumbnail} alt={item.title} className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700" />
                <button onClick={(e) => { e.stopPropagation(); dispatch(toggleWishlist(item)); }} className="absolute top-3 right-3 z-10 p-2 rounded-full bg-red-500/20 text-red-500 hover:bg-red-500/40 transition-all">
                  <Heart size={18} fill="currentColor" />
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs text-purple-400 font-medium uppercase tracking-wider mb-1">{item.brand || "Brand"}</p>
                <h3 onClick={() => navigate(`/product/${item.id}`)} className="text-white font-semibold text-sm line-clamp-2 mb-2 cursor-pointer hover:text-purple-300 transition-colors">{item.title}</h3>
                {item.rating && <StarRating rating={item.rating} />}
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-bold text-white">${item.price?.toFixed(2)}</span>
                  <button onClick={() => dispatch(addToCart(item))} className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-medium px-3 py-2 rounded-lg hover:shadow-[0_0_15px_rgba(168,85,247,0.4)] active:scale-95 transition-all">
                    <ShoppingCart size={14} /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
