import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Sparkles, ShoppingCart, MapPin, Phone, ArrowRight, Bike, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// ─── KNOWLEDGE BASE ───
const STORE_INFO = {
    name: 'Hindustan Cycle Store',
    location: 'Hata, Kushinagar, Uttar Pradesh, India',
    phones: ['+91 89531 10729', '+91 73553 82919'],
    email: 'ansarisuhail307@gmail.com',
    hours: '9:00 AM – 8:00 PM (Mon–Sun)',
    founded: '1980',
    founder: 'Mahmood Ali',
    currentOwner: 'Tabrej Ansari',
    returnPolicy: '7 days easy return on all products in original condition.',
    shipping: 'Free shipping on orders above ₹999. Delivery in 3-7 business days.',
    warranty: 'All cycles come with manufacturer warranty. We are authorized dealers for all brands.',
    emi: 'EMI options available on orders above ₹5,000 via Razorpay.',
    brands: ['Hero', 'Hercules', 'Avon', 'Atlas', 'Leader', 'BSA', 'Trek', 'Firefox'],
};

const CATEGORY_INFO = {
    MTB: { label: 'Mountain Bikes (MTB)', desc: 'Built for rough terrains, trails, and off-road adventures. Sturdy frame, wide tires, suspension.', priceRange: '₹10,000 – ₹60,000', bestFor: 'Adventure riders, trail enthusiasts' },
    Hybrid: { label: 'Hybrid Bikes', desc: 'Perfect blend of road and mountain bikes. Great for daily commutes and light trails.', priceRange: '₹8,000 – ₹30,000', bestFor: 'Daily commuters, fitness riders' },
    Road: { label: 'Road Bikes', desc: 'Lightweight, aerodynamic, built for speed on paved roads. Thin tires, drop handlebars.', priceRange: '₹15,000 – ₹60,000', bestFor: 'Speed enthusiasts, long-distance riders' },
    Classic: { label: 'Classic Roadsters', desc: 'The timeless Indian 22-inch/20-inch heavy-duty cycle. Rod brakes, carrier, built to last decades.', priceRange: '₹5,000 – ₹8,000', bestFor: 'Daily use, utility, all ages' },
    Kids: { label: 'Kids Cycles', desc: 'Safe, colorful, and fun cycles for children of all ages. Training wheels available.', priceRange: '₹3,000 – ₹12,000', bestFor: 'Children aged 3-14 years' },
};

// ─── QUICK ACTION BUTTONS ───
const QUICK_ACTIONS = [
    { id: 'find', label: '🚲 Find My Cycle', icon: <Bike className="w-3.5 h-3.5" /> },
    { id: 'categories', label: '📂 Browse Categories', icon: <ShoppingCart className="w-3.5 h-3.5" /> },
    { id: 'store', label: '📍 Store Info', icon: <MapPin className="w-3.5 h-3.5" /> },
    { id: 'faq', label: '❓ FAQs', icon: <MessageCircle className="w-3.5 h-3.5" /> },
];

const FAQ_OPTIONS = [
    { id: 'return', label: '🔄 Return Policy' },
    { id: 'shipping', label: '🚚 Shipping Info' },
    { id: 'warranty', label: '🛡️ Warranty' },
    { id: 'emi', label: '💳 EMI Options' },
    { id: 'hours', label: '🕐 Store Hours' },
];

