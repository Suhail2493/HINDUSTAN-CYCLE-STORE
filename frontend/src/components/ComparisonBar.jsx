import { useComparison } from '../context/ComparisonContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, X, ArrowRight, Trash2, Bike } from 'lucide-react';

const ComparisonBar = () => {
    const { comparedProducts, removeFromCompare, clearCompare, setIsCompareOpen } = useComparison();

    if (comparedProducts.length === 0) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-2xl"
            >
                <div className="bg-gray-900/95 backdrop-blur-md text-white rounded-2xl p-3 sm:p-4 shadow-2xl border border-gray-700/60 flex items-center justify-between gap-3 sm:gap-6">
                    
                    {/* Left: Indicator & Thumbnails */}
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="hidden sm:flex w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 items-center justify-center shrink-0">
                            <Scale className="w-5 h-5" />
                        </div>

                        <div className="flex items-center gap-2">
                            {comparedProducts.map(p => (
                                <div key={p.id} className="relative group/thumb shrink-0">
                                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white p-1 border border-gray-700 overflow-hidden flex items-center justify-center">
                                        <img 
                                            src={p.imageUrl || '/images/classic-roadster.jpeg'} 
                                            alt={p.name} 
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <button
                                        onClick={() => removeFromCompare(p.id)}
                                        className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px] shadow-sm hover:bg-red-600 transition-colors"
                                        title={`Remove ${p.name}`}
                                    >
                                        <X className="w-2.5 h-2.5" />
                                    </button>
                                </div>
                            ))}

                            {/* Empty slot placeholders up to 3 */}
                            {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                                <div 
                                    key={i} 
                                    className="hidden sm:flex w-11 h-11 sm:w-12 sm:h-12 rounded-xl border border-dashed border-gray-600 items-center justify-center text-gray-500 text-[10px] text-center p-1"
                                    title="Add up to 3 cycles to compare"
                                >
                                    + Add
                                </div>
                            ))}
                        </div>

                        <div className="hidden md:block pl-2">
                            <p className="text-xs font-bold text-gray-200">
                                Compare Cycles ({comparedProducts.length}/3)
                            </p>
                            <p className="text-[11px] text-gray-400">Side-by-side spec match</p>
                        </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <button
                            onClick={clearCompare}
                            className="text-xs text-gray-400 hover:text-gray-200 transition-colors p-2"
                            title="Clear all selected"
                        >
                            <Trash2 className="w-4 h-4 sm:hidden" />
                            <span className="hidden sm:inline">Clear</span>
                        </button>

                        <button
                            onClick={() => setIsCompareOpen(true)}
                            className="bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-bold px-4 sm:px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-1.5 sm:gap-2 shrink-0 active:scale-95"
                        >
                            <span>Compare Now</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ComparisonBar;
