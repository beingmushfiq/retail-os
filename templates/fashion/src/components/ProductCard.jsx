import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useCart } from '../hooks/useCart';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group cursor-pointer"
        >
            <div className="relative aspect-[3/4] overflow-hidden mb-6 shadow-sm border border-foreground/5 bg-background">
                {/* Image Placeholder */}
                <div className="w-full h-full bg-gradient-to-tr from-secondary/20 to-accent/10 group-hover:scale-110 transition-transform duration-[2s]" />
                <div className="absolute inset-0 flex items-center justify-center opacity-5">
                    <span className="font-playfair italic text-6xl text-foreground">L'Art</span>
                </div>
                
                {/* Overlay Action */}
                <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <button 
                    onClick={() => addToCart(product)}
                    className="absolute bottom-6 right-6 w-12 h-12 bg-background flex items-center justify-center rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-xl border border-foreground/5"
                >
                    <Plus size={20} className="text-foreground" />
                </button>

                {product.new && (
                    <div className="absolute top-6 left-6 text-[8px] font-bold uppercase tracking-[0.3em] bg-accent text-foreground px-3 py-1 rounded-full border border-foreground/5 shadow-sm">
                        New In
                    </div>
                )}
            </div>

            <div className="space-y-1">
                <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-medium uppercase tracking-widest text-foreground">
                        {product.name}
                    </h3>
                    <span className="text-xs text-foreground/40 font-bold">${product.price}</span>
                </div>
                <p className="text-[10px] italic text-foreground/40 font-playfair">
                    {product.material}
                </p>
            </div>
        </motion.div>
    );
};

export default ProductCard;
