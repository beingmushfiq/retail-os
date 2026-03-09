import React from 'react';
import { ShoppingCart, Search, Menu, Bolt, Sun, Moon } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { itemCount } = useCart();
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b-4 border-foreground px-6 py-4 transition-colors duration-500">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center space-x-2 group cursor-pointer">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center text-background transition-transform group-hover:rotate-90">
                        <Bolt size={24} fill="currentColor" />
                    </div>
                    <span className="font-extrabold text-2xl tracking-tighter">
                        BLAST <span className="underline decoration-4">MIN</span>
                    </span>
                </div>

                {/* Nav Links */}
                <div className="hidden lg:flex items-center space-x-12">
                    {['Shop All', 'New Arrivals', 'Best Sellers', 'About'].map((item) => (
                        <a key={item} href="#" className="nav-link-minimal">
                            {item}
                        </a>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-6">
                    <button 
                        onClick={toggleTheme}
                        className="p-1 hover:opacity-50 transition-opacity"
                    >
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>
                    <button className="hover:line-through text-xs font-black uppercase tracking-tighter hidden sm:block">
                        Search
                    </button>
                    <button className="flex items-center space-x-2 group">
                        <span className="text-xs font-black uppercase tracking-tighter group-hover:line-through">Cart</span>
                        <div className="w-8 h-8 bg-primary text-background flex items-center justify-center font-bold text-xs ring-4 ring-background group-hover:scale-110 transition-all">
                            {itemCount}
                        </div>
                    </button>
                    <button className="lg:hidden p-1 bg-primary text-background">
                        <Menu size={20} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
