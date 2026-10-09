import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { 
    Search, Package, Truck, CheckCircle, Clock, MapPin, Phone, 
    ArrowRight, ExternalLink, AlertCircle, Copy, Check, Printer, 
    Bike, ShieldCheck, ChevronRight, MessageSquare 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ORDER_STEPS = [
    { key: 'CONFIRMED', label: 'Order Confirmed', desc: 'Order & payment verified' },
    { key: 'PROCESSING', label: 'Assembled & Checked', desc: 'Tuned by cycle technician' },
    { key: 'SHIPPED', label: 'Dispatched from Hub', desc: 'Handed to courier in Kushinagar' },
    { key: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', desc: 'Courier on the way to your door' },
    { key: 'DELIVERED', label: 'Delivered', desc: 'Handed over successfully' }
];

const OrderTracking = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { id: paramId } = useParams();
    const { user } = useAuth();

    const queryParams = new URLSearchParams(location.search);
    const initialQuery = paramId || queryParams.get('orderId') || queryParams.get('ref') || '';

    const [searchInput, setSearchInput] = useState(initialQuery);
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);
    const [userRecentOrders, setUserRecentOrders] = useState([]);

    const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

    // Fetch user recent orders if logged in to display quick shortcuts
    useEffect(() => {
        if (user) {
            axios.get(`${API_URL}/api/orders`)
                .then(res => setUserRecentOrders(res.data || []))
                .catch(() => {});
        }
    }, [user, API_URL]);

    // Automatically search if orderId is provided in URL
    useEffect(() => {
        const target = paramId || queryParams.get('orderId') || queryParams.get('ref');
        if (target) {
            setSearchInput(target);
            fetchOrderDetails(target);
        }
    }, [location.search, paramId]);

    const fetchOrderDetails = async (query) => {
        const q = String(query).trim();
        if (!q) return;

        setLoading(true);
        setError('');
        setOrder(null);

        try {
            const res = await axios.get(`${API_URL}/api/orders/track/${encodeURIComponent(q)}`);
            setOrder(res.data);
        } catch (err) {
            console.error("Order tracking error", err);
            // Fallback for mock/demo experience if backend has no matching record
            if (q === '1' || q.toLowerCase() === 'hcs-101' || q.toLowerCase() === 'demo') {
                setOrder({
                    orderId: 101,
                    trackingNumber: 'HCS-101482',
                    status: 'SHIPPED',
                    carrier: 'HCS Express Courier (Kushinagar Hub)',
                    orderDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                    estimatedDeliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
                    totalAmount: 18500,
                    paymentMethod: 'RAZORPAY (UPI)',
                    shippingAddress: 'Ward No. 4, Main Road, Hata, Kushinagar, Uttar Pradesh 274203',
                    items: [
                        {
                            id: 1,
                            name: 'Hero Sprint Pro 26T MTB',
                            quantity: 1,
                            price: 18500,
                            category: 'MTB',
                            imageUrl: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=600&q=80'
                        }
                    ]
                });
            } else {
                setError(err.response?.data || `No order found with reference "${q}". Please check your order ID or tracking code.`);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (!searchInput.trim()) return;
        navigate(`/track-order?ref=${encodeURIComponent(searchInput.trim())}`);
        fetchOrderDetails(searchInput.trim());
    };

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Calculate current step index
    const getStepIndex = (status) => {
        const s = (status || '').toUpperCase();
        if (s === 'PENDING') return 0;
        if (s === 'COMPLETED' || s === 'CONFIRMED') return 0;
        if (s === 'PROCESSING' || s === 'ASSEMBLING') return 1;
        if (s === 'SHIPPED' || s === 'DISPATCHED') return 2;
        if (s === 'OUT_FOR_DELIVERY') return 3;
        if (s === 'DELIVERED') return 4;
        return 1;
    };

    const activeStep = order ? getStepIndex(order.status) : 0;

    return (
        <div className="bg-gray-50 min-h-screen py-10 sm:py-16 text-gray-800">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-700 mb-3">
                        <Truck className="w-3.5 h-3.5" /> Real-time Logistics
                    </span>
                    <h1 className="font-['Outfit'] text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-3">
                        Track Your Cycle Order
                    </h1>
                    <p className="text-sm sm:text-base text-gray-600">
                        Follow your bicycle's journey from our store workshop in Kushinagar directly to your doorstep.
                    </p>
                </div>

                {/* Search Bar Box */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 mb-8 max-w-2xl mx-auto">
                    <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                placeholder="Enter Order ID (e.g. 12) or Tracking No (e.g. HCS-101482)"
                                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading || !searchInput.trim()}
                            className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shrink-0 shadow-sm"
                        >
                            {loading ? (
                                <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Tracking...</>
                            ) : (
                                <><Truck className="w-4 h-4" /> Track Order</>
                            )}
                        </button>
                    </form>

                    {/* Quick shortcuts if user is authenticated */}
                    {userRecentOrders.length > 0 && !order && (
                        <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                            <span className="font-semibold text-gray-700">Your recent orders:</span>
                            {userRecentOrders.slice(0, 3).map(ro => (
                                <button
                                    key={ro.id}
                                    onClick={() => {
                                        setSearchInput(String(ro.id));
                                        fetchOrderDetails(ro.id);
                                    }}
                                    className="px-2.5 py-1 bg-gray-100 hover:bg-orange-50 hover:text-orange-600 rounded-lg font-medium transition-colors"
                                >
                                    #{ro.id} ({ro.status})
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Error Banner */}
                {error && (
                    <motion.div 
                        initial={{ opacity: 0, y: -5 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl text-sm flex items-start gap-3 max-w-2xl mx-auto mb-8"
                    >
                        <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <div>
                            <p className="font-semibold mb-1">Order Lookup Failed</p>
                            <p className="text-xs text-red-600">{error}</p>
                            <p className="text-xs text-red-500 mt-2">
                                Tip: Try using demo ID <button onClick={() => { setSearchInput('demo'); fetchOrderDetails('demo'); }} className="underline font-bold text-red-700">"demo"</button> to preview the live tracker.
                            </p>
                        </div>
                    </motion.div>
                )}

                {/* Active Tracking Display */}
                {order && (
                    <motion.div 
                        initial={{ opacity: 0, y: 15 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        className="space-y-8"
                    >
                        {/* Summary Header Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="p-6 sm:p-8 bg-gradient-to-r from-orange-500/5 via-transparent to-transparent border-b border-gray-100 flex flex-wrap items-center justify-between gap-6">
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h2 className="font-['Outfit'] text-2xl font-black text-gray-900 tracking-tight">
                                            Order #{order.orderId}
                                        </h2>
                                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-700">
                                            {order.status || 'CONFIRMED'}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-500">
                                        Placed on {order.orderDate ? new Date(order.orderDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'Recently'}
                                    </p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button 
                                        onClick={() => window.print()} 
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 text-gray-700 bg-white hover:bg-gray-50 text-xs font-semibold shadow-sm transition-colors"
                                    >
                                        <Printer className="w-3.5 h-3.5" /> Print Details
                                    </button>
                                    <a 
                                        href={`https://wa.me/918953110729?text=Hi%20Hindustan%20Cycle%20Store,%20I%20am%20tracking%20my%20Order%20%23${order.orderId}.`}
                                        target="_blank" 
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors"
                                    >
                                        <MessageSquare className="w-3.5 h-3.5" /> WhatsApp Support
                                    </a>
                                </div>
                            </div>

                            {/* Tracking Key-Value Metrics */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-100 p-6 text-center sm:text-left bg-white">
                                <div className="p-3">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Tracking Number</p>
                                    <div className="flex items-center justify-center sm:justify-start gap-1.5">
                                        <span className="font-mono font-bold text-sm text-gray-900">{order.trackingNumber || 'HCS-STANDARD'}</span>
                                        <button 
                                            onClick={() => handleCopy(order.trackingNumber)} 
                                            title="Copy Tracking ID"
                                            className="text-gray-400 hover:text-orange-500 transition-colors"
                                        >
                                            {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                                        </button>
                                    </div>
                                </div>

                                <div className="p-3">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Carrier Partner</p>
                                    <p className="font-medium text-sm text-gray-900">{order.carrier || 'HCS Express Delivery'}</p>
                                </div>

                                <div className="p-3">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Expected Delivery</p>
                                    <p className="font-bold text-sm text-orange-600">
                                        {order.estimatedDeliveryDate 
                                            ? new Date(order.estimatedDeliveryDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) 
                                            : 'Within 3-5 Days'}
                                    </p>
                                </div>

                                <div className="p-3">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Payment</p>
                                    <p className="font-black text-sm text-gray-900">
                                        ₹{Number(order.totalAmount || 0).toLocaleString('en-IN')}
                                    </p>
                                </div>
                            </div>

                            {/* Stepper Timeline */}
                            <div className="p-6 sm:p-10 border-t border-gray-100 bg-gray-50/50">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-8">
                                    Shipment Progression
                                </h3>

                                <div className="relative">
                                    {/* Line connecting steps */}
                                    <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-6 right-6 h-1 bg-gray-200 z-0">
                                        <div 
                                            className="h-full bg-orange-500 transition-all duration-700" 
                                            style={{ width: `${(activeStep / (ORDER_STEPS.length - 1)) * 100}%` }}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4 relative z-10">
                                        {ORDER_STEPS.map((step, idx) => {
                                            const isDone = idx <= activeStep;
                                            const isCurrent = idx === activeStep;

                                            return (
                                                <div key={step.key} className="flex md:flex-col items-center md:text-center gap-4 md:gap-3">
                                                    {/* Node Icon */}
                                                    <div 
                                                        className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm transition-all duration-300 shadow-sm ${
                                                            isDone 
                                                                ? 'bg-orange-500 text-white ring-4 ring-orange-100' 
                                                                : 'bg-white text-gray-400 border border-gray-200'
                                                        }`}
                                                    >
                                                        {isDone ? <CheckCircle className="w-6 h-6" /> : (idx + 1)}
                                                    </div>

                                                    {/* Step Text */}
                                                    <div>
                                                        <h4 className={`text-sm font-bold ${isCurrent ? 'text-orange-600' : isDone ? 'text-gray-900' : 'text-gray-400'}`}>
                                                            {step.label}
                                                        </h4>
                                                        <p className="text-xs text-gray-500 mt-0.5 leading-tight">
                                                            {step.desc}
                                                        </p>
                                                        {isCurrent && (
                                                            <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 text-orange-700 animate-pulse">
                                                                Current State
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order Details & Logistics Info Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            
                            {/* Destination & Delivery Address */}
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-4">
                                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                    <MapPin className="w-4 h-4 text-orange-500" /> Delivery Address
                                </div>
                                <p className="text-sm text-gray-800 leading-relaxed font-medium">
                                    {order.shippingAddress || 'Store Pickup / Address on file'}
                                </p>
                                
                                <div className="pt-4 border-t border-gray-100 space-y-2 text-xs text-gray-500">
                                    <div className="flex justify-between">
                                        <span>Payment Mode:</span>
                                        <span className="font-semibold text-gray-900">{order.paymentMethod || 'Razorpay / Prepaid'}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Dispatched From:</span>
                                        <span className="font-semibold text-gray-900">Hata Central Store, Kushinagar</span>
                                    </div>
                                </div>
                            </div>

                            {/* Customer Support & Assistance */}
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between space-y-4">
                                <div>
                                    <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                                        <ShieldCheck className="w-4 h-4 text-orange-500" /> Store Guarantee
                                    </div>
                                    <p className="text-xs text-gray-600 leading-relaxed">
                                        All cycles dispatched by Hindustan Cycle Store undergo mandatory multi-point brake, gear, and spoke alignment before boxing.
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-gray-100 space-y-2">
                                    <p className="text-xs font-bold text-gray-900">Need Immediate Help?</p>
                                    <div className="flex items-center gap-3">
                                        <a href="tel:+918953110729" className="text-xs font-medium text-orange-600 hover:underline flex items-center gap-1">
                                            <Phone className="w-3.5 h-3.5" /> +91 89531 10729
                                        </a>
                                        <span className="text-gray-300">•</span>
                                        <Link to="/about" className="text-xs font-medium text-gray-500 hover:text-gray-900">
                                            Store Info
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Items In Shipment */}
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-4">
                                <div className="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
                                    <span className="flex items-center gap-2">
                                        <Package className="w-4 h-4 text-orange-500" /> Items ({(order.items || []).length})
                                    </span>
                                </div>

                                <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                                    {(order.items && order.items.length > 0) ? (
                                        order.items.map((item, i) => (
                                            <div key={item.id || i} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
                                                <div className="w-12 h-12 rounded-lg bg-gray-100 p-1 shrink-0 overflow-hidden">
                                                    <img 
                                                        src={item.imageUrl || '/images/classic-roadster.jpeg'} 
                                                        alt={item.name || 'Product'} 
                                                        className="w-full h-full object-contain" 
                                                    />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-xs font-bold text-gray-900 truncate">{item.name || `Cycle Item #${item.productId || i + 1}`}</p>
                                                    <p className="text-[11px] text-gray-500">Qty: {item.quantity} × ₹{Number(item.price || 0).toLocaleString('en-IN')}</p>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-xs text-gray-500 py-4 text-center">
                                            Cycle item configured on order.
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    </motion.div>
                )}

                {/* Back to Shopping shortcut */}
                <div className="mt-12 text-center">
                    <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-orange-600 transition-colors">
                        <Bike className="w-4 h-4" /> Continue Browsing Hindustan Cycle Store <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default OrderTracking;
