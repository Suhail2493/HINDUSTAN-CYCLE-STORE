import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Mail, Lock, User, ArrowRight, ArrowLeft, Bike, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Register = () => {
    const [step, setStep] = useState(1);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const { register } = useAuth();
    const { success, error: toastError } = useToast();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 60000);
        try {
            const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
            const response = await fetch(`${API_URL}/api/auth/generate-otp?email=${email}`, {
                method: 'POST',
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            if (!response.ok) {
                const errorData = await response.text();
                throw new Error(errorData || 'Failed to generate OTP');
            }
            const responseText = await response.text();
            const otpMatch = responseText.match(/Test Mode: (\d{6})/);
            if (!otpMatch) throw new Error("Could not parse OTP from server response.");
            const otpCode = otpMatch[1];
            const emailJsResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    service_id: 'service_bw0uj9i',
                    template_id: 'template_9g6wns8',
                    user_id: 'KfuFervhorNAl0Wly',
                    template_params: { to_name: name || email.split('@')[0], to_email: email, message: otpCode }
                })
            });
            if (!emailJsResponse.ok) throw new Error("EmailJS Failed: " + await emailJsResponse.text());
            setStep(2);
        } catch (err) {
            if (err.name === 'AbortError') {
                setError("Request timed out. Please check your internet.");
            } else {
                setError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await register(name, email, password, otp);
            navigate('/login');
            success("Registration Successful. Please Login.");
        } catch (err) {
            const message = err.response?.data || 'Registration failed. Invalid OTP or Email already exists.';
            toastError(message);
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row" style={{ background: 'var(--bg-base)' }}>

            {/* Left Brand Panel — desktop only */}
            <div className="hidden lg:flex lg:w-1/2 xl:w-[45%] relative overflow-hidden flex-col justify-between p-10 xl:p-14"
                style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #0a0f1a 60%, #0a0a0a 100%)' }}
            >
                <div className="orb w-80 h-80 top-0 right-0 opacity-20"
                    style={{ background: 'radial-gradient(circle, #f97316, transparent)' }} />
                <div className="orb w-72 h-72 -bottom-10 -left-10 opacity-15"
                    style={{ background: 'radial-gradient(circle, #3b82f6, transparent)', animationDelay: '-6s' }} />
                <div className="absolute inset-0 opacity-[0.025]"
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
                    <h2 className="font-['Outfit'] text-4xl xl:text-5xl font-black leading-tight text-white">
                        Join the<br />
                        <span className="gradient-text">Riding Club</span>
                    </h2>
                    <p className="max-w-sm text-sm xl:text-base leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                        Create your account to unlock exclusive deals, track your orders, and become part of the Hindustan Cycle community.
                    </p>

                    {/* Step indicator */}
                    <div className="flex items-center gap-3 mt-6">
                        {[
                            { n: 1, label: 'Your Info' },
                            { n: 2, label: 'Verify OTP' },
                        ].map(({ n, label }, i) => (
                            <div key={n} className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all"
                                    style={step >= n
                                        ? { background: 'linear-gradient(135deg, #f97316, #ea6c0a)', color: 'white', boxShadow: '0 0 15px rgba(249,115,22,0.4)' }
                                        : { background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', border: '1px solid rgba(255,255,255,0.08)' }
                                    }
                                >
                                    {step > n ? <CheckCircle className="w-4 h-4" /> : n}
                                </div>
                                <span className="text-sm font-medium" style={{ color: step >= n ? 'var(--text-primary)' : 'var(--text-muted)' }}>{label}</span>
                                {i < 1 && (
                                    <div className="w-8 h-px mx-1" style={{ background: step > n ? '#f97316' : 'rgba(255,255,255,0.08)' }} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom */}
                <div className="relative z-10">
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        By registering, you agree to our{' '}
                        <span className="text-orange-400 cursor-pointer">Terms of Service</span> and{' '}
                        <span className="text-orange-400 cursor-pointer">Privacy Policy</span>.
                    </p>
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
                    {/* Mobile brand logo */}
                    <div className="lg:hidden flex items-center gap-2.5 mb-8">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center">
                            <Bike className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="font-['Outfit'] font-black text-sm gradient-text">HINDUSTAN</span>
                            <span className="text-[9px] tracking-[0.2em] text-white/40 uppercase">Cycle Store</span>
                        </div>
                    </div>

                    {/* Mobile step progress */}
                    <div className="lg:hidden flex items-center gap-2 mb-6">
                        <div className="flex items-center gap-2">
                            {[1, 2].map((n) => (
                                <div key={n} className="flex items-center gap-1.5">
                                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                                        style={step >= n
                                            ? { background: 'linear-gradient(135deg, #f97316, #ea6c0a)', color: 'white' }
                                            : { background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)', border: '1px solid rgba(255,255,255,0.08)' }
                                        }
                                    >{step > n ? '✓' : n}</div>
                                    <span className="text-xs" style={{ color: step >= n ? 'var(--text-secondary)' : 'var(--text-muted)' }}>
                                        {n === 1 ? 'Info' : 'OTP'}
                                    </span>
                                    {n < 2 && <div className="w-6 h-px" style={{ background: step > 1 ? '#f97316' : 'rgba(255,255,255,0.08)' }} />}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mb-6">
                        <h1 className="font-['Outfit'] text-2xl sm:text-3xl font-black mb-2">
                            {step === 1 ? 'Create Account' : 'Verify Email'}
                        </h1>
                        {step === 1 && (
                            <p className="text-sm" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                                Already have an account?{' '}
                                <Link to="/login" className="text-orange-400 hover:text-orange-300 font-semibold transition">Sign in →</Link>
                            </p>
                        )}
                        {step === 2 && (
                            <p className="text-sm" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                                OTP sent to <span className="text-white font-medium break-all">{email}</span>
                            </p>
                        )}
                    </div>

                    <AnimatePresence mode="wait">
                        {step === 1 ? (
                            <motion.form
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.22 }}
                                onSubmit={handleSendOtp}
                                className="space-y-4 sm:space-y-5"
                            >
                                {/* Name */}
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
                                        <input
                                            id="register-name"
                                            type="text"
                                            required
                                            placeholder="Rahul Sharma"
                                            value={name}
                                            onChange={e => setName(e.target.value)}
                                            className="input-premium"
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
                                        <input
                                            id="register-email"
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
                                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
                                        <input
                                            id="register-password"
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            placeholder="Min. 8 characters"
                                            value={password}
                                            onChange={e => setPassword(e.target.value)}
                                            className="input-premium pr-12"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2"
                                            style={{ color: 'var(--text-muted)' }}
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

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

                                <button
                                    id="register-send-otp"
                                    type="submit"
                                    disabled={loading}
                                    className="btn-primary w-full py-3.5 text-sm sm:text-base disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {loading
                                        ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        : <><span>Send OTP to Email</span> <ArrowRight className="w-4 h-4" /></>
                                    }
                                </button>
                            </motion.form>
                        ) : (
                            <motion.form
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.22 }}
                                onSubmit={handleRegister}
                                className="space-y-5"
                            >
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                                        Enter 6-Digit OTP
                                    </label>
                                    <input
                                        id="register-otp"
                                        type="text"
                                        required
                                        maxLength={6}
                                        placeholder="• • • • • •"
                                        value={otp}
                                        onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                                        className="w-full text-center text-2xl sm:text-3xl font-['Outfit'] font-black py-4 sm:py-5 rounded-2xl outline-none transition-all"
                                        style={{
                                            background: 'rgba(249,115,22,0.04)',
                                            border: '2px solid rgba(249,115,22,0.2)',
                                            color: 'var(--text-primary)',
                                            letterSpacing: '0.4em'
                                        }}
                                        onFocus={e => { e.target.style.borderColor = '#f97316'; e.target.style.boxShadow = '0 0 0 4px rgba(249,115,22,0.15)'; }}
                                        onBlur={e => { e.target.style.borderColor = 'rgba(249,115,22,0.2)'; e.target.style.boxShadow = 'none'; }}
                                    />
                                </div>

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

                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => { setStep(1); setError(''); }}
                                        className="btn-ghost flex-1 py-3 text-sm"
                                    >
                                        <ArrowLeft className="w-4 h-4" /> Back
                                    </button>
                                    <button
                                        id="register-verify"
                                        type="submit"
                                        disabled={loading || otp.length < 6}
                                        className="btn-primary flex-1 py-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {loading
                                            ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                            : <><CheckCircle className="w-4 h-4" /> Verify</>
                                        }
                                    </button>
                                </div>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
