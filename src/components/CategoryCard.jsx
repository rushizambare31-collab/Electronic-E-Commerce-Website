import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const CategoryCard = ({ category, count }) => {
  const navigate = useNavigate();
  const { mode } = useSelector((s) => s.theme);
  const isDark = mode === "dark";

  return (
    <div
      onClick={() => navigate(`/products?category=${category.slug}`)}
      className={`group relative rounded-2xl p-6 border cursor-pointer transition-all duration-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:-translate-y-2 overflow-hidden ${
        isDark
          ? "bg-gradient-to-br from-gray-800/80 to-gray-900/80 border-gray-700/50 hover:border-purple-500/50"
          : "bg-white border-gray-200 hover:border-purple-300 hover:shadow-[0_4px_20px_rgba(168,85,247,0.1)]"
      }`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      <div className="relative z-10">
        <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform duration-300">
          {category.icon}
        </span>
        <h3 className={`font-semibold text-lg mb-1 group-hover:text-purple-300 transition-colors ${isDark ? "text-white" : "text-gray-900"}`}>
          {category.name}
        </h3>
        <p className={`text-sm mb-2 ${isDark ? "text-gray-400" : "text-gray-500"}`}>{category.desc}</p>
        {count !== undefined && (
          <span className="text-xs text-purple-400 font-medium">{count} Products →</span>
        )}
      </div>
    </div>
  );
};

export default CategoryCard;
