import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
    { value: '15+', label: 'Years Experience' },
    { value: '5K+', label: 'Happy Riders' },
    { value: '200+', label: 'Premium Cycles' },
];

const Hero = () => {
    return (
        <section className="relative w-full min-h-screen bg-[var(--bg-base)] pt-28 md:pt-36 lg:pt-40 pb-12 overflow-hidden flex flex-col">
            
            {/* Background effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] opacity-15 pointer-events-none"
                style={{ background: 'radial-gradient(circle at top, #f97316 0%, transparent 60%)' }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center text-center">
                
                {/* Headline Block */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <span className="badge-orange mb-6">
                        The Next Generation of Cycling
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                    className="text-4xl md:text-6xl lg:text-[90px] font-['Outfit'] font-black leading-[1.05] tracking-tight text-white mb-6"
                >
                    Ride The <span className="gradient-text">Future</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="text-lg sm:text-xl leading-relaxed max-w-2xl text-white/60 mb-10"
                >
                    Discover precision engineering and unmatched comfort. From mountain trails to city streets — find your perfect ride at Hindustan Cycle Store.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center gap-5"
                >
                    <Link to="/shop" className="btn-primary py-4 px-8 text-lg rounded-full">
                        Explore Collection <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                    <Link to="/about" className="btn-ghost py-4 px-8 text-lg rounded-full">
                        Our Story
                    </Link>
                </motion.div>
                
                {/* Hero Image & Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
                    className="relative w-full mt-16 sm:mt-20 lg:mt-24"
                >
                    <div className="relative rounded-[2rem] sm:rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl group">
                        <img
                            src="https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=1920&q=90"
                            alt="Premium Cycle"
                            className="w-full h-[400px] sm:h-[500px] lg:h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-90" />
                        
                        {/* Stats Overlay on Image */}
                        <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
                            <div className="flex flex-wrap justify-center gap-10 sm:gap-20">
                                {stats.map((stat, i) => (
                                    <div key={i} className="text-center">
                                        <p className="font-['Outfit'] font-black text-3xl sm:text-5xl text-white drop-shadow-md">{stat.value}</p>
                                        <p className="text-sm sm:text-base mt-2 font-medium tracking-wide text-white/70 uppercase">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
