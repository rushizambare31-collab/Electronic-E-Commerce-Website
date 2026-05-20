import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, MessageSquare, Globe, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields"); return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false); setSubmitted(true);
      toast.success("Message sent successfully!", { icon: "✅" });
    }, 1500);
  };

  const contactInfo = [
    { icon: <Mail size={22} />, title: "Email Us", value: "support@zaptro.com", desc: "We reply within 24 hours" },
    { icon: <Phone size={22} />, title: "Call Us", value: "+91 9172293319", desc: "Mon-Fri, 9AM - 6PM" },
    { icon: <MapPin size={22} />, title: "Visit Us", value: "Nashik", desc: "Nashik Road , Zaptro" },
    { icon: <Clock size={22} />, title: "Working Hours", value: "9:00 AM - 6:00 PM", desc: "Monday to Friday" },
  ];

  const faqs = [
    { q: "How long does shipping take?", a: "Standard shipping takes 3-5 business days. Express shipping is available for 1-2 day delivery." },
    { q: "What is your return policy?", a: "We offer a 30-day return policy for all products in original condition with proof of purchase." },
    { q: "Do you offer international shipping?", a: "Yes! We ship to over 50 countries worldwide. Shipping rates and times vary by location." },
    { q: "How can I track my order?", a: "Once shipped, you'll receive a tracking number via email. Use it on our website to track your order." },
  ];

  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <span className="text-purple-400 text-sm font-medium uppercase tracking-widest">Get In Touch</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6">
            We&apos;d Love to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Hear From You</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Have a question, feedback, or need help? Our team is here to assist you every step of the way.</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="max-w-7xl mx-auto px-6 -mt-4 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map((item, i) => (
            <div key={i} className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-1 group">
              <div className="text-purple-400 mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-white font-semibold mb-1">{item.title}</h3>
              <p className="text-purple-300 text-sm font-medium">{item.value}</p>
              <p className="text-gray-500 text-xs mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700/50">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 bg-green-500/10 rounded-full flex items-center justify-center">
                  <CheckCircle size={40} className="text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                <p className="text-gray-400 mb-6">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }} className="text-purple-400 hover:text-purple-300 font-medium transition-colors">Send Another Message</button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <MessageSquare size={24} className="text-purple-400" />
                  <h2 className="text-2xl font-bold text-white">Send a Message</h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm text-gray-400 mb-1.5 block">Full Name *</label>
                      <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500 transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1.5 block">Email *</label>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@example.com" className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500 transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-1.5 block">Subject</label>
                    <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="How can we help?" className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500 transition-colors" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-1.5 block">Message *</label>
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us more..." rows={5} className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500 transition-colors resize-none" />
                  </div>
                  <button type="submit" disabled={sending} className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3.5 rounded-xl hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] active:scale-[0.98] transition-all disabled:opacity-70">
                    {sending ? (<><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>) : (<><Send size={18} /> Send Message</>)}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Map + Social */}
          <div className="space-y-6">
            <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden h-80">
              <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800')", backgroundSize: "cover", backgroundPosition: "center" }} />
                <div className="relative z-10 text-center">
                  <Globe size={48} className="text-purple-400/50 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white">Zaptro</h3>
                  <p className="text-gray-400 text-sm mt-1">Nashik Road, Nashik </p>
                  <p className="text-gray-500 text-xs mt-1">Maharashtra 422010, India</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
              <h3 className="text-white font-semibold mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {["Twitter", "Instagram", "Facebook", "LinkedIn"].map((social) => (
                  <span key={social} className="flex-1 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-center text-gray-400 text-sm hover:border-purple-500 hover:text-purple-400 cursor-pointer transition-all">{social}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-900/50 py-16">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">FAQ</span>
            <h2 className="text-3xl font-bold text-white mt-3">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left">
                  <span className="text-white font-medium text-sm">{faq.q}</span>
                  <span className={`text-purple-400 transition-transform duration-300 ${openFaq === i ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-40 pb-4" : "max-h-0"}`}>
                  <p className="px-6 text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;