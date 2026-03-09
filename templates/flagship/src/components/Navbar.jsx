import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Search, Menu, Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/5">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-2 group">
                    <div className="w-10 h-10 primary-gradient rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
                        <Sparkles size={24} />
                    </div>
                    <span className="text-2xl font-display font-black tracking-tighter uppercase italic">
                        PLATINUM<span className="text-primary">OS</span>
                    </span>
                </Link>

                <nav className="hidden lg:flex items-center space-x-8">
                    {['Store', 'Collections', 'About', 'Contact'].map((item) => (
                        <NavLink 
                            key={item}
                            to={`/${item.toLowerCase()}`}
                            className={({ isActive }) => `text-sm font-bold uppercase tracking-widest transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            {item}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex items-center space-x-4">
                    <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <Search size={20} />
                    </button>
                    <button onClick={toggleTheme} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>
                    <Link to="/cart" className="relative p-2 hover:bg-white/10 rounded-full transition-colors group">
                        <ShoppingCart size={20} />
                        <span className="absolute -top-1 -right-1 w-5 h-5 primary-gradient rounded-full text-[10px] flex items-center justify-center font-bold text-white shadow-md group-hover:scale-110 transition-transform">
                            0
                        </span>
                    </Link>
                    <button className="lg:hidden p-2 hover:bg-white/10 rounded-full transition-colors">
                        <Menu size={24} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