// ─── AI ENGINE (Smart Pattern Matching) ───
function generateResponse(input, products, conversationContext) {
    const msg = input.toLowerCase().trim();
    
    // Greetings
    if (/^(hi|hello|hey|namaste|hii+|good\s*(morning|afternoon|evening)|namaskar|assalam)/i.test(msg)) {
        return {
            text: `Namaste! 🙏 Welcome to **Hindustan Cycle Store**!\n\nI'm your AI shopping assistant. I can help you:\n• Find the perfect cycle for your needs\n• Browse categories & compare options\n• Answer questions about shipping, returns, and more\n\nHow can I help you today?`,
            showQuickActions: true,
        };
    }

    // Thank you
    if (/^(thanks|thank\s*you|dhanyawad|shukriya)/i.test(msg)) {
        return { text: `You're welcome! 😊 Is there anything else I can help you with?`, showQuickActions: true };
    }

    // Goodbye
    if (/^(bye|goodbye|see\s*you|ok\s*bye)/i.test(msg)) {
        return { text: `Goodbye! 👋 Thank you for visiting Hindustan Cycle Store. Feel free to chat anytime you need help! 🚲` };
    }

    // ─── STORE INFO ───
    if (/location|address|where|kahan|store\s*location|visit|shop\s*address|map/i.test(msg)) {
        return {
            text: `📍 **Store Location**\n\n**${STORE_INFO.name}**\n${STORE_INFO.location}\n\n🕐 Open: ${STORE_INFO.hours}\n📞 Call: ${STORE_INFO.phones[0]}\n\n[📍 Get Directions on Google Maps](https://maps.app.goo.gl/xc5DafXM93DjvV7J6)`,
        };
    }

    if (/phone|call|number|contact\s*number|mobile/i.test(msg)) {
        return {
            text: `📞 **Contact Numbers**\n\n• ${STORE_INFO.phones[0]}\n• ${STORE_INFO.phones[1]}\n\n📧 Email: ${STORE_INFO.email}\n🕐 Available: ${STORE_INFO.hours}`,
        };
    }

    if (/timing|hours|open|close|kab\s*tak|time/i.test(msg)) {
        return { text: `🕐 **Store Hours**\n\nWe're open **${STORE_INFO.hours}** — every day of the week!\n\nFeel free to visit us or call anytime during these hours.` };
    }

    // ─── POLICIES ───
    if (/return|refund|exchange|wapas/i.test(msg)) {
        return { text: `🔄 **Return Policy**\n\n${STORE_INFO.returnPolicy}\n\nFor returns, please contact us with your order ID and we'll guide you through the process.` };
    }

    if (/shipping|delivery|deliver|kitne\s*din|dispatch/i.test(msg)) {
        return { text: `🚚 **Shipping Information**\n\n${STORE_INFO.shipping}\n\nAll orders are carefully packaged and shipped via trusted courier partners.` };
    }

    if (/warranty|guarantee/i.test(msg)) {
        return { text: `🛡️ **Warranty**\n\n${STORE_INFO.warranty}\n\nFor warranty claims, bring your cycle to our store or contact us with your purchase details.` };
    }

    if (/emi|installment|finance|loan|kist/i.test(msg)) {
        return { text: `💳 **EMI Options**\n\n${STORE_INFO.emi}\n\nYou can choose EMI at checkout via Razorpay. Multiple bank options available!` };
    }

    if (/brand|company|kon\s*si/i.test(msg)) {
        return { text: `🏷️ **Brands We Carry**\n\nWe're authorized dealers for:\n${STORE_INFO.brands.map(b => `• **${b}**`).join('\n')}\n\nAnd 50+ more! All genuine products with full manufacturer warranty.` };
    }

    // ─── CYCLE FINDER / RECOMMENDATIONS ───
    if (/find|recommend|suggest|best|perfect|kaunsa|konsa|which\s*cycle|help\s*me\s*(find|choose|pick)/i.test(msg)) {
        return {
            text: `🧠 **Let me help you find the perfect cycle!**\n\nTell me about yourself:\n\n1️⃣ **What's your budget?** (e.g., "under ₹10,000")\n2️⃣ **What will you use it for?** (commute, exercise, adventure, kids)\n3️⃣ **Any preferred category?** (MTB, Road, Hybrid, Classic, Kids)`,
            showCategories: true,
        };
    }

    // ─── CATEGORY BROWSING ───
    if (/categor|type|types|kitne\s*tarah/i.test(msg)) {
        return {
            text: `📂 **Our Cycle Categories**\n\nWe offer 5 major categories. Tap on any to learn more:`,
            showCategories: true,
        };
    }

    // Specific category queries
    for (const [key, info] of Object.entries(CATEGORY_INFO)) {
        const regex = new RegExp(key, 'i');
        const labelRegex = new RegExp(info.label.split(' ')[0], 'i');
        if (regex.test(msg) || labelRegex.test(msg)) {
            const categoryProducts = products.filter(p => p.category?.toLowerCase() === key.toLowerCase());
            const productList = categoryProducts.length > 0
                ? categoryProducts.slice(0, 3).map(p => `• **${p.name}** — ₹${p.price?.toLocaleString()}`).join('\n')
                : 'Browse our shop for the latest selection!';
            
            return {
                text: `🚲 **${info.label}**\n\n${info.desc}\n\n💰 Price Range: ${info.priceRange}\n👤 Best For: ${info.bestFor}\n\n**Top Picks:**\n${productList}`,
                link: { to: `/shop?category=${key}`, label: `Browse ${info.label}` },
            };
        }
    }

    // ─── PRICE-BASED QUERIES ───
    const priceMatch = msg.match(/(?:under|below|within|upto|up\s*to|less\s*than|budget|₹?)\s*₹?\s*(\d{1,3}(?:,?\d{3})*(?:\.\d+)?)\s*(?:k|thousand|hazar)?/i);
    if (priceMatch) {
        let maxPrice = parseFloat(priceMatch[1].replace(/,/g, ''));
        if (/k|thousand|hazar/i.test(msg)) maxPrice *= 1000;
        if (maxPrice < 100) maxPrice *= 1000; // assume "under 15" means 15,000
        
        const matchedProducts = products.filter(p => p.price <= maxPrice);
        if (matchedProducts.length > 0) {
            const sorted = matchedProducts.sort((a, b) => b.price - a.price);
            const topPicks = sorted.slice(0, 4);
            return {
                text: `💰 **Cycles Under ₹${maxPrice.toLocaleString()}**\n\nFound **${matchedProducts.length}** options! Here are our top picks:\n\n${topPicks.map(p => `• **${p.name}** (${p.category}) — ₹${p.price?.toLocaleString()}`).join('\n')}`,
                link: { to: '/shop', label: 'View All Products' },
                products: topPicks,
            };
        } else {
            return { text: `Sorry, we don't have cycles under ₹${maxPrice.toLocaleString()} right now. Our most affordable options start around ₹6,000 in the **Classic** category.`, showCategories: true };
        }
    }

    // Between price range
    const rangeMatch = msg.match(/(?:between|₹?\s*(\d{1,3}(?:,?\d{3})*))\s*(?:to|and|-|–)\s*₹?\s*(\d{1,3}(?:,?\d{3})*)/i);
    if (rangeMatch) {
        let minPrice = parseFloat((rangeMatch[1] || '0').replace(/,/g, ''));
        let maxPrice = parseFloat(rangeMatch[2].replace(/,/g, ''));
        if (minPrice < 100) minPrice *= 1000;
        if (maxPrice < 100) maxPrice *= 1000;
        
        const matchedProducts = products.filter(p => p.price >= minPrice && p.price <= maxPrice);
        if (matchedProducts.length > 0) {
            const sorted = matchedProducts.sort((a, b) => a.price - b.price);
            return {
                text: `💰 **Cycles ₹${minPrice.toLocaleString()} – ₹${maxPrice.toLocaleString()}**\n\nFound **${matchedProducts.length}** options:\n\n${sorted.slice(0, 5).map(p => `• **${p.name}** (${p.category}) — ₹${p.price?.toLocaleString()}`).join('\n')}`,
                link: { to: '/shop', label: 'View All Products' },
            };
        }
    }

    // ─── USE-CASE RECOMMENDATIONS ───
    if (/commut|daily|office|city|shehar/i.test(msg)) {
        return {
            text: `🏙️ **Best Cycles for Daily Commute**\n\nI'd recommend:\n\n1. **Hybrid Bikes** — Comfortable, versatile, great for city roads\n2. **Classic Roadsters** — Budget-friendly, extremely durable\n\nFor daily commute, a Hybrid in the ₹8,000–₹20,000 range is ideal!`,
            showCategories: true,
            link: { to: '/shop?category=Hybrid', label: 'Browse Hybrid Bikes' },
        };
    }

    if (/mountain|trail|off\s*road|adventure|pahad|rough/i.test(msg)) {
        return {
            text: `🏔️ **Best Cycles for Mountain/Off-Road**\n\nYou need an **MTB (Mountain Bike)**!\n\nFeatures:\n• Strong suspension for rough terrain\n• Wide knobby tires for grip\n• Durable frame built for trails\n\nBudget: Start from ₹15,000`,
            link: { to: '/shop?category=MTB', label: 'Browse MTB Bikes' },
        };
    }

    if (/kid|child|bachch|bacha|son|daughter|beta|beti|age\s*\d/i.test(msg)) {
        return {
            text: `👧 **Cycles for Kids**\n\nWe have safe, colorful cycles for all ages:\n\n• **Ages 3-5**: 12" wheels with training wheels\n• **Ages 5-8**: 16" wheels\n• **Ages 8-12**: 20" wheels\n• **Ages 12+**: 24" or junior MTB\n\nAll kids cycles come with safety features!`,
            link: { to: '/shop?category=Kids', label: 'Browse Kids Cycles' },
        };
    }

    if (/exercise|fitness|gym|health|weight\s*loss|workout/i.test(msg)) {
        return {
            text: `💪 **Cycles for Fitness & Exercise**\n\nGreat choice! Cycling burns 400-600 calories/hour!\n\nI'd recommend:\n1. **Hybrid Bikes** — Best for mixed terrain fitness rides\n2. **Road Bikes** — For intense cardio on paved roads\n3. **MTB** — Full-body workout on trails\n\nFor fitness, aim for ₹12,000+ for quality gears and comfort.`,
            showCategories: true,
        };
    }

    if (/electric|e-bike|motor|battery/i.test(msg)) {
        const eBikes = products.filter(p => /electr|lectro|e-bike/i.test(p.name) || /electr|lectro/i.test(p.description || ''));
        if (eBikes.length > 0) {
            return {
                text: `⚡ **Electric Cycles**\n\nWe have electric bikes! Here's what's available:\n\n${eBikes.map(p => `• **${p.name}** — ₹${p.price?.toLocaleString()}\n  ${p.description?.substring(0, 60)}...`).join('\n\n')}`,
                link: { to: '/shop', label: 'Browse All Cycles' },
            };
        }
        return { text: `⚡ We carry electric cycles! Check our shop for the latest e-bike models. The **Hero Lectro** series is very popular!`, link: { to: '/shop', label: 'Browse Shop' } };
    }

    // ─── PRODUCT SEARCH ───
    if (products.length > 0) {
        const words = msg.split(/\s+/).filter(w => w.length > 2);
        const matchedProducts = products.filter(p => {
            const searchStr = `${p.name} ${p.category} ${p.description || ''} ${p.brand || ''}`.toLowerCase();
            return words.some(w => searchStr.includes(w));
        });

        if (matchedProducts.length > 0 && matchedProducts.length <= 10) {
            return {
                text: `🔍 **Search Results**\n\nI found **${matchedProducts.length}** matching cycle(s):\n\n${matchedProducts.slice(0, 5).map(p => `• **${p.name}** (${p.category}) — ₹${p.price?.toLocaleString()}\n  ${p.description?.substring(0, 60) || ''}...`).join('\n\n')}`,
                link: { to: '/shop', label: 'View All Products' },
                products: matchedProducts.slice(0, 3),
            };
        }
    }

    // ─── ORDER / TRACK ───
    if (/order|track|status|delivery\s*status|where\s*is\s*my/i.test(msg)) {
        return {
            text: `📦 **Order Tracking**\n\nTo check your order status:\n1. Go to **My Profile → Orders**\n2. You'll see all your past and current orders with status updates\n\nNeed help with a specific order? Call us at ${STORE_INFO.phones[0]}`,
            link: { to: '/profile?tab=orders', label: 'View My Orders' },
        };
    }

    // ─── ABOUT STORE ───
    if (/about|history|story|kaun|who/i.test(msg)) {
        return {
            text: `🏪 **About Us**\n\n**${STORE_INFO.name}** was founded in **${STORE_INFO.founded}** by **${STORE_INFO.founder}** in Kushinagar, UP.\n\nNow led by **${STORE_INFO.currentOwner}**, we've served 10,000+ happy customers with genuine products and expert service for over 45 years!`,
            link: { to: '/about', label: 'Read Our Full Story' },
        };
    }

    // ─── FALLBACK ───
    return {
        text: `I'm not sure I understood that completely. 🤔\n\nHere's what I can help you with:\n• **Find a cycle** based on your needs & budget\n• **Browse categories** (MTB, Road, Hybrid, Classic, Kids)\n• **Store info** (location, hours, contact)\n• **FAQs** (shipping, returns, warranty, EMI)\n\nTry asking something like:\n*"Best cycle under ₹15,000"* or *"Show me mountain bikes"*`,
        showQuickActions: true,
    };
}

