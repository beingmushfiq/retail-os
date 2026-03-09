import React from 'react';
import { ChevronRight, Cpu, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden cyber-grid">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 blur-[120px] rounded-full opacity-50 dark:opacity-20" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/20 blur-[120px] rounded-full opacity-50 dark:opacity-20" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-glass border border-glass-border mb-6 group cursor-pointer hover:bg-secondary transition-colors">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-neon" />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/50 group-hover:text-primary transition-colors">New RTX 5090 Systems Available</span>
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-orbitron font-extrabold leading-none mb-6">
                            Next Gen <br />
                            <span className="text-primary drop-shadow-[0_0_15px_rgba(8,241,241,0.4)]">Hardware</span> <br />
                            Unleashed.
                        </h1>

                        <p className="text-lg text-foreground/60 mb-10 max-w-lg leading-relaxed">
                            Experience the pinnacle of computing power. Custom-built rigs, flagship components, and professional tuning for the elite.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="neon-button flex items-center justify-center group uppercase text-sm tracking-widest">
                                Enter Warp Drive
                                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                            </button>
                            <button className="px-6 py-3 rounded-xl border border-glass-border bg-glass hover:bg-secondary transition-all font-bold uppercase text-sm tracking-widest">
                                View Components
                            </button>
                        </div>

                        <div className="mt-12 flex items-center space-x-8 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                            <Zap size={32} />
                            <Cpu size={32} />
                            <ShieldCheck size={32} />
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1, type: "spring" }}
                        className="relative"
                    >
                        {/* Mockup of a High-Tech PC or Product */}
                        <div className="relative z-10 glass-panel p-4 neon-border overflow-hidden group">
                            <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/20 rounded-2xl flex items-center justify-center p-12">
                                <motion.div 
                                    animate={{ 
                                        y: [0, -15, 0],
                                        rotate: [0, 5, 0]
                                    }}
                                    transition={{ 
                                        duration: 6,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className="relative"
                                >
                                    <Cpu size={180} className="text-primary shadow-neon" />
                                    <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                                </motion.div>
                            </div>
                            
                            {/* Floating UI elements */}
                            <motion.div 
                                animate={{ x: [0, 10, 0], y: [0, -5, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute top-8 right-8 glass-panel p-3 border-neon-purple/30"
                            >
                                <div className="text-[10px] uppercase font-bold text-neon-purple">Performance</div>
                                <div className="text-xl font-bold">9.8/10</div>
                            </motion.div>
                        </div>

                        {/* Decorative Rings */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full -z-0" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full -z-0" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
