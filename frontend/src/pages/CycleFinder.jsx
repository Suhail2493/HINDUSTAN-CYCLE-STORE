import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowLeft, Bike, RefreshCw, CheckCircle, Map } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const QUESTIONS = [
    {
        id: 'rider',
        question: "Who are you buying the cycle for?",
        options: [
            { label: "Adult (Men)", value: "men", icon: "👨" },
            { label: "Adult (Women)", value: "women", icon: "👩" },
            { label: "Kid (3-8 years)", value: "kid_small", icon: "🧒" },
            { label: "Kid (9-14 years)", value: "kid_large", icon: "👦" },
        ]
    },
    {
        id: 'purpose',
        question: "What's the main purpose of the cycle?",
        options: [
            { label: "Daily Commute", value: "commute", icon: "🏙️" },
            { label: "Fitness & Exercise", value: "fitness", icon: "💪" },
            { label: "Off-road & Trails", value: "offroad", icon: "🏔️" },
            { label: "Just for Fun", value: "fun", icon: "🚲" },
        ]
    },
    {
        id: 'budget',
        question: "What is your budget?",
        options: [
            { label: "Under ₹8,000", value: "low", icon: "💵" },
            { label: "₹8,000 - ₹15,000", value: "mid", icon: "💰" },
            { label: "₹15,000 - ₹25,000", value: "high", icon: "💳" },
            { label: "Above ₹25,000", value: "premium", icon: "💎" },
        ]
    }
];

