import { useAuth } from '../context/AuthContext';
import { Trash2, ShoppingBag, Minus, Plus, Loader2, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';

const Cart = () => {
    const { cart, removeFromCart, updateCartItemQuantity, clearCart, user } = useAuth();
    const [loadingItems, setLoadingItems] = useState({});
    const [error, setError] = useState(null);
    const [clearingCart, setClearingCart] = useState(false);

    const handleUpdateQuantity = async (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        setLoadingItems(prev => ({ ...prev, [itemId]: true }));
        setError(null);
        try {
            await updateCartItemQuantity(itemId, newQuantity);
        } catch (err) {
            setError(err.response?.data || 'Failed to update quantity');
        } finally {
            setLoadingItems(prev => ({ ...prev, [itemId]: false }));
        }
    };

    const handleRemove = async (itemId) => {
        setLoadingItems(prev => ({ ...prev, [itemId]: true }));
        setError(null);
        try {
            await removeFromCart(itemId);
        } catch (err) {
            setError('Failed to remove item');
            setLoadingItems(prev => ({ ...prev, [itemId]: false }));
        }
    };

    const handleClearCart = async () => {
        if (!confirm('Are you sure you want to clear your cart?')) return;
        setClearingCart(true);
        setError(null);
        try {
            await clearCart();
        } catch (err) {
            setError('Failed to clear cart');
        } finally {
            setClearingCart(false);
        }
    };

    const EmptyState = ({ isLoggedOut }) => (
        <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
            <Navbar />
            <div className="flex flex-col items-center justify-center px-4 py-32 sm:py-40 gap-5 sm:gap-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center"
                    style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.15)' }}
                >
                    <ShoppingBag className="w-9 h-9 sm:w-10 sm:h-10 text-orange-500/60" />
                </motion.div>
                <div className="text-center">
                    <h2 className="font-['Outfit'] text-xl sm:text-2xl font-bold mb-2">Your cart is empty</h2>
                    <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                        {isLoggedOut ? 'Please sign in to view your cart.' : "Looks like you haven't added anything yet."}
                    </p>
                </div>
                <Link to={isLoggedOut ? '/login' : '/shop'} className="btn-primary">
                    {isLoggedOut ? 'Sign In' : 'Start Shopping'} <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </div>
    );

    if (!user) return <EmptyState isLoggedOut />;
    if (!cart || cart.items.length === 0) return <EmptyState isLoggedOut={false} />;

    const subtotal = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const gst = Math.round(subtotal * 0.05);

    return (
        <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
            <Navbar />

            {/* Spacer matching fixed navbar height */}
            <div style={{ height: '72px' }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-16 sm:pb-20">

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-10">
                    <div>
                        <h1 className="font-['Outfit'] text-2xl sm:text-3xl lg:text-4xl font-black mb-1">Shopping Cart</h1>
                        <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {cart.items.length} {cart.items.length === 1 ? 'item' : 'items'} in your cart
                        </p>
                    </div>
                    <button
                        onClick={handleClearCart}
                        disabled={clearingCart}
                        className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all disabled:opacity-50"
                        style={{
                            background: 'rgba(239,68,68,0.08)',
                            border: '1px solid rgba(239,68,68,0.2)',
                            color: '#f87171'
                        }}
                    >
                        {clearingCart && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        Clear All
                    </button>
                </div>

                {/* Error */}
                {error && (
                    <div className="mb-5 px-4 py-3 rounded-xl text-sm"
                        style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-3 sm:space-y-4">
                        <AnimatePresence>
                            {cart.items.map((item) => {
                                const isLoading = loadingItems[item.id];
                                const isLowStock = item.quantity / item.product.stockQuantity > 0.8;

                                return (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={{ opacity: isLoading ? 0.5 : 1, y: 0 }}
                                        exit={{ opacity: 0, x: -30 }}
                                        transition={{ duration: 0.3 }}
                                        className="flex items-start sm:items-center gap-3 sm:gap-5 p-3 sm:p-5 rounded-2xl"
                                        style={{
                                            background: 'var(--bg-card)',
                                            border: '1px solid var(--border-card)',
                                        }}
                                    >
                                        {/* Product Image */}
                                        <Link to={`/products/${item.product.id}`} className="flex-shrink-0">
                                            <div className="w-18 h-18 sm:w-24 sm:h-24 rounded-xl overflow-hidden"
                                                style={{ background: 'var(--bg-surface)', width: '72px', height: '72px' }}>
                                                <img
                                                    src={item.product.imageUrl}
                                                    alt={item.product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        </Link>

                                        {/* Info */}
                                        <div className="flex-1 min-w-0">
                                            <Link to={`/products/${item.product.id}`}>
                                                <h3 className="font-['Outfit'] font-bold text-sm sm:text-base text-white hover:text-orange-400 transition truncate">
                                                    {item.product.name}
                                                </h3>
                                            </Link>
                                            <p className="text-xs mt-0.5 mb-2.5" style={{ color: 'var(--text-muted)' }}>
                                                ₹{item.product.price?.toLocaleString()} each
                                            </p>

                                            {/* Qty Controls */}
                                            <div className="flex items-center gap-1 w-fit rounded-lg p-1"
                                                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                                                <button
                                                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                                    disabled={isLoading || item.quantity <= 1}
                                                    className="w-6 h-6 sm:w-7 sm:h-7 rounded-md flex items-center justify-center transition hover:bg-white/10 disabled:opacity-30"
                                                >
                                                    <Minus className="w-3 h-3 text-white" />
                                                </button>
                                                <span className="w-7 sm:w-8 text-center text-sm font-bold text-white">
                                                    {isLoading ? <Loader2 className="w-3 h-3 animate-spin inline" /> : item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                                    disabled={isLoading || item.quantity >= item.product.stockQuantity}
                                                    className="w-6 h-6 sm:w-7 sm:h-7 rounded-md flex items-center justify-center transition hover:bg-white/10 disabled:opacity-30"
                                                >
                                                    <Plus className="w-3 h-3 text-white" />
                                                </button>
                                            </div>

                                            {isLowStock && (
                                                <p className="text-xs mt-2" style={{ color: '#f97316' }}>
                                                    ⚠ Only {item.product.stockQuantity} in stock
                                                </p>
                                            )}
                                        </div>

                                        {/* Price + Remove */}
                                        <div className="flex flex-col items-end gap-2 sm:gap-3 flex-shrink-0">
                                            <span className="font-['Outfit'] font-black text-base sm:text-lg gradient-text">
                                                ₹{(item.product.price * item.quantity).toLocaleString()}
                                            </span>
                                            <button
                                                onClick={() => handleRemove(item.id)}
                                                disabled={isLoading}
                                                className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center transition disabled:opacity-50"
                                                style={{ background: 'rgba(239,68,68,0.08)', color: '#f87171' }}
                                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.16)'}
                                                onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
                                            >
                                                {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                                            </button>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="rounded-2xl overflow-hidden lg:sticky lg:top-24"
                            style={{ background: 'var(--bg-card)', border: '1px solid var(--border-card)' }}
                        >
                            {/* Header */}
                            <div className="px-5 sm:px-6 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                                <h2 className="font-['Outfit'] text-lg sm:text-xl font-bold">Order Summary</h2>
                            </div>

                            <div className="px-5 sm:px-6 py-5 space-y-4">
                                {/* Line items */}
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span style={{ color: 'var(--text-secondary)' }}>
                                            Subtotal ({cart.items.reduce((s, i) => s + i.quantity, 0)} items)
                                        </span>
                                        <span className="text-white font-medium">₹{subtotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                                        <span className="font-semibold" style={{ color: '#34d399' }}>Free</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span style={{ color: 'var(--text-secondary)' }}>GST (5%)</span>
                                        <span className="text-white font-medium">₹{gst.toLocaleString()}</span>
                                    </div>
                                </div>

                                <div className="divider" />

                                {/* Total */}
                                <div className="flex justify-between items-center py-1">
                                    <span className="font-['Outfit'] font-bold text-white text-base sm:text-lg">Total</span>
                                    <span className="font-['Outfit'] font-black text-xl sm:text-2xl gradient-text">
                                        ₹{(subtotal + gst).toLocaleString()}
                                    </span>
                                </div>

                                {/* Promo note */}
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs"
                                    style={{ background: 'rgba(52,211,153,0.06)', border: '1px solid rgba(52,211,153,0.15)', color: '#34d399' }}>
                                    <Tag className="w-3.5 h-3.5 flex-shrink-0" />
                                    Free shipping on all orders above ₹999
                                </div>

                                {/* CTAs */}
                                <Link to="/checkout" className="btn-primary w-full justify-center py-3.5 text-sm sm:text-base">
                                    Proceed to Checkout <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link to="/shop" className="btn-ghost w-full justify-center py-3 text-sm">
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
