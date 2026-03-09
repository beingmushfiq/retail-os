import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Shield, Truck } from 'lucide-react';

const Home = () => {
    const products = [
        { id: 101, name: "Core Stealth T", price: "55", category: "Apparel", new: true },
        { id: 102, name: "Apex Monitor", price: "899", category: "Hardware", new: true },
        { id: 103, name: "Zero Pad M", price: "45", category: "Gaming", new: false },
        { id: 104, name: "Flux Buds", price: "159", category: "Audio", new: true },
        { id: 105, name: "Link Cable", price: "25", category: "Acc", new: false },
        { id: 106, name: "Vault Unit", price: "299", category: "Storage", new: true },
    ];

    return (
        <div className="min-h-screen bg-brand-white">
            <Navbar />
            <Hero />

            {/* Product Section */}
            <section className="max-w-7xl mx-auto px-6 py-32 border-t-4 border-brand-black">
                <div className="flex flex-col md:flex-row items-baseline justify-between mb-20 gap-8">
                    <h2 className="text-6xl font-black uppercase tracking-tighter italic">Essential <br />Lineup.</h2>
                    <div className="flex flex-wrap gap-4">
                        {['All', 'Hardware', 'Apparel', 'Audio'].map((cat) => (
                            <button key={cat} className="px-6 py-2 border-2 border-brand-black font-black uppercase text-[10px] tracking-widest hover:bg-brand-black hover:text-brand-white transition-colors">
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                    {products.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </section>

            {/* High Contrast Banner */}
            <section className="bg-brand-black py-40 text-brand-white overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                    <div>
                        <h3 className="text-7xl font-black uppercase tracking-tighter leading-none mb-12 italic">Built to <br />Perform. <br />Nothing Else.</h3>
                        <p className="text-brand-white/60 max-w-sm font-medium mb-12">No fluff. No filler. Just high-grade hardware and gear for the focused professional.</p>
                        <button className="bg-brand-white text-brand-black px-12 py-5 font-black uppercase tracking-tighter hover:invert transition-all">
                            Enter the Lab
                        </button>
                    </div>
                    <div className="relative">
                        <div className="w-full aspect-square border-8 border-brand-white/20 flex items-center justify-center">
                            <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="w-2/3 h-2/3 border-4 border-brand-white/40 flex items-center justify-center"
                            >
                                <Zap size={100} fill="white" />
                            </motion.div>
                        </div>
                    </div>
                </div>
                
                {/* Scroll Watermark */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 flex space-x-20 whitespace-nowrap opacity-5 text-9xl font-black uppercase pointer-events-none italic">
                    <span>Performance</span>
                    <span>Performance</span>
                    <span>Performance</span>
                </div>
            </section>

            {/* Service Banner */}
            <section className="max-w-7xl mx-auto px-6 py-20 border-b-4 border-brand-black grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                <div className="flex flex-col items-center md:items-start space-y-4">
                    <Truck size={32} strokeWidth={3} />
                    <h4 className="font-black uppercase tracking-tighter text-xl italic">Instant Dispatch</h4>
                    <p className="text-xs font-bold text-brand-black/40 uppercase tracking-widest">Ordered before 14:00? Shipped today. No exceptions.</p>
                </div>
                <div className="flex flex-col items-center md:items-start space-y-4">
                    <Shield size={32} strokeWidth={3} />
                    <h4 className="font-black uppercase tracking-tighter text-xl italic">Prime Shield</h4>
                    <h4 className="font-black uppercase tracking-tighter text-xl italic">Total Coverage</h4>
                    <p className="text-xs font-bold text-brand-black/40 uppercase tracking-widest">Two-year instant replacement warranty on all electronics.</p>
                </div>
                <div className="flex flex-col items-center md:items-start space-y-4">
                    <ArrowLeftRight size={32} strokeWidth={3} />
                    <h4 className="font-black uppercase tracking-tighter text-xl italic">30-Day returns</h4>
                    <p className="text-xs font-bold text-brand-black/40 uppercase tracking-widest">Hassle-free, self-service return portal. Zero friction.</p>
                </div>
            </section>

            {/* Bold Footer */}
            <footer className="py-20 px-6 bg-brand-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b-4 border-brand-black pb-20">
                    <div className="col-span-1 lg:col-span-1">
                        <div className="flex items-center space-x-2 mb-8">
                            <div className="w-8 h-8 bg-brand-black flex items-center justify-center text-brand-white font-black">B</div>
                            <span className="font-black tracking-tighter leading-none italic uppercase text-lg">Blast <br />Min Store</span>
                        </div>
                    </div>
                    <div>
                        <ul className="space-y-4 text-xs font-black uppercase tracking-widest">
                            <li><a href="#" className="hover:line-through transition-all">Support</a></li>
                            <li><a href="#" className="hover:line-through transition-all">Tracking</a></li>
                            <li><a href="#" className="hover:line-through transition-all">FAQ</a></li>
                        </ul>
                    </div>
                    <div>
                        <ul className="space-y-4 text-xs font-black uppercase tracking-widest">
                            <li><a href="#" className="hover:line-through transition-all">Instagram</a></li>
                            <li><a href="#" className="hover:line-through transition-all">Twitter / X</a></li>
                            <li><a href="#" className="hover:line-through transition-all">YouTube</a></li>
                        </ul>
                    </div>
                    <div className="space-y-8">
                        <p className="text-xs font-black uppercase tracking-tighter text-brand-black/40 italic leading-relaxed">
                            Blast Systems Inc. <br />
                            Silicon Valley, CA. <br />
                            Engineered for speed.
                        </p>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-12 text-[10px] font-black uppercase tracking-[0.4em] flex justify-between items-center opacity-20">
                    <span>&copy; 2026 BLAST SYSTEMS</span>
                    <span className="hidden sm:inline">HIGH CONTRAST / HIGH PERFORMANCE</span>
                </div>
            </footer>
        </div>
    );
};

export default Home;
