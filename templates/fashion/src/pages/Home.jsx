import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';

const Home = () => {
    const collections = [
        { id: 1, name: "Suede Ensemble", price: "2,450", material: "Hand-stitched Italian Suede", new: true },
        { id: 2, name: "Fluid Silk Dress", price: "1,890", material: "Organic Mulberry Silk", new: true },
        { id: 3, name: "Architectural Coat", price: "3,200", material: "Virgin Wool Blend", new: false },
        { id: 4, name: "Essential Knit", price: "850", material: "Cashmere & Merino", new: false },
        { id: 5, name: "Sculpted Trousers", price: "1,100", material: "Technical Japanese Twill", new: true },
        { id: 6, name: "Maison Tote", price: "1,400", material: "Full Grain Nappa Leather", new: false },
    ];

    return (
        <div className="min-h-screen pb-20">
            <Navbar />
            <Hero />

            {/* Collection Grid */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="flex items-baseline justify-between mb-20 border-b border-black/5 pb-8">
                    <h2 className="text-4xl font-playfair italic">Selected Pieces</h2>
                    <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-charcoal/40">Total 48 Items</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
                    {collections.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {/* Editorial Break */}
                <div className="mt-40 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                    <div className="order-2 md:order-1">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="aspect-[4/5] bg-brand-rose/20 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 flex items-center justify-center text-brand-charcoal/5 pointer-events-none uppercase font-playfair font-bold text-8xl -rotate-12 translate-x-1/4">
                                MAISON
                            </div>
                        </motion.div>
                    </div>
                    <div className="order-1 md:order-2 space-y-12">
                        <div className="space-y-6">
                            <h3 className="text-5xl font-playfair italic leading-tight">Beyond the <br />Visible Surface</h3>
                            <p className="text-brand-charcoal/60 leading-relaxed max-w-sm">Every piece in the Autumn collection is a testament to the artisan's touch, exploring the nuances of light and shadow on natural fibers.</p>
                        </div>
                        <button className="flex items-center space-x-6 group">
                            <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Read the Maison Log</span>
                            <div className="w-12 h-px bg-brand-charcoal group-hover:w-20 transition-all duration-700" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Minimal Footer */}
            <footer className="pt-40 pb-12 px-6">
                <div className="max-w-7xl mx-auto border-t border-black/5 pt-20 grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div className="md:col-span-4">
                        <h1 className="text-2xl font-playfair font-bold tracking-widest mb-6">MARAIS</h1>
                        <p className="text-xs text-brand-charcoal/40 leading-relaxed max-w-xs uppercase tracking-widest font-bold">Architecture in motion. Timeless silhouettes for the discerning eye.</p>
                    </div>
                    <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-12">
                        <div>
                            <h5 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-8 text-brand-charcoal/30">Connect</h5>
                            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest">
                                <li><a href="#" className="hover:text-brand-rose transition-colors">Instagram</a></li>
                                <li><a href="#" className="hover:text-brand-rose transition-colors">Newsletter</a></li>
                                <li><a href="#" className="hover:text-brand-rose transition-colors">Archive</a></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-8 text-brand-charcoal/30">Maison</h5>
                            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest">
                                <li><a href="#" className="hover:text-brand-rose transition-colors">Atelier</a></li>
                                <li><a href="#" className="hover:text-brand-rose transition-colors">Privacy</a></li>
                                <li><a href="#" className="hover:text-brand-rose transition-colors">Terms</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-20 text-center text-[8px] font-bold uppercase tracking-[0.6em] text-brand-charcoal/20">
                    &copy; 2026 BLAST RETAIL. Propriété de Marais Paris.
                </div>
            </footer>
        </div>
    );
};

export default Home;
