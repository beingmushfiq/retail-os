import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { CreditCard, Truck, ShieldCheck, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import api from '../api/client';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Checkout = () => {
    const { cart, total, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: '', email: '', address: '', city: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = {
                customer_name: formData.name,
                customer_email: formData.email,
                customer_address: formData.address,
                items: cart.map(item => ({
                    product_id: item.id,
                    quantity: item.quantity,
                    unit_price: item.selling_price
                })),
                payment_method: 'card',
                template_source: 'flagship'
            };
            
            await api.post('/store/orders', payload);
            setOrderSuccess(true);
            clearCart();
        } catch (err) {
            console.error("Order failed", err);
        } finally {
            setLoading(false);
        }
    };

    if (orderSuccess) {
        return (
            <div className="container mx-auto px-6 py-40 text-center space-y-8">
                <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-32 h-32 primary-gradient rounded-full flex items-center justify-center mx-auto text-white shadow-2xl shadow-primary/40"
                >
                    <CheckCircle2 size={64} />
                </motion.div>
                <h1 className="text-6xl font-display font-black italic uppercase tracking-tighter">Order Success.</h1>
                <p className="text-xl text-muted-foreground italic max-w-md mx-auto">Your Platinum order is being prepared by our quantum fulfillment network.</p>
                <Link to="/" className="inline-flex items-center bg-white text-black px-12 py-5 rounded-2xl font-black uppercase tracking-tighter hover:scale-105 active:scale-95 transition-all shadow-xl">
                    Back to Reality <ArrowRight size={20} className="ml-2" />
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-20">
            <h1 className="text-5xl lg:text-7xl font-display font-black uppercase italic tracking-tighter mb-16">Platinum Checkout.</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <motion.form 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-12"
                >
                    <div className="space-y-8">
                        <h3 className="text-3xl font-display font-black italic uppercase tracking-tighter flex items-center">
                            <Truck size={32} className="mr-4 text-primary" /> Delivery Intel
                        </h3>
                        <div className="grid grid-cols-1 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Full Name (Identify Yourself)</label>
                                <input required type="text" className="w-full bg-glass-panel border-white/10 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold italic" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Comm Frequency (Email)</label>
                                <input required type="email" className="w-full bg-glass-panel border-white/10 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold italic" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Physical Destination (Address)</label>
                                <input required type="text" className="w-full bg-glass-panel border-white/10 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold italic" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h3 className="text-3xl font-display font-black italic uppercase tracking-tighter flex items-center">
                            <CreditCard size={32} className="mr-4 text-primary" /> Payment Node
                        </h3>
                        <div className="glass-panel p-8 space-y-4 border-primary/20 bg-primary/5">
                            <p className="text-sm font-bold italic text-white/60">Quantum Card is active. Secure bypass enabled.</p>
                            <div className="flex items-center space-x-4">
                                <ShieldCheck size={20} className="text-primary" />
                                <span className="text-xs uppercase font-black tracking-widest">End-to-end Encrypted</span>
                            </div>
                        </div>
                    </div>

                    <button 
                        disabled={loading}
                        className="w-full primary-gradient text-white py-8 rounded-[2rem] font-black uppercase tracking-tighter text-2xl shadow-2xl shadow-primary/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <>TRANSMIT ORDER <ArrowRight /></>}
                    </button>
                </motion.form>

                <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                >
                    <div className="glass-panel p-10 space-y-10 sticky top-32">
                        <h3 className="text-3xl font-display font-black italic uppercase tracking-tighter">Inventory Sync</h3>
                        <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 scrollbar-hide">
                            {cart.map(item => (
                                <div key={item.id} className="flex justify-between items-center">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center">
                                            <span className="text-xl font-black italic opacity-20">{item.name.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <p className="font-bold italic uppercase tracking-tighter leading-none">{item.name}</p>
                                            <p className="text-xs text-muted-foreground mt-1">x{item.quantity}</p>
                                        </div>
                                    </div>
                                    <p className="font-bold italic">${(item.selling_price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                        <div className="h-px bg-white/10"></div>
                        <div className="flex justify-between text-3xl font-display font-black italic uppercase tracking-tighter">
                            <span>Total</span>
                            <span className="text-primary">${total.toFixed(2)}</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Checkout;
