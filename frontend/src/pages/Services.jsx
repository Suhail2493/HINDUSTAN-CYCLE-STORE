import { motion } from 'framer-motion';
import { Wrench, ShieldCheck, Bike, Cog, Droplets, Battery, ArrowRight, Phone, CheckCircle, Star, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
    {
        icon: <Wrench className="w-7 h-7" />,
        title: 'Full Cycle Service',
        desc: 'Complete overhaul including brake adjustment, gear tuning, wheel truing, chain lubrication, and full cleaning. Your cycle comes back like new.',
        price: 'From ₹500',
        duration: '2-3 hours',
        features: ['Complete inspection', 'Brake adjustment', 'Gear tuning', 'Chain oiling', 'Full wash & polish'],
    },
    {
        icon: <Cog className="w-7 h-7" />,
        title: 'Gear & Brake Repair',
        desc: 'Expert gear shifting repair and brake cable replacement. We fix all types — caliper, disc, V-brake, and rod brakes.',
        price: 'From ₹200',
        duration: '30-60 min',
        features: ['Gear cable replacement', 'Brake pad change', 'Derailleur adjustment', 'Lever tightening'],
    },
    {
        icon: <Droplets className="w-7 h-7" />,
        title: 'Puncture & Tire Service',
        desc: 'Quick puncture repair, tube replacement, tire change, and wheel alignment. We stock tubes and tires for all sizes.',
        price: 'From ₹50',
        duration: '15-30 min',
        features: ['Puncture repair', 'Tube replacement', 'Tire change', 'Wheel balancing'],
    },
    {
        icon: <ShieldCheck className="w-7 h-7" />,
        title: 'Warranty Service',
        desc: 'Authorized warranty claims for Hero, Hercules, Avon, Atlas, and all major brands. We handle the paperwork for you.',
        price: 'Free (under warranty)',
        duration: '1-7 days',
        features: ['Brand warranty claims', 'Free parts replacement', 'Documentation handling', 'Follow-up support'],
    },
    {
        icon: <Battery className="w-7 h-7" />,
        title: 'E-Bike Service',
        desc: 'Specialized service for electric bicycles — battery health check, motor diagnostics, controller inspection, and charging system repair.',
        price: 'From ₹800',
        duration: '1-2 hours',
        features: ['Battery diagnostics', 'Motor inspection', 'Controller check', 'Charging system test'],
    },
    {
        icon: <Bike className="w-7 h-7" />,
        title: 'Custom Assembly',
        desc: 'Get your new cycle assembled by experts. We ensure every bolt is torqued correctly and every component is perfectly aligned.',
        price: 'Free with purchase',
        duration: '1-2 hours',
        features: ['Professional assembly', 'Safety inspection', 'Test ride setup', 'Fit adjustment'],
    },
];

const testimonials = [
    { name: 'Rahul Kumar', text: 'Got my Hero Sprint serviced here. They fixed the gears perfectly. Very honest pricing!', rating: 5 },
    { name: 'Priya Singh', text: 'Bought my daughter\'s first cycle here. The team helped us choose the right size. Amazing service!', rating: 5 },
    { name: 'Amit Gupta', text: 'Best cycle shop in the area. Free assembly with purchase and they even delivered to my home!', rating: 4 },
];

