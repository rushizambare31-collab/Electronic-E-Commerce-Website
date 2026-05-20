import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity, clearCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Trash2, Plus, Minus, Tag, ArrowLeft, ShoppingBag, Sparkles } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

const COUPONS = {
  SAVE10: { discount: 10, type: "percent", label: "10% Off" },
  FLAT50: { discount: 50, type: "flat", label: "$50 Off" },
  ZAPTRO20: { discount: 20, type: "percent", label: "20% Off" },
};

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalPrice, totalQuantity } = useSelector((s) => s.cart);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [removingId, setRemovingId] = useState(null);

  const handleRemove = (id) => {
    setRemovingId(id);
    setTimeout(() => { dispatch(removeFromCart(id)); setRemovingId(null); }, 300);
  };

  const handleApplyCoupon = () => {
    const c = COUPONS[couponCode.toUpperCase()];
    if (c) { setAppliedCoupon({ code: couponCode.toUpperCase(), ...c }); toast.success(`Coupon applied! ${c.label}`, { icon: "🎉" }); }
    else toast.error("Invalid coupon code", { icon: "❌" });
  };

  const shipping = totalPrice > 50 ? 0 : 5.99;
  const couponDiscount = appliedCoupon ? (appliedCoupon.type === "percent" ? (totalPrice * appliedCoupon.discount) / 100 : appliedCoupon.discount) : 0;
  const finalTotal = Math.max(0, totalPrice - couponDiscount + shipping);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center px-6">
          <div className="w-32 h-32 mx-auto mb-6 bg-gray-800/50 rounded-full flex items-center justify-center">
            <ShoppingCart size={56} className="text-gray-600" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Your cart is empty</h2>
          <p className="text-gray-400 mb-8 max-w-sm mx-auto">Explore our products and find something you love!</p>
          <button onClick={() => navigate("/products")} className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium px-8 py-3 rounded-full hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:scale-105 active:scale-95 transition-all">
            <ShoppingBag size={20} /> Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="mb-8">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-2 transition-colors text-sm">
            <ArrowLeft size={16} /> Continue Shopping
          </button>
          <h1 className="text-3xl font-bold text-white">Shopping <span className="text-purple-400">Cart</span></h1>
          <p className="text-gray-400 text-sm mt-1">{totalQuantity} item{totalQuantity !== 1 ? "s" : ""}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className={`flex gap-4 bg-gray-800/50 rounded-2xl p-4 border border-gray-700/50 transition-all duration-300 hover:border-purple-500/30 ${removingId === item.id ? "opacity-0 -translate-x-10 scale-95" : ""}`}>
                <div onClick={() => navigate(`/product/${item.id}`)} className="w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden bg-gray-900/50 flex-shrink-0 cursor-pointer group">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      {item.brand && <p className="text-xs text-purple-400 font-medium uppercase tracking-wider">{item.brand}</p>}
                      <h3 onClick={() => navigate(`/product/${item.id}`)} className="text-white font-semibold text-sm md:text-base cursor-pointer hover:text-purple-300 transition-colors line-clamp-2">{item.title}</h3>
                    </div>
                    <button onClick={() => handleRemove(item.id)} className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all flex-shrink-0">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex items-end justify-between mt-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))} className="w-8 h-8 flex items-center justify-center bg-gray-700/50 rounded-lg text-gray-300 hover:bg-purple-600 hover:text-white transition-all"><Minus size={14} /></button>
                      <span className="w-10 text-center text-white font-medium text-sm">{item.quantity}</span>
                      <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))} className="w-8 h-8 flex items-center justify-center bg-gray-700/50 rounded-lg text-gray-300 hover:bg-purple-600 hover:text-white transition-all"><Plus size={14} /></button>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-white">${item.totalPrice.toFixed(2)}</p>
                      {item.quantity > 1 && <p className="text-xs text-gray-500">${item.price.toFixed(2)} each</p>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50 sticky top-24">
              <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
              <div className="mb-6">
                <label className="text-sm text-gray-400 mb-2 block">Discount Code</label>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3">
                    <div className="flex items-center gap-2"><Tag size={16} className="text-green-400" /><span className="text-green-400 font-medium text-sm">{appliedCoupon.code}</span></div>
                    <button onClick={() => { setAppliedCoupon(null); setCouponCode(""); }} className="text-gray-400 hover:text-red-400"><Trash2 size={14} /></button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input type="text" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="Enter code" className="flex-1 px-4 py-2.5 bg-gray-900/50 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
                    <button onClick={handleApplyCoupon} className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium rounded-xl transition-colors">Apply</button>
                  </div>
                )}
                <p className="text-xs text-gray-600 mt-2">Try: SAVE10, FLAT50, ZAPTRO20</p>
              </div>
              <div className="space-y-3 border-t border-gray-700/50 pt-4">
                <div className="flex justify-between text-sm"><span className="text-gray-400">Subtotal</span><span className="text-white font-medium">${totalPrice.toFixed(2)}</span></div>
                {appliedCoupon && <div className="flex justify-between text-sm"><span className="text-green-400">Discount</span><span className="text-green-400 font-medium">-${couponDiscount.toFixed(2)}</span></div>}
                <div className="flex justify-between text-sm"><span className="text-gray-400">Shipping</span><span className={shipping === 0 ? "text-green-400 font-medium" : "text-white font-medium"}>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
              </div>
              <div className="border-t border-gray-700/50 mt-4 pt-4 flex justify-between items-baseline">
                <span className="text-lg font-bold text-white">Total</span>
                <span className="text-2xl font-bold text-white">${finalTotal.toFixed(2)}</span>
              </div>
              <button onClick={() => navigate("/checkout")} className="w-full mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3.5 rounded-xl hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] active:scale-[0.98] transition-all">
                <Sparkles size={18} /> Proceed to Checkout
              </button>
              <button onClick={() => { dispatch(clearCart()); setAppliedCoupon(null); }} className="w-full mt-3 text-sm text-gray-500 hover:text-red-400 transition-colors py-2">Clear Cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;