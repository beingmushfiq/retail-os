import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client';
import { useCart } from '../context/CartContext';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck, RefreshCcw, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/store/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary" size={60} /></div>;
    if (!product) return <div className="h-screen flex items-center justify-center">Product not found.</div>;

    return (
        <div className="container mx-auto px-6 py-20">
            <Link to="/products" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-12 uppercase font-black tracking-widest text-xs">
                <ArrowLeft size={16} className="mr-2" /> Back to Store
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-panel p-10 flex items-center justify-center"
                >
                    <div className="aspect-square w-full max-w-lg bg-white/5 rounded-3xl flex items-center justify-center relative overflow-hidden group">
                        <ShoppingCart size={200} className="text-primary/20 group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 primary-gradient opacity-10"></div>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-12"
                >
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-primary font-bold uppercase tracking-[0.3em] text-[10px]">
                            <Star size={14} fill="currentColor" />
                            <span>Bestseller Collection</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-display font-black uppercase italic tracking-tighter leading-none">{product.name}</h1>
                        <div className="flex items-center space-x-4">
                            <div className="flex text-accent">
                                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <span className="text-sm text-muted-foreground font-bold">(128 Global Reviews)</span>
                        </div>
                    </div>

                    <div className="flex items-baseline space-x-4">
                        <span className="text-5xl font-black text-primary">${parseFloat(product.selling_price).toFixed(2)}</span>
                        <span className="text-2xl text-muted-foreground line-through opacity-40">${(product.selling_price * 1.4).toFixed(2)}</span>
                    </div>

                    <p className="text-xl text-muted-foreground italic leading-relaxed">
                        Precision-engineered for the modern era. This item represents the peak of our current collection, combining high-performance materials with a timeless aesthetic.
                    </p>

                    <div className="flex items-center space-x-6">
                        <div className="flex items-center bg-glass-panel rounded-2xl border border-white/10 p-2">
                            <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="w-12 h-12 flex items-center justify-center hover:bg-white/10 rounded-xl transition-colors font-bold text-xl">-</button>
                            <span className="w-16 text-center font-display font-black text-xl italic">{quantity}</span>
                            <button onClick={() => setQuantity(q => q+1)} className="w-12 h-12 flex items-center justify-center hover:bg-white/10 rounded-xl transition-colors font-bold text-xl">+</button>
                        </div>
                        <button 
                            onClick={() => addToCart(product, quantity)}
                            className="flex-1 primary-gradient text-white py-5 rounded-2xl font-black uppercase tracking-tighter text-xl shadow-2xl shadow-primary/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4"
                        >
                            <ShoppingCart size={24} /> ADD TO CART
                        </button>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-10 border-t border-white/5">
                        {[
                            { icon: Truck, label: "Fast Shipping" },
                            { icon: ShieldCheck, label: "2YR Warranty" },
                            { icon: RefreshCcw, label: "60D Returns" },
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center space-y-2 opacity-60">
                                <item.icon size={24} className="text-primary" />
                                <span className="text-[10px] uppercase font-black tracking-widest">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProductDetail;
