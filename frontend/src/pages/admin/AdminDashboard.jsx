import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { 
    Plus, Trash2, Edit, AlertCircle, Package, TrendingUp, 
    DollarSign, LayoutDashboard, Bike, Truck, Clock, ExternalLink, 
    CheckCircle2, Search, Filter 
} from 'lucide-react';
import { motion } from 'framer-motion';

const STATUS_OPTIONS = [
    { value: 'CONFIRMED', label: 'Confirmed' },
    { value: 'PROCESSING', label: 'Processing (Assembling)' },
    { value: 'SHIPPED', label: 'Shipped (In Transit)' },
    { value: 'OUT_FOR_DELIVERY', label: 'Out for Delivery' },
    { value: 'DELIVERED', label: 'Delivered' },
    { value: 'CANCELLED', label: 'Cancelled' },
];

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0 });
    const [outOfStock, setOutOfStock] = useState([]);
    const [activeTab, setActiveTab] = useState('products'); // 'products' | 'orders'
    const [orderSearch, setOrderSearch] = useState('');
    const [updatingOrderId, setUpdatingOrderId] = useState(null);
    const { success, error } = useToast();

    const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

    useEffect(() => {
        fetchProducts();
        fetchStats();
        fetchOutOfStock();
        fetchOrders();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/products`);
            setProducts(response.data);
        } catch (err) {
            console.error("Error fetching products", err);
        }
    };

    const fetchOrders = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/orders/all`);
            setOrders(response.data || []);
        } catch (err) {
            console.error("Error fetching admin orders, trying user orders fallback", err);
            try {
                const fallback = await axios.get(`${API_URL}/api/orders`);
                setOrders(fallback.data || []);
            } catch (fallbackErr) {
                console.error("Could not load orders", fallbackErr);
            }
        }
    };

    const fetchStats = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/orders/stats`);
            setStats(response.data);
        } catch (err) {
            console.error("Error fetching stats", err);
        }
    };

    const fetchOutOfStock = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/products/out-of-stock`);
            setOutOfStock(response.data);
        } catch (err) {
            console.error("Error fetching out of stock", err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await axios.delete(`${API_URL}/api/products/${id}`);
                setProducts(products.filter(api => api.id !== id));
                success("Product deleted successfully");
            } catch (err) {
                console.error("Error deleting product", err);
                error("Failed to delete product");
            }
        }
    };

    const handleStatusChange = async (orderId, newStatus) => {
        setUpdatingOrderId(orderId);
        try {
            await axios.put(`${API_URL}/api/orders/${orderId}/status?status=${encodeURIComponent(newStatus)}`);
            setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
            success(`Order #${orderId} status updated to ${newStatus}`);
        } catch (err) {
            console.error("Failed to update status", err);
            error("Failed to update order status. Please verify permissions.");
        } finally {
            setUpdatingOrderId(null);
        }
    };

    const getImageUrl = (imagePath) => {
        if (!imagePath) return '';
        if (imagePath.startsWith('http')) return imagePath;
        return `${API_URL}${imagePath}`;
    };

    const filteredOrders = orders.filter(o => {
        if (!orderSearch.trim()) return true;
        const q = orderSearch.toLowerCase();
        return (
            String(o.id).includes(q) ||
            (o.trackingNumber && o.trackingNumber.toLowerCase().includes(q)) ||
            (o.user?.name && o.user.name.toLowerCase().includes(q)) ||
            (o.user?.email && o.user.email.toLowerCase().includes(q)) ||
            (o.shippingAddress && o.shippingAddress.toLowerCase().includes(q))
        );
    });

    return (
        <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
            <div style={{ height: '72px' }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                                <LayoutDashboard className="w-5 h-5" />
                            </div>
                            <h1 className="font-['Outfit'] text-3xl sm:text-4xl font-black text-gray-900">Admin Dashboard</h1>
                        </div>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Manage store catalog, dispatch orders, and monitor performance.</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <Link to="/track-order" className="btn-ghost text-sm gap-2">
                            <Truck className="w-4 h-4 text-orange-500" /> Public Tracker
                        </Link>
                        <Link to="/admin/add-product" className="btn-primary">
                            <Plus className="w-5 h-5 mr-1" /> Add Product
                        </Link>
                    </div>
                </div>

                {/* Stats & Alerts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
                    
                    {/* Sales Stat */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card glow-border p-6 flex flex-col justify-center"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                                <DollarSign className="w-5 h-5" />
                            </div>
                            <h2 className="font-bold text-gray-900 uppercase tracking-wider text-xs">Total Sales Revenue</h2>
                        </div>
                        <p className="text-4xl font-black gradient-text">₹{stats.totalSales?.toLocaleString('en-IN') || 0}</p>
                    </motion.div>

                    {/* Orders Stat */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-card glow-border p-6 flex flex-col justify-center"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                                <Package className="w-5 h-5" />
                            </div>
                            <h2 className="font-bold text-gray-900 uppercase tracking-wider text-xs">Total Orders Processed</h2>
                        </div>
                        <p className="text-4xl font-black text-gray-900">{stats.totalOrders?.toLocaleString('en-IN') || 0}</p>
                    </motion.div>

                    {/* Out of Stock Alert */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className={`glass-card p-6 border ${outOfStock.length > 0 ? 'border-red-500/30' : 'border-[var(--border-card)]'}`}
                        style={{ background: outOfStock.length > 0 ? 'rgba(239,68,68,0.05)' : 'var(--bg-surface)' }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className={`p-2 rounded-lg ${outOfStock.length > 0 ? 'bg-red-500/10 text-red-500' : 'bg-gray-100 text-gray-500'}`}>
                                <AlertCircle className="w-5 h-5" />
                            </div>
                            <h2 className={`font-bold uppercase tracking-wider text-xs ${outOfStock.length > 0 ? 'text-red-500' : 'text-gray-500'}`}>
                                Out of Stock Alerts
                            </h2>
                        </div>
                        
                        {outOfStock.length > 0 ? (
                            <ul className="space-y-2 max-h-[80px] overflow-y-auto pr-2 scrollbar-thin">
                                {outOfStock.map(p => (
                                    <li key={p.id} className="text-sm font-medium text-red-500 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                        <span className="truncate">{p.name}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-green-600 font-medium">All products are currently in stock.</p>
                        )}
                    </motion.div>
                </div>

                {/* Main Tabs Navigation */}
                <div className="flex items-center gap-2 mb-6 border-b border-gray-200 pb-3">
                    <button
                        onClick={() => setActiveTab('products')}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                            activeTab === 'products'
                                ? 'bg-orange-500 text-white shadow-sm'
                                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                        }`}
                    >
                        <Bike className="w-4 h-4" /> Product Catalog ({products.length})
                    </button>

                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                            activeTab === 'orders'
                                ? 'bg-orange-500 text-white shadow-sm'
                                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                        }`}
                    >
                        <Truck className="w-4 h-4" /> Customer Orders & Shipping ({orders.length})
                    </button>
                </div>

                {/* ── TAB 1: PRODUCT CATALOG ── */}
                {activeTab === 'products' && (
                    <div className="glass-card overflow-hidden">
                        <div className="px-6 py-5 border-b flex items-center justify-between" style={{ borderColor: 'var(--border-card)' }}>
                            <div className="flex items-center gap-3">
                                <Bike className="w-5 h-5 text-orange-500" />
                                <h2 className="font-['Outfit'] text-xl font-bold text-gray-900">Current Inventory</h2>
                            </div>
                            <span className="badge-orange">{products.length} Items</span>
                        </div>
                        
                        <div className="overflow-x-auto">
                            <table className="glass-table">
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Price</th>
                                        <th>Category</th>
                                        <th>Stock</th>
                                        <th className="text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((product) => (
                                        <tr key={product.id}>
                                            <td>
                                                <div className="flex items-center gap-4">
                                                    <div className="h-12 w-12 rounded-xl flex-shrink-0 p-1 border" style={{ background: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}>
                                                        <img 
                                                            className="h-full w-full object-contain"
                                                            src={getImageUrl(product.imageUrl)}
                                                            alt={product.name} 
                                                        />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <div className="font-bold text-gray-900 truncate max-w-[200px] sm:max-w-[300px]">{product.name}</div>
                                                        <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{product.brand}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="font-bold text-gray-900">₹{product.price?.toLocaleString('en-IN')}</div>
                                            </td>
                                            <td>
                                                <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-gray-100 text-gray-700 border border-gray-200">
                                                    {product.category}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`font-bold ${product.stockQuantity > 0 ? (product.stockQuantity <= 5 ? 'text-orange-500' : 'text-green-600') : 'text-red-500'}`}>
                                                    {product.stockQuantity}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link 
                                                        to={`/admin/edit-product/${product.id}`} 
                                                        className="p-2 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 transition-colors"
                                                        title="Edit Product"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </Link>
                                                    <button 
                                                        onClick={() => handleDelete(product.id)} 
                                                        className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
                                                        title="Delete Product"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {products.length === 0 && (
                            <div className="p-12 text-center">
                                <Package className="w-12 h-12 mx-auto mb-4 opacity-20" style={{ color: 'var(--text-muted)' }} />
                                <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>No products found in inventory.</p>
                            </div>
                        )}
                    </div>
                )}

                {/* ── TAB 2: ORDER & SHIPPING MANAGEMENT ── */}
                {activeTab === 'orders' && (
                    <div className="glass-card overflow-hidden">
                        <div className="p-6 border-b flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" style={{ borderColor: 'var(--border-card)' }}>
                            <div>
                                <h2 className="font-['Outfit'] text-xl font-bold text-gray-900 flex items-center gap-2">
                                    <Truck className="w-5 h-5 text-orange-500" /> Customer Orders & Status Updates
                                </h2>
                                <p className="text-xs text-gray-500 mt-1">Change status to keep customers updated on their tracking timeline.</p>
                            </div>

                            <div className="relative w-full sm:w-64">
                                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    value={orderSearch}
                                    onChange={(e) => setOrderSearch(e.target.value)}
                                    placeholder="Search order ID, user, city..."
                                    className="w-full pl-9 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-orange-500"
                                />
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="glass-table">
                                <thead>
                                    <tr>
                                        <th>Order ID & Tracking</th>
                                        <th>Customer</th>
                                        <th>Date</th>
                                        <th>Amount</th>
                                        <th>Delivery Status</th>
                                        <th className="text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredOrders.map((ord) => (
                                        <tr key={ord.id}>
                                            <td>
                                                <div>
                                                    <span className="font-bold text-gray-900 text-sm">#{ord.id}</span>
                                                    <p className="text-xs font-mono text-gray-500 mt-0.5">
                                                        {ord.trackingNumber || `HCS-${10000 + ord.id}`}
                                                    </p>
                                                </div>
                                            </td>

                                            <td>
                                                <div className="text-sm">
                                                    <p className="font-semibold text-gray-900">{ord.user?.name || 'Customer'}</p>
                                                    <p className="text-xs text-gray-500 truncate max-w-[180px]">{ord.user?.email || 'N/A'}</p>
                                                </div>
                                            </td>

                                            <td>
                                                <span className="text-xs text-gray-600">
                                                    {ord.orderDate ? new Date(ord.orderDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Recently'}
                                                </span>
                                            </td>

                                            <td>
                                                <span className="font-black text-gray-900 text-sm">
                                                    ₹{Number(ord.totalAmount || 0).toLocaleString('en-IN')}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="flex items-center gap-2">
                                                    <select
                                                        value={ord.status || 'CONFIRMED'}
                                                        disabled={updatingOrderId === ord.id}
                                                        onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                                                        className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-bold text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer shadow-sm disabled:opacity-60"
                                                    >
                                                        {STATUS_OPTIONS.map(opt => (
                                                            <option key={opt.value} value={opt.value}>
                                                                {opt.label}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    {updatingOrderId === ord.id && (
                                                        <span className="w-3.5 h-3.5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
                                                    )}
                                                </div>
                                            </td>

                                            <td className="text-right">
                                                <Link
                                                    to={`/track-order?orderId=${ord.id}`}
                                                    target="_blank"
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-orange-600 bg-orange-50 hover:bg-orange-100 transition-colors border border-orange-200 shadow-sm"
                                                >
                                                    <ExternalLink className="w-3.5 h-3.5" /> Customer View
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {filteredOrders.length === 0 && (
                            <div className="p-12 text-center">
                                <Truck className="w-12 h-12 mx-auto mb-4 opacity-20 text-gray-400" />
                                <p className="text-sm font-medium text-gray-500">No orders match your criteria.</p>
                            </div>
                        )}
                    </div>
                )}

            </div>
        </div>
    );
};

export default AdminDashboard;
