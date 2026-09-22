import { Mail, Phone, MapPin, Send, Clock, MessageSquare, Truck, ShieldCheck, CreditCard, RefreshCw, ArrowRight, Bike } from 'lucide-react';
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Link } from 'react-router-dom';

const trustFeatures = [
    { icon: <Truck className="w-8 h-8 text-orange-500" />, title: "Free Shipping", desc: "On orders over ₹5000" },
    { icon: <ShieldCheck className="w-8 h-8 text-orange-500" />, title: "100% Genuine", desc: "Authorized dealer" },
    { icon: <CreditCard className="w-8 h-8 text-orange-500" />, title: "Secure Payment", desc: "EMI options available" },
    { icon: <RefreshCw className="w-8 h-8 text-orange-500" />, title: "Easy Returns", desc: "7 days return policy" },
];

const categories = [
    { label: 'Mountain Bikes', image: 'https://images.unsplash.com/photo-1576435728678-35d016018c69?auto=format&fit=crop&w=600&q=80' },
    { label: 'Road Bikes', image: 'https://images.unsplash.com/photo-1485965120184-e224f7a1dbfe?auto=format&fit=crop&w=600&q=80' },
    { label: 'Hybrid Bikes', image: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=600&q=80' },
    { label: 'Classic Bikes', image: '/images/classic-roadster.jpeg' },
];

const Home = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            
            {/* ─── PROMO BANNER ─── */}
            <section className="bg-white">
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8">
                    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-orange-500 to-orange-600 text-white min-h-[300px] md:min-h-[400px] flex items-center">
                        <div className="absolute inset-0 bg-black/10 z-0"></div>
                        <div className="relative z-10 p-8 md:p-16 max-w-2xl">
                            <span className="inline-block px-3 py-1 bg-white text-orange-600 text-xs font-bold uppercase tracking-wider rounded-full mb-4 shadow-sm">
                                New Arrivals
                            </span>
                            <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight font-['Outfit']">
                                The Ultimate Ride <br/> Awaits You.
                            </h1>
                            <p className="text-lg text-white/90 mb-8 max-w-md">
                                Discover our new collection of premium cycles. Perfect for city commutes or mountain trails.
                            </p>
                            <Link to="/shop" className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-lg font-bold hover:bg-black transition-colors shadow-lg">
                                Shop Now <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                        {/* Right side image - visible on md+ */}
                        <div className="absolute right-0 bottom-0 top-0 w-1/3 hidden lg:block opacity-50 pointer-events-none"
                             style={{
                                 backgroundImage: 'url("https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=800&q=80")',
                                 backgroundSize: 'cover',
                                 backgroundPosition: 'center',
                                 maskImage: 'linear-gradient(to right, transparent, black 100%)',
                                 WebkitMaskImage: 'linear-gradient(to right, transparent, black 100%)'
                             }}>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── TRUST BADGES ─── */}
            <section className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 divide-x divide-gray-100">
                        {trustFeatures.map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center px-4">
                                <div className="mb-3 p-3 bg-orange-50 rounded-full">
                                    {item.icon}
                                </div>
                                <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                                <p className="text-xs text-gray-500">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SHOP BY CATEGORY ─── */}
            <section className="py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl md:text-3xl font-black font-['Outfit'] text-gray-900">Shop by Category</h2>
                        <Link to="/shop" className="text-sm font-semibold text-orange-500 hover:text-orange-600 flex items-center gap-1">
                            View All <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {categories.map((cat, idx) => (
                            <Link key={idx} to={`/shop?category=${cat.label.split(' ')[0]}`} className="group block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                                <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                                    <img
                                        src={cat.image}
                                        alt={cat.label}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="font-bold text-gray-900 group-hover:text-orange-500 transition-colors">{cat.label}</h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── PROMO STRIP ─── */}
            <section className="bg-gray-900 text-white py-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10">
                    <h2 className="text-2xl md:text-4xl font-black font-['Outfit'] mb-4">Need help choosing the right cycle?</h2>
                    <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                        Take our smart interactive quiz. Our AI-driven Cycle Finder will recommend the perfect ride based on your specific needs, budget, and riding style in seconds!
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/cycle-finder" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-3 rounded-lg font-bold hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all">
                            Take the Quiz <ArrowRight className="w-5 h-5" />
                        </Link>
                        <a href="tel:+918953110729" className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-3 rounded-lg font-bold hover:bg-white/20 transition-all border border-white/10">
                            <Phone className="w-5 h-5" /> Call an Expert
                        </a>
                    </div>
                </div>
            </section>

            {/* ─── CONTACT SECTION ─── */}
            <section id="contact" className="py-12 md:py-20 bg-gray-50 border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black font-['Outfit'] text-gray-900 mb-4">Contact Us</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Have a question or need service? We're here to help — 7 days a week.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto">
                        {/* Contact Info */}
                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-gray-900">
                                    <MapPin className="w-5 h-5 text-orange-500" /> Store Location
                                </h3>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Hindustan Cycle Store<br/>
                                    Hata, Kushinagar<br/>
                                    Uttar Pradesh, India
                                </p>
                                <a href="https://maps.app.goo.gl/xc5DafXM93DjvV7J6" target="_blank" rel="noopener noreferrer" className="text-orange-500 font-semibold hover:text-orange-600 mb-4 inline-block">
                                    Get Directions &rarr;
                                </a>

                                {/* Google Map Embed */}
                                <div className="w-full h-48 rounded-xl overflow-hidden shadow-inner mt-2">
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        loading="lazy"
                                        allowFullScreen
                                        src="https://maps.google.com/maps?q=Hindustan%20Cycle%20Store%2C%20Hata%2C%20Kushinagar&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                    ></iframe>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
                                <Phone className="w-6 h-6 text-orange-500 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-lg mb-1 text-gray-900">Phone</h3>
                                    <p className="text-gray-600 mb-2">We are available 9AM - 8PM.</p>
                                    <div className="space-y-1">
                                        <a href="tel:+918953110729" className="block font-semibold text-gray-900 hover:text-orange-500">+91 89531 10729</a>
                                        <a href="tel:+917355382919" className="block font-semibold text-gray-900 hover:text-orange-500">+91 73553 82919</a>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
                                <Mail className="w-6 h-6 text-orange-500 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-lg mb-1 text-gray-900">Email</h3>
                                    <a href="mailto:ansarisuhail307@gmail.com" className="font-semibold text-gray-900 hover:text-orange-500 break-all">
                                        ansarisuhail307@gmail.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100">
                            <h3 className="font-bold text-2xl text-gray-900 mb-6 font-['Outfit']">Send a Message</h3>
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── FOOTER ─── */}
            <footer className="bg-white border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
                        {/* Brand */}
                        <div className="lg:col-span-2">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center">
                                    <Bike className="w-5 h-5 text-white" />
                                </div>
                                <span className="font-['Outfit'] font-black text-xl text-gray-900">HINDUSTAN CYCLE</span>
                            </div>
                            <p className="text-gray-500 leading-relaxed max-w-sm">
                                Your trusted cycling partner since 2009. Premium cycles, expert service, and the best prices in Uttar Pradesh.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li><Link to="/shop" className="hover:text-orange-500">Shop All Cycles</Link></li>
                                <li><Link to="/about" className="hover:text-orange-500">About Us</Link></li>
                                <li><Link to="/profile" className="hover:text-orange-500">My Account</Link></li>
                                <li><a href="/#contact" className="hover:text-orange-500">Contact Support</a></li>
                            </ul>
                        </div>

                        {/* Categories */}
                        <div>
                            <h4 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-sm">Top Categories</h4>
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li><Link to="/shop?category=MTB" className="hover:text-orange-500">Mountain Bikes (MTB)</Link></li>
                                <li><Link to="/shop?category=Road" className="hover:text-orange-500">Road Bikes</Link></li>
                                <li><Link to="/shop?category=Classic" className="hover:text-orange-500">Classic Roadsters</Link></li>
                                <li><Link to="/shop?category=Kids" className="hover:text-orange-500">Kids Cycles</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-gray-500 text-center md:text-left">
                            © {new Date().getFullYear()} <span className="font-bold text-gray-900">Hindustan Cycle Store</span>. All rights reserved.
                        </p>
                        <div className="flex gap-4">
                            {/* Payment icons could go here */}
                            <span className="text-sm text-gray-400">Secure Checkout</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

const ContactForm = () => {
    const formRef = useRef(null);
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);
        setError(null);
        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formRef.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );
            setSent(true);
            formRef.current.reset();
            setTimeout(() => setSent(false), 5000);
        } catch (err) {
            console.error(err);
            setError('Failed to send message. Please call us directly.');
        } finally {
            setSending(false);
        }
    };

    return (
        <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-4"
        >
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
                    <input
                        type="text"
                        name="from_name"
                        placeholder="John Doe"
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                    <input
                        type="email"
                        name="from_email"
                        placeholder="john@example.com"
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                    <textarea
                        name="message"
                        placeholder="How can we help you?"
                        rows={4}
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 resize-none"
                    />
                </div>
            </div>

            {sent && (
                <div className="flex items-center gap-2 text-sm font-medium px-4 py-3 rounded-lg bg-green-50 text-green-700 border border-green-200">
                    <MessageSquare className="w-4 h-4" /> Message sent successfully!
                </div>
            )}
            {error && (
                <div className="text-sm font-medium px-4 py-3 rounded-lg bg-red-50 text-red-700 border border-red-200">
                    {error}
                </div>
            )}

            <button type="submit" disabled={sending} className="w-full bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
                {sending ? (
                    <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending...</>
                ) : (
                    <><Send className="w-4 h-4" /> Send Message</>
                )}
            </button>
        </form>
    );
};

export default Home;
