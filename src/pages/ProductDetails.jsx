import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById, fetchProducts, clearSingleProduct } from "../redux/productsSlice";
import { addToCart } from "../redux/cartSlice";
import { toggleWishlist } from "../redux/wishlistSlice";
import StarRating from "../components/StarRating";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { ShoppingCart, Heart, ArrowLeft, Package, Shield, Truck, RotateCcw, Share2, ZoomIn, ChevronRight } from "lucide-react";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleProduct: product, singleLoading, products } = useSelector((s) => s.products);
  const wishlistItems = useSelector((s) => s.wishlist.items);
  const { mode } = useSelector((s) => s.theme);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [activeTab, setActiveTab] = useState("description");

  const isDark = mode === "dark";
  const isWished = product && wishlistItems.some((item) => item.id === product.id);

  useEffect(() => {
    if (products.length === 0) dispatch(fetchProducts());
    dispatch(fetchProductById(id));
    window.scrollTo(0, 0);
    setSelectedImage(0);
    setQuantity(1);
    return () => dispatch(clearSingleProduct());
  }, [id, dispatch, products.length]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  if (singleLoading || !product) return <Loader />;

  const discountedPrice = (product.price - (product.price * product.discountPercentage) / 100).toFixed(2);
  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const allImages = product.images && product.images.length > 0 ? product.images : [product.thumbnail];
  const avgRating = product.reviews && product.reviews.length > 0 ? (product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length).toFixed(1) : product.rating;

  return (
    <div className={`min-h-screen ${isDark ? "bg-gray-950" : "bg-gray-50"}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-6">
          <button onClick={() => navigate("/home")} className={`hover:text-purple-400 transition-colors ${isDark ? "text-gray-400" : "text-gray-500"}`}>Home</button>
          <ChevronRight size={14} className="text-gray-600" />
          <button onClick={() => navigate("/products")} className={`hover:text-purple-400 transition-colors ${isDark ? "text-gray-400" : "text-gray-500"}`}>Products</button>
          <ChevronRight size={14} className="text-gray-600" />
          <button onClick={() => navigate(`/products?category=${product.category}`)} className={`hover:text-purple-400 transition-colors ${isDark ? "text-gray-400" : "text-gray-500"} capitalize`}>{product.category}</button>
          <ChevronRight size={14} className="text-gray-600" />
          <span className={`truncate max-w-[200px] ${isDark ? "text-gray-300" : "text-gray-700"}`}>{product.title}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Images */}
          <div>
            <div
              className={`relative rounded-2xl overflow-hidden border mb-4 cursor-crosshair ${isDark ? "bg-gray-800/50 border-gray-700/50" : "bg-white border-gray-200"}`}
              onMouseEnter={() => setZoomActive(true)}
              onMouseLeave={() => setZoomActive(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={allImages[selectedImage] || product.thumbnail}
                alt={product.title}
                className="w-full h-[400px] md:h-[450px] object-contain p-4"
                style={zoomActive ? { transform: "scale(1.8)", transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`, transition: "transform 0.1s ease" } : { transition: "transform 0.3s ease" }}
              />
              {!zoomActive && (
                <div className="absolute bottom-4 right-4 bg-black/40 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1">
                  <ZoomIn size={12} /> Hover to zoom
                </div>
              )}
              {product.discountPercentage > 5 && (
                <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
                  -{Math.round(product.discountPercentage)}% OFF
                </div>
              )}
            </div>
            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {allImages.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${selectedImage === i ? "border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.3)]" : isDark ? "border-gray-700 hover:border-gray-500" : "border-gray-200 hover:border-gray-400"}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">{product.brand}</span>
            <h1 className={`text-2xl md:text-3xl font-bold mt-2 mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>{product.title}</h1>

            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={product.rating} size="md" />
              <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>({product.reviews?.length || 0} reviews)</span>
              {product.stock > 0 && <span className="text-green-400 text-sm font-medium">✓ In Stock</span>}
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>${discountedPrice}</span>
              {product.discountPercentage > 5 && (
                <>
                  <span className="text-lg text-gray-500 line-through">${product.price.toFixed(2)}</span>
                  <span className="bg-red-500/20 text-red-400 text-sm px-2 py-0.5 rounded-full font-medium">Save ${(product.price - discountedPrice).toFixed(2)}</span>
                </>
              )}
            </div>

            <p className={`leading-relaxed mb-6 ${isDark ? "text-gray-400" : "text-gray-600"}`}>{product.description}</p>

            {/* Quantity + Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <div className={`flex items-center rounded-xl border ${isDark ? "border-gray-700" : "border-gray-300"}`}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className={`px-4 py-3 text-lg font-medium transition-colors ${isDark ? "text-gray-300 hover:bg-gray-800" : "text-gray-600 hover:bg-gray-100"} rounded-l-xl`}>−</button>
                <span className={`px-5 py-3 font-medium text-center min-w-[50px] ${isDark ? "text-white" : "text-gray-900"}`}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className={`px-4 py-3 text-lg font-medium transition-colors ${isDark ? "text-gray-300 hover:bg-gray-800" : "text-gray-600 hover:bg-gray-100"} rounded-r-xl`}>+</button>
              </div>
              <button onClick={() => { for (let i = 0; i < quantity; i++) dispatch(addToCart(product)); }} className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-medium py-3 rounded-xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] active:scale-95">
                <ShoppingCart size={20} /> Add to Cart
              </button>
              <button onClick={() => dispatch(toggleWishlist(product))} className={`px-5 py-3 rounded-xl border transition-all duration-300 ${isWished ? "border-red-500 bg-red-500/10 text-red-400" : isDark ? "border-gray-700 text-gray-400 hover:border-purple-500 hover:text-purple-400" : "border-gray-300 text-gray-500 hover:border-purple-500 hover:text-purple-400"}`}>
                <Heart size={20} fill={isWished ? "currentColor" : "none"} />
              </button>
              <button className={`px-5 py-3 rounded-xl border transition-all ${isDark ? "border-gray-700 text-gray-400 hover:border-gray-500" : "border-gray-300 text-gray-500 hover:border-gray-400"}`}>
                <Share2 size={20} />
              </button>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { icon: <Package size={16} />, label: "Stock", value: product.availabilityStatus || `${product.stock} units` },
                { icon: <Shield size={16} />, label: "Warranty", value: product.warrantyInformation || "1 year" },
                { icon: <Truck size={16} />, label: "Shipping", value: product.shippingInformation || "Free" },
                { icon: <RotateCcw size={16} />, label: "Returns", value: product.returnPolicy || "30 days" },
              ].map((s, i) => (
                <div key={i} className={`flex items-center gap-2 rounded-xl px-3 py-2.5 border ${isDark ? "bg-gray-800/50 border-gray-700/50" : "bg-white border-gray-200"}`}>
                  <span className="text-purple-400">{s.icon}</span>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase">{s.label}</p>
                    <p className={`text-xs ${isDark ? "text-gray-300" : "text-gray-700"}`}>{s.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tags */}
            {product.tags && (
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag, i) => (
                  <span key={i} className={`text-xs px-3 py-1 rounded-full border ${isDark ? "bg-gray-800 text-gray-400 border-gray-700" : "bg-gray-100 text-gray-600 border-gray-200"}`}>#{tag}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Tabs: Description / Specifications / Reviews */}
        <div className="mt-16">
          <div className={`flex gap-6 border-b mb-8 ${isDark ? "border-gray-800" : "border-gray-200"}`}>
            {["description", "specifications", "reviews"].map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-3 text-sm font-medium capitalize transition-all border-b-2 ${activeTab === tab ? "text-purple-400 border-purple-500" : isDark ? "text-gray-500 border-transparent hover:text-gray-300" : "text-gray-400 border-transparent hover:text-gray-700"}`}>{tab}</button>
            ))}
          </div>

          {activeTab === "description" && (
            <div className={`max-w-3xl leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              <p className="mb-4">{product.description}</p>
              <p>This {product.category} from {product.brand} features premium build quality, cutting-edge technology, and exceptional value. With a {product.rating.toFixed(1)}-star rating from {product.reviews?.length || 0} verified buyers, it stands out as one of the top choices in its category.</p>
            </div>
          )}

          {activeTab === "specifications" && (
            <div className="max-w-2xl">
              <div className={`divide-y ${isDark ? "divide-gray-800" : "divide-gray-200"}`}>
                {[
                  ["Brand", product.brand],
                  ["Category", product.category],
                  ["SKU", product.sku],
                  ["Weight", product.weight ? `${product.weight} kg` : "N/A"],
                  ["Dimensions", product.dimensions ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm` : "N/A"],
                  ["Warranty", product.warrantyInformation],
                  ["Return Policy", product.returnPolicy],
                  ["Min. Order", product.minimumOrderQuantity || 1],
                ].map(([label, value]) => (
                  <div key={label} className="flex py-3">
                    <span className={`w-40 text-sm font-medium ${isDark ? "text-gray-500" : "text-gray-400"}`}>{label}</span>
                    <span className={`text-sm capitalize ${isDark ? "text-gray-300" : "text-gray-700"}`}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div>
              {/* Rating Summary */}
              <div className={`flex items-center gap-8 rounded-2xl p-6 border mb-8 ${isDark ? "bg-gray-800/50 border-gray-700/50" : "bg-white border-gray-200"}`}>
                <div className="text-center">
                  <p className={`text-5xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{avgRating}</p>
                  <StarRating rating={Number(avgRating)} size="md" />
                  <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>{product.reviews?.length || 0} reviews</p>
                </div>
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count = product.reviews?.filter((r) => Math.floor(r.rating) === star).length || 0;
                    const pct = product.reviews?.length ? (count / product.reviews.length) * 100 : 0;
                    return (
                      <div key={star} className="flex items-center gap-2">
                        <span className={`text-xs w-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}>{star}</span>
                        <div className={`flex-1 h-2 rounded-full overflow-hidden ${isDark ? "bg-gray-700" : "bg-gray-200"}`}>
                          <div className="h-full bg-yellow-400 rounded-full transition-all" style={{ width: `${pct}%` }} />
                        </div>
                        <span className={`text-xs w-6 ${isDark ? "text-gray-500" : "text-gray-400"}`}>{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Review Cards */}
              {product.reviews && product.reviews.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {product.reviews.map((review, i) => (
                    <div key={i} className={`rounded-xl p-5 border ${isDark ? "bg-gray-800/50 border-gray-700/50" : "bg-white border-gray-200"}`}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                            {review.reviewerName?.[0] || "U"}
                          </div>
                          <span className={`text-sm font-medium ${isDark ? "text-white" : "text-gray-900"}`}>{review.reviewerName || "User"}</span>
                        </div>
                        <StarRating rating={review.rating} />
                      </div>
                      <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>{review.comment}</p>
                      <p className="text-gray-600 text-xs mt-2">
                        {new Date(review.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className={`text-2xl font-bold mb-6 ${isDark ? "text-white" : "text-gray-900"}`}>Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
