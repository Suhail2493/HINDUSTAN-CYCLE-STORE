import { Link, useLocation } from 'react-router-dom';
import { Bike, Phone, Mail, MapPin, Clock, ShieldCheck, Truck, RotateCcw, CreditCard, Sparkles, Wrench } from 'lucide-react';

const Footer = () => {
    const location = useLocation();
    const isAdminRoute = location.pathname.startsWith('/admin');

    if (isAdminRoute) {
        return (
            <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                        <span className="font-['Outfit'] font-black text-gray-900 tracking-tight">HINDUSTAN CYCLE STORE</span>
                        <span className="px-2 py-0.5 rounded-md bg-orange-100 text-orange-700 font-bold text-[10px] tracking-wide">
                            ADMIN PORTAL
                        </span>
                    </div>
                    <p>© {new Date().getFullYear()} Hindustan Cycle Store. Authorized Access Only.</p>
                </div>
            </footer>
        );
    }
    return (
        <footer className="bg-white border-t border-gray-200 mt-auto text-gray-700">
            {/* Top Guarantees Strip */}
            <div className="border-b border-gray-100 bg-gray-50/60 py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center shrink-0">
                                <Truck className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Free Delivery</h4>
                                <p className="text-xs text-gray-500">On all orders above ₹999</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-center md:justify-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center shrink-0">
                                <RotateCcw className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">7 Days Return</h4>
                                <p className="text-xs text-gray-500">Hassle-free replacement policy</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-center md:justify-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center shrink-0">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">100% Genuine</h4>
                                <p className="text-xs text-gray-500">Authorized brand warranty</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-center md:justify-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center shrink-0">
                                <CreditCard className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Secure Payments</h4>
                                <p className="text-xs text-gray-500">UPI, Cards & EMI via Razorpay</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10 mb-12">
                    
                    {/* Brand Overview */}
                    <div className="lg:col-span-2 space-y-4">
                        <Link to="/" className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-sm">
                                <Bike className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-['Outfit'] font-black text-xl tracking-tight text-gray-900">
                                HINDUSTAN <span className="text-orange-500">CYCLE</span>
                            </span>
                        </Link>
                        <p className="text-sm text-gray-600 leading-relaxed max-w-sm">
                            Your trusted cycling hub in Kushinagar, Uttar Pradesh since 1980. Authorized retailer for Hero, Hercules, Avon, Atlas, Leader, Trek, and Firefox.
                        </p>
                        
                        <div className="pt-2 flex flex-wrap gap-2 text-xs font-medium text-gray-500">
                            <span className="px-2.5 py-1 bg-gray-100 rounded-md">Hero</span>
                            <span className="px-2.5 py-1 bg-gray-100 rounded-md">Hercules</span>
                            <span className="px-2.5 py-1 bg-gray-100 rounded-md">Avon</span>
                            <span className="px-2.5 py-1 bg-gray-100 rounded-md">Atlas</span>
                            <span className="px-2.5 py-1 bg-gray-100 rounded-md">Leader</span>
                            <span className="px-2.5 py-1 bg-gray-100 rounded-md">Trek</span>
                        </div>
                    </div>

                    {/* Quick Explore */}
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-4">
                            Explore
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link to="/shop" className="text-gray-600 hover:text-orange-600 transition-colors">
                                    Shop All Cycles
                                </Link>
                            </li>
                            <li>
                                <Link to="/cycle-finder" className="text-gray-600 hover:text-orange-600 flex items-center gap-1.5 transition-colors">
                                    <Sparkles className="w-3.5 h-3.5 text-orange-500" /> Cycle Finder Quiz
                                </Link>
                            </li>
                            <li>
                                <Link to="/services" className="text-gray-600 hover:text-orange-600 flex items-center gap-1.5 transition-colors">
                                    <Wrench className="w-3.5 h-3.5 text-orange-500" /> Service & Repairs
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-gray-600 hover:text-orange-600 transition-colors">
                                    Our Story & Heritage
                                </Link>
                            </li>
                            <li>
                                <Link to="/profile" className="text-gray-600 hover:text-orange-600 transition-colors">
                                    My Orders & Account
                                </Link>
                            </li>
                            <li>
                                <Link to="/track-order" className="text-gray-600 hover:text-orange-600 flex items-center gap-1.5 transition-colors">
                                    <Truck className="w-3.5 h-3.5 text-orange-500" /> Track Order Status
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-4">
                            Categories
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link to="/shop?category=MTB" className="text-gray-600 hover:text-orange-600 transition-colors">
                                    Mountain Bikes (MTB)
                                </Link>
                            </li>
                            <li>
                                <Link to="/shop?category=Hybrid" className="text-gray-600 hover:text-orange-600 transition-colors">
                                    Hybrid & City Commuter
                                </Link>
                            </li>
                            <li>
                                <Link to="/shop?category=Road" className="text-gray-600 hover:text-orange-600 transition-colors">
                                    Road & Speed Bikes
                                </Link>
                            </li>
                            <li>
                                <Link to="/shop?category=Classic" className="text-gray-600 hover:text-orange-600 transition-colors">
                                    Classic 22" Roadsters
                                </Link>
                            </li>
                            <li>
                                <Link to="/shop?category=Kids" className="text-gray-600 hover:text-orange-600 transition-colors">
                                    Kids & Teens Cycles
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Store Info & Contact */}
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-4">
                            Store Location
                        </h4>
                        <div className="space-y-3 text-sm text-gray-600">
                            <div className="flex items-start gap-2.5">
                                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                                <span>Hata, Kushinagar, Uttar Pradesh 274203</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                                <a href="tel:+918953110729" className="hover:text-orange-600 transition-colors">
                                    +91 89531 10729
                                </a>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                                <a href="mailto:ansarisuhail307@gmail.com" className="hover:text-orange-600 transition-colors break-all">
                                    ansarisuhail307@gmail.com
                                </a>
                            </div>
                            <div className="flex items-center gap-2.5 text-xs text-gray-500 pt-1">
                                <Clock className="w-4 h-4 text-orange-500 shrink-0" />
                                <span>Open daily: 9:00 AM – 8:00 PM</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
                    <p className="text-center sm:text-left">
                        © {new Date().getFullYear()} <span className="font-bold text-gray-800">Hindustan Cycle Store</span>. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1.5 text-gray-600">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Store Open Today
                        </span>
                        <span>•</span>
                        <span>Powered by Razorpay Secure Checkout</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