const CycleFinder = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [products, setProducts] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Fetch all products to filter later
        const fetchProducts = async () => {
            try {
                const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
                const response = await axios.get(`${API_URL}/api/products`);
                setProducts(response.data);
            } catch (error) {
                console.error("Failed to load products for quiz, using mock data", error);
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
            }
        };
        fetchProducts();
    }, []);

    const handleSelect = (questionId, value) => {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
        
        if (currentStep < QUESTIONS.length - 1) {
            setTimeout(() => setCurrentStep(prev => prev + 1), 300);
        } else {
            analyzeResults({ ...answers, [questionId]: value });
        }
    };

    const analyzeResults = (finalAnswers) => {
        setIsAnalyzing(true);
        setCurrentStep(QUESTIONS.length); // Move to loading state

        setTimeout(() => {
            let filtered = [...products];

            // Filter by Rider
            if (finalAnswers.rider === 'kid_small' || finalAnswers.rider === 'kid_large') {
                filtered = filtered.filter(p => p.category?.toLowerCase() === 'kids');
            } else {
                filtered = filtered.filter(p => p.category?.toLowerCase() !== 'kids');
            }

            // Filter by Purpose
            if (finalAnswers.purpose === 'commute') {
                filtered = filtered.filter(p => ['hybrid', 'classic', 'road'].includes(p.category?.toLowerCase()));
            } else if (finalAnswers.purpose === 'offroad') {
                filtered = filtered.filter(p => p.category?.toLowerCase() === 'mtb');
            } else if (finalAnswers.purpose === 'fitness') {
                filtered = filtered.filter(p => ['hybrid', 'road', 'mtb'].includes(p.category?.toLowerCase()));
            }

            // Filter by Budget
            if (finalAnswers.budget === 'low') {
                filtered = filtered.filter(p => p.price <= 8000);
            } else if (finalAnswers.budget === 'mid') {
                filtered = filtered.filter(p => p.price > 8000 && p.price <= 15000);
            } else if (finalAnswers.budget === 'high') {
                filtered = filtered.filter(p => p.price > 15000 && p.price <= 25000);
            } else if (finalAnswers.budget === 'premium') {
                filtered = filtered.filter(p => p.price > 25000);
            }

            // Sort by price or fallback if no exact matches
            if (filtered.length === 0) {
                // Relax budget constraint if no matches
                let fallback = [...products];
                if (finalAnswers.rider.includes('kid')) {
                    fallback = fallback.filter(p => p.category?.toLowerCase() === 'kids');
                } else if (finalAnswers.purpose === 'offroad') {
                    fallback = fallback.filter(p => p.category?.toLowerCase() === 'mtb');
                } else {
                    fallback = fallback.filter(p => p.category?.toLowerCase() !== 'kids');
                }
                setRecommendations(fallback.slice(0, 3));
            } else {
                setRecommendations(filtered.slice(0, 3));
            }
            
            setIsAnalyzing(false);
        }, 2000);
    };

    const restartQuiz = () => {
        setAnswers({});
        setCurrentStep(0);
        setRecommendations([]);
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

            <div className="max-w-3xl mx-auto px-4 py-12 sm:py-20">
                
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-orange-500 mb-4 shadow-[0_0_20px_rgba(249,115,22,0.2)]">
                        <Map className="w-8 h-8" />
                    </div>
                    <h1 className="font-['Outfit'] text-3xl sm:text-5xl font-black text-gray-900 mb-4">
                        Find Your Perfect <span className="text-orange-500">Ride</span>
                    </h1>
                    <p className="text-gray-600 max-w-lg mx-auto">
                        Take our 3-step quiz and let our AI engine recommend the best cycles for your specific needs.
                    </p>
                </div>

                {/* Main Card */}
                <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden relative min-h-[400px]">
                    
                    {/* Progress Bar */}
                    {currentStep < QUESTIONS.length && (
                        <div className="w-full h-2 bg-gray-100 absolute top-0 left-0">
                            <motion.div 
                                className="h-full bg-gradient-to-r from-orange-400 to-orange-600"
                                initial={{ width: 0 }}
                                animate={{ width: `${(currentStep / QUESTIONS.length) * 100}%` }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                    )}

                    <div className="p-8 sm:p-12">
                        <AnimatePresence mode="wait">
                            
                            {/* Quiz Questions */}
                            {currentStep < QUESTIONS.length && (
                                <motion.div
                                    key={currentStep}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="mb-8">
                                        <span className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-2 block">
                                            Step {currentStep + 1} of {QUESTIONS.length}
                                        </span>
                                        <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
                                            {QUESTIONS[currentStep].question}
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {QUESTIONS[currentStep].options.map((opt) => (
                                            <button
                                                key={opt.value}
                                                onClick={() => handleSelect(QUESTIONS[currentStep].id, opt.value)}
                                                className={`p-4 sm:p-6 rounded-2xl border-2 text-left flex flex-col gap-2 transition-all group ${
                                                    answers[QUESTIONS[currentStep].id] === opt.value
                                                        ? 'border-orange-500 bg-orange-50 shadow-[0_0_15px_rgba(249,115,22,0.1)]'
                                                        : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50/30'
                                                }`}
                                            >
                                                <span className="text-3xl">{opt.icon}</span>
                                                <span className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                                                    {opt.label}
                                                </span>
                                            </button>
                                        ))}
                                    </div>

                                    {currentStep > 0 && (
                                        <button 
                                            onClick={() => setCurrentStep(prev => prev - 1)}
                                            className="mt-8 flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-orange-500 transition-colors"
                                        >
                                            <ArrowLeft className="w-4 h-4" /> Previous Question
                                        </button>
                                    )}
                                </motion.div>
                            )}

                            {/* Analyzing State */}
                            {currentStep === QUESTIONS.length && isAnalyzing && (
                                <motion.div
                                    key="analyzing"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex flex-col items-center justify-center text-center h-[300px]"
                                >
                                    <div className="relative w-20 h-20 mb-6">
                                        <motion.div 
                                            animate={{ rotate: 360 }}
                                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                            className="absolute inset-0 rounded-full border-4 border-gray-100 border-t-orange-500"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center text-orange-500">
                                            <Bike className="w-8 h-8" />
                                        </div>
                                    </div>
                                    <h2 className="text-2xl font-black text-gray-900 mb-2">Analyzing your preferences...</h2>
                                    <p className="text-gray-500">Our AI is searching through our inventory for the perfect match.</p>
                                </motion.div>
                            )}

                            {/* Results State */}
                            {currentStep === QUESTIONS.length && !isAnalyzing && (
                                <motion.div
                                    key="results"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-center"
                                >
                                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-500 mb-6">
                                        <CheckCircle className="w-8 h-8" />
                                    </div>
                                    <h2 className="text-3xl font-black text-gray-900 mb-4">We found your perfect match!</h2>
                                    <p className="text-gray-500 mb-10">Based on your answers, here are the top cycles recommended for you.</p>

                                    {recommendations.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-10">
                                            {recommendations.map(product => (
                                                <div key={product.id} className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden hover:border-orange-300 hover:shadow-lg transition-all group cursor-pointer" onClick={() => navigate(`/products/${product.id}`)}>
                                                    <div className="h-40 bg-white p-4 flex items-center justify-center relative">
                                                        <img src={getImageUrl(product.imageUrl)} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" />
                                                        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                                                            {product.category}
                                                        </span>
                                                    </div>
                                                    <div className="p-4 border-t border-gray-100">
                                                        <h3 className="font-bold text-gray-900 text-lg truncate mb-1 group-hover:text-orange-600 transition-colors">{product.name}</h3>
                                                        <p className="text-orange-500 font-black">₹{product.price?.toLocaleString('en-IN')}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-8 mb-10">
                                            <p className="text-orange-800 font-medium">We couldn't find an exact match for your strict criteria right now. Check out our full shop for more options.</p>
                                        </div>
                                    )}

                                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                        <button 
                                            onClick={restartQuiz}
                                            className="btn-outline flex items-center gap-2"
                                        >
                                            <RefreshCw className="w-4 h-4" /> Retake Quiz
                                        </button>
                                        <button 
                                            onClick={() => navigate('/shop')}
                                            className="btn-primary flex items-center gap-2"
                                        >
                                            Browse Full Catalog <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CycleFinder;
