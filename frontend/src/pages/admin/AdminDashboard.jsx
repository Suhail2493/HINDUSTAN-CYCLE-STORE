import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { Plus, Trash2, Edit, AlertCircle, Package, TrendingUp, DollarSign, LayoutDashboard, Bike } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0 });
    const [outOfStock, setOutOfStock] = useState([]);
    const { success, error } = useToast();

    useEffect(() => {
        fetchProducts();
        fetchStats();
        fetchOutOfStock();
    }, []);

    const fetchProducts = async () => {
        try {
            const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
            const response = await axios.get(`${API_URL}/api/products`);
            setProducts(response.data);
        } catch (error) {
            console.error("Error fetching products", error);
        }
    };

    const fetchStats = async () => {
        try {
            const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
            const response = await axios.get(`${API_URL}/api/orders/stats`);
            setStats(response.data);
        } catch (error) {
            console.error("Error fetching stats", error);
        }
    };

    const fetchOutOfStock = async () => {
        try {
            const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
            const response = await axios.get(`${API_URL}/api/products/out-of-stock`);
            setOutOfStock(response.data);
        } catch (error) {
            console.error("Error fetching out of stock", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
                await axios.delete(`${API_URL}/api/products/${id}`);
                setProducts(products.filter(api => api.id !== id));
                success("Product deleted successfully");
            } catch (err) {
                console.error("Error deleting product", err);
                error("Failed to delete product");
            }
        }
    };

    const getImageUrl = (imagePath) => {
        if (!imagePath) return '';
        if (imagePath.startsWith('http')) return imagePath;
        const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
        return `${API_URL}${imagePath}`;
    };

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
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Manage your inventory and track store performance.</p>
                    </div>
                    
                    <Link to="/admin/add-product" className="btn-primary">
                        <Plus className="w-5 h-5 mr-1" /> Add New Product
                    </Link>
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
                            <div className="p-2 rounded-lg bg-green-500/10 text-green-400">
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
                            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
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
                            <div className={`p-2 rounded-lg ${outOfStock.length > 0 ? 'bg-red-500/10 text-red-500' : 'bg-white/5 text-gray-900/50'}`}>
                                <AlertCircle className="w-5 h-5" />
                            </div>
                            <h2 className={`font-bold uppercase tracking-wider text-xs ${outOfStock.length > 0 ? 'text-red-400' : 'text-gray-900/50'}`}>
                                Out of Stock Alerts
                            </h2>
                        </div>
                        
                        {outOfStock.length > 0 ? (
                            <ul className="space-y-2 max-h-[80px] overflow-y-auto pr-2 scrollbar-thin">
                                {outOfStock.map(p => (
                                    <li key={p.id} className="text-sm font-medium text-red-400 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                        <span className="truncate">{p.name}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-green-400 font-medium">All products are currently in stock.</p>
                        )}
                    </motion.div>
                </div>

                {/* Inventory Table */}
                <div className="glass-card overflow-hidden">
                    <div className="px-6 py-5 border-b flex items-center gap-3" style={{ borderColor: 'var(--border-card)' }}>
                        <Bike className="w-5 h-5 text-orange-500" />
                        <h2 className="font-['Outfit'] text-xl font-bold text-gray-900">Product Inventory</h2>
                        <span className="badge-orange ml-auto">{products.length} Products</span>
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
                                            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-subtle)' }}>
                                                {product.category}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`font-bold ${product.stockQuantity > 0 ? (product.stockQuantity <= 5 ? 'text-orange-400' : 'text-green-400') : 'text-red-500'}`}>
                                                {product.stockQuantity}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="flex items-center justify-end gap-2">
                                                <Link 
                                                    to={`/admin/edit-product/${product.id}`} 
                                                    className="p-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 hover:text-blue-300 transition-colors"
                                                    title="Edit Product"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Link>
                                                <button 
                                                    onClick={() => handleDelete(product.id)} 
                                                    className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:text-red-400 transition-colors"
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

            </div>

            {/* Footer */}
            <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid rgba(255,255,255,0.04)' }} className="mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center">
                                <Bike className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-['Outfit'] font-black text-base gradient-text">HINDUSTAN CYCLE STORE (ADMIN)</span>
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

export default AdminDashboard;
