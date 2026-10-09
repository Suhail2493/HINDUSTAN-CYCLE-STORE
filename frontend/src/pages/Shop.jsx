import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal, Search, X, ChevronDown, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['All', 'MTB', 'Hybrid', 'Road', 'Classic', 'Kids'];
const SORTS = ['Featured', 'Price: Low to High', 'Price: High to Low'];

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // URL State reading
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const initialCategory = queryParams.get('category') || 'All';
    const initialSearch = queryParams.get('search') || '';
    const initialMinPrice = queryParams.get('minPrice') ? parseInt(queryParams.get('minPrice')) : 0;
    const initialMaxPrice = queryParams.get('maxPrice') ? parseInt(queryParams.get('maxPrice')) : 100000;

    const [filter, setFilter] = useState(initialCategory);
    const [search, setSearch] = useState(initialSearch);
    const [priceRange, setPriceRange] = useState([initialMinPrice, initialMaxPrice]);
    const [sort, setSort] = useState('Featured');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(6);
    
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
    const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

    // Sync state with URL changes (e.g. from navbar search)
    useEffect(() => {
        const cat = queryParams.get('category') || 'All';
        const src = queryParams.get('search') || '';
        const minP = queryParams.get('minPrice') ? parseInt(queryParams.get('minPrice')) : 0;
        const maxP = queryParams.get('maxPrice') ? parseInt(queryParams.get('maxPrice')) : 100000;
        setFilter(cat);
        setSearch(src);
        setPriceRange([minP, maxP]);
    }, [location.search]);

    useEffect(() => {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
        fetch(`${API_URL}/products`)
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch');
                return res.json();
            })
            .then(data => { setProducts(data); setLoading(false); })
            .catch(() => {
                // Mock Data
                const mockProducts = [
                    { id: 1, name: "Hero Sprint Pro", category: "MTB", price: 15000, mrp: 18000, description: "A robust MTB for rough terrains and mountain trails.", imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=600&q=80", stockQuantity: 10 },
                    { id: 2, name: "Hercules Roadeo A50", category: "Hybrid", price: 18500, mrp: 21000, description: "Stylish hybrid cycle perfect for city commutes.", imageUrl: "https://images.unsplash.com/photo-1485965120184-e224f7a1dbfe?auto=format&fit=crop&w=600&q=80", stockQuantity: 5 },
                    { id: 3, name: "Firefox Bad Attitude", category: "Road", price: 22000, mrp: 25000, description: "High-performance road bike for speed enthusiasts.", imageUrl: "https://images.unsplash.com/photo-1576435728678-35d016018c69?auto=format&fit=crop&w=600&q=80", stockQuantity: 3 },
                    { id: 4, name: "Hero Lectro E5", category: "MTB", price: 34999, mrp: 39999, description: "Electric MTB with 25km range and powerful motor.", imageUrl: "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=600&q=80", stockQuantity: 2 },
                    { id: 5, name: "Avon Rocky", category: "Hybrid", price: 12500, mrp: 14000, description: "Durable hybrid for everyday riding comfort.", imageUrl: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=600&q=80", stockQuantity: 0 },
                    { id: 6, name: "Trek FX 3 Disc", category: "Road", price: 58000, mrp: 60000, description: "Precision road bike with hydraulic disc brakes.", imageUrl: "https://images.unsplash.com/photo-1520638575005-961f67104b2b?auto=format&fit=crop&w=600&q=80", stockQuantity: 7 },
                    { id: 7, name: "Hero Jet Gold", category: "Classic", price: 6500, mrp: 7000, description: "The iconic 22-inch Indian roadster in classic Jet Black.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 15 },
                    { id: 8, name: "Hercules Popular", category: "Classic", price: 7200, mrp: 8000, description: "A timeless 22-inch classic in Vintage Maroon.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 8 },
                    { id: 9, name: "Avon Buraq", category: "Classic", price: 6800, mrp: 7500, description: "Traditional 22-inch heavy-duty cycle in Classic Black.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 12 },
                    { id: 10, name: "Leader Core", category: "Classic", price: 6100, mrp: 6800, description: "Vintage style 22-inch everyday commuter in Forest Green.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 20 },
                ];
                setProducts(mockProducts);
                setLoading(false);
            });
    }, []);

    // Update URL when filter/search changes locally
    const handleFilterChange = (cat) => {
        setFilter(cat);
        setCurrentPage(1);
        const params = new URLSearchParams(location.search);
        if (cat === 'All') params.delete('category');
        else params.set('category', cat);
        navigate(`/shop?${params.toString()}`);
    };

    const handleSearchChange = (val) => {
        setSearch(val);
        setCurrentPage(1);
        const params = new URLSearchParams(location.search);
        if (!val) params.delete('search');
        else params.set('search', val);
        navigate(`/shop?${params.toString()}`);
    };

    const handlePriceChange = (min, max) => {
        setPriceRange([min, max]);
        setCurrentPage(1);
        const params = new URLSearchParams(location.search);
        if (min === 0 && max === 100000) {
            params.delete('minPrice');
            params.delete('maxPrice');
        } else {
            params.set('minPrice', min);
            params.set('maxPrice', max);
        }
        navigate(`/shop?${params.toString()}`);
    };

    const smartSearchMatches = (p, search) => {
        if (!search) return true;
        const q = search.toLowerCase();
        
        // Direct basic match
        if (p.name.toLowerCase().includes(q) || 
            p.category.toLowerCase().includes(q) || 
            (p.brand && p.brand.toLowerCase().includes(q)) ||
            (p.description && p.description.toLowerCase().includes(q))) {
            return true;
        }

        // Semantic/Keyword extraction
        const isKids = q.includes("kid") || q.includes("child") || q.includes("boy") || q.includes("girl") || q.includes("toddler");
        const isMTB = q.includes("mountain") || q.includes("offroad") || q.includes("trail") || q.includes("dirt") || q.includes("rough");
        const isRoad = q.includes("road") || q.includes("speed") || q.includes("race") || q.includes("fast") || q.includes("highway");
        const isHybrid = q.includes("hybrid") || q.includes("commute") || q.includes("city") || q.includes("urban") || q.includes("daily");
        const isClassic = q.includes("classic") || q.includes("vintage") || q.includes("old") || q.includes("retro") || q.includes("traditional");
        const isElectric = q.includes("electric") || q.includes("ev") || q.includes("battery") || q.includes("motor");
        
        // Budget extraction e.g., "under 10000", "below 5000", "< 15000"
        let budgetMatch = true;
        const underMatch = q.match(/(under|below|<)\s*(?:rs|inr|₹)?\s*(\d+)/);
        if (underMatch) {
            const amount = parseInt(underMatch[2]);
            if (p.price > amount) budgetMatch = false; // Strictly enforce budget if mentioned
        }

        const overMatch = q.match(/(over|above|>)\s*(?:rs|inr|₹)?\s*(\d+)/);
        if (overMatch) {
            const amount = parseInt(overMatch[2]);
            if (p.price < amount) budgetMatch = false; // Strictly enforce budget if mentioned
        }

        // If a semantic category matched AND it fits the budget, it's a match
        let categoryMatched = false;
        if (isKids && p.category === 'Kids') categoryMatched = true;
        if (isMTB && p.category === 'MTB') categoryMatched = true;
        if (isRoad && p.category === 'Road') categoryMatched = true;
        if (isHybrid && p.category === 'Hybrid') categoryMatched = true;
        if (isClassic && p.category === 'Classic') categoryMatched = true;
        if (isElectric && p.category === 'Electric') categoryMatched = true;

        // If user typed a category intent but this product isn't it, return false
        const hasCategoryIntent = isKids || isMTB || isRoad || isHybrid || isClassic || isElectric;
        if (hasCategoryIntent && !categoryMatched) {
            return false; 
        }
        
        // If they had a budget intent and we got here (and budget matches), return true
        const hasBudgetIntent = underMatch || overMatch;
        if (hasBudgetIntent && budgetMatch) {
            return true;
        }

        // If category matched and budget matched (if any)
        if (categoryMatched && budgetMatch) {
            return true;
        }

        return false;
    };

    let filteredProducts = products.filter(p => {
        const matchesFilter = filter === 'All' || p.category === filter;
        const matchesSearch = smartSearchMatches(p, search);
        const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
        return matchesFilter && matchesSearch && matchesPrice;
    });

    if (sort === 'Price: Low to High') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === 'Price: High to Low') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-140px)]">
            
            {/* ─── BREADCRUMB HEADER ─── */}
            <div className="bg-white border-b border-gray-200 py-4">
                <div className="max-w-[1600px] mx-auto px-4 md:px-8 xl:px-12">
                    <div className="flex items-center text-sm text-gray-500">
                        <span className="hover:text-orange-500 cursor-pointer" onClick={() => navigate('/')}>Home</span>
                        <span className="mx-2">/</span>
                        <span className="font-semibold text-gray-900">Shop</span>
                        {filter !== 'All' && (
                            <>
                                <span className="mx-2">/</span>
                                <span className="font-semibold text-gray-900">{filter}</span>
                            </>
                        )}
                    </div>
                    <h1 className="text-3xl font-black font-['Outfit'] text-gray-900 mt-2">
                        {filter === 'All' ? 'All Cycles' : `${filter} Cycles`}
                    </h1>
                </div>
            </div>

            <div className="max-w-[1600px] mx-auto px-4 md:px-8 xl:px-12 py-8 flex flex-col md:flex-row gap-8 xl:gap-12">
                
                {/* ─── MOBILE FILTER TOGGLE ─── */}
                <div className="md:hidden flex items-center justify-between mb-4">
                    <button 
                        onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                        className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 shadow-sm"
                    >
                        <SlidersHorizontal className="w-4 h-4" /> 
                        {mobileFiltersOpen ? 'Hide Filters' : 'Show Filters'}
                    </button>
                    
                    <div className="relative">
                        <select 
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 shadow-sm appearance-none pr-8 outline-none focus:border-orange-500"
                        >
                            {SORTS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                </div>

                {/* ─── SIDEBAR FILTERS ─── */}
                <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} md:block w-full md:w-64 flex-shrink-0`}>
                    <div className="bg-white border border-gray-200 rounded-xl p-5 sticky top-24 shadow-sm">
                        
                        {/* Search in sidebar */}
                        <div className="mb-6">
                            <h3 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wider">Search</h3>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={search}
                                    onChange={e => handleSearchChange(e.target.value)}
                                    className="w-full pl-9 pr-8 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-orange-500 transition-colors"
                                />
                                {search && (
                                    <button onClick={() => handleSearchChange('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                        <X className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Categories */}
                        <div className="mb-6">
                            <h3 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wider">Categories</h3>
                            <div className="space-y-2">
                                {CATEGORIES.map(cat => (
                                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${filter === cat ? 'bg-orange-500 border-orange-500' : 'border-gray-300 group-hover:border-orange-500'}`}>
                                            {filter === cat && <Check className="w-3 h-3 text-white" />}
                                        </div>
                                        <input
                                            type="radio"
                                            name="category"
                                            value={cat}
                                            checked={filter === cat}
                                            onChange={() => handleFilterChange(cat)}
                                            className="hidden"
                                        />
                                        <span className={`text-sm ${filter === cat ? 'font-bold text-gray-900' : 'text-gray-600 group-hover:text-gray-900'}`}>
                                            {cat} {cat !== 'All' && 'Cycles'}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Price Filter */}
                        <div className="mb-6">
                            <h3 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wider">Max Price</h3>
                            <div className="px-2">
                                <input 
                                    type="range" 
                                    min="0" 
                                    max="100000" 
                                    step="1000"
                                    value={priceRange[1]} 
                                    onChange={(e) => handlePriceChange(priceRange[0], parseInt(e.target.value))}
                                    className="w-full accent-orange-500"
                                />
                                <div className="flex justify-between text-xs font-bold text-gray-500 mt-2">
                                    <span>₹0</span>
                                    <span className="text-orange-500">₹{priceRange[1].toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                        {/* Clear Filters */}
                        {(filter !== 'All' || search !== '' || priceRange[1] !== 100000) && (
                            <button 
                                onClick={() => { handleFilterChange('All'); handleSearchChange(''); handlePriceChange(0, 100000); }}
                                className="w-full py-2 text-sm font-semibold text-orange-600 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
                            >
                                Clear All Filters
                            </button>
                        )}
                    </div>
                </div>

                {/* ─── MAIN PRODUCT GRID ─── */}
                <div className="flex-1">
                    
                    {/* Desktop Toolbar */}
                    <div className="hidden md:flex items-center justify-between bg-white border border-gray-200 p-4 rounded-xl mb-6 shadow-sm">
                        <p className="text-sm text-gray-600 font-medium">
                            Showing <span className="font-bold text-gray-900">{filteredProducts.length > 0 ? startIndex + 1 : 0} – {Math.min(startIndex + itemsPerPage, filteredProducts.length)}</span> of <span className="font-bold text-gray-900">{filteredProducts.length}</span> cycles
                        </p>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-gray-700">Sort By:</span>
                            <div className="relative">
                                <select 
                                    value={sort}
                                    onChange={(e) => { setSort(e.target.value); setCurrentPage(1); }}
                                    className="bg-gray-50 border border-gray-200 px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 appearance-none pr-8 outline-none focus:border-orange-500 min-w-[160px] cursor-pointer"
                                >
                                    {SORTS.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                                <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {/* Loading State Skeleton */}
                    {loading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            {Array.from({ length: itemsPerPage }).map((_, i) => (
                                <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 animate-pulse flex flex-col">
                                    <div className="aspect-square bg-gray-100 rounded-lg mb-4" />
                                    <div className="h-3.5 bg-gray-200 rounded w-1/4 mb-2" />
                                    <div className="h-5 bg-gray-200 rounded w-4/5 mb-3" />
                                    <div className="h-6 bg-gray-200 rounded w-2/5 mb-6" />
                                    <div className="h-10 bg-gray-100 rounded-lg mt-auto" />
                                </div>
                            ))}
                        </div>
                    ) : filteredProducts.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center py-20 px-4 bg-white border border-gray-200 rounded-xl text-center"
                        >
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl mb-4">
                                🚴
                            </div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">No cycles found</h3>
                            <p className="text-gray-500 text-sm max-w-md mb-6">
                                We couldn't find any products matching your current filters. Try selecting a different category or clearing your search.
                            </p>
                            <button 
                                onClick={() => { handleFilterChange('All'); handleSearchChange(''); }}
                                className="bg-orange-500 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-orange-600 transition-colors shadow-sm"
                            >
                                Clear All Filters
                            </button>
                        </motion.div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                                <AnimatePresence>
                                    {paginatedProducts.map(product => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </AnimatePresence>
                            </div>

                            {/* Pagination Controls */}
                            {filteredProducts.length > 0 && (
                                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-gray-200 p-4 rounded-xl shadow-sm">
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <span>Per page:</span>
                                        <select
                                            value={itemsPerPage}
                                            onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                                            className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-xs font-semibold text-gray-800 outline-none focus:border-orange-500 cursor-pointer"
                                        >
                                            <option value={6}>6 cycles</option>
                                            <option value={9}>9 cycles</option>
                                            <option value={12}>12 cycles</option>
                                            <option value={24}>24 cycles</option>
                                        </select>
                                        <span className="hidden sm:inline">• Page {currentPage} of {totalPages}</span>
                                    </div>

                                    {totalPages > 1 && (
                                        <div className="flex items-center gap-1.5">
                                            <button
                                                disabled={currentPage === 1}
                                                onClick={() => {
                                                    setCurrentPage(p => Math.max(p - 1, 1));
                                                    window.scrollTo({ top: 120, behavior: 'smooth' });
                                                }}
                                                className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed text-gray-700 transition-colors"
                                                aria-label="Previous page"
                                            >
                                                <ChevronLeft className="w-4 h-4" />
                                            </button>

                                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
                                                <button
                                                    key={pageNum}
                                                    onClick={() => {
                                                        setCurrentPage(pageNum);
                                                        window.scrollTo({ top: 120, behavior: 'smooth' });
                                                    }}
                                                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                                                        currentPage === pageNum
                                                            ? 'bg-orange-500 text-white shadow-sm'
                                                            : 'border border-gray-200 hover:bg-gray-50 text-gray-700'
                                                    }`}
                                                >
                                                    {pageNum}
                                                </button>
                                            ))}

                                            <button
                                                disabled={currentPage === totalPages}
                                                onClick={() => {
                                                    setCurrentPage(p => Math.min(p + 1, totalPages));
                                                    window.scrollTo({ top: 120, behavior: 'smooth' });
                                                }}
                                                className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed text-gray-700 transition-colors"
                                                aria-label="Next page"
                                            >
                                                <ChevronRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;