// ─── CHAT MESSAGE COMPONENT ───
const ChatMessage = ({ message, isBot }) => {
    const formattedText = message.text?.split('\n').map((line, i) => {
        // Bold text
        line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // Italic text
        line = line.replace(/\*(.*?)\*/g, '<em>$1</em>');
        // Links
        line = line.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener" class="text-orange-500 underline hover:text-orange-600">$1</a>');
        return <p key={i} className={`${line === '' ? 'h-2' : ''}`} dangerouslySetInnerHTML={{ __html: line || '&nbsp;' }} />;
    });

    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3 }}
            className={`flex gap-2.5 ${isBot ? '' : 'flex-row-reverse'}`}
        >
            {/* Avatar */}
            <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-white ${isBot ? 'bg-gradient-to-br from-orange-500 to-orange-700' : 'bg-gray-700'}`}>
                {isBot ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
            </div>

            {/* Message Bubble */}
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${isBot
                ? 'bg-white border border-gray-200 text-gray-800 rounded-tl-md shadow-sm'
                : 'bg-orange-500 text-white rounded-tr-md'
            }`}>
                <div className="space-y-0.5 [&_strong]:font-bold [&_a]:underline">{formattedText}</div>

                {/* Product Cards */}
                {message.products && message.products.length > 0 && (
                    <div className="mt-3 space-y-2">
                        {message.products.map(p => (
                            <Link
                                key={p.id}
                                to={`/products/${p.id}`}
                                className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl border border-gray-100 hover:border-orange-300 hover:bg-orange-50/50 transition-all group"
                            >
                                <img src={p.imageUrl} alt={p.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                                <div className="min-w-0 flex-1">
                                    <p className="font-bold text-gray-900 text-xs truncate group-hover:text-orange-600 transition-colors">{p.name}</p>
                                    <p className="text-xs text-gray-500">{p.category}</p>
                                    <p className="font-bold text-orange-600 text-xs">₹{p.price?.toLocaleString()}</p>
                                </div>
                                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-orange-500 transition-colors flex-shrink-0" />
                            </Link>
                        ))}
                    </div>
                )}

                {/* Link Button */}
                {message.link && (
                    <Link
                        to={message.link.to}
                        className="mt-3 flex items-center gap-2 text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                    >
                        {message.link.label} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                )}
            </div>
        </motion.div>
    );
};

