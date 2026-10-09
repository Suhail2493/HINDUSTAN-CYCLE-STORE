import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, Heart, Package, LogOut, ChevronDown, Bike, Search, Phone, Mail, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['All', 'MTB', 'Hybrid', 'Road', 'Classic', 'Kids'];

const Navbar = () => {
    const { user, logout, cart } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    const cartCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        setDropdownOpen(false);
    }, [location.pathname]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isAdmin = user && (user.role === 'ROLE_ADMIN' || user.email === 'admin@example.com');

    const handleSearch = (e) => {
        e.preventDefault();
        const query = e.target.search.value;
        if (query.trim()) {
            navigate(`/shop?search=${encodeURIComponent(query)}`);
        }
    };

    return (
        <header className="w-full bg-white flex flex-col z-50 shadow-sm relative">
            {/* Top Bar - Contact Info */}
            <div className="bg-gray-100 text-gray-600 text-xs py-1.5 hidden md:block border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <span className="font-medium">Welcome to Hindustan Cycle Store</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="tel:+918953110729" className="flex items-center gap-1 hover:text-orange-500 transition-colors">
                            <Phone className="w-3.5 h-3.5" /> +91 89531 10729
                        </a>
                        <a href="mailto:ansarisuhail307@gmail.com" className="flex items-center gap-1 hover:text-orange-500 transition-colors">
                            <Mail className="w-3.5 h-3.5" /> ansarisuhail307@gmail.com
                        </a>
                        <Link to="/track-order" className="flex items-center gap-1 hover:text-orange-500 transition-colors font-medium">
                            <Truck className="w-3.5 h-3.5" /> Track Order
                        </Link>
                        <Link to="/#contact" className="font-semibold text-orange-500 hover:text-orange-600 transition-colors">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="border-b border-gray-100 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-5">
                    <div className="flex justify-between items-center gap-6 lg:gap-10">
                        
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 sm:gap-3 lg:gap-4 flex-shrink-0">
                            <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-orange-500 flex items-center justify-center shadow-sm">
                                <Bike className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                            </div>
                            <div className="flex flex-col justify-center">
                                <span className="font-['Outfit'] font-black text-xl sm:text-3xl lg:text-4xl leading-none text-gray-900 tracking-tight">HINDUSTAN</span>
                                <span className="font-['Outfit'] font-bold text-[10px] sm:text-base lg:text-lg leading-tight text-orange-500 tracking-widest sm:tracking-[0.2em] uppercase mt-0.5 sm:mt-1">Cycle Store</span>
                            </div>
                        </Link>

                        {/* Search Bar (Desktop) */}
                        <div className="hidden md:flex flex-1 max-w-2xl mx-4 lg:mx-8">
                            <form onSubmit={handleSearch} className="w-full relative flex items-center">
                                <Search className="absolute left-4 w-5 h-5 text-gray-400 pointer-events-none" />
                                <input
                                    type="text"
                                    name="search"
                                    placeholder="Search for mountain bikes, road cycles, accessories..."
                                    className="w-full pl-11 pr-24 py-3 bg-gray-50/50 border border-gray-300 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all shadow-inner"
                                />
                                <button type="submit" className="absolute right-1.5 top-1.5 bottom-1.5 px-6 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center shadow-sm">
                                    Search
                                </button>
                            </form>
                        </div>

                        {/* Right Actions */}
                        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 flex-shrink-0">
                            
                            {/* Search Icon (Mobile) */}
                            <button aria-label="Open search" className="md:hidden p-2 text-gray-600 hover:text-orange-500 transition-colors">
                                <Search className="w-5 h-5" />
                            </button>

                            {/* Wishlist */}
                            <Link to="/profile?tab=wishlist" aria-label="Wishlist" className="hidden sm:flex flex-col items-center gap-1 text-gray-600 hover:text-orange-500 transition-colors group">
                                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                <span className="text-[10px] font-medium uppercase">Wishlist</span>
                            </Link>

                            {/* Cart */}
                            <Link to="/cart" aria-label="Shopping Cart" className="relative flex flex-col items-center gap-1 text-gray-600 hover:text-orange-500 transition-colors group px-2">
                                <div className="relative">
                                    <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                    <AnimatePresence>
                                        {cartCount > 0 && (
                                            <motion.span
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                exit={{ scale: 0 }}
                                                className="absolute -top-2 -right-2 w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center text-[9px] font-bold text-white border border-white"
                                            >
                                                {cartCount}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </div>
                                <span className="text-[10px] font-medium uppercase hidden sm:block">Cart</span>
                            </Link>

                            {/* User / Login (Desktop) */}
                            <div className="hidden md:block">
                                {user ? (
                                    <div className="relative" ref={dropdownRef}>
                                        <button
                                            aria-label="User Menu"
                                            onClick={() => setDropdownOpen(!dropdownOpen)}
                                            className="flex items-center gap-2 p-1 pl-2 pr-3 rounded-full border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors"
                                        >
                                            <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                                <User className="w-3.5 h-3.5" />
                                            </div>
                                            <span className="text-sm font-medium text-gray-700 max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                                            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        <AnimatePresence>
                                            {dropdownOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    transition={{ duration: 0.15 }}
                                                    className="absolute right-0 mt-2 w-56 rounded-xl border border-gray-100 bg-white shadow-lg overflow-hidden py-2 z-50"
                                                >
                                                    <div className="px-4 py-3 border-b border-gray-100 mb-2 bg-gray-50/50">
                                                        <p className="text-sm text-gray-900 font-bold truncate">{user.name}</p>
                                                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                                    </div>
                                                    
                                                    {isAdmin && (
                                                        <DropdownItem to="/admin/dashboard" icon={<Menu className="w-4 h-4" />} label="Admin Dashboard" onClick={() => setDropdownOpen(false)} />
                                                    )}
                                                    <DropdownItem to="/profile" icon={<User className="w-4 h-4" />} label="My Profile" onClick={() => setDropdownOpen(false)} />
                                                    <DropdownItem to="/profile?tab=orders" icon={<Package className="w-4 h-4" />} label="My Orders" onClick={() => setDropdownOpen(false)} />
                                                    <DropdownItem to="/track-order" icon={<Truck className="w-4 h-4" />} label="Track Order" onClick={() => setDropdownOpen(false)} />
                                                    
                                                    <div className="border-t border-gray-100 mt-2 pt-2">
                                                        <button
                                                            onClick={handleLogout}
                                                            className="w-full flex items-center gap-3 px-4 py-2 text-red-500 hover:bg-red-50 transition-colors text-sm font-medium"
                                                        >
                                                            <LogOut className="w-4 h-4" />
                                                            Logout
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ) : (
                                    <Link to="/login" aria-label="Login" className="flex flex-col items-center gap-1 text-gray-600 hover:text-orange-500 transition-colors group">
                                        <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                        <span className="text-[10px] font-medium uppercase">Login</span>
                                    </Link>
                                )}
                            </div>

                            {/* Mobile Menu Toggle */}
                            <button
                                aria-label="Toggle mobile menu"
                                onClick={() => setIsOpen(!isOpen)}
                                className="md:hidden p-2 -mr-2 text-gray-600 hover:text-orange-500 transition-colors"
                            >
                                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Categories Sub-Nav (Desktop) */}
            <div className="hidden md:block border-b border-gray-200 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center gap-8">
                        <Link to="/shop" className="py-2.5 text-sm font-bold text-gray-900 hover:text-orange-500 transition-colors flex items-center gap-2 border-b-2 border-transparent hover:border-orange-500">
                            <Menu className="w-4 h-4" /> All Categories
                        </Link>
                        {CATEGORIES.slice(1).map((cat) => (
                            <Link 
                                key={cat} 
                                to={`/shop?category=${cat}`} 
                                className="py-2.5 text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors border-b-2 border-transparent hover:border-orange-500"
                            >
                                {cat}
                            </Link>
                        ))}
                        <Link to="/about" className="py-2.5 text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors border-b-2 border-transparent hover:border-orange-500">
                            About Us
                        </Link>
                        <Link to="/services" className="py-2.5 text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors border-b-2 border-transparent hover:border-orange-500">
                            Services
                        </Link>
                        <Link to="/cycle-finder" className="py-2.5 text-sm font-bold text-orange-600 hover:text-orange-700 transition-colors border-b-2 border-transparent hover:border-orange-600 flex items-center gap-1.5">
                            <span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span></span> AI Cycle Finder
                        </Link>
                    </nav>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/50 z-40 md:hidden"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                            className="fixed top-0 left-0 bottom-0 w-[80%] max-w-[300px] bg-white z-50 flex flex-col shadow-2xl md:hidden"
                        >
                            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                                {user ? (
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">{user.name}</p>
                                            <Link to="/profile" className="text-xs text-orange-500 font-medium" onClick={() => setIsOpen(false)}>View Profile</Link>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">Welcome Guest</p>
                                            <Link to="/login" className="text-xs text-orange-500 font-medium" onClick={() => setIsOpen(false)}>Login / Register</Link>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex-1 overflow-y-auto py-2">
                                <div className="px-4 py-3">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Categories</p>
                                    <div className="flex flex-col">
                                        {CATEGORIES.map((cat) => (
                                            <Link 
                                                key={cat} 
                                                to={cat === 'All' ? '/shop' : `/shop?category=${cat}`}
                                                className="py-2.5 text-sm font-medium text-gray-700 border-b border-gray-50 flex items-center justify-between"
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {cat} Cycles
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                                
                                <div className="px-4 py-3 bg-gray-50 mt-4">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Account</p>
                                    <div className="flex flex-col">
                                        {isAdmin && (
                                            <Link to="/admin/dashboard" className="py-2.5 text-sm font-bold text-orange-500" onClick={() => setIsOpen(false)}>Admin Dashboard</Link>
                                        )}
                                        <Link to="/profile" className="py-2.5 text-sm font-medium text-gray-700" onClick={() => setIsOpen(false)}>My Profile</Link>
                                        <Link to="/profile?tab=orders" className="py-2.5 text-sm font-medium text-gray-700" onClick={() => setIsOpen(false)}>My Orders</Link>
                                        <Link to="/track-order" className="py-2.5 text-sm font-medium text-gray-700 flex items-center gap-2" onClick={() => setIsOpen(false)}>
                                            <Truck className="w-4 h-4 text-orange-500" /> Track Order
                                        </Link>
                                        <Link to="/profile?tab=wishlist" className="py-2.5 text-sm font-medium text-gray-700" onClick={() => setIsOpen(false)}>Wishlist</Link>
                                        <Link to="/about" className="py-2.5 text-sm font-medium text-gray-700" onClick={() => setIsOpen(false)}>About Us</Link>
                                        <Link to="/services" className="py-2.5 text-sm font-medium text-gray-700" onClick={() => setIsOpen(false)}>Services</Link>
                                        <Link to="/cycle-finder" className="py-2.5 text-sm font-bold text-orange-500 flex items-center gap-2" onClick={() => setIsOpen(false)}>AI Cycle Finder <span className="bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded text-[10px]">NEW</span></Link>
                                        <a href="/#contact" className="py-2.5 text-sm font-medium text-orange-500" onClick={() => setIsOpen(false)}>Contact Us</a>
                                    </div>
                                </div>
                            </div>
                            
                            {user && (
                                <div className="p-4 border-t border-gray-100">
                                    <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-2.5 text-red-500 font-medium border border-red-200 rounded-lg bg-red-50">
                                        <LogOut className="w-4 h-4" /> Logout
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
};

const DropdownItem = ({ to, icon, label, onClick }) => (
    <Link
        to={to}
        onClick={onClick}
        className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:text-orange-500 hover:bg-orange-50 transition-colors text-sm font-medium"
    >
        <span className="text-gray-400">{icon}</span>
        {label}
    </Link>
);

export default Navbar;
