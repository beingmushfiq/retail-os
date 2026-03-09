import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, total } = useCart();

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-6 py-40 text-center space-y-8">
                <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                    <ShoppingBag size={64} />
                </div>
                <h1 className="text-6xl font-display font-black italic uppercase tracking-tighter">Your Bag is Empty.</h1>
                <p className="text-xl text-muted-foreground italic max-w-md mx-auto">Fill it with the future. Our collection is waiting for you.</p>
                <Link to="/products" className="inline-flex items-center primary-gradient text-white px-12 py-5 rounded-2xl font-black uppercase tracking-tighter shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all">
                    Start Shopping <ArrowRight size={20} className="ml-2" />
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-20">
            <h1 className="text-5xl lg:text-7xl font-display font-black uppercase italic tracking-tighter mb-16">Platinum Bag.</h1>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-16">
                <div className="xl:col-span-2 space-y-8">
                    <AnimatePresence mode='popLayout'>
                        {cart.map((item) => (
                            <motion.div 
                                key={item.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="glass-panel p-8 flex items-center gap-8 relative group"
                            >
                                <div className="w-32 h-32 bg-white/5 rounded-2xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                                     <ShoppingBag size={48} className="text-primary/20" />
                                     <div className="absolute inset-0 primary-gradient opacity-10"></div>
                                </div>
                                
                                <div className="flex-1 space-y-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">{item.category?.name || 'Item'}</span>
                                            <h3 className="text-2xl font-display font-black italic uppercase tracking-tighter">{item.name}</h3>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} className="p-2 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all">
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                    
                                    <div className="flex items-center justify-between pt-4">
                                        <div className="flex items-center bg-background/50 rounded-xl p-1 border border-white/5">
                                            <button onClick={() => updateQuantity(item.id, -1)} className="p-2 hover:bg-white/10 rounded-lg transition-colors"><Minus size={16} /></button>
                                            <span className="w-12 text-center font-display font-bold italic">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, 1)} className="p-2 hover:bg-white/10 rounded-lg transition-colors"><Plus size={16} /></button>
                                        </div>
                                        <span className="text-xl font-bold italic">${(item.selling_price * item.quantity).toFixed(2)}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div className="space-y-8">
                    <div className="glass-panel p-10 space-y-8 sticky top-32">
                        <h3 className="text-3xl font-display font-black italic uppercase tracking-tighter">Summary</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between text-muted-foreground font-bold uppercase tracking-widest text-xs italic">
                                <span>Subtotal</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground font-bold uppercase tracking-widest text-xs italic">
                                <span>Priority Shipping</span>
                                <span className="text-primary">FREE</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground font-bold uppercase tracking-widest text-xs italic">
                                <span>Hyper-Tax (0%)</span>
                                <span>$0.00</span>
                            </div>
                            <div className="h-px bg-white/10 my-6"></div>
                            <div className="flex justify-between text-2xl font-display font-black italic uppercase tracking-tighter">
                                <span>Total</span>
                                <span className="text-primary">${total.toFixed(2)}</span>
                            </div>
                        </div>
                        <Link to="/checkout" className="w-full primary-gradient text-white py-6 rounded-2xl font-black uppercase tracking-tighter text-xl shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4">
                            CHECKOUT <ArrowRight size={24} />
                        </Link>
                        <Link to="/products" className="w-full flex items-center justify-center text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-all">
                             <ArrowLeft size={16} className="mr-2" /> Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
