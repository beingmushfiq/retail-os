import React from 'react';
import { motion } from 'framer-motion';
import { Plus, ArrowUpRight } from 'lucide-react';
import { useCart } from '../hooks/useCart';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <motion.div 
            whileHover={{ y: -5 }}
            className="group block"
        >
            <div className="relative aspect-square bg-secondary border-4 border-primary overflow-hidden mb-6 transition-colors duration-500">
                {/* Image Placeholder */}
                <div className="w-full h-full bg-gradient-to-tr from-foreground/5 to-transparent flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500">
                    <div className="text-9xl font-black opacity-5 select-none text-foreground">{product.id}</div>
                </div>

                {/* Instant Buy CTA */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button 
                        onClick={() => addToCart(product)}
                        className="w-full py-4 bg-primary text-background text-xs font-black uppercase tracking-widest flex items-center justify-center space-x-2 hover:opacity-90 active:scale-95 transition-all shadow-2xl"
                    >
                        <Plus size={16} />
                        <span>Instant Add</span>
                    </button>
                </div>

                {product.new && (
                    <div className="absolute top-4 left-4 bg-primary text-background text-[10px] font-black uppercase tracking-widest px-3 py-1 ring-1 ring-foreground/10">
                        New Stock
                    </div>
                )}
            </div>

            <div className="flex justify-between items-start">
                <div className="max-w-[70%]">
                    <h3 className="font-extrabold text-xl leading-none uppercase tracking-tighter group-hover:underline text-foreground">
                        {product.name}
                    </h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40 mt-2">
                        {product.category}
                    </p>
                </div>
                <div className="text-right">
                    <span className="block font-black text-2xl tracking-tighter italic text-foreground">
                        ${product.price}
                    </span>
                    <div className="flex items-center justify-end text-[10px] font-black uppercase tracking-widest text-foreground/40 mt-1">
                        Limited <ArrowUpRight size={10} className="ml-1" />
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
