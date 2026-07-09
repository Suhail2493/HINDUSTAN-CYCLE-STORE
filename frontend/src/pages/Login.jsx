import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ArrowRight, Bike, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError('Invalid email or password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row" style={{ background: 'var(--bg-base)' }}>

            {/* Left Brand Panel — desktop only */}
            <div className="hidden lg:flex lg:w-1/2 xl:w-[45%] relative overflow-hidden flex-col justify-between p-10 xl:p-14"
                style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #180a00 60%, #0a0a0a 100%)' }}
            >
                {/* Orbs */}
                <div className="orb w-96 h-96 -top-20 -left-20 opacity-25"
                    style={{ background: 'radial-gradient(circle, #f97316, transparent)' }} />
                <div className="orb w-64 h-64 bottom-20 right-0 opacity-15"
                    style={{ background: 'radial-gradient(circle, #fbbf24, transparent)', animationDelay: '-5s' }} />
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
                        backgroundSize: '50px 50px'
                    }}
                />

                {/* Top logo */}
                <div className="relative z-10">
                    <Link to="/" className="inline-flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.5)]">
                            <Bike className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-['Outfit'] font-black text-lg xl:text-xl gradient-text">HINDUSTAN CYCLE STORE</span>
                    </Link>
                </div>

                {/* Center content */}
                <div className="relative z-10 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <h2 className="font-['Outfit'] text-4xl xl:text-5xl font-black leading-tight mb-4 text-white">
                            Welcome<br />
                            <span className="gradient-text">Back, Rider</span>
                        </h2>
                        <p className="text-sm xl:text-base leading-relaxed max-w-sm" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                            Sign in to access your cart, track orders, and explore our premium collection.
                        </p>
                    </motion.div>
                    <div className="flex flex-col gap-3">
                        {[
                            '🛒 Manage your cart & wishlist',
                            '📦 Track your orders in real-time',
                            '🏷️ Exclusive member deals & offers',
                        ].map((text, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm"
                                style={{
                                    background: 'rgba(255,255,255,0.04)',
                                    border: '1px solid rgba(255,255,255,0.06)',
                                    color: 'rgba(255, 255, 255, 0.7)'
                                }}
                            >
                                {text}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Bottom quote */}
                <div className="relative z-10">
                    <p className="text-xs italic" style={{ color: 'var(--text-muted)' }}>
                        "Life is like riding a bicycle — to keep your balance, you must keep moving."
                    </p>
                    <p className="text-xs mt-1 font-semibold" style={{ color: 'var(--brand-orange)' }}>— Albert Einstein</p>
                </div>
            </div>

            {/* Right Panel — Form */}
            <div className="flex-1 flex flex-col justify-center px-5 sm:px-8 lg:px-12 xl:px-16 pt-[88px] pb-10 lg:pt-8 lg:pb-8 min-h-screen lg:min-h-0"
                style={{ background: 'var(--bg-surface)' }}
            >
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-sm mx-auto lg:mx-0 lg:max-w-md"
                >
                    {/* Mobile brand logo (shown only when left panel is hidden) */}
                    <div className="lg:hidden flex items-center gap-2.5 mb-8">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center">
                            <Bike className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="font-['Outfit'] font-black text-sm gradient-text">HINDUSTAN</span>
                            <span className="text-[9px] tracking-[0.2em] text-white/40 uppercase">Cycle Store</span>
                        </div>
                    </div>

                    <div className="mb-7">
                        <h1 className="font-['Outfit'] text-2xl sm:text-3xl font-black mb-2">Sign In</h1>
                        <p className="text-sm" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                            Don't have an account?{' '}
                            <Link to="/register" className="text-orange-400 hover:text-orange-300 font-semibold transition">
                                Create one free →
                            </Link>
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
                                <input
                                    id="login-email"
                                    type="email"
                                    required
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    className="input-premium"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
                                <input
                                    id="login-password"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className="input-premium pr-12"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 transition"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="px-4 py-3 rounded-xl text-sm"
                                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}
                            >
                                {error}
                            </motion.div>
                        )}

                        {/* Submit */}
                        <button
                            id="login-submit"
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full py-3.5 text-sm sm:text-base disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>Sign In <ArrowRight className="w-4 h-4" /></>
                            )}
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
