import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import { CreditCard, Truck, CheckCircle, ArrowLeft, Lock, Package } from "lucide-react";
import toast from "react-hot-toast";

const steps = ["Shipping", "Payment", "Review"];

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalPrice, totalQuantity } = useSelector((s) => s.cart);
  const [step, setStep] = useState(0);
  const [placing, setPlacing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [shipping, setShipping] = useState({ name: "", email: "", phone: "", address: "", city: "", zip: "", country: "US" });
  const [payment, setPayment] = useState({ cardNumber: "", expiry: "", cvv: "", cardName: "" });

  const shippingCost = totalPrice > 50 ? 0 : 5.99;
  const finalTotal = totalPrice + shippingCost;

  if (items.length === 0 && !orderPlaced) {
    navigate("/cart"); return null;
  }

  const handlePlaceOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false); setOrderPlaced(true);
      dispatch(clearCart());
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center px-6 max-w-md">
          <div className="w-24 h-24 mx-auto mb-6 bg-green-500/10 rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle size={48} className="text-green-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Order Placed! 🎉</h2>
          <p className="text-gray-400 mb-2">Thank you for your purchase!</p>
          <p className="text-gray-500 text-sm mb-8">Order #ZAP-{Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate("/home")} className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-xl hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all">Continue Shopping</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
        <button onClick={() => navigate("/cart")} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors text-sm">
          <ArrowLeft size={16} /> Back to Cart
        </button>

        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-10 gap-0">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${i <= step ? "bg-purple-600 text-white" : "bg-gray-800 text-gray-500"}`}>
                {i === 0 && <Truck size={16} />}
                {i === 1 && <CreditCard size={16} />}
                {i === 2 && <Package size={16} />}
                <span className="hidden sm:inline">{s}</span>
              </div>
              {i < steps.length - 1 && <div className={`w-12 h-0.5 mx-1 ${i < step ? "bg-purple-600" : "bg-gray-700"}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Area */}
          <div className="lg:col-span-2">
            {/* Step 0: Shipping */}
            {step === 0 && (
              <div className="bg-gray-800/50 rounded-2xl p-6 md:p-8 border border-gray-700/50">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Truck size={20} className="text-purple-400" /> Shipping Information</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-400 mb-1.5 block">Full Name *</label>
                      <input type="text" value={shipping.name} onChange={(e) => setShipping({ ...shipping, name: e.target.value })} className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition-colors" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1.5 block">Email *</label>
                      <input type="email" value={shipping.email} onChange={(e) => setShipping({ ...shipping, email: e.target.value })} className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition-colors" placeholder="john@email.com" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-1.5 block">Address *</label>
                    <input type="text" value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition-colors" placeholder="123 Main Street" />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm text-gray-400 mb-1.5 block">City</label>
                      <input type="text" value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition-colors" placeholder="City" />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1.5 block">ZIP Code</label>
                      <input type="text" value={shipping.zip} onChange={(e) => setShipping({ ...shipping, zip: e.target.value })} className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition-colors" placeholder="12345" />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1.5 block">Phone</label>
                      <input type="tel" value={shipping.phone} onChange={(e) => setShipping({ ...shipping, phone: e.target.value })} className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition-colors" placeholder="+1 555 0000" />
                    </div>
                  </div>
                </div>
                <button onClick={() => { if (!shipping.name || !shipping.email || !shipping.address) { toast.error("Please fill required fields"); return; } setStep(1); }} className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3.5 rounded-xl hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all">Continue to Payment →</button>
              </div>
            )}

            {/* Step 1: Payment */}
            {step === 1 && (
              <div className="bg-gray-800/50 rounded-2xl p-6 md:p-8 border border-gray-700/50">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><CreditCard size={20} className="text-purple-400" /> Payment Details</h2>
                <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3 mb-6">
                  <Lock size={14} className="text-green-400" />
                  <span className="text-green-400 text-sm">Your payment information is secure and encrypted</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-400 mb-1.5 block">Cardholder Name</label>
                    <input type="text" value={payment.cardName} onChange={(e) => setPayment({ ...payment, cardName: e.target.value })} className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition-colors" placeholder="Name on card" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-1.5 block">Card Number</label>
                    <input type="text" value={payment.cardNumber} onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim().slice(0, 19) })} className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition-colors tracking-wider" placeholder="0000 0000 0000 0000" maxLength={19} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-400 mb-1.5 block">Expiry</label>
                      <input type="text" value={payment.expiry} onChange={(e) => { let v = e.target.value.replace(/\D/g, ""); if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2, 4); setPayment({ ...payment, expiry: v }); }} className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition-colors" placeholder="MM/YY" maxLength={5} />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1.5 block">CVV</label>
                      <input type="password" value={payment.cvv} onChange={(e) => setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) })} className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition-colors" placeholder="•••" maxLength={3} />
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(0)} className="flex-1 py-3.5 border border-gray-700 text-gray-400 rounded-xl hover:text-white hover:border-gray-500 transition-all">← Back</button>
                  <button onClick={() => setStep(2)} className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3.5 rounded-xl hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all">Review Order →</button>
                </div>
              </div>
            )}

            {/* Step 2: Review */}
            {step === 2 && (
              <div className="bg-gray-800/50 rounded-2xl p-6 md:p-8 border border-gray-700/50">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Package size={20} className="text-purple-400" /> Review Your Order</h2>
                <div className="space-y-4 mb-6">
                  <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700/50">
                    <h4 className="text-sm text-gray-400 mb-2">Shipping To</h4>
                    <p className="text-white font-medium">{shipping.name}</p>
                    <p className="text-gray-400 text-sm">{shipping.address}, {shipping.city} {shipping.zip}</p>
                    <p className="text-gray-500 text-sm">{shipping.email}</p>
                  </div>
                  <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700/50">
                    <h4 className="text-sm text-gray-400 mb-2">Payment</h4>
                    <p className="text-white font-medium">•••• •••• •••• {payment.cardNumber.replace(/\s/g, "").slice(-4) || "0000"}</p>
                  </div>
                  <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700/50">
                    <h4 className="text-sm text-gray-400 mb-3">Items ({totalQuantity})</h4>
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center gap-3">
                          <img src={item.thumbnail} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                          <div className="flex-1 min-w-0"><p className="text-white text-sm truncate">{item.title}</p><p className="text-gray-500 text-xs">Qty: {item.quantity}</p></div>
                          <span className="text-white font-medium text-sm">${item.totalPrice.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="flex-1 py-3.5 border border-gray-700 text-gray-400 rounded-xl hover:text-white hover:border-gray-500 transition-all">← Back</button>
                  <button onClick={handlePlaceOrder} disabled={placing} className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3.5 rounded-xl hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all disabled:opacity-70 flex items-center justify-center gap-2">
                    {placing ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</> : <><Lock size={16} /> Place Order</>}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50 sticky top-24">
              <h3 className="text-lg font-bold text-white mb-4">Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm"><span className="text-gray-400">Subtotal</span><span className="text-white">${totalPrice.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-400">Shipping</span><span className={shippingCost === 0 ? "text-green-400" : "text-white"}>{shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}</span></div>
                <div className="border-t border-gray-700/50 pt-3 flex justify-between"><span className="text-white font-bold">Total</span><span className="text-xl font-bold text-white">${finalTotal.toFixed(2)}</span></div>
              </div>
              <div className="mt-4 space-y-2">
                {items.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <img src={item.thumbnail} alt="" className="w-10 h-10 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0"><p className="text-white text-xs truncate">{item.title}</p><p className="text-gray-500 text-xs">×{item.quantity}</p></div>
                  </div>
                ))}
                {items.length > 3 && <p className="text-gray-500 text-xs">+{items.length - 3} more items</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
