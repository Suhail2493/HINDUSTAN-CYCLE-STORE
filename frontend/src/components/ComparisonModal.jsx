import { useComparison } from '../context/ComparisonContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    X, Scale, ShoppingCart, Check, AlertCircle, 
    ArrowRight, Bike, ShieldCheck, Zap, Sparkles 
} from 'lucide-react';
import { useState } from 'react';

const SPEC_ROWS = [
    {
        key: 'category',
        label: 'Cycle Category',
        render: (p) => (
            <span className="inline-block px-2.5 py-1 rounded-md text-xs font-bold uppercase bg-gray-100 text-gray-800">
                {p.category || 'Standard'}
            </span>
        )
    },
    {
        key: 'brand',
        label: 'Brand / Manufacturer',
        render: (p) => <span className="font-semibold text-gray-900">{p.brand || 'Hindustan Partner'}</span>
    },
    {
        key: 'price',
        label: 'Price & Offer',
        render: (p) => {
            const mrp = p.mrp || (p.price * 1.2).toFixed(0);
            const discount = Math.round(((mrp - p.price) / mrp) * 100);
            return (
                <div>
                    <div className="text-xl font-black text-gray-900">₹{Number(p.price).toLocaleString('en-IN')}</div>
                    {discount > 0 && (
                        <div className="flex items-center gap-1.5 text-xs mt-0.5">
                            <span className="text-gray-400 line-through">₹{Number(mrp).toLocaleString('en-IN')}</span>
                            <span className="font-bold text-red-600">{discount}% OFF</span>
                        </div>
                    )}
                </div>
            );
        }
    },
    {
        key: 'stock',
        label: 'Stock Availability',
        render: (p) => {
            const inStock = (p.stockQuantity ?? 10) > 0;
            return inStock ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                    <Check className="w-3.5 h-3.5" /> In Stock ({p.stockQuantity ?? 10} units)
                </span>
            ) : (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-md">
                    Sold Out
                </span>
            );
        }
    },
    {
        key: 'terrain',
        label: 'Ideal Terrain',
        render: (p) => {
            const cat = (p.category || '').toUpperCase();
            if (cat === 'MTB') return 'Off-road, Mountain Trails, Rough Paths';
            if (cat === 'ROAD') return 'Smooth Paved Roads, High Speed Highways';
            if (cat === 'HYBRID') return 'City Commutes, Urban Streets, Light Trails';
            if (cat === 'CLASSIC') return 'Daily Rural & Town Use, Heavy Duty Utility';
            if (cat === 'KIDS') return 'Paved colony paths, Parks, Neighborhood';
            return 'Everyday riding surfaces';
        }
    },
    {
        key: 'rider',
        label: 'Recommended Rider',
        render: (p) => {
            const cat = (p.category || '').toUpperCase();
            if (cat === 'MTB') return 'Adventure & Fitness Enthusiasts (Age 14+)';
            if (cat === 'ROAD') return 'Speed Racers & Endurance Cyclists';
            if (cat === 'HYBRID') return 'Office Commuters & College Students';
            if (cat === 'CLASSIC') return 'Adults & Heavy Duty Luggage Riders';
            if (cat === 'KIDS') return 'Children (Ages 3 to 12 Years)';
            return 'All ages';
        }
    },
    {
        key: 'desc',
        label: 'Highlights & Overview',
        render: (p) => (
            <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                {p.description || 'Premium cycle crafted with precision geometry and tested components.'}
            </p>
        )
    }
];

