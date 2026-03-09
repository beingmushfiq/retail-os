import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto glass-panel neon-border px-6 py-3 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center space-x-2 group cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-neon group-hover:scale-110 transition-transform">
                        <Cpu size={24} />
                    </div>
                    <span className="font-orbitron font-bold text-xl tracking-tighter hidden sm:block">
                        BLAST <span className="text-primary">ELEC</span>
                    </span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {['Store', 'Custom PCs', 'Components', 'Deals'].map((item) => (
                        <a 
                            key={item} 
                            href="#" 
                            className="text-xs font-bold uppercase tracking-widest text-foreground/70 hover:text-primary transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-4">
                    <button 
                        onClick={() => setIsSearchOpen(!isSearchOpen)}
                        className="p-2 hover:text-primary transition-colors relative"
                    >
                        <Search size={20} />
                    </button>
                    
                    <button 
                        onClick={toggleTheme}
                        className="p-2 hover:text-primary transition-colors relative"
                    >
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>
                    
                    <button className="p-2 hover:text-primary transition-colors relative group">
                        <ShoppingCart size={20} />
                        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-black text-[10px] font-bold flex items-center justify-center shadow-neon group-hover:scale-125 transition-transform">
                            0
                        </span>
                    </button>

                    <div className="h-6 w-px bg-foreground/10 hidden sm:block" />

                    <button className="hidden sm:flex items-center space-x-2 p-2 hover:text-primary transition-colors">
                        <User size={20} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Account</span>
                    </button>

                    <button 
                        className="md:hidden p-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-24 left-6 right-6 glass-panel p-8 md:hidden shadow-2xl z-40"
                    >
                        <div className="flex flex-col space-y-6">
                            {['Store', 'Custom PCs', 'Components', 'Deals'].map((item) => (
                                <a key={item} href="#" className="text-lg font-orbitron font-bold text-foreground/90 hover:text-primary">
                                    {item}
                                </a>
                            ))}
                            <div className="h-px bg-foreground/10 w-full" />
                            <div className="flex items-center space-x-4">
                                <User className="text-primary" />
                                <span className="font-bold">My Account</span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
