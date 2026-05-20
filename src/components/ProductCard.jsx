import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { toggleWishlist } from "../redux/wishlistSlice";
import StarRating from "./StarRating";
import { Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const wishlistItems = useSelector((s) => s.wishlist.items);
  const { mode } = useSelector((s) => s.theme);
  const isWished = wishlistItems.some((item) => item.id === product.id);
  const [imgLoaded, setImgLoaded] = useState(false);
  const isDark = mode === "dark";

  const discountedPrice = (
    product.price - (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  return (
    <div
      className={`group rounded-2xl overflow-hidden border transition-all duration-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:-translate-y-2 cursor-pointer relative ${
        isDark
          ? "bg-gray-800/60 border-gray-700/50 hover:border-purple-500/50"
          : "bg-white border-gray-200 hover:border-purple-300 hover:shadow-[0_4px_20px_rgba(168,85,247,0.1)]"
      }`}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {product.discountPercentage > 5 && (
        <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
          -{Math.round(product.discountPercentage)}%
        </div>
      )}

      <button
        onClick={(e) => { e.stopPropagation(); dispatch(toggleWishlist(product)); }}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
          isWished ? "bg-red-500/20 text-red-500" : "bg-black/30 text-gray-300 hover:text-red-400 hover:bg-red-500/20"
        }`}
      >
        <Heart size={18} fill={isWished ? "currentColor" : "none"} />
      </button>

      <div className={`relative overflow-hidden h-52 ${isDark ? "bg-gray-900/50" : "bg-gray-100"}`}>
        {!imgLoaded && <div className={`absolute inset-0 animate-pulse ${isDark ? "bg-gray-700/50" : "bg-gray-200"}`} />}
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-4">
        <p className="text-xs text-purple-400 font-medium uppercase tracking-wider mb-1">
          {product.brand || product.category}
        </p>
        <h3 className={`font-semibold text-sm line-clamp-2 mb-2 min-h-[2.5rem] group-hover:text-purple-300 transition-colors ${isDark ? "text-white" : "text-gray-900"}`}>
          {product.title}
        </h3>

        <StarRating rating={product.rating} />

        <div className="flex items-center justify-between mt-3">
          <div>
            <span className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}>${discountedPrice}</span>
            {product.discountPercentage > 5 && (
              <span className="text-xs text-gray-500 line-through ml-2">${product.price.toFixed(2)}</span>
            )}
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); dispatch(addToCart(product)); }}
            className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-xs font-medium px-3 py-2 rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)] active:scale-95"
          >
            <ShoppingCart size={14} /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
