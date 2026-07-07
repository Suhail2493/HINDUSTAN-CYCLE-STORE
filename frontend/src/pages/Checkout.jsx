import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { MapPin, ShieldCheck, CreditCard, Loader2, ArrowRight, ShoppingBag, Bike } from 'lucide-react';
import { motion } from 'framer-motion';

const Checkout = () => {
    const { cart, user } = useAuth();
    const navigate = useNavigate();
    const [address, setAddress] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [checkoutError, setCheckoutError] = useState(null);
    const [checkoutSuccess, setCheckoutSuccess] = useState(null);

    if (!user || !cart || cart.items.length === 0) {
        return (
            <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
                <div style={{ height: '72px' }} />
                <div className="flex flex-col items-center justify-center px-4 py-32 sm:py-40 gap-5 sm:gap-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center"
                        style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.15)' }}
                    >
                        <ShoppingBag className="w-9 h-9 sm:w-10 sm:h-10 text-orange-500/60" />
                    </motion.div>
                    <div className="text-center">
                        <h2 className="font-['Outfit'] text-xl sm:text-2xl font-bold text-white mb-2">Checkout Unavailable</h2>
                        <p className="text-sm sm:text-base mb-6" style={{ color: 'var(--text-secondary)' }}>
                            {!user ? 'Please sign in to proceed to checkout.' : 'Your cart is empty.'}
                        </p>
                        <Link to={!user ? '/login' : '/shop'} className="btn-primary">
                            {!user ? 'Sign In' : 'Start Shopping'} <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const total = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const gst = Math.round(total * 0.05);
    const finalTotal = total + gst;

    const loadRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async (e) => {
        e.preventDefault();
        setIsProcessing(true);
        setCheckoutError(null);
        setCheckoutSuccess(null);

        const res = await loadRazorpay();
        if (!res) {
            setCheckoutError('Razorpay SDK failed to load. Are you online?');
            setIsProcessing(false);
            return;
        }

        try {
            const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

            // 1. Create Order on Backend
            const result = await axios.post(`${API_URL}/api/payment/create-order`, { amount: finalTotal });
            const orderDetails = typeof result.data === 'string' ? JSON.parse(result.data) : result.data;

            const options = {
                key: 'rzp_test_S3mFLEzVokJ11b',
                amount: orderDetails.amount,
                currency: orderDetails.currency,
                name: 'Hindustan Cycle Store',
                description: 'Purchase Transaction',
                order_id: orderDetails.id, // ID from Backend
                handler: async function (response) {
                    try {
                        // 2. Verify Payment on Backend
                        await axios.post(`${API_URL}/api/payment/verify-signature`, {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        });

                        // 3. Place the actual order in our database
                        await axios.post(`${API_URL}/api/orders/place?shippingAddress=${encodeURIComponent(address)}&paymentMethod=RAZORPAY`);

                        setCheckoutSuccess("Payment Verified & Order Placed Successfully!");
                        setTimeout(() => {
                            navigate('/profile?tab=orders');
                            window.location.reload();
                        }, 2000);
                    } catch (err) {
                        console.error("Verification Error", err);
                        setCheckoutError("Payment Verification Failed on Server. Please contact support.");
                    }
                },
                prefill: {
                    name: user.name,
                    email: user.email,
                    contact: '9999999999'
                },
                theme: {
                    color: '#F97316'
                }
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();
            setIsProcessing(false);

        } catch (error) {
            console.error("Payment Error", error);
            setCheckoutError("Payment Initiation Failed: " + (error.response?.data || error.message));
            setIsProcessing(false);
        }
    };

    return (
        <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
            <div style={{ height: '72px' }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
                <div className="mb-10 text-center sm:text-left">
                    <h1 className="font-['Outfit'] text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-3">Secure Checkout</h1>
                    <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                        Complete your purchase securely.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    
                    {/* Form Section */}
                    <div className="lg:col-span-7">
                        <form onSubmit={handlePayment} className="space-y-6">
                            
                            {/* Shipping Details */}
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="glass-card p-6 sm:p-8"
                            >
                                <div className="flex items-center gap-3 mb-6 pb-4 border-b" style={{ borderColor: 'var(--border-card)' }}>
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-orange-500/10 text-orange-500">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <h2 className="font-['Outfit'] text-xl font-bold text-white">Shipping Information</h2>
                                </div>
                                
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                                        Full Delivery Address *
                                    </label>
                                    <textarea
                                        required
                                        rows="4"
                                        className="textarea-dark w-full"
                                        placeholder="Flat/House No., Street Name, Landmark, City, State, PIN Code"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                    />
                                    <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                                        Please provide a detailed address for smooth delivery.
                                    </p>
                                </div>
                            </motion.div>

                            {/* Payment Method Details (Display Only) */}
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="glass-card p-6 sm:p-8"
                            >
                                <div className="flex items-center gap-3 mb-6 pb-4 border-b" style={{ borderColor: 'var(--border-card)' }}>
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-500/10 text-blue-400">
                                        <CreditCard className="w-5 h-5" />
                                    </div>
                                    <h2 className="font-['Outfit'] text-xl font-bold text-white">Payment Method</h2>
                                </div>
                                
                                <div className="p-4 rounded-xl border flex items-center gap-4" style={{ background: 'rgba(249,115,22,0.05)', borderColor: 'var(--brand-orange)' }}>
                                    <input type="radio" checked readOnly className="w-4 h-4 accent-orange-500" />
                                    <div className="flex-1">
                                        <p className="font-bold text-white text-sm">Pay online securely with Razorpay</p>
                                        <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>Supports UPI, Credit/Debit Cards, NetBanking</p>
                                    </div>
                                    <ShieldCheck className="w-6 h-6 text-green-500 hidden sm:block" />
                                </div>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                {checkoutError && (
                                    <div className="text-sm font-medium text-red-500 bg-red-500/10 px-4 py-3 rounded-xl border border-red-500/20 mb-4">
                                        {checkoutError}
                                    </div>
                                )}
                                {checkoutSuccess && (
                                    <div className="text-sm font-medium text-green-500 bg-green-500/10 px-4 py-3 rounded-xl border border-green-500/20 mb-4">
                                        {checkoutSuccess}
                                    </div>
                                )}
                                <button
                                    type="submit"
                                    disabled={isProcessing}
                                    className="btn-primary w-full py-4 text-base sm:text-lg justify-center disabled:opacity-50"
                                >
                                    {isProcessing ? (
                                        <><Loader2 className="w-5 h-5 animate-spin" /> Processing Payment...</>
                                    ) : (
                                        <>Pay ₹{finalTotal.toLocaleString('en-IN')} via Razorpay <ArrowRight className="w-5 h-5 ml-1" /></>
                                    )}
                                </button>

                                <div className="flex items-center justify-center gap-2 mt-4 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                                    <ShieldCheck className="w-4 h-4 text-green-500" />
                                    100% Secure Encrypted Transaction
                                </div>
                            </motion.div>

                        </form>
                    </div>

                    {/* Order Summary Side */}
                    <div className="lg:col-span-5">
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card glow-border sticky top-28"
                        >
                            <div className="px-6 py-5 border-b" style={{ borderColor: 'var(--border-card)' }}>
                                <h2 className="font-['Outfit'] text-xl font-bold text-white">Order Summary</h2>
                            </div>

                            <div className="p-6">
                                {/* Items */}
                                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 mb-6 scrollbar-thin">
                                    {cart.items.map(item => (
                                        <div key={item.id} className="flex items-center gap-4">
                                            <div className="w-16 h-16 rounded-xl flex-shrink-0 p-1" style={{ background: 'var(--bg-surface)' }}>
                                                <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-contain" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-bold text-white text-sm truncate">{item.product.name}</p>
                                                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Qty: {item.quantity}</p>
                                            </div>
                                            <p className="font-bold text-white text-sm">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="divider mb-6" />

                                {/* Pricing Breakdown */}
                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-sm">
                                        <span style={{ color: 'var(--text-secondary)' }}>Items Total ({cart.items.reduce((a, b) => a + b.quantity, 0)})</span>
                                        <span className="font-medium text-white">₹{total.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                                        <span className="font-bold text-green-400">Free</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span style={{ color: 'var(--text-secondary)' }}>Estimated GST (5%)</span>
                                        <span className="font-medium text-white">₹{gst.toLocaleString('en-IN')}</span>
                                    </div>
                                </div>

                                <div className="divider mb-4" />

                                <div className="flex justify-between items-end pb-2">
                                    <span className="font-['Outfit'] text-lg font-bold text-white">Total</span>
                                    <span className="font-['Outfit'] text-3xl font-black gradient-text">₹{finalTotal.toLocaleString('en-IN')}</span>
                                </div>
                            </div>
                            
                            {/* User Info footer */}
                            <div className="px-6 py-4 border-t flex items-center justify-between" style={{ borderColor: 'var(--border-card)', background: 'rgba(255,255,255,0.02)' }}>
                                <div className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                                    Logged in as <span className="text-white font-bold">{user.name}</span>
                                </div>
                                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                    {user.email}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>

            {/* Footer */}
            <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid rgba(255,255,255,0.04)' }} className="mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center">
                                <Bike className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-['Outfit'] font-black text-base gradient-text">HINDUSTAN CYCLE STORE</span>
                        </div>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                            © {new Date().getFullYear()} Hindustan Cycle Store. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Checkout;
