import { motion } from 'framer-motion';
import { Award, Users, Store, Shield, Star, Heart, Wrench, TrendingUp, Bike, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    const stats = [
        { value: '1980', label: 'Year Founded', icon: <Store className="w-5 h-5 text-orange-500" /> },
        { value: '45+', label: 'Years of Service', icon: <TrendingUp className="w-5 h-5 text-orange-500" /> },
        { value: '10K+', label: 'Happy Customers', icon: <Users className="w-5 h-5 text-orange-500" /> },
        { value: '50+', label: 'Brands Stocked', icon: <Award className="w-5 h-5 text-orange-500" /> },
    ];

    const values = [
        {
            icon: <Shield className="w-6 h-6" />,
            title: 'Authorized Dealer',
            desc: 'Official authorized dealer for leading bicycle brands, ensuring genuine products with full manufacturer warranty.'
        },
        {
            icon: <Wrench className="w-6 h-6" />,
            title: 'Expert Servicing',
            desc: 'Our trained mechanics provide professional repair and maintenance services for all types of bicycles.'
        },
        {
            icon: <Heart className="w-6 h-6" />,
            title: 'Community First',
            desc: 'For 45 years we\'ve been more than a store — we\'re a part of the cycling community, supporting riders at every level.'
        },
        {
            icon: <Star className="w-6 h-6" />,
            title: 'Quality Assured',
            desc: 'Every product on our shelf is carefully selected for quality, durability and value for money.'
        },
    ];

    const brands = [
        'Hero', 'Hercules', 'Avon', 'Atlas', 'Leader', 'BSA', 'Trek', 'Firefox', '50+ More'
    ];

    const team = [
        {
            name: 'Mahmood Ali',
            role: 'Founder',
            since: 'Since 1980',
            initial: 'M',
            bio: 'Started Hindustan Cycle Store with a vision to make quality cycling accessible to everyone. His passion for cycles built our foundation.'
        },
        {
            name: 'Tabrej Ansari',
            role: 'Owner & Director',
            since: 'Carrying the Legacy',
            initial: 'T',
            bio: 'Modernized the store while preserving its core values — quality, trust, and community. Driving the business into the digital era.'
        },
    ];

    const timeline = [
        { year: '1980', title: 'The Beginning', desc: 'Mahmood Ali opens Hindustan Cycle Store, a small shop focused on quality and community.' },
        { year: '1990', title: 'Growing Family', desc: 'Expanded the store to include accessories and became an authorized dealer for Hero Cycles.' },
        { year: '2000', title: 'New Milestone', desc: 'Crossed 5,000 satisfied customers. Launched a dedicated bicycle service workshop.' },
        { year: '2010', title: 'Premium Expansion', desc: 'Added international brands and sports cycles. Became the largest cycle store in the region.' },
        { year: '2024', title: 'Digital Era', desc: 'Launched online store — serving customers across India.' },
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            
            {/* ─── HERO SECTION ─── */}
            <section className="relative overflow-hidden flex flex-col items-center justify-center pt-28 pb-16 md:pt-36 md:pb-24 px-4 md:px-8 bg-white border-b border-gray-200">
                {/* Minimalist Orbs */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-[0.03] pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse at top, #f97316 0%, transparent 70%)' }} />
                
                <div className="max-w-4xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-6 flex justify-center"
                    >
                        <span className="bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">Our Heritage</span>
                    </motion.div>
                    
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.7 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-['Outfit'] font-black leading-tight tracking-tight text-gray-900 mb-6"
                    >
                        45 Years of <span className="text-orange-500">Riding</span> Together
                    </motion.h1>
                    
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-16 leading-relaxed"
                    >
                        From a modest cycle shop founded in 1980 to one of the most trusted names in cycling — Hindustan Cycle Store is the destination for riders across generations.
                    </motion.p>
                </div>

                {/* Sleek Stats Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="max-w-6xl w-full mx-auto relative z-20"
                >
                    <div className="bg-white rounded-[2rem] p-6 sm:p-10 border border-gray-200 shadow-xl">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
                            {stats.map((stat, i) => (
                                <div key={i} className="flex flex-col items-center text-center">
                                    <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mb-4">
                                        {stat.icon}
                                    </div>
                                    <p className="text-3xl sm:text-4xl font-['Outfit'] font-black text-gray-900 mb-1">{stat.value}</p>
                                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* ─── OUR JOURNEY (TIMELINE) ─── */}
            <section className="py-24 sm:py-32 relative overflow-hidden bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                        
                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                        >
                            <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Our Story</span>
                            <h2 className="font-['Outfit'] text-3xl md:text-5xl font-black text-gray-900 mt-3 mb-8 leading-tight">A Legacy Built on <br/><span className="text-orange-500">Trust</span></h2>
                            
                            <div className="space-y-6 text-base sm:text-lg text-gray-600 leading-relaxed">
                                <p>
                                    In <strong className="text-gray-900">1980</strong>, <strong className="text-gray-900">Mahmood Ali</strong> opened the doors of Hindustan Cycle Store with a simple dream — to provide every person in the community with a reliable, quality cycle at a fair price.
                                </p>
                                <p>
                                    What started as a small repair and sales shop quickly grew. Word spread fast — not just about our products, but about the honest advice, fair pricing, and genuine care we offered every customer who walked in.
                                </p>
                                <p>
                                    Today, under the leadership of <strong className="text-gray-900">Tabrej Ansari</strong>, the store continues to honor that founding vision while embracing the modern era — with an online store, premium brands, and a full-service workshop.
                                </p>
                            </div>
                        </motion.div>

                        {/* Minimalist Timeline */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="relative pl-6 sm:pl-10 border-l-2 border-orange-200 ml-2 sm:ml-0"
                        >
                            <div className="space-y-12">
                                {timeline.map((item, i) => (
                                    <div key={i} className="relative group pb-2">
                                        <div className="absolute top-2 -left-6 sm:-left-10 -translate-x-[calc(50%+1px)] z-10">
                                            <div className="w-3 sm:w-4 h-3 sm:h-4 bg-orange-500 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.4)] group-hover:scale-125 transition-transform">
                                                <div className="absolute inset-0 bg-orange-400 rounded-full animate-ping opacity-30" />
                                            </div>
                                        </div>
                                        
                                        <div className="bg-white border border-gray-200 p-6 rounded-2xl hover:border-orange-300 hover:shadow-md transition-all">
                                            <span className="text-orange-500 text-sm font-bold tracking-wider mb-2 block">{item.year}</span>
                                            <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                            <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* ─── OUR CORE VALUES ─── */}
            <section className="py-24 sm:py-32 bg-white border-y border-gray-200">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="text-center mb-16">
                        <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">What We Stand For</span>
                        <h2 className="font-['Outfit'] text-3xl md:text-5xl font-black text-gray-900 mt-3">Our Core Values</h2>
                    </div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {values.map((val, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-gray-50 border border-gray-200 p-8 rounded-2xl group hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-orange-100 text-orange-500 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                                    {val.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{val.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{val.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── MEET THE TEAM ─── */}
            <section className="py-16 md:py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="text-center mb-16">
                        <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">The People Behind It</span>
                        <h2 className="font-['Outfit'] text-3xl md:text-5xl font-black text-gray-900 mt-3">Meet Our Leadership</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto items-start">
                        {team.map((member, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className="bg-white p-6 md:p-8 rounded-2xl text-center flex flex-col items-center border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all h-full"
                            >
                                <div className="flex-shrink-0 w-20 h-20 mx-auto rounded-full bg-orange-100 flex items-center justify-center text-3xl font-black text-orange-600 mb-6 border-4 border-white shadow-sm">
                                    {member.initial}
                                </div>
                                
                                <h3 className="text-2xl font-['Outfit'] font-black text-gray-900 mb-1">{member.name}</h3>
                                <p className="text-orange-500 font-semibold text-sm tracking-wide uppercase mb-2">{member.role}</p>
                                <p className="text-xs text-gray-400 font-medium mb-6">{member.since}</p>
                                
                                <div className="w-12 h-1 bg-gray-200 rounded-full mb-6" />
                                
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm">
                                    "{member.bio}"
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── BRANDS WE CARRY ─── */}
            <section className="py-12 md:py-20 bg-white border-y border-gray-200">
                <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
                    <span className="text-gray-500 font-bold uppercase tracking-wider text-sm mb-2 block">Officially Authorized</span>
                    <h2 className="font-['Outfit'] text-2xl md:text-4xl font-black text-gray-900 mb-10">Brands We Carry</h2>
                    
                    <div className="flex flex-wrap justify-center gap-3 sm:gap-6 max-w-5xl mx-auto">
                        {brands.map((brand, i) => (
                            <div key={i} className="px-5 sm:px-8 py-2.5 sm:py-4 rounded-xl sm:rounded-2xl bg-gray-50 border border-gray-200 text-gray-700 font-['Outfit'] font-bold text-base sm:text-xl tracking-wide hover:bg-white hover:text-orange-500 hover:border-orange-300 hover:shadow-sm hover:-translate-y-1 transition-all cursor-default flex items-center justify-center min-w-[110px] sm:min-w-[140px]">
                                {brand}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── CTA SECTION ─── */}
            <section className="relative py-16 md:py-32 overflow-hidden flex flex-col items-center justify-center text-center bg-orange-50">
                <div className="max-w-4xl mx-auto px-4 relative z-10">
                    <h2 className="font-['Outfit'] text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight">
                        Ready to Find Your <br/><span className="text-orange-500">Perfect Ride?</span>
                    </h2>
                    <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
                        Visit us in-store or browse our collection online. Our team is always ready to help you choose the right cycle.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                        <Link to="/shop" className="bg-orange-500 text-white font-bold py-4 px-10 text-lg rounded-full hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30">
                            Browse Collection
                        </Link>
                        <Link to="/#contact" className="bg-white text-gray-900 border border-gray-200 font-bold py-4 px-10 text-lg rounded-full hover:bg-gray-50 transition-colors shadow-sm">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
