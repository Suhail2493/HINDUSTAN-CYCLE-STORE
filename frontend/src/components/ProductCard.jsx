import { ShoppingCart, Heart, Loader2, Package, Star, Bike, Scale } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useComparison } from '../context/ComparisonContext';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const ProductCard = ({ product }) => {
    const { addToCart, user, addToWishlist, removeFromWishlist, isInWishlist } = useAuth();
    const { toggleCompare, isInCompare } = useComparison();
    const [adding, setAdding] = useState(false);
    const [wishlistLoading, setWishlistLoading] = useState(false);
    const [justAdded, setJustAdded] = useState(false);
    const navigate = useNavigate();

    const inWishlist = isInWishlist(product.id);
    const inCompare = isInCompare(product.id);
    const isOutOfStock = product.stockQuantity <= 0;
    const isLowStock = product.stockQuantity > 0 && product.stockQuantity < 5;

    // Simulate an MRP (Original Price) if it doesn't exist to show discounts
    const originalPrice = product.mrp || (product.price * 1.2).toFixed(0); 
    const discountPercent = Math.round(((originalPrice - product.price) / originalPrice) * 100);

    const handleAddToCart = async (e) => {
        e.preventDefault();
        if (!user) { navigate('/login'); return; }
        if (isOutOfStock) return;
        setAdding(true);
        try {
            await addToCart(product.id, 1);
            setJustAdded(true);
            setTimeout(() => setJustAdded(false), 2000);
        } catch (error) {
            console.error(error);
        } finally {
            setAdding(false);
        }
    };

    const handleWishlist = async (e) => {
        e.preventDefault();
        if (!user) { navigate('/login'); return; }
        setWishlistLoading(true);
        try {
            if (inWishlist) {
                await removeFromWishlist(product.id);
            } else {
                await addToWishlist(product.id);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setWishlistLoading(false);
        }
    };

    return (
        <div className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-orange-500 hover:shadow-lg transition-all duration-300 flex flex-col relative">
            
            {/* Badges */}
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
                {discountPercent > 0 && !isOutOfStock && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide">
                        {discountPercent}% OFF
                    </span>
                )}
                {isOutOfStock && (
                    <span className="bg-gray-800 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide flex items-center gap-1">
                        <Package className="w-3 h-3" /> Sold Out
                    </span>
                )}
                {isLowStock && (
                    <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide">
                        Few Left
                    </span>
                )}
            </div>

            {/* Top Right Quick Actions (Wishlist & Compare) */}
            <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
                <button
                    aria-label={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    onClick={handleWishlist}
                    disabled={wishlistLoading}
                    className="p-2 rounded-full bg-white shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors"
                    title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                >
                    {wishlistLoading ? (
                        <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />
                    ) : (
                        <Heart className={`w-4 h-4 ${inWishlist ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
                    )}
                </button>

                <button
                    aria-label="Compare"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleCompare(product);
                    }}
                    className={`p-2 rounded-full shadow-sm border transition-colors ${
                        inCompare
                            ? 'bg-orange-500 text-white border-orange-600'
                            : 'bg-white text-gray-400 border-gray-100 hover:text-orange-500 hover:bg-gray-50'
                    }`}
                    title={inCompare ? 'Remove from Comparison' : 'Compare with other cycles'}
                >
                    <Scale className="w-4 h-4" />
                </button>
            </div>

            {/* Image */}
            <div className="relative aspect-square overflow-hidden bg-gray-50 flex items-center justify-center p-4">
                <Link to={`/products/${product.id}`} className="w-full h-full flex items-center justify-center">
                    {product.imageUrl && product.imageUrl.match(/\.(mp4|webm|ogg)$/i) ? (
                        <video 
                            src={product.imageUrl}
                            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                            muted loop playsInline
                        />
                    ) : product.imageUrl ? (
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            loading="lazy"
                            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 bg-gray-100/50 rounded-lg group-hover:bg-gray-200/50 transition-colors">
                            <Bike className="w-12 h-12 mb-2 opacity-30" />
                            <span className="text-xs font-semibold uppercase tracking-wider opacity-60">No Image</span>
                        </div>
                    )}
                </Link>
            </div>

            {/* Details */}
            <div className="p-4 flex flex-col flex-1 border-t border-gray-100">
                <div className="mb-1">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {product.category}
                    </span>
                </div>

                <Link to={`/products/${product.id}`} className="mb-2">
                    <h3 className="font-bold text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-2 min-h-[40px]">
                        {product.name}
                    </h3>
                </Link>
                
                {/* Ratings (Mock for visual) */}
                <div className="flex items-center gap-1 mb-3">
                    <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="w-3 h-3 text-yellow-400 fill-current" />
                        ))}
                    </div>
                    <span className="text-xs text-gray-500">(12)</span>
                </div>

                {/* Price and CTA */}
                <div className="mt-auto">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl font-black text-gray-900">₹{product.price?.toLocaleString()}</span>
                        {discountPercent > 0 && (
                            <span className="text-sm text-gray-400 line-through">₹{Number(originalPrice).toLocaleString()}</span>
                        )}
                    </div>

                    <button
                        aria-label={isOutOfStock ? "Out of Stock" : "Add to Cart"}
                        onClick={handleAddToCart}
                        disabled={adding || isOutOfStock}
                        className={`w-full py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                            justAdded 
                                ? 'bg-green-500 text-white border border-green-600' 
                                : isOutOfStock
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                                    : 'bg-orange-500 text-white hover:bg-orange-600 border border-transparent'
                        }`}
                    >
                        {adding ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : justAdded ? (
                            <span>Added to Cart!</span>
                        ) : isOutOfStock ? (
                            <span>Out of Stock</span>
                        ) : (
                            <>
                                <ShoppingCart className="w-4 h-4" /> Add to Cart
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
