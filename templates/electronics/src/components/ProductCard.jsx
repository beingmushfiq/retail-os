import React from 'react';
import { ShoppingCart, Eye, Star, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <motion.div 
            whileHover={{ y: -10 }}
            className="group relative"
        >
            {/* Background Glow */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-primary/50 opacity-0 group-hover:opacity-20 blur transition duration-500" />
            
            <div className="relative glass-panel overflow-hidden p-4 h-full flex flex-col">
                {/* Product Image Placeholder */}
                <div className="aspect-square rounded-2xl bg-secondary flex items-center justify-center p-8 mb-4 relative overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-tr from-primary/5 to-primary/10 opacity-50 absolute inset-0 group-hover:scale-110 transition-transform duration-700" />
                    <motion.div 
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="relative z-10 text-primary drop-shadow-[0_0_10px_rgba(8,241,241,0.3)]"
                    >
                        {product.icon}
                    </motion.div>
                    
                    {/* Hover Actions */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm z-20">
                        <div className="flex space-x-2 translate-y-4 group-hover:translate-y-0 transition-transform">
                            <button className="p-3 bg-secondary text-foreground rounded-xl hover:bg-primary hover:text-black transition-colors">
                                <Eye size={20} />
                            </button>
                            <button 
                                onClick={() => addToCart(product)}
                                className="p-3 bg-primary text-black rounded-xl hover:scale-110 transition-transform shadow-neon"
                            >
                                <Plus size={20} />
                            </button>
                        </div>
                    </div>

                    {product.tag && (
                        <div className="absolute top-4 left-4 bg-primary text-black text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter shadow-neon">
                            {product.tag}
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">{product.category}</span>
                        <div className="flex items-center text-xs text-yellow-400">
                            <Star size={12} fill="currentColor" />
                            <span className="ml-1 text-foreground/60 font-medium">{product.rating}</span>
                        </div>
                    </div>
                    
                    <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                        {product.name}
                    </h3>
                    
                    <p className="text-xs text-foreground/40 line-clamp-2">
                        {product.description}
                    </p>
                </div>

                <div className="mt-6 flex items-center justify-between">
                    <div>
                        <span className="text-[10px] text-foreground/40 block font-bold uppercase tracking-widest">Pricing</span>
                        <span className="text-xl font-orbitron font-extrabold text-primary tracking-tight">
                            ${product.price}
                        </span>
                    </div>
                    
                    <button 
                        onClick={() => addToCart(product)}
                        className="w-10 h-10 rounded-xl bg-glass border border-glass-border flex items-center justify-center hover:bg-primary hover:text-black transition-all group-hover:neon-border"
                    >
                        <ShoppingCart size={18} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
