import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative"
        >
            <div className="glass-panel p-4 h-full flex flex-col transition-all duration-500 group-hover:bg-white/10 group-hover:ring-2 group-hover:ring-primary/20">
                {/* Image Placeholder */}
                <div className="aspect-[4/5] bg-white/5 rounded-2xl overflow-hidden relative mb-6">
                    <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
                        <ShoppingCart size={80} className="text-primary" />
                    </div>
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {product.stock_quantity < 10 && (
                            <span className="bg-red-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">Low Stock</span>
                        )}
                        <span className="bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">New Arrival</span>
                    </div>

                    {/* Quick Actions */}
                    <div className="absolute inset-0 bg-background/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                        <Link to={`/product/${product.id}`} className="bg-white text-black p-4 rounded-2xl hover:scale-110 active:scale-95 transition-all">
                            <Eye size={24} />
                        </Link>
                        <button className="primary-gradient text-white p-4 rounded-2xl hover:scale-110 active:scale-95 transition-all shadow-xl shadow-primary/40">
                            <ShoppingCart size={24} />
                        </button>
                    </div>
                </div>

                <div className="flex-1 flex flex-col space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">{product.category?.name || 'Collection'}</span>
                        <div className="flex items-center text-accent">
                            <Star size={12} fill="currentColor" />
                            <span className="text-[10px] font-bold ml-1">4.9</span>
                        </div>
                    </div>
                    <Link to={`/product/${product.id}`} className="text-xl font-display font-black uppercase tracking-tighter italic group-hover:text-primary transition-colors line-clamp-1">{product.name}</Link>
                    <div className="flex items-baseline space-x-2 mt-auto">
                        <span className="text-2xl font-bold">${parseFloat(product.selling_price).toFixed(2)}</span>
                        <span className="text-sm text-muted-foreground line-through opacity-50">${(product.selling_price * 1.4).toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
