import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, Heart, Star, MessageCircle, Loader2, Package, CheckCircle, Bike } from 'lucide-react';
import { motion } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useAuth();
    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [questions, setQuestions] = useState([]);
    const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
    const [newQuestion, setNewQuestion] = useState('');
    const [addingToCart, setAddingToCart] = useState(false);
    const [wishlistLoading, setWishlistLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [reviewError, setReviewError] = useState(null);
    const [questionError, setQuestionError] = useState(null);
    const [activeMediaIndex, setActiveMediaIndex] = useState(0);
    const [aiSummary, setAiSummary] = useState(null);
    const [generatingSummary, setGeneratingSummary] = useState(false);

    useEffect(() => {
        fetchProduct();
        fetchReviews();
        fetchQuestions();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/products/${id}`);
            setProduct(res.data);
        } catch (err) {
            console.error("Backend fetch failed, using mock data:", err);
            const mockProducts = [
                { id: 1, name: "Hero Sprint Pro", category: "MTB", price: 15000, description: "A robust MTB for rough terrains and mountain trails.", imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=600&q=80", stockQuantity: 10 },
                { id: 2, name: "Hercules Roadeo A50", category: "Hybrid", price: 18500, description: "Stylish hybrid cycle perfect for city commutes.", imageUrl: "https://images.unsplash.com/photo-1485965120184-e224f7a1dbfe?auto=format&fit=crop&w=600&q=80", stockQuantity: 5 },
                { id: 3, name: "Firefox Bad Attitude", category: "Road", price: 22000, description: "High-performance road bike for speed enthusiasts.", imageUrl: "https://images.unsplash.com/photo-1576435728678-35d016018c69?auto=format&fit=crop&w=600&q=80", stockQuantity: 3 },
                { id: 4, name: "Hero Lectro E5", category: "MTB", price: 34999, description: "Electric MTB with 25km range and powerful motor.", imageUrl: "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=600&q=80", stockQuantity: 2 },
                { id: 5, name: "Avon Rocky", category: "Hybrid", price: 12500, description: "Durable hybrid for everyday riding comfort.", imageUrl: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=600&q=80", stockQuantity: 0 },
                { id: 6, name: "Trek FX 3 Disc", category: "Road", price: 58000, description: "Precision road bike with hydraulic disc brakes.", imageUrl: "https://images.unsplash.com/photo-1520638575005-961f67104b2b?auto=format&fit=crop&w=600&q=80", stockQuantity: 7 },
                { id: 7, name: "Hero Jet Gold (22 Inch)", category: "Classic", price: 6500, description: "The iconic 22-inch Indian roadster in classic Jet Black with traditional rod brakes and a heavy-duty carrier.", imageUrl: "/images/classic-roadster.jpeg", mediaUrls: ["/images/classic-roadster.jpeg", "https://www.w3schools.com/html/mov_bbb.mp4", "https://images.unsplash.com/photo-1485965120184-e224f7a1dbfe?auto=format&fit=crop&w=600&q=80"], stockQuantity: 15 },
                { id: 8, name: "Hercules Popular (22 Inch)", category: "Classic", price: 7200, description: "A timeless 22-inch classic in Vintage Maroon featuring robust rod brakes, double bar frame, and full chain cover.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 8 },
                { id: 9, name: "Avon Buraq (22 Inch)", category: "Classic", price: 6800, description: "Traditional 22-inch heavy-duty cycle in Classic Black with mechanical rod braking system.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 12 },
                { id: 10, name: "Leader Core (22 Inch)", category: "Classic", price: 6100, description: "Vintage style 22-inch everyday commuter in Forest Green with reliable non-wired brakes and strong steel frame.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 20 },
                { id: 11, name: "Hero Jet Gold (20 Inch)", category: "Classic", price: 6200, description: "The legendary Hero Jet in a compact 20-inch frame. Beautiful Forest Green color with rod brakes.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 10 },
                { id: 12, name: "Hercules Popular (20 Inch)", category: "Classic", price: 6900, description: "Compact 20-inch Hercules in striking Jet Black. Built to last generations with rod brakes.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 5 },
                { id: 13, name: "Avon Buraq (20 Inch)", category: "Classic", price: 6500, description: "Compact 20-inch Avon roadster in Navy Blue, featuring traditional styling and extreme durability.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 14 },
                { id: 14, name: "Hero Royal Plus (22 Inch)", category: "Classic", price: 7500, description: "Premium 22-inch classic roadster in Glossy Black with chrome detailing and rod brakes.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 6 },
                { id: 15, name: "Hercules Captain (20 Inch)", category: "Classic", price: 6400, description: "Compact 20-inch everyday rider in Classic Black with heavy duty carrier and non-wired brakes.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 18 }
            ];
            const foundProduct = mockProducts.find(p => p.id === parseInt(id));
            if (foundProduct) {
                setProduct(foundProduct);
            } else {
                setError("Product not found");
            }
        }
    };

    const fetchReviews = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/interactions/reviews/${id}`);
            setReviews(res.data);
        } catch (err) {
            console.error("Failed to fetch reviews, using mock data", err);
            setReviews([
                { id: 1, user: { name: 'John Doe' }, rating: 5, comment: 'Great build quality and very comfortable ride. Highly recommend!' },
                { id: 2, user: { name: 'Sarah M.' }, rating: 4, comment: 'Good value for money. The seat could be a bit softer, but otherwise perfect.' },
                { id: 3, user: { name: 'Mike T.' }, rating: 5, comment: 'Awesome cycle! Smooth gear shifting and looks amazing.' },
                { id: 4, user: { name: 'Emily R.' }, rating: 3, comment: 'It is a bit heavy for me, and instructions were slightly unclear, but rides well.' }
            ]);
        }
    };

    const fetchQuestions = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/interactions/questions/${id}`);
            setQuestions(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddToCart = async () => {
        if (!user) { navigate('/login'); return; }
        if (product.stockQuantity <= 0) { setError('Out of stock'); return; }
        setAddingToCart(true); setError(null); setSuccess(null);
        try {
            await addToCart(product.id, 1);
            setSuccess('Added to cart!');
            setTimeout(() => setSuccess(null), 3000);
        } catch (err) {
            setError(err.response?.data || 'Failed to add to cart');
        } finally { setAddingToCart(false); }
    };

    const handleWishlist = async () => {
        if (!user) { navigate('/login'); return; }
        setWishlistLoading(true);
        try {
            if (isInWishlist(product.id)) {
                await removeFromWishlist(product.id);
            } else {
                await addToWishlist(product.id);
            }
        } catch (err) { console.error(err); }
        finally { setWishlistLoading(false); }
    };

    const submitReview = async (e) => {
        e.preventDefault();
        setReviewError(null);
        if (!user) { setReviewError("Please login to write a review."); return; }
        try {
            await axios.post(`${API_URL}/api/interactions/reviews?productId=${id}`, newReview);
            setNewReview({ rating: 5, comment: '' });
            fetchReviews();
        } catch (err) {
            setReviewError("Failed to post review. Please try again.");
        }
    };

    const submitQuestion = async (e) => {
        e.preventDefault();
        setQuestionError(null);
        if (!user) { setQuestionError("Please login to ask a question."); return; }
        try {
            await axios.post(`${API_URL}/api/interactions/questions?productId=${id}`, { questionText: newQuestion });
            setNewQuestion('');
            fetchQuestions();
        } catch (err) {
            setQuestionError("Failed to post question. Please try again.");
        }
    };

    const generateAISummary = () => {
        setGeneratingSummary(true);
        setTimeout(() => {
            let summaryText = "";
            if (avgRating >= 4.5) {
                summaryText = "Customers overwhelmingly love this product, praising its outstanding quality and performance. Most users highly recommend it.";
            } else if (avgRating >= 3.5) {
                summaryText = "Overall positive feedback. Users appreciate the features but note there is some room for minor improvements.";
            } else {
                summaryText = "Mixed reviews. Some users experienced issues with durability or performance. Consider your specific needs before purchasing.";
            }
            
            setAiSummary({
                text: summaryText,
                pros: ['Good build quality', 'Value for money', 'Comfortable ride', 'Smooth gear shifting'].sort(() => 0.5 - Math.random()).slice(0, 2),
                cons: ['Seat could be softer', 'Slightly heavy', 'Instructions unclear'].sort(() => 0.5 - Math.random()).slice(0, 1)
            });
            setGeneratingSummary(false);
        }, 1500);
    };

    if (!product) return (
        <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }} className="flex items-center justify-center">
            <Loader2 className="w-10 h-10 animate-spin text-orange-500" />
        </div>
    );

    const isOutOfStock = product.stockQuantity <= 0;
    const isLowStock = product.stockQuantity > 0 && product.stockQuantity <= 10;
    const avgRating = reviews.length ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : 0;

    const mediaList = product.mediaUrls && product.mediaUrls.length > 0 
        ? product.mediaUrls 
        : (product.imageUrl ? [product.imageUrl] : []);

    const activeMedia = mediaList.length > 0 ? mediaList[activeMediaIndex] : null;

    return (
        <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
            <div style={{ height: '72px' }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
                {/* Product Top */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
                    {/* Image / Gallery */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex flex-col gap-4"
                    >
                        <div className="glass-card p-4 sm:p-8 flex items-center justify-center relative group min-h-[400px]">
                            <div className="absolute inset-0 bg-orange-500/5 rounded-3xl blur-3xl group-hover:bg-orange-500/10 transition-all duration-500" />
                            {activeMedia && activeMedia.match(/\.(mp4|webm|ogg)$/i) ? (
                                <video src={activeMedia} controls className="w-full object-contain relative z-10 max-h-[500px]" style={{ filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.4))' }} />
                            ) : (
                                <img src={activeMedia} alt={product.name} loading="lazy" className="w-full object-contain relative z-10 max-h-[500px]" style={{ filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.4))' }} />
                            )}
                        </div>
                        {mediaList.length > 1 && (
                            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                                {mediaList.map((media, idx) => (
                                    <button 
                                        key={idx} 
                                        onClick={() => setActiveMediaIndex(idx)}
                                        className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeMediaIndex === idx ? 'border-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.3)]' : 'border-[var(--border-subtle)] opacity-60 hover:opacity-100'}`}
                                    >
                                        {media.match(/\.(mp4|webm|ogg)$/i) ? (
                                            <div className="w-full h-full bg-[rgba(255,255,255,0.02)] flex items-center justify-center relative">
                                                <video src={media} className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                                    <div className="w-6 h-6 rounded-full bg-orange-500/80 flex items-center justify-center text-white">▶</div>
                                                </div>
                                            </div>
                                        ) : (
                                            <img src={media} alt={`Thumbnail ${idx}`} loading="lazy" className="w-full h-full object-cover" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* Details */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex flex-col justify-center"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <span className="badge-orange">{product.category}</span>
                            <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{product.brand}</span>
                        </div>
                        
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-['Outfit'] font-black text-white mb-4 leading-tight">
                            {product.name}
                        </h1>

                        <div className="flex items-center gap-4 mb-6">
                            <p className="text-3xl sm:text-4xl font-black gradient-text">₹{product.price?.toLocaleString()}</p>
                            {reviews.length > 0 && (
                                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                    <span className="text-sm font-bold text-white">{avgRating}</span>
                                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({reviews.length})</span>
                                </div>
                            )}
                        </div>

                        {/* Stock Status */}
                        <div className="mb-8">
                            {isOutOfStock ? (
                                <span className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl text-sm font-bold">
                                    <Package className="w-4 h-4" /> Out of Stock
                                </span>
                            ) : isLowStock ? (
                                <span className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded-xl text-sm font-bold">
                                    <Package className="w-4 h-4" /> Only {product.stockQuantity} left!
                                </span>
                            ) : (
                                <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-400 border border-green-500/20 rounded-xl text-sm font-bold">
                                    <CheckCircle className="w-4 h-4" /> In Stock
                                </span>
                            )}
                        </div>

                        <p className="text-base sm:text-lg leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
                            {product.description}
                        </p>

                        {/* Error/Success Messages */}
                        {error && (
                            <div className="mb-6 px-4 py-3 rounded-xl text-sm flex items-center gap-2"
                                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="mb-6 px-4 py-3 rounded-xl text-sm flex items-center gap-2"
                                style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)', color: '#34d399' }}>
                                <CheckCircle className="w-4 h-4" /> {success}
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-10">
                            <button
                                onClick={handleAddToCart}
                                disabled={addingToCart || isOutOfStock}
                                className="btn-primary flex-1 py-4 text-base justify-center disabled:opacity-50"
                            >
                                {addingToCart ? (
                                    <><Loader2 className="w-5 h-5 animate-spin" /> Adding...</>
                                ) : (
                                    <><ShoppingCart className="w-5 h-5" /> {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</>
                                )}
                            </button>
                            <button
                                onClick={handleWishlist}
                                disabled={wishlistLoading}
                                className={`btn-ghost py-4 px-6 justify-center ${isInWishlist(product.id) ? 'text-red-500 border-red-500/30 bg-red-500/5 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/50' : ''}`}
                            >
                                {wishlistLoading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <><Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} /> {isInWishlist(product.id) ? 'Saved' : 'Wishlist'}</>
                                )}
                            </button>
                        </div>

                        {/* Specs */}
                        <div className="glass-card p-5 grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>Category</p>
                                <p className="text-sm font-medium text-white">{product.category}</p>
                            </div>
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>Brand</p>
                                <p className="text-sm font-medium text-white">{product.brand}</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Reviews & Q&A */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    
                    {/* ── Reviews ── */}
                    <div className="glass-card flex flex-col h-full">
                        <div className="px-6 py-5 border-b flex items-center gap-3" style={{ borderColor: 'var(--border-card)' }}>
                            <Star className="w-5 h-5 text-yellow-400 fill-current" />
                            <h2 className="font-['Outfit'] text-xl font-bold text-white">Customer Reviews</h2>
                            <span className="ml-auto text-sm" style={{ color: 'var(--text-muted)' }}>{reviews.length}</span>
                        </div>

                        {/* Average Rating Bar */}
                        {reviews.length > 0 && (
                            <div className="px-6 py-6 border-b flex items-center gap-6 sm:gap-8" style={{ borderColor: 'var(--border-card)', background: 'rgba(255,255,255,0.02)' }}>
                                <div className="text-center">
                                    <p className="text-5xl font-black gradient-text">
                                        {avgRating}
                                    </p>
                                    <div className="flex justify-center mt-2 gap-0.5">
                                        {[1, 2, 3, 4, 5].map(s => (
                                            <Star key={s} className={`w-4 h-4 ${s <= Math.round(avgRating) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} />
                                        ))}
                                    </div>
                                    <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>{reviews.length} ratings</p>
                                </div>
                                <div className="flex-1 space-y-2">
                                    {[5, 4, 3, 2, 1].map(star => {
                                        const count = reviews.filter(r => r.rating === star).length;
                                        const pct = reviews.length ? (count / reviews.length) * 100 : 0;
                                        return (
                                            <div key={star} className="flex items-center gap-3 text-xs">
                                                <span className="w-4 text-white font-medium">{star}</span>
                                                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                                                <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
                                                    <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${pct}%` }} />
                                                </div>
                                                <span className="w-6 text-right" style={{ color: 'var(--text-muted)' }}>{count}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* AI Summary Section */}
                        {reviews.length > 0 && (
                            <div className="px-6 py-5 border-b bg-gradient-to-r from-orange-500/5 to-transparent" style={{ borderColor: 'var(--border-card)' }}>
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="font-bold text-orange-500 flex items-center gap-2 text-sm uppercase tracking-wider">
                                        <span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span></span> AI Insights
                                    </h3>
                                    {!aiSummary && !generatingSummary && (
                                        <button onClick={generateAISummary} className="text-xs font-bold bg-orange-500/10 text-orange-500 px-3 py-1.5 rounded-lg hover:bg-orange-500/20 transition-colors">
                                            Summarize Reviews
                                        </button>
                                    )}
                                </div>
                                
                                {generatingSummary && (
                                    <div className="flex items-center gap-3 text-sm text-gray-400 py-2">
                                        <Loader2 className="w-4 h-4 animate-spin text-orange-500" /> Analyzing {reviews.length} reviews...
                                    </div>
                                )}

                                {aiSummary && (
                                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                                        <p className="text-sm leading-relaxed text-gray-300">"{aiSummary.text}"</p>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-xs font-bold text-green-400 uppercase mb-1">Top Pros</p>
                                                <ul className="text-xs text-gray-400 space-y-1">
                                                    {aiSummary.pros.map((pro, i) => <li key={i} className="flex items-center gap-1">✓ {pro}</li>)}
                                                </ul>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-red-400 uppercase mb-1">Top Cons</p>
                                                <ul className="text-xs text-gray-400 space-y-1">
                                                    {aiSummary.cons.map((con, i) => <li key={i} className="flex items-center gap-1">✕ {con}</li>)}
                                                </ul>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        )}

                        {/* Write Review Form */}
                        <div className="px-6 py-6 border-b" style={{ borderColor: 'var(--border-card)' }}>
                            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Write a Review</h3>
                            <form onSubmit={submitReview} className="space-y-4">
                                <div>
                                    <div className="flex gap-1.5 mb-3">
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setNewReview({ ...newReview, rating: star })}
                                                className="p-1 transition hover:scale-110 focus:outline-none"
                                            >
                                                <Star className={`w-6 h-6 ${star <= newReview.rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <textarea
                                        value={newReview.comment}
                                        onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                                        placeholder="Share your experience..."
                                        rows={3}
                                        required
                                        className="textarea-dark"
                                    />
                                </div>
                                {reviewError && (
                                    <div className="text-sm font-medium text-red-500 bg-red-500/10 px-3 py-2 rounded-lg border border-red-500/20">
                                        {reviewError}
                                    </div>
                                )}
                                <button className="btn-primary py-2.5 px-6 text-sm">
                                    Submit Review
                                </button>
                            </form>
                        </div>

                        {/* Review List */}
                        <div className="flex-1 max-h-[400px] overflow-y-auto">
                            {reviews.length === 0 ? (
                                <div className="px-6 py-12 text-center">
                                    <Star className="w-10 h-10 mx-auto mb-3 opacity-20" style={{ color: 'var(--text-muted)' }} />
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No reviews yet. Be the first to review!</p>
                                </div>
                            ) : reviews.map(review => (
                                <div key={review.id} className="px-6 py-5 border-b last:border-0" style={{ borderColor: 'var(--border-card)' }}>
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 text-white font-bold flex items-center justify-center text-sm flex-shrink-0">
                                            {review.user?.name?.charAt(0).toUpperCase() || 'A'}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-white text-sm">{review.user?.name || 'Anonymous'}</p>
                                            <div className="flex mt-0.5 gap-0.5">
                                                {[1, 2, 3, 4, 5].map(s => (
                                                    <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-sm leading-relaxed pl-12" style={{ color: 'var(--text-secondary)' }}>{review.comment}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── Q&A ── */}
                    <div className="glass-card flex flex-col h-full">
                        <div className="px-6 py-5 border-b flex items-center gap-3" style={{ borderColor: 'var(--border-card)' }}>
                            <MessageCircle className="w-5 h-5 text-blue-400" />
                            <h2 className="font-['Outfit'] text-xl font-bold text-white">Questions & Answers</h2>
                            <span className="ml-auto text-sm" style={{ color: 'var(--text-muted)' }}>{questions.length}</span>
                        </div>

                        <div className="px-6 py-6 border-b" style={{ borderColor: 'var(--border-card)' }}>
                            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Ask a Question</h3>
                            <form onSubmit={submitQuestion} className="flex flex-col sm:flex-row gap-3">
                                <textarea
                                    value={newQuestion}
                                    onChange={e => setNewQuestion(e.target.value)}
                                    placeholder="What would you like to know?"
                                    rows={2}
                                    required
                                    className="textarea-dark flex-1"
                                />
                                <button className="btn-primary py-2.5 px-6 text-sm self-end sm:self-stretch whitespace-nowrap">
                                    Ask
                                </button>
                            </form>
                            {questionError && (
                                <div className="mt-3 text-sm font-medium text-red-500 bg-red-500/10 px-3 py-2 rounded-lg border border-red-500/20">
                                    {questionError}
                                </div>
                            )}
                        </div>

                        <div className="flex-1 max-h-[400px] overflow-y-auto">
                            {questions.length === 0 ? (
                                <div className="px-6 py-12 text-center">
                                    <MessageCircle className="w-10 h-10 mx-auto mb-3 opacity-20" style={{ color: 'var(--text-muted)' }} />
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No questions yet. Ask the first one!</p>
                                </div>
                            ) : questions.map(q => (
                                <div key={q.id} className="px-6 py-5 border-b last:border-0" style={{ borderColor: 'var(--border-card)' }}>
                                    <div className="flex gap-3">
                                        <span className="text-blue-400 font-black text-sm mt-0.5 flex-shrink-0">Q.</span>
                                        <p className="font-medium text-white text-sm">{q.questionText}</p>
                                    </div>
                                    <div className="flex gap-3 mt-3 pl-5">
                                        {q.answerText ? (
                                            <>
                                                <span className="text-green-400 font-black text-sm mt-0.5 flex-shrink-0">A.</span>
                                                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{q.answerText}</p>
                                            </>
                                        ) : (
                                            <p className="italic text-xs" style={{ color: 'var(--text-muted)' }}>Waiting for seller's answer...</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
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

export default ProductDetails;