const Services = () => {
    return (
        <div className="bg-gray-50 min-h-screen">

            {/* ─── HERO ─── */}
            <section className="relative overflow-hidden flex flex-col items-center justify-center pt-28 pb-16 md:pt-36 md:pb-24 px-4 md:px-8 bg-white border-b border-gray-200">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-[0.03] pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse at top, #f97316 0%, transparent 70%)' }} />

                <div className="max-w-4xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 flex justify-center"
                    >
                        <span className="bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">
                            Expert Service
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-['Outfit'] font-black leading-tight tracking-tight text-gray-900 mb-6"
                    >
                        Professional <span className="text-orange-500">Cycle</span> Services
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed"
                    >
                        From quick puncture fixes to complete overhauls — our trained mechanics
                        keep your ride smooth, safe, and performing at its best.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <a href="tel:+918953110729" className="btn-primary flex items-center gap-2">
                            <Phone className="w-5 h-5" /> Book a Service
                        </a>
                        <Link to="/shop" className="btn-outline flex items-center gap-2">
                            Browse Cycles <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* ─── SERVICE CARDS ─── */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="text-center mb-16">
                        <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">What We Offer</span>
                        <h2 className="font-['Outfit'] text-3xl md:text-5xl font-black text-gray-900 mt-3">Our Services</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {services.map((service, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 group hover:-translate-y-2 hover:shadow-lg hover:border-orange-300 transition-all duration-300 flex flex-col"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-orange-100 text-orange-500 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                                    {service.icon}
                                </div>

                                <h3 className="text-xl font-['Outfit'] font-bold text-gray-900 mb-2">{service.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{service.desc}</p>

                                <div className="flex items-center gap-4 mb-4 text-sm">
                                    <span className="font-bold text-orange-600">{service.price}</span>
                                    <span className="flex items-center gap-1 text-gray-500">
                                        <Clock className="w-3.5 h-3.5" /> {service.duration}
                                    </span>
                                </div>

                                <div className="border-t border-gray-100 pt-4 space-y-2">
                                    {service.features.map((feature, j) => (
                                        <div key={j} className="flex items-center gap-2 text-xs text-gray-600">
                                            <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── WHY CHOOSE US ─── */}
            <section className="py-16 md:py-24 bg-white border-y border-gray-200">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Why Choose Us</span>
                            <h2 className="font-['Outfit'] text-3xl md:text-5xl font-black text-gray-900 mt-3 mb-8">
                                Trusted by <span className="text-orange-500">10,000+</span> Riders
                            </h2>

                            <div className="space-y-6">
                                {[
                                    { title: '45+ Years Experience', desc: 'Serving the cycling community since 1980. Our mechanics have seen every type of cycle and issue.' },
                                    { title: 'Genuine Parts Only', desc: 'We only use original manufacturer parts. No duplicates, no compromises on quality.' },
                                    { title: 'Transparent Pricing', desc: 'No hidden charges. We explain every repair needed before starting work.' },
                                    { title: 'Quick Turnaround', desc: 'Most services completed same-day. Drop off in the morning, ride home by evening.' },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                                            <CheckCircle className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                                            <p className="text-sm text-gray-600">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Testimonials */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <span className="text-gray-500 font-bold uppercase tracking-wider text-sm">Customer Reviews</span>
                            {testimonials.map((review, i) => (
                                <div key={i} className="bg-gray-50 border border-gray-200 p-6 rounded-2xl">
                                    <div className="flex gap-0.5 mb-3">
                                        {[1, 2, 3, 4, 5].map(s => (
                                            <Star key={s} className={`w-4 h-4 ${s <= review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                        ))}
                                    </div>
                                    <p className="text-sm text-gray-700 leading-relaxed mb-4">"{review.text}"</p>
                                    <p className="text-sm font-bold text-gray-900">— {review.name}</p>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ─── CTA ─── */}
            <section className="py-16 md:py-24 bg-orange-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="font-['Outfit'] text-3xl md:text-5xl font-black text-gray-900 mb-6">
                        Need a <span className="text-orange-500">Service?</span>
                    </h2>
                    <p className="text-lg text-gray-600 mb-4 max-w-2xl mx-auto">
                        Walk in to our store or call us to book an appointment. No appointment needed for quick repairs!
                    </p>
                    <div className="flex items-center justify-center gap-2 text-gray-500 mb-10">
                        <MapPin className="w-4 h-4 text-orange-500" />
                        <span className="text-sm font-medium">Hata, Kushinagar, UP</span>
                        <span className="mx-2">•</span>
                        <Clock className="w-4 h-4 text-orange-500" />
                        <span className="text-sm font-medium">9 AM – 8 PM</span>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="tel:+918953110729" className="bg-orange-500 text-white font-bold py-4 px-10 text-lg rounded-full hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30 flex items-center gap-2">
                            <Phone className="w-5 h-5" /> Call Now
                        </a>
                        <a href="https://maps.app.goo.gl/xc5DafXM93DjvV7J6" target="_blank" rel="noopener noreferrer" className="bg-white text-gray-900 border border-gray-200 font-bold py-4 px-10 text-lg rounded-full hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2">
                            <MapPin className="w-5 h-5" /> Get Directions
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
