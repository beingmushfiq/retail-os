import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative pt-44 pb-32 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Text Content */}
                <div className="lg:col-span-5 relative z-10 order-2 lg:order-1">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/40 mb-8">
                            Nouveau Automne 2026
                        </p>
                        
                        <h2 className="text-6xl md:text-8xl font-playfair italic mb-8 -ml-1">
                            L'Éveil de la <br />
                            <span className="relative">
                                Matière
                                <motion.span 
                                    initial={{ width: 0 }}
                                    animate={{ width: '110%' }}
                                    transition={{ duration: 1.5, delay: 0.5 }}
                                    className="absolute -bottom-2 -left-[5%] h-1 bg-accent/40"
                                />
                            </span>
                        </h2>

                        <p className="text-lg text-foreground/60 mb-12 max-w-sm leading-relaxed">
                            Discover a symphony of sustainable textures and architectural silhouettes designed for the modern flâneur.
                        </p>

                        <div className="flex items-center space-x-12">
                            <button className="btn-editorial">
                                Shop Collection
                            </button>
                            <button className="flex items-center space-x-3 group">
                                <span className="text-[10px] font-bold uppercase tracking-widest group-hover:text-accent transition-colors">The Film</span>
                                <div className="w-8 h-px bg-foreground/20 group-hover:w-12 group-hover:bg-accent transition-all duration-500" />
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Hero Image (Asymmetric) */}
                <div className="lg:col-span-7 order-1 lg:order-2 flex justify-end">
                    <div className="relative w-full max-w-[600px]">
                        <motion.div 
                            initial={{ scale: 1.1, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1.5 }}
                            className="aspect-[4/5] bg-secondary relative overflow-hidden group shadow-2xl"
                        >
                            {/* Static Image Placeholder */}
                            <div className="w-full h-full bg-gradient-to-tr from-accent/20 to-secondary/20 mix-blend-multiply dark:mix-blend-overlay opacity-50 absolute inset-0 group-hover:scale-110 transition-transform duration-[3s]" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-4xl font-playfair italic opacity-10 uppercase tracking-widest rotate-90">Editorial V.1</span>
                            </div>
                        </motion.div>

                        {/* Floating Element */}
                        <motion.div 
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-12 -left-12 hidden md:block w-48 h-64 bg-background p-2 shadow-xl border border-foreground/5"
                        >
                            <div className="w-full h-full bg-accent/10 flex items-center justify-center text-foreground/20">
                                <span className="text-[10px] font-bold tracking-widest uppercase rotate-90 whitespace-nowrap">Texture Study 01</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Background Texture/Accents */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/20 -z-10" />
        </section>
    );
};

export default Hero;
