import React, { useState, useEffect } from 'react';
import api from '../api/client';
import ProductCard from '../components/ProductCard';
import { Search, Filter, Loader2, Sparkles, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchStoreData = async () => {
            try {
                const [prodRes, catRes] = await Promise.all([
                    api.get('/store/products'),
                    api.get('/store/categories')
                ]);
                setProducts(prodRes.data.data || prodRes.data);
                setCategories(catRes.data);
            } catch (err) {
                console.error("Store error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchStoreData();
    }, []);

    const filtered = (Array.isArray(products) ? products : []).filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = !selectedCategory || p.category_id === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="container mx-auto px-6 py-20 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4 max-w-2xl">
                    <div className="flex items-center space-x-2 text-primary font-bold uppercase tracking-[0.3em] text-[10px]">
                        <Sparkles size={14} />
                        <span>The Catalog</span>
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-display font-black uppercase italic tracking-tighter leading-none">
                        Our Full <br/>
                        <span className="text-transparent bg-clip-text primary-gradient">Collection.</span>
                    </h1>
                </div>
                
                <div className="flex items-center space-x-4">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-all" size={20} />
                        <input 
                            type="text" 
                            placeholder="SEARCH EVERYTHING..." 
                            className="bg-glass-panel border-white/10 py-4 pl-12 pr-6 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-display font-bold uppercase tracking-widest text-sm min-w-[300px]"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button className="bg-glass-panel p-4 rounded-2xl hover:bg-white/10 transition-colors border border-white/10">
                        <SlidersHorizontal size={24} />
                    </button>
                </div>
            </div>

            {/* Category Filters */}
            <div className="flex items-center space-x-4 overflow-x-auto pb-4 scrollbar-hide">
                <button 
                    onClick={() => setSelectedCategory(null)}
                    className={`px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all border ${!selectedCategory ? 'primary-gradient text-white border-transparent shadow-xl shadow-primary/20' : 'bg-glass-panel border-white/5 text-muted-foreground hover:text-foreground hover:bg-white/10'}`}
                >
                    All Access
                </button>
                {categories.map((cat) => (
                    <button 
                        key={cat.id} 
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all border ${selectedCategory === cat.id ? 'primary-gradient text-white border-transparent shadow-xl shadow-primary/20' : 'bg-glass-panel border-white/5 text-muted-foreground hover:text-foreground hover:bg-white/10'}`}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="h-96 flex flex-col items-center justify-center space-y-4">
                    <Loader2 className="animate-spin text-primary" size={60} />
                    <span className="font-display font-bold text-muted-foreground uppercase tracking-widest animate-pulse">Syncing Inventory...</span>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    <AnimatePresence mode='popLayout'>
                        {filtered.map((prod) => (
                            <ProductCard key={prod.id} product={prod} />
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default Products;
