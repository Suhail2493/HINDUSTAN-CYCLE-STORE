import { motion } from 'framer-motion';
import { Home, Search, ArrowLeft, Bike } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-gray-50 min-h-screen flex flex-col">
            <div className="flex-1 flex flex-col items-center justify-center px-4 py-20">
                {/* Animated 404 */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative mb-8"
                >
                    <span className="text-[120px] sm:text-[180px] font-['Outfit'] font-black text-gray-200 leading-none select-none">
                        404
                    </span>
                    <motion.div
                        animate={{ x: [0, 120, 240], y: [0, -20, 0] }}
                        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                        className="absolute top-1/2 left-0 -translate-y-1/2"
                    >
                        <Bike className="w-12 h-12 sm:w-16 sm:h-16 text-orange-500" />
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center max-w-lg"
                >
                    <h1 className="text-2xl sm:text-3xl font-['Outfit'] font-black text-gray-900 mb-4">
                        Oops! Wrong Turn 🚲
                    </h1>
                    <p className="text-gray-600 mb-10 leading-relaxed">
                        Looks like this page took a detour and got lost! 
                        Don't worry — let's get you back on track.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="/"
                            className="btn-primary flex items-center gap-2"
                        >
                            <Home className="w-5 h-5" /> Go Home
                        </Link>
                        <Link
                            to="/shop"
                            className="btn-outline flex items-center gap-2"
                        >
                            <Search className="w-5 h-5" /> Browse Shop
                        </Link>
                        <button
                            onClick={() => navigate(-1)}
                            className="text-sm font-semibold text-gray-500 hover:text-orange-500 transition-colors flex items-center gap-1"
                        >
                            <ArrowLeft className="w-4 h-4" /> Go Back
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default NotFound;