// ─── TYPING INDICATOR ───
const TypingIndicator = () => (
    <motion.div
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        className="flex gap-2.5"
    >
        <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-orange-500 to-orange-700 text-white">
            <Bot className="w-3.5 h-3.5" />
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-md px-4 py-3 shadow-sm flex items-center gap-1.5">
            {[0, 1, 2].map(i => (
                <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-orange-400"
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                    transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                />
            ))}
        </div>
    </motion.div>
);

// ─── MAIN CHATBOT COMPONENT ───
const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [products, setProducts] = useState([]);
    const [hasGreeted, setHasGreeted] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Fetch products for recommendations
    useEffect(() => {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
        fetch(`${API_URL}/products`)
            .then(res => res.ok ? res.json() : Promise.reject())
            .then(data => setProducts(data))
            .catch(() => {
                // Mock products for fallback
                setProducts([
                    { id: 1, name: "Hero Sprint Pro", category: "MTB", price: 15000, description: "A robust MTB for rough terrains and mountain trails.", imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=600&q=80", stockQuantity: 10 },
                    { id: 2, name: "Hercules Roadeo A50", category: "Hybrid", price: 18500, description: "Stylish hybrid cycle perfect for city commutes.", imageUrl: "https://images.unsplash.com/photo-1485965120184-e224f7a1dbfe?auto=format&fit=crop&w=600&q=80", stockQuantity: 5 },
                    { id: 3, name: "Firefox Bad Attitude", category: "Road", price: 22000, description: "High-performance road bike for speed enthusiasts.", imageUrl: "https://images.unsplash.com/photo-1576435728678-35d016018c69?auto=format&fit=crop&w=600&q=80", stockQuantity: 3 },
                    { id: 4, name: "Hero Lectro E5", category: "MTB", price: 34999, description: "Electric MTB with 25km range and powerful motor.", imageUrl: "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=600&q=80", stockQuantity: 2 },
                    { id: 5, name: "Avon Rocky", category: "Hybrid", price: 12500, description: "Durable hybrid for everyday riding comfort.", imageUrl: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=600&q=80", stockQuantity: 8 },
                    { id: 6, name: "Trek FX 3 Disc", category: "Road", price: 58000, description: "Precision road bike with hydraulic disc brakes.", imageUrl: "https://images.unsplash.com/photo-1520638575005-961f67104b2b?auto=format&fit=crop&w=600&q=80", stockQuantity: 7 },
                    { id: 7, name: "Hero Jet Gold", category: "Classic", price: 6500, description: "The iconic 22-inch Indian roadster in classic Jet Black.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 15 },
                    { id: 8, name: "Hercules Popular", category: "Classic", price: 7200, description: "A timeless 22-inch classic in Vintage Maroon.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 8 },
                    { id: 9, name: "Avon Buraq", category: "Classic", price: 6800, description: "Traditional 22-inch heavy-duty cycle in Classic Black.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 12 },
                    { id: 10, name: "Leader Core", category: "Classic", price: 6100, description: "Vintage style 22-inch everyday commuter.", imageUrl: "/images/classic-roadster.jpeg", stockQuantity: 20 },
                ]);
            });
    }, []);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    // Focus input when opened
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen]);

    // Welcome message
    const showWelcome = useCallback(() => {
        if (!hasGreeted) {
            setHasGreeted(true);
            setIsTyping(true);
            setTimeout(() => {
                setIsTyping(false);
                setMessages([{
                    id: Date.now(),
                    isBot: true,
                    text: `Hi there! 👋 I'm the **Hindustan Cycle Store** AI Assistant.\n\nI can help you find the perfect cycle, answer questions, or provide store information.\n\nWhat can I help you with?`,
                    showQuickActions: true,
                }]);
            }, 800);
        }
    }, [hasGreeted]);

    useEffect(() => {
        if (isOpen) showWelcome();
    }, [isOpen, showWelcome]);

    // Handle send message
    const handleSend = (text = input) => {
        if (!text.trim()) return;

        const userMessage = { id: Date.now(), isBot: false, text: text.trim() };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate typing delay
        const delay = 600 + Math.random() * 800;
        setTimeout(() => {
            const response = generateResponse(text, products, messages);
            setMessages(prev => [...prev, { id: Date.now() + 1, isBot: true, ...response }]);
            setIsTyping(false);
        }, delay);
    };

    // Handle quick action clicks
    const handleQuickAction = (actionId) => {
        const actionMap = {
            find: "Help me find the perfect cycle",
            categories: "Show me all categories",
            store: "Where is the store located?",
            faq: "Show me FAQs",
            return: "What is your return policy?",
            shipping: "Tell me about shipping",
            warranty: "What about warranty?",
            emi: "Do you have EMI options?",
            hours: "What are your store hours?",
        };

        const categoryActionMap = {};
        for (const key of Object.keys(CATEGORY_INFO)) {
            categoryActionMap[`cat_${key}`] = `Tell me about ${key} cycles`;
        }

        const text = actionMap[actionId] || categoryActionMap[actionId] || actionId;
        handleSend(text);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <>
            {/* ─── FLOATING CHAT BUBBLE ─── */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsOpen(true)}
                        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 text-white shadow-2xl shadow-orange-500/30 flex items-center justify-center group cursor-pointer"
                        style={{ boxShadow: '0 8px 32px rgba(249, 115, 22, 0.35)' }}
                    >
                        {/* Pulse ring */}
                        <span className="absolute inset-0 rounded-full bg-orange-500 animate-ping opacity-20" />
                        <MessageCircle className="w-7 h-7 relative z-10" />

                        {/* Tooltip */}
                        <span className="absolute bottom-full right-0 mb-3 px-3 py-1.5 bg-gray-900 text-white text-xs font-semibold rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            💬 Chat with AI Assistant
                            <span className="absolute top-full right-6 border-4 border-transparent border-t-gray-900" />
                        </span>
                    </motion.button>
                )}
            </AnimatePresence>

            {/* ─── CHAT WINDOW ─── */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[580px] max-h-[calc(100vh-3rem)] bg-gray-50 rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
                    >
                        {/* ─── HEADER ─── */}
                        <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-4 flex items-center justify-between flex-shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-sm">AI Shopping Assistant</h3>
                                    <p className="text-orange-100 text-xs flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                        Online • Ready to help
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* ─── MESSAGES ─── */}
                        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-300">
                            {messages.map((msg) => (
                                <div key={msg.id}>
                                    <ChatMessage message={msg} isBot={msg.isBot} />

                                    {/* Quick Actions */}
                                    {msg.showQuickActions && msg.isBot && (
                                        <div className="mt-3 ml-9 flex flex-wrap gap-2">
                                            {QUICK_ACTIONS.map(action => (
                                                <button
                                                    key={action.id}
                                                    onClick={() => handleQuickAction(action.id)}
                                                    className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-semibold text-gray-700 hover:border-orange-400 hover:text-orange-600 hover:bg-orange-50 transition-all flex items-center gap-1.5 shadow-sm"
                                                >
                                                    {action.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    {/* Category Buttons */}
                                    {msg.showCategories && msg.isBot && (
                                        <div className="mt-3 ml-9 flex flex-wrap gap-2">
                                            {Object.keys(CATEGORY_INFO).map(cat => (
                                                <button
                                                    key={cat}
                                                    onClick={() => handleQuickAction(`cat_${cat}`)}
                                                    className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-semibold text-gray-700 hover:border-orange-400 hover:text-orange-600 hover:bg-orange-50 transition-all shadow-sm"
                                                >
                                                    {cat}
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    {/* FAQ Options */}
                                    {msg.text?.includes('FAQs') && msg.isBot && (
                                        <div className="mt-3 ml-9 flex flex-wrap gap-2">
                                            {FAQ_OPTIONS.map(faq => (
                                                <button
                                                    key={faq.id}
                                                    onClick={() => handleQuickAction(faq.id)}
                                                    className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-semibold text-gray-700 hover:border-orange-400 hover:text-orange-600 hover:bg-orange-50 transition-all shadow-sm"
                                                >
                                                    {faq.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}

                            {isTyping && <TypingIndicator />}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* ─── INPUT BAR ─── */}
                        <div className="px-4 py-3 bg-white border-t border-gray-200 flex-shrink-0">
                            <div className="flex items-center gap-2">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyPress}
                                    placeholder="Ask me anything about cycles..."
                                    className="flex-1 px-4 py-2.5 bg-gray-100 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:bg-white focus:ring-1 focus:ring-orange-500/30 transition-all"
                                    disabled={isTyping}
                                />
                                <button
                                    onClick={() => handleSend()}
                                    disabled={!input.trim() || isTyping}
                                    className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 disabled:opacity-40 disabled:hover:bg-orange-500 transition-all flex-shrink-0"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-[10px] text-gray-400 text-center mt-2">
                                Powered by Hindustan Cycle Store AI
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ChatBot;
