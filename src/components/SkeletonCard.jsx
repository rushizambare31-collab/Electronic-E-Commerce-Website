import { useSelector } from "react-redux";

const SkeletonCard = () => {
  const { mode } = useSelector((s) => s.theme);
  const isDark = mode === "dark";

  return (
    <div className={`rounded-2xl overflow-hidden border animate-pulse ${isDark ? "bg-gray-800/60 border-gray-700/50" : "bg-white border-gray-200"}`}>
      <div className={`h-52 ${isDark ? "bg-gray-700/50" : "bg-gray-200"}`} />
      <div className="p-4 space-y-3">
        <div className={`h-3 rounded-full w-20 ${isDark ? "bg-gray-700" : "bg-gray-200"}`} />
        <div className={`h-4 rounded-full w-full ${isDark ? "bg-gray-700" : "bg-gray-200"}`} />
        <div className={`h-4 rounded-full w-3/4 ${isDark ? "bg-gray-700" : "bg-gray-200"}`} />
        <div className="flex justify-between items-center pt-2">
          <div className={`h-5 rounded-full w-16 ${isDark ? "bg-gray-700" : "bg-gray-200"}`} />
          <div className={`h-8 rounded-lg w-16 ${isDark ? "bg-gray-700" : "bg-gray-200"}`} />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