const ComparisonModal = () => {
    const { comparedProducts, isCompareOpen, setIsCompareOpen, removeFromCompare, clearCompare } = useComparison();
    const { addToCart, user } = useAuth();
    const navigate = useNavigate();
    const [addingIds, setAddingIds] = useState({});

    if (!isCompareOpen) return null;

    const handleAddToCart = async (product) => {
        if (!user) {
            setIsCompareOpen(false);
            navigate('/login');
            return;
        }
        setAddingIds(prev => ({ ...prev, [product.id]: true }));
        try {
            await addToCart(product.id, 1);
        } finally {
            setAddingIds(prev => ({ ...prev, [product.id]: false }));
        }
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 overflow-y-auto">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsCompareOpen(false)}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm"
                />

                {/* Modal Container */}
                <div className="flex min-h-full items-center justify-center p-3 sm:p-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[92vh]"
                    >
                        {/* Header */}
                        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/70 shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center">
                                    <Scale className="w-5 h-5" />
                                </div>
                                <div>
                                    <h2 className="font-['Outfit'] text-xl font-bold text-gray-900 flex items-center gap-2">
                                        Cycle Comparison Matrix
                                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-orange-100 text-orange-700">
                                            {comparedProducts.length} Selected
                                        </span>
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        Detailed specification breakdown side-by-side
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={clearCompare}
                                    className="text-xs font-medium text-gray-500 hover:text-red-600 transition-colors px-2 py-1"
                                >
                                    Clear All
                                </button>
                                <button
                                    onClick={() => setIsCompareOpen(false)}
                                    className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                                    aria-label="Close Comparison"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Content Body */}
                        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
                            {comparedProducts.length === 1 && (
                                <div className="mb-6 p-4 rounded-xl bg-orange-50 border border-orange-200 text-orange-800 text-xs flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2">
                                        <Sparkles className="w-4 h-4 text-orange-600 shrink-0" />
                                        <span>Tip: Add 1 or 2 more cycles from the store to compare features side-by-side!</span>
                                    </div>
                                    <Link 
                                        to="/shop" 
                                        onClick={() => setIsCompareOpen(false)} 
                                        className="font-bold underline text-orange-700 hover:text-orange-900 shrink-0"
                                    >
                                        Browse Shop
                                    </Link>
                                </div>
                            )}

                            {/* Comparison Table Grid */}
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse">
                                    {/* Products Column Headers */}
                                    <thead>
                                        <tr className="border-b border-gray-200">
                                            <th className="p-4 text-left text-xs font-bold uppercase text-gray-400 w-36 sm:w-48 shrink-0">
                                                Cycle Model
                                            </th>
                                            {comparedProducts.map(p => (
                                                <th key={p.id} className="p-4 text-left min-w-[200px] align-top">
                                                    <div className="relative group">
                                                        <button
                                                            onClick={() => removeFromCompare(p.id)}
                                                            className="absolute -top-2 -right-2 p-1 rounded-full bg-gray-100 hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                                                            title="Remove"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>

                                                        <div className="aspect-video w-full rounded-xl bg-gray-50 border border-gray-100 p-2 mb-3 flex items-center justify-center overflow-hidden">
                                                            <img 
                                                                src={p.imageUrl || '/images/classic-roadster.jpeg'} 
                                                                alt={p.name} 
                                                                className="w-full h-full object-contain"
                                                            />
                                                        </div>

                                                        <Link 
                                                            to={`/products/${p.id}`} 
                                                            onClick={() => setIsCompareOpen(false)}
                                                            className="font-bold text-gray-900 hover:text-orange-600 transition-colors text-sm line-clamp-2"
                                                        >
                                                            {p.name}
                                                        </Link>
                                                    </div>
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>

                                    {/* Rows for Specs */}
                                    <tbody className="divide-y divide-gray-100 text-sm">
                                        {SPEC_ROWS.map(row => (
                                            <tr key={row.key} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="p-4 font-bold text-xs uppercase tracking-wider text-gray-500 bg-gray-50/30">
                                                    {row.label}
                                                </td>
                                                {comparedProducts.map(p => (
                                                    <td key={p.id} className="p-4 text-gray-800 align-top">
                                                        {row.render(p)}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}

                                        {/* Actions Row */}
                                        <tr className="bg-gray-50/30">
                                            <td className="p-4 font-bold text-xs uppercase tracking-wider text-gray-500">
                                                Ready to Buy?
                                            </td>
                                            {comparedProducts.map(p => (
                                                <td key={p.id} className="p-4 align-top">
                                                    <div className="space-y-2">
                                                        <button
                                                            onClick={() => handleAddToCart(p)}
                                                            disabled={addingIds[p.id]}
                                                            className="w-full py-2.5 px-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                                                        >
                                                            <ShoppingCart className="w-3.5 h-3.5" />
                                                            {addingIds[p.id] ? 'Adding...' : 'Add to Cart'}
                                                        </button>

                                                        <Link
                                                            to={`/products/${p.id}`}
                                                            onClick={() => setIsCompareOpen(false)}
                                                            className="block w-full py-2 px-3 rounded-xl text-center text-xs font-semibold text-gray-600 hover:text-orange-600 border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
                                                        >
                                                            View Details
                                                        </Link>
                                                    </div>
                                                </td>
                                            ))}
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 shrink-0">
                            <span className="flex items-center gap-1.5">
                                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Authorized Warranty included with all models
                            </span>
                            <button
                                onClick={() => setIsCompareOpen(false)}
                                className="px-5 py-2 rounded-xl bg-gray-900 text-white font-bold hover:bg-gray-800 transition-colors"
                            >
                                Close Comparison
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </AnimatePresence>
    );
};

export default ComparisonModal;
