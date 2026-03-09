import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative pt-20 pb-32 overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full text-primary text-xs font-bold uppercase tracking-widest mb-8">
                            <Sparkles size={14} />
                            <span>The Future of Retail is Here</span>
                        </div>
                        <h1 className="text-6xl lg:text-8xl font-display font-black tracking-tighter leading-none mb-8 uppercase italic">
                            Experience <br/>
                            <span className="text-transparent bg-clip-text primary-gradient">Hyper-Fluid</span> <br/>
                            Commerce.
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-xl mb-12 leading-relaxed">
                            Blast OS Flagship brings you the most refined shopping experience ever created. 
                            Directly connected to our real-time inventory network.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
                            <Link to="/products" className="primary-gradient text-white px-10 py-5 rounded-2xl font-black uppercase tracking-tighter flex items-center group shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all text-lg">
                                Explore Store <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                            </Link>
                            <div className="flex items-center space-x-8 text-muted-foreground">
                                <div className="flex flex-col items-center lg:items-start">
                                    <span className="text-2xl font-display font-bold text-foreground">40+</span>
                                    <span className="text-[10px] uppercase tracking-widest">Premium Items</span>
                                </div>
                                <div className="w-px h-10 bg-white/10"></div>
                                <div className="flex flex-col items-center lg:items-start">
                                    <span className="text-2xl font-display font-bold text-foreground">0.2s</span>
                                    <span className="text-[10px] uppercase tracking-widest">Global Sync</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="flex-1 relative"
                    >
                        <div className="relative z-10 glass-panel p-4 aspect-square max-w-2xl mx-auto rotate-3 hover:rotate-0 transition-transform duration-700 group">
                            <div className="w-full h-full rounded-2xl overflow-hidden relative">
                                <div className="absolute inset-0 primary-gradient opacity-20 group-hover:opacity-40 transition-opacity"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Sparkles size={120} className="text-white/20 animate-pulse" />
                                </div>
                            </div>
                            <div className="absolute -top-8 -right-8 glass-panel p-6 shadow-2xl animate-bounce pointer-events-none">
                                <ShieldCheck size={32} className="text-primary" />
                            </div>
                            <div className="absolute -bottom-12 -left-12 glass-panel p-8 shadow-2xl pointer-events-none">
                                <Zap size={40} className="text-accent animate-pulse" />
                            </div>
                        </div>
                        {/* Background blobs */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[120px] -z-10 rounded-full"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
