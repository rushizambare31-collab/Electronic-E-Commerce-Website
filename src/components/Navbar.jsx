import { Link, NavLink } from "react-router-dom";
import { Home as HomeIcon, ShoppingBag, Info, Phone, ShoppingCart, MapPin, Heart, Menu, X, Sun, Moon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { FaCaretDown } from "react-icons/fa";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/clerk-react";
import { fetchCurrentAddress } from "../redux/addressSlice";
import { toggleTheme } from "../redux/themeSlice";
import SearchBar from "./SearchBar";
import { useState, useEffect } from "react";

const navLinks = [
    { name: "Home", path: "/home", icon: <HomeIcon size={18} /> },
    { name: "Products", path: "/products", icon: <ShoppingBag size={18} /> },
    { name: "About", path: "/about", icon: <Info size={18} /> },
    { name: "Contact", path: "/contact", icon: <Phone size={18} /> },
];

const Navbar = () => {
    const dispatch = useDispatch();
    const { address, loading } = useSelector((state) => state.address);
    const { totalQuantity } = useSelector((state) => state.cart);
    const wishlistCount = useSelector((state) => state.wishlist.items.length);
    const { mode } = useSelector((state) => state.theme);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLocationClick = () => {
        dispatch(fetchCurrentAddress());
    };

    const isDark = mode === "dark";

    return (
        <>
            <div className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
                ? isDark ? "bg-gray-900/95 backdrop-blur-md shadow-lg shadow-black/20 h-14" : "bg-white/95 backdrop-blur-md shadow-lg shadow-gray-200/50 h-14"
                : isDark ? "bg-gray-900 h-16" : "bg-white h-16 border-b border-gray-200"
                }`}>
                <div className="max-w-[1400px] mx-auto h-full flex items-center px-4 md:px-8 justify-between">
                    {/* Logo + Location */}
                    <div className="flex items-center gap-6 lg:gap-10">
                        <h1 className={`text-[26px] cursor-pointer font-serif transition-all ${scrolled ? "text-[22px]" : ""} ${isDark ? "text-white" : "text-gray-900"}`}>
                            <div className="flex items-center w-40 ">
                                <Link className="flex items-center gap-3 " to={"/"}>
                                    <img className="size-10 rounded-[10px]" src="/Zaptro Icon.png" alt="Zaptro Icon" />
                                    <span className="text-2xl font-serif">
                                        <span className="text-red-500">Z</span>aptro
                                    </span>
                                </Link>
                            </div>

                        </h1>

                        <div onClick={handleLocationClick} className="hidden md:flex items-center gap-1 cursor-pointer hover:opacity-80">
                            <MapPin size={18} className={isDark ? "text-gray-300" : "text-gray-600"} />
                            <span className={`font-medium text-xs max-w-[180px] truncate ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                                {loading ? "Fetching..." : address || "Add Address"}
                            </span>
                            <FaCaretDown size={10} className={isDark ? "text-gray-400" : "text-gray-500"} />
                        </div>
                    </div>

                    {/* Search Bar - Desktop */}
                    <div className="hidden lg:block">
                        <SearchBar />
                    </div>

                    {/* Nav Links - Desktop */}
                    <div className="hidden lg:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    `relative flex items-center gap-1.5 font-medium text-sm transition-all duration-300 hover:scale-105
                                    ${isActive
                                        ? isDark ? "text-white" : "text-purple-600"
                                        : isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"
                                    }
                                    after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-purple-500 after:transition-all after:duration-500
                                    ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}
                                    `
                                }
                            >
                                {link.icon}
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3">
                        {/* Wishlist */}
                        <NavLink to="/wishlist" className="relative p-2 rounded-lg hover:bg-gray-800/50 transition-colors">
                            <Heart size={20} className={isDark ? "text-gray-300" : "text-gray-600"} />
                            {wishlistCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold px-1">
                                    {wishlistCount}
                                </span>
                            )}
                        </NavLink>

                        {/* Cart */}
                        <NavLink to="/cart" className="relative p-2 rounded-lg hover:bg-gray-800/50 transition-colors">
                            <ShoppingCart size={20} className={isDark ? "text-gray-300" : "text-gray-600"} />
                            {totalQuantity > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-purple-500 text-white text-[10px] font-bold px-1 animate-bounce">
                                    {totalQuantity}
                                </span>
                            )}
                        </NavLink>

                        {/* Theme Toggle */}
                        <button
                            onClick={() => dispatch(toggleTheme())}
                            className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${isDark ? "hover:bg-gray-800 text-yellow-400" : "hover:bg-gray-200 text-gray-700"
                                }`}
                            aria-label="Toggle theme"
                        >
                            {isDark ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        {/* Auth */}
                        <div className="hidden md:flex items-center gap-2 ml-1">
                            <SignedIn>
                                <UserButton />
                            </SignedIn>
                            <SignedOut>
                                <SignInButton>
                                    <div className="px-3 py-1.5 rounded-full text-purple-400 font-medium text-sm border border-purple-500 transition-all duration-300 hover:bg-purple-500 hover:text-white hover:shadow-[0_0_15px_#a855f7] hover:scale-105 active:scale-95 cursor-pointer">
                                        SIGN IN
                                    </div>
                                </SignInButton>
                                <SignUpButton>
                                    <div className="px-3 py-1.5 rounded-full bg-purple-600 text-white font-medium text-sm transition-all duration-300 hover:bg-purple-500 hover:shadow-[0_0_15px_#a855f7] hover:scale-105 active:scale-95 cursor-pointer">
                                        SIGN UP
                                    </div>
                                </SignUpButton>
                            </SignedOut>
                        </div>

                        {/* Mobile Menu Button */}
                        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-800/50 transition-colors">
                            {mobileOpen ? <X size={22} className={isDark ? "text-white" : "text-gray-900"} /> : <Menu size={22} className={isDark ? "text-white" : "text-gray-900"} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileOpen && (
                <div className={`fixed inset-0 z-40 pt-16 ${isDark ? "bg-gray-950/98" : "bg-white/98"} backdrop-blur-sm lg:hidden`}>
                    <div className="max-w-md mx-auto px-6 py-8 space-y-6">
                        <SearchBar mobile />
                        <div className="space-y-2">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setMobileOpen(false)}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium transition-all ${isActive
                                            ? "bg-purple-600 text-white"
                                            : isDark ? "text-gray-300 hover:bg-gray-800" : "text-gray-700 hover:bg-gray-100"
                                        }`
                                    }
                                >
                                    {link.icon} {link.name}
                                </NavLink>
                            ))}
                            <NavLink to="/wishlist" onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium ${isDark ? "text-gray-300 hover:bg-gray-800" : "text-gray-700 hover:bg-gray-100"}`}>
                                <Heart size={18} /> Wishlist {wishlistCount > 0 && <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{wishlistCount}</span>}
                            </NavLink>
                            <NavLink to="/cart" onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium ${isDark ? "text-gray-300 hover:bg-gray-800" : "text-gray-700 hover:bg-gray-100"}`}>
                                <ShoppingCart size={18} /> Cart {totalQuantity > 0 && <span className="ml-auto bg-purple-500 text-white text-xs px-2 py-0.5 rounded-full">{totalQuantity}</span>}
                            </NavLink>
                        </div>
                        <div className="flex items-center gap-3 pt-4 border-t border-gray-800">
                            <SignedOut>
                                <SignInButton><div className="flex-1 text-center py-3 rounded-xl border border-purple-500 text-purple-400 font-medium cursor-pointer">Sign In</div></SignInButton>
                                <SignUpButton><div className="flex-1 text-center py-3 rounded-xl bg-purple-600 text-white font-medium cursor-pointer">Sign Up</div></SignUpButton>
                            </SignedOut>
                            <SignedIn><UserButton /></SignedIn>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;