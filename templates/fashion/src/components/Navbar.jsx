import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, User, Sun, Moon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { itemCount } = useCart();
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'bg-background/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Mobile Menu Toggle */}
                <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    <Menu size={24} />
                </button>

                {/* Left Links */}
                <div className="hidden md:flex items-center space-x-10">
                    {['Collection', 'Editorial', 'Maison'].map((item) => (
                        <a key={item} href="#" className="nav-link">
                            {item}
                        </a>
                    ))}
                </div>

                {/* Logo */}
                <div className="absolute left-1/2 -translate-x-1/2 text-center">
                    <h1 className="text-3xl font-playfair font-bold tracking-[0.3em] text-foreground">
                        MARAIS
                    </h1>
                    <p className="text-[8px] uppercase tracking-[0.4em] text-foreground/40 -mt-1 font-bold">Paris</p>
                </div>

                {/* Right Actions */}
                <div className="flex items-center space-x-6">
                    <button 
                        onClick={toggleTheme}
                        className="p-2 hover:text-accent transition-colors"
                    >
                        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                    </button>
                    <button className="hidden sm:block hover:text-accent transition-colors">
                        <Search size={20} />
                    </button>
                    <button className="hidden sm:block hover:text-accent transition-colors">
                        <User size={20} />
                    </button>
                    <button className="relative group">
                        <ShoppingBag size={20} className="group-hover:text-accent transition-colors" />
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-primary text-background text-[8px] flex items-center justify-center rounded-full font-bold">
                                {itemCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        className="fixed inset-0 bg-background z-50 p-8 flex flex-col"
                    >
                        <button className="self-end mb-12" onClick={() => setIsOpen(false)}>
                            <X size={32} />
                        </button>
                        <div className="flex flex-col space-y-8">
                            {['Collection', 'Editorial', 'Maison', 'Shop All', 'Archive'].map((item) => (
                                <a key={item} href="#" className="text-4xl font-playfair italic">
                                    {item}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
