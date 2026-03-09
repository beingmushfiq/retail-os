import React from 'react';
import { ArrowRight, Zap, Target, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative pt-44 pb-32 px-6 overflow-hidden bg-background transition-colors duration-500">
            <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                >
                    <div className="flex items-center justify-center space-x-2 text-xs font-black uppercase tracking-[0.2em]">
                        <Zap size={14} className="text-primary" fill="currentColor" />
                        <span>High Precision. No Compromise.</span>
                    </div>

                    <h1 className="text-7xl md:text-9xl font-extrabold leading-[0.85] tracking-tighter uppercase max-w-4xl mx-auto">
                        Ultra Clean <br />
                        <span className="bg-primary text-background px-4">Performance</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-foreground/60 max-w-2xl mx-auto font-medium lowercase italic tracking-tight">
                        Designed for those who demand excellence without the noise. Stripped down to the essentials.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-12">
                        <button className="btn-minimal flex items-center group">
                            Shop All Items
                            <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                        </button>
                        <button className="text-xs font-black uppercase tracking-[0.2em] border-b-4 border-primary hover:pb-2 transition-all">
                            View Lookbook
                        </button>
                    </div>
                </motion.div>

                {/* Performance Stats Overlay */}
                <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 w-full border-t-4 border-foreground pt-12">
                    {[
                        { label: 'Dispatch', val: 'Fast', icon: <Zap size={16} /> },
                        { label: 'Quality', val: 'Prime', icon: <Target size={16} /> },
                        { label: 'Rating', val: '9.9', icon: <TrendingUp size={16} /> },
                        { label: 'Support', val: '24/7', icon: <Bolt size={16} /> }
                    ].map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center">
                            <span className="text-[10px] font-black uppercase text-foreground/40 mb-2">{stat.label}</span>
                            <div className="flex items-center space-x-2 font-extrabold text-xl italic tracking-tighter">
                                {stat.icon}
                                <span>{stat.val}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Background Bold watermark */}
            <div className="absolute -bottom-20 -left-20 text-[20vw] font-black text-foreground/[0.02] select-none pointer-events-none uppercase tracking-tighter">
                Minimal
            </div>
        </section>
    );
};

export default Hero;
