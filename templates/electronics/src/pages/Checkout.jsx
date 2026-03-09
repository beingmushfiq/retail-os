import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { ChevronRight, CreditCard, Truck, User, CheckCircle, ArrowLeft } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { createOrder } from '../api/orders';
import Navbar from '../components/Navbar';

const Checkout = () => {
    const { cart, total, subtotal, tax, clearCart } = useCart();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(null);
    
    const [formData, setFormData] = useState({
        first_name: '', last_name: '', email: '', phone: '',
        address: '', city: '', state: '', zip: '',
        card_number: '', card_expiry: '', card_cvc: ''
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

const handleSubmit = async () => {
        setLoading(true);
        try {
            const orderPayload = {
                customer_name: `${formData.first_name} ${formData.last_name}`,
                customer_email: formData.email,
                customer_phone: formData.phone,
                shipping_address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zip}`,
                items: cart.map(item => ({
                    product_id: item.id,
                    quantity: item.quantity,
                    price: item.price
                })),
                total_amount: total,
                payment_method: 'credit_card', // Mock
                branch_id: 1 // Default branch
            };

            const response = await createOrder(orderPayload);
            setOrderSuccess(response.order);
            clearCart();
            setStep(4);
        } catch {
            alert('Order failed. Please check your connection to the backend.');
        } finally {
            setLoading(false);
        }
    };

    if (step === 4 && orderSuccess) {
        return (
            <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 cyber-grid transition-colors duration-500">
                <Motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="glass-panel p-12 text-center max-w-md w-full"
                >
                    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-primary mx-auto mb-8 shadow-neon">
                        <CheckCircle size={48} />
                    </div>
                    <h2 className="font-orbitron text-3xl font-bold mb-4 uppercase tracking-tighter">Order Confirmed</h2>
                    <p className="text-white/60 mb-8 font-medium">Your gear is being prepared. Tracking Reference:</p>
                    <div className="bg-foreground/5 border border-foreground/10 p-4 rounded-xl font-mono text-primary text-lg mb-8">
                        #{orderSuccess.reference || 'BLST-8273'}
                    </div>
                    <button 
                        onClick={() => window.location.href = '/'}
                        className="w-full py-4 bg-primary text-background font-bold rounded-xl shadow-neon hover:scale-105 transition-transform"
                    >
                        Return to Store
                    </button>
                </Motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-foreground py-32 px-6 transition-colors duration-500">
            <Navbar />
            
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Checkout Steps */}
                <div className="lg:col-span-8 space-y-8">
                    {/* Stepper Header */}
                    <div className="flex items-center space-x-4 mb-12 overflow-x-auto pb-4">
                        {[
                            { id: 1, label: 'Identify', icon: <User size={16} /> },
                            { id: 2, label: 'Delivery', icon: <Truck size={16} /> },
                            { id: 3, label: 'Finalize', icon: <CreditCard size={16} /> }
                        ].map((s) => (
                            <div key={s.id} className="flex items-center flex-shrink-0">
                                <div className={`flex items-center space-x-3 px-6 py-3 rounded-full border transition-all ${step >= s.id ? 'border-primary text-primary bg-primary/5' : 'border-foreground/10 text-foreground/30'}`}>
                                    {s.icon}
                                    <span className="text-[10px] font-bold uppercase tracking-widest">{s.label}</span>
                                </div>
                                {s.id < 3 && <ChevronRight className="mx-2 text-foreground/10" size={16} />}
                            </div>
                        ))}
                    </div>

                    <div className="bg-foreground/5 border border-foreground/10 p-12 transition-colors duration-500">
                        <Motion.div
                            key={step}
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="space-y-8"
                        >
                            {step === 1 && (
                                <div className="space-y-8">
                                    <h3 className="text-xl font-bold uppercase tracking-widest font-orbitron">Customer Details</h3>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold font-orbitron">First Name</label>
                                            <input name="first_name" value={formData.first_name} onChange={handleInputChange} className="checkout-input" placeholder="Wade" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold font-orbitron">Last Name</label>
                                            <input name="last_name" value={formData.last_name} onChange={handleInputChange} className="checkout-input" placeholder="Watts" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold font-orbitron">Email Protocol</label>
                                        <input name="email" value={formData.email} onChange={handleInputChange} className="checkout-input" placeholder="wade@theoasis.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold font-orbitron">Neural Frequency (Phone)</label>
                                        <input name="phone" value={formData.phone} onChange={handleInputChange} className="checkout-input" placeholder="+1-GNH-OASIS" />
                                    </div>
                                    <button onClick={nextStep} className="mt-8 w-full py-4 bg-primary text-background font-bold rounded-xl shadow-neon flex items-center justify-center space-x-2">
                                        <span>Proceed to Delivery</span>
                                        <ChevronRight size={18} />
                                    </button>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-8">
                                    <button onClick={prevStep} className="flex items-center text-[10px] font-bold text-foreground/40 uppercase tracking-widest hover:text-foreground">
                                        <ArrowLeft size={12} className="mr-2" /> Back
                                    </button>
                                    <h3 className="text-xl font-bold uppercase tracking-widest font-orbitron">Delivery Coordinates</h3>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold font-orbitron">Physical Address</label>
                                        <input name="address" value={formData.address} onChange={handleInputChange} className="checkout-input" placeholder="Stacks, Sector 7" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold font-orbitron">City</label>
                                            <input name="city" value={formData.city} onChange={handleInputChange} className="checkout-input" placeholder="Columbus" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold font-orbitron">Zip</label>
                                            <input name="zip" value={formData.zip} onChange={handleInputChange} className="checkout-input" placeholder="90210" />
                                        </div>
                                    </div>
                                    <button onClick={nextStep} className="mt-8 w-full py-4 bg-primary text-background font-bold rounded-xl shadow-neon flex items-center justify-center space-x-2">
                                        <span>Proceed to Payment</span>
                                        <ChevronRight size={18} />
                                    </button>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="space-y-8">
                                    <button onClick={prevStep} className="flex items-center text-[10px] font-bold text-foreground/40 uppercase tracking-widest hover:text-foreground">
                                        <ArrowLeft size={12} className="mr-2" /> Back
                                    </button>
                                    <h3 className="text-xl font-bold uppercase tracking-widest font-orbitron">Payment Credits</h3>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold font-orbitron">Credit Card Number</label>
                                        <input name="card_number" value={formData.card_number} onChange={handleInputChange} className="checkout-input" placeholder="XXXX XXXX XXXX XXXX" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold font-orbitron">Exp</label>
                                            <input name="card_expiry" value={formData.card_expiry} onChange={handleInputChange} className="checkout-input" placeholder="MM/YY" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold font-orbitron">CVC</label>
                                            <input name="card_cvc" value={formData.card_cvc} onChange={handleInputChange} className="checkout-input" placeholder="000" />
                                        </div>
                                    </div>
                                    <button 
                                        onClick={handleSubmit} 
                                        disabled={loading}
                                        className="mt-8 w-full py-6 bg-gradient-to-r from-primary to-primary/80 text-background font-black uppercase tracking-tighter rounded-xl shadow-neon scale-active flex items-center justify-center space-x-3"
                                    >
                                        {loading ? (
                                            <div className="w-6 h-6 border-4 border-background border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <>
                                                <span>Authorize & Confirm</span>
                                                <ChevronRight size={20} />
                                            </>
                                        )}
                                    </button>
                                </div>
                            )}
                        </Motion.div>
                    </div>
                </div>

                {/* Summary Panel */}
                <div className="lg:col-span-4">
                    <div className="glass-panel p-8 sticky top-32">
                        <h3 className="text-xl font-bold uppercase tracking-widest font-orbitron mb-8 border-b border-white/10 pb-4">Cargo Summary</h3>
                        
                        <div className="space-y-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar mb-8">
                            {cart.map((item) => (
                                <div key={item.id} className="flex justify-between items-center group">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 bg-foreground/5 rounded-lg flex items-center justify-center text-primary">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold truncate max-w-[120px]">{item.name}</p>
                                            <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <span className="font-mono text-primary text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                            {cart.length === 0 && <p className="text-center text-white/20 italic font-medium py-4">No gear detected</p>}
                        </div>

                        <div className="space-y-3 pt-6 border-t border-foreground/10 text-sm">
                            <div className="flex justify-between text-foreground/50">
                                <span>Subtotal</span>
                                <span>${subtotal}</span>
                            </div>
                            <div className="flex justify-between text-foreground/50">
                                <span>Tax (8%)</span>
                                <span>${tax}</span>
                            </div>
                            <div className="flex justify-between text-primary font-bold text-xl pt-4 border-t border-foreground/5">
                                <span className="font-orbitron tracking-tighter uppercase">Total Order</span>
                                <span>${total}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
