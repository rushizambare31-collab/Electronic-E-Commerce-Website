import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/productGenerator";
import { useSelector } from "react-redux";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const { mode } = useSelector((state) => state.theme);
  const isDark = mode === "dark";

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className={`border-t mt-auto transition-colors duration-300 ${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 w-full">
              <img className="rounded-[15px] size-15 " src="/Zaptro Icon.png" alt="Zaptro Icon" />

              <h2 className= {`text-2xl font-serif mb-3 ${isDark ? "text-white " : "text-gray-900"}`}>
                <span className="text-red-500 ">Z</span>aptro
              </h2>
            </div>

            <p className={`text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              Premium electronics destination. Engineered for performance, designed for you.
            </p>
            <div className="flex gap-3 mt-4">
              {[
                { icon: <FaTwitter size={16} />, label: "Twitter" },
                { icon: <FaInstagram size={16} />, label: "Instagram" },
                { icon: <FaGithub size={16} />, label: "GitHub" },
                { icon: <FaLinkedin size={16} />, label: "LinkedIn" },
              ].map((s) => (
                <span key={s.label} className={`w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer ${isDark ? "bg-gray-800 text-gray-400 hover:bg-purple-600 hover:text-white" : "bg-gray-100 text-gray-500 hover:bg-purple-600 hover:text-white"}`} title={s.label}>
                  {s.icon}
                </span>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className={`font-semibold mb-4 text-sm uppercase tracking-wider ${isDark ? "text-white" : "text-gray-900"}`}>Categories</h3>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/products?category=${cat.slug}`} className={`text-sm transition-colors ${isDark ? "text-gray-400 hover:text-purple-400" : "text-gray-500 hover:text-purple-600"}`}>
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`font-semibold mb-4 text-sm uppercase tracking-wider ${isDark ? "text-white" : "text-gray-900"}`}>Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/home" },
                { name: "Products", path: "/products" },
                { name: "About", path: "/about" },
                { name: "Contact", path: "/contact" },
                { name: "Cart", path: "/cart" },
                { name: "Wishlist", path: "/wishlist" },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className={`text-sm transition-colors ${isDark ? "text-gray-400 hover:text-purple-400" : "text-gray-500 hover:text-purple-600"}`}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className={`font-semibold mb-4 text-sm uppercase tracking-wider ${isDark ? "text-white" : "text-gray-900"}`}>Support</h3>
            <ul className="space-y-2">
              {["Hardware Support", "Privacy Policy", "Terms of Service", "Shipping Info", "Return Policy"].map((item) => (
                <li key={item}>
                  <span className={`text-sm cursor-pointer transition-colors ${isDark ? "text-gray-400 hover:text-purple-400" : "text-gray-500 hover:text-purple-600"}`}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className={`border-t mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 ${isDark ? "border-gray-800" : "border-gray-200"}`}>
          <p className={`text-xs uppercase tracking-widest ${isDark ? "text-gray-500" : "text-gray-400"}`}>
            © 2024 Zaptro Electronics. Engineered for Performance.
          </p>
          <div className="flex items-center gap-4">
            <p className={`text-xs ${isDark ? "text-gray-600" : "text-gray-400"}`}>
              Built with React + Redux Toolkit + Tailwind CSS
            </p>
            <button onClick={scrollToTop} className="p-2 rounded-full bg-purple-600 text-white hover:bg-purple-500 transition-all hover:scale-110 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]" title="Back to top">
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
