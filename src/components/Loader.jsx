const Loader = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-32 h-32 relative flex items-center justify-center">
        {/* Glow */}
        <div className="absolute inset-0 rounded-xl bg-blue-500/20 blur-xl animate-pulse"></div>

        {/* Rotating Border */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 animate-spin blur-sm"></div>

        {/* Inner Box */}
        <div className="absolute inset-0 m-auto w-28 h-28 bg-gray-900 dark:bg-gray-900 rounded-full flex items-center justify-center overflow-hidden">
          {/* Icon Container */}
          <div className="relative w-16 h-16">
            {/* Mobile */}
            <svg className="icon-swap absolute inset-0 text-cyan-400" style={{ animationDelay: "0s" }}
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="7" y="2" width="10" height="20" rx="2" />
              <circle cx="12" cy="18" r="1" />
            </svg>
            {/* Laptop */}
            <svg className="icon-swap absolute inset-0 text-blue-400" style={{ animationDelay: "0.7s" }}
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <path d="M2 18h20" />
            </svg>
            {/* Headphones */}
            <svg className="icon-swap absolute inset-0 text-indigo-400" style={{ animationDelay: "1.4s" }}
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 14v4" /><path d="M20 14v4" /><path d="M4 14a8 8 0 0 1 16 0" />
            </svg>
            {/* Watch */}
            <svg className="icon-swap absolute inset-0 text-purple-400" style={{ animationDelay: "2.1s" }}
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" /><path d="M12 7v5l3 2" /><path d="M9 2h6M9 22h6" />
            </svg>
          </div>
          {/* Shine */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-blue-500/10 to-transparent animate-pulse"></div>
        </div>

        {/* Corner Pings */}
        <span className="absolute -top-1 -left-1 w-2 h-2 bg-blue-500 rounded-full animate-ping"></span>
        <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-purple-500 rounded-full animate-ping" style={{ animationDelay: "0.5s" }}></span>
      </div>
    </div>
  );
};

export default Loader;
