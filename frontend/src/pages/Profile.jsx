import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    User, Package, Heart, LogOut, ChevronRight,
    Edit3, Save, X, ShoppingCart, Star, MapPin, Phone,
    Mail, CheckCircle, Clock, Loader2, Trash2, Bike
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const Profile = () => {
    const { user, logout, cart, addToCart, wishlist, removeFromWishlist } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const activeTab = searchParams.get('tab') || 'profile';
    const setTab = (tab) => setSearchParams({ tab });

    if (!user) {
        return (
            <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
                <div style={{ height: '72px' }} />
                <div className="flex flex-col items-center justify-center px-4 py-32 sm:py-40 gap-5 sm:gap-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center"
                        style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.15)' }}
                    >
                        <User className="w-9 h-9 sm:w-10 sm:h-10 text-orange-500/60" />
                    </motion.div>
                    <div className="text-center">
                        <h2 className="font-['Outfit'] text-xl sm:text-2xl font-bold text-gray-900 mb-2">Please Login</h2>
                        <p className="text-sm sm:text-base mb-6" style={{ color: 'var(--text-secondary)' }}>
                            You need to be logged in to view your profile.
                        </p>
                        <Link to="/login" className="btn-primary">
                            Sign In <ChevronRight className="w-4 h-4 ml-1" />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const sidebarItems = [
        { id: 'profile', label: 'My Profile', icon: <User className="w-4 h-4" /> },
        { id: 'orders', label: 'My Orders', icon: <Package className="w-4 h-4" /> },
        { id: 'wishlist', label: 'My Wishlist', icon: <Heart className="w-4 h-4" /> },
    ];

    return (
        <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
            <div style={{ height: '72px' }} />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 max-w-6xl">
                <div className="flex flex-col md:flex-row gap-6 lg:gap-8">

                    {/* Sidebar */}
                    <aside className="w-full md:w-64 lg:w-72 flex-shrink-0">
                        {/* User Card */}
                        <div className="glass-card p-5 mb-5 glow-border">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white text-xl font-black shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                                    {user.name?.charAt(0).toUpperCase()}
                                </div>
                                <div className="overflow-hidden">
                                    <p className="font-['Outfit'] font-bold text-gray-900 text-lg truncate">{user.name}</p>
                                    <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{user.email}</p>
                                </div>
                            </div>
                        </div>

                        {/* Nav */}
                        <div className="glass-card overflow-hidden">
                            <div className="px-5 py-3 border-b" style={{ borderColor: 'var(--border-card)', background: 'rgba(255,255,255,0.02)' }}>
                                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Account</p>
                            </div>
                            <div className="flex flex-col">
                                {sidebarItems.map(item => (
                                    <button
                                        key={item.id}
                                        onClick={() => setTab(item.id)}
                                        className={`w-full flex items-center justify-between px-5 py-4 text-sm font-medium transition-all ${activeTab === item.id ? 'bg-orange-500/10 text-orange-400 border-r-2 border-orange-500' : 'text-gray-900 hover:bg-white/5'}`}
                                    >
                                        <span className="flex items-center gap-3">{item.icon}{item.label}</span>
                                        <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === item.id ? 'translate-x-1' : ''}`} />
                                    </button>
                                ))}
                            </div>
                            <div className="border-t" style={{ borderColor: 'var(--border-card)' }}>
                                <button
                                    onClick={() => { logout(); navigate('/'); }}
                                    className="w-full flex items-center gap-3 px-5 py-4 text-sm font-bold text-red-500 hover:bg-red-500/10 transition-all"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Logout
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1 min-w-0">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                {activeTab === 'profile' && <ProfileDetails />}
                                {activeTab === 'orders' && <MyOrders />}
                                {activeTab === 'wishlist' && <MyWishlist wishlist={wishlist} removeFromWishlist={removeFromWishlist} addToCart={addToCart} />}
                            </motion.div>
                        </AnimatePresence>
                    </main>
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

/* ── Profile Details Section ── */
const ProfileDetails = () => {
    const { user, login } = useAuth();
    const [profile, setProfile] = useState({ name: '', email: '', phone: '', address: '' });
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get(`${API_URL}/api/auth/me`);
                setProfile(res.data);
            } catch {
                setProfile({ name: user?.name || '', email: user?.email || '', phone: '', address: '' });
            }
        };
        fetchProfile();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        setError('');
        try {
            await axios.put(`${API_URL}/api/auth/me`, {
                name: profile.name,
                phone: profile.phone,
                address: profile.address
            });
            setSuccess(true);
            setEditing(false);
            setTimeout(() => setSuccess(false), 3000);
        } catch {
            setError('Failed to save changes. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="glass-card glow-border">
            <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: 'var(--border-card)' }}>
                <h2 className="font-['Outfit'] text-xl font-bold text-gray-900">Account Details</h2>
                {!editing ? (
                    <button onClick={() => setEditing(true)} className="btn-ghost py-2 px-4 text-sm gap-2">
                        <Edit3 className="w-4 h-4" /> Edit
                    </button>
                ) : (
                    <div className="flex gap-3">
                        <button onClick={() => setEditing(false)} className="btn-ghost py-2 px-4 text-sm gap-2 text-gray-600 hover:text-gray-900">
                            <X className="w-4 h-4" /> Cancel
                        </button>
                        <button onClick={handleSave} disabled={saving} className="btn-primary py-2 px-4 text-sm gap-2 disabled:opacity-60">
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
                        </button>
                    </div>
                )}
            </div>

            <div className="p-6 sm:p-8 space-y-6">
                {success && (
                    <div className="flex items-center gap-2 p-4 rounded-xl text-sm font-medium" style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)', color: '#34d399' }}>
                        <CheckCircle className="w-5 h-5" /> Profile updated successfully!
                    </div>
                )}
                {error && (
                    <div className="p-4 rounded-xl text-sm font-medium flex items-center gap-2" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>
                        <X className="w-5 h-5" /> {error}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ProfileField
                        icon={<User className="w-4 h-4 text-orange-500" />}
                        label="Full Name"
                        value={profile.name}
                        editing={editing}
                        onChange={v => setProfile(p => ({ ...p, name: v }))}
                    />
                    <ProfileField
                        icon={<Mail className="w-4 h-4 text-orange-500" />}
                        label="Email Address"
                        value={profile.email}
                        editing={false}
                        readOnly
                    />
                </div>
                
                <ProfileField
                    icon={<Phone className="w-4 h-4 text-orange-500" />}
                    label="Phone Number"
                    value={profile.phone || ''}
                    editing={editing}
                    placeholder="Add your phone number"
                    onChange={v => setProfile(p => ({ ...p, phone: v }))}
                />
                
                <ProfileField
                    icon={<MapPin className="w-4 h-4 text-orange-500" />}
                    label="Delivery Address"
                    value={profile.address || ''}
                    editing={editing}
                    placeholder="Add your full delivery address"
                    onChange={v => setProfile(p => ({ ...p, address: v }))}
                    multiline
                />
            </div>
        </div>
    );
};

const ProfileField = ({ icon, label, value, editing, onChange, placeholder, readOnly, multiline }) => (
    <div>
        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
            {icon} {label}
        </label>
        {editing && !readOnly ? (
            multiline ? (
                <textarea
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    placeholder={placeholder}
                    rows={4}
                    className="textarea-dark"
                />
            ) : (
                <input
                    type="text"
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    placeholder={placeholder}
                    className="input-dark"
                />
            )
        ) : (
            <p className={`text-sm px-4 py-3.5 rounded-xl border ${readOnly ? 'opacity-70 cursor-not-allowed' : ''} ${value ? 'text-gray-900' : 'italic text-gray-400'}`} 
               style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'var(--border-card)' }}>
                {value || placeholder || '—'}
            </p>
        )}
    </div>
);

/* ── My Orders Section ── */
const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`${API_URL}/api/orders`)
            .then(res => setOrders(res.data))
            .catch(() => setOrders([]))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="glass-card p-16 flex justify-center items-center">
                <Loader2 className="w-10 h-10 animate-spin text-orange-500" />
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="glass-card p-16 text-center">
                <Package className="w-16 h-16 mx-auto mb-5 opacity-20" style={{ color: 'var(--text-muted)' }} />
                <h3 className="font-['Outfit'] text-2xl font-bold text-gray-900 mb-2">No Orders Yet</h3>
                <p className="mb-8 text-sm" style={{ color: 'var(--text-secondary)' }}>Your orders will appear here once you make a purchase.</p>
                <Link to="/shop" className="btn-primary inline-flex">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            <div className="glass-card px-6 py-5 flex items-center justify-between">
                <h2 className="font-['Outfit'] text-xl font-bold text-gray-900">My Orders</h2>
                <span className="badge-orange">{orders.length} Orders</span>
            </div>
            {orders.map(order => (
                <OrderCard key={order.id} order={order} />
            ))}
        </div>
    );
};

const OrderCard = ({ order }) => {
    const [expanded, setExpanded] = useState(false);
    const date = new Date(order.orderDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

    const statusMap = {
        COMPLETED: 'status-completed',
        PENDING: 'status-pending',
        PROCESSING: 'status-processing',
    };
    const statusClass = statusMap[order.status] || 'status-pending';

    return (
        <div className="glass-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 border-b" style={{ borderColor: 'var(--border-card)', background: 'rgba(255,255,255,0.02)' }}>
                <div className="flex flex-wrap gap-6 sm:gap-10 text-sm">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>Order Date</p>
                        <p className="font-medium text-gray-900">{date}</p>
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>Total</p>
                        <p className="font-bold gradient-text">₹{Number(order.totalAmount).toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>Payment</p>
                        <p className="font-medium text-gray-900">{order.paymentMethod}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <span className={statusClass}>
                        {order.status}
                    </span>
                    <button onClick={() => setExpanded(!expanded)} className="text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors">
                        {expanded ? 'Hide Details' : 'View Details'}
                    </button>
                </div>
            </div>

            <div className="px-6 py-2">
                {(order.items || []).slice(0, expanded ? undefined : 2).map((item, idx) => (
                    <div key={item.id} className={`flex items-center gap-5 py-4 ${idx !== 0 ? 'border-t' : ''}`} style={{ borderColor: 'var(--border-subtle)' }}>
                        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 p-1" style={{ background: 'var(--bg-surface)' }}>
                            <img src={item.product?.imageUrl} alt={item.product?.name} className="w-full h-full object-contain" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-gray-900 text-base truncate mb-1">{item.product?.name}</p>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Qty: {item.quantity} × ₹{Number(item.price).toLocaleString('en-IN')}</p>
                        </div>
                        <p className="font-black text-gray-900 text-base">₹{Number(item.price * item.quantity).toLocaleString('en-IN')}</p>
                    </div>
                ))}
                
                {!expanded && order.items?.length > 2 && (
                    <div className="py-3 border-t text-center" style={{ borderColor: 'var(--border-subtle)' }}>
                        <button onClick={() => setExpanded(true)} className="text-xs font-bold uppercase tracking-wider text-orange-400 hover:text-orange-300 transition-colors">
                            +{order.items.length - 2} more item{order.items.length - 2 !== 1 ? 's' : ''}
                        </button>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {expanded && order.shippingAddress && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }} 
                        animate={{ height: 'auto', opacity: 1 }} 
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-6 pt-2 overflow-hidden"
                    >
                        <div className="p-4 rounded-xl flex items-start gap-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-subtle)' }}>
                            <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>Shipping Address</p>
                                <p className="text-sm leading-relaxed text-gray-900">{order.shippingAddress}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

/* ── My Wishlist Section ── */
const MyWishlist = ({ wishlist, removeFromWishlist, addToCart }) => {
    const [addingId, setAddingId] = useState(null);
    const [removingId, setRemovingId] = useState(null);

    if (wishlist.length === 0) {
        return (
            <div className="glass-card p-16 text-center">
                <Heart className="w-16 h-16 mx-auto mb-5 opacity-20" style={{ color: 'var(--text-muted)' }} />
                <h3 className="font-['Outfit'] text-2xl font-bold text-gray-900 mb-2">Your Wishlist is Empty</h3>
                <p className="mb-8 text-sm" style={{ color: 'var(--text-secondary)' }}>Save items you love to your wishlist.</p>
                <Link to="/shop" className="btn-primary inline-flex">Explore Products</Link>
            </div>
        );
    }

    const handleAddToCart = async (productId) => {
        setAddingId(productId);
        try { await addToCart(productId, 1); } catch { }
        finally { setAddingId(null); }
    };

    const handleRemove = async (productId) => {
        setRemovingId(productId);
        try { await removeFromWishlist(productId); } catch { }
        finally { setRemovingId(null); }
    };

    return (
        <div className="space-y-5">
            <div className="glass-card px-6 py-5 flex items-center justify-between">
                <h2 className="font-['Outfit'] text-xl font-bold text-gray-900">My Wishlist</h2>
                <span className="badge-orange">{wishlist.length} Items</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {wishlist.map(item => {
                    const product = item.product;
                    if (!product) return null;
                    const isRemoving = removingId === product.id;
                    const isAdding = addingId === product.id;
                    
                    return (
                        <div key={item.id} className={`glass-card overflow-hidden group transition-all duration-300 ${isRemoving ? 'opacity-50 scale-95' : ''}`}>
                            <div className="relative p-6 flex justify-center items-center h-48" style={{ background: 'var(--bg-surface)' }}>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                                <img src={product.imageUrl} alt={product.name} className="max-h-full object-contain relative z-0 group-hover:scale-110 transition-transform duration-500" />
                                
                                <button
                                    onClick={() => handleRemove(product.id)}
                                    disabled={isRemoving}
                                    className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-red-500 hover:bg-red-500/20 hover:text-red-400 transition-all"
                                >
                                    {isRemoving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                                </button>
                            </div>
                            
                            <div className="p-5 border-t" style={{ borderColor: 'var(--border-card)' }}>
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex-1 pr-3">
                                        <Link to={`/products/${product.id}`}>
                                            <h3 className="font-['Outfit'] font-bold text-gray-900 hover:text-orange-400 transition-colors text-base line-clamp-1">{product.name}</h3>
                                        </Link>
                                        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{product.brand} · {product.category}</p>
                                    </div>
                                </div>
                                
                                <p className="font-black text-xl gradient-text mb-4">₹{Number(product.price).toLocaleString('en-IN')}</p>
                                
                                <button
                                    onClick={() => handleAddToCart(product.id)}
                                    disabled={isAdding}
                                    className="btn-primary w-full justify-center py-2.5 text-sm"
                                >
                                    {isAdding ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShoppingCart className="w-4 h-4" />}
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Profile;
