import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { ChevronRight, CreditCard, Truck, User, CheckCircle, ArrowLeft, ArrowRight, Zap } from 'lucide-react';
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
                payment_method: 'credit_card',
                branch_id: 1
            };

            const response = await createOrder(orderPayload);
            setOrderSuccess(response.order);
            clearCart();
            setStep(4);
        } catch {
            alert('Order failed. Link to service interrupted.');
        } finally {
            setLoading(false);
        }
    };

    if (step === 4 && orderSuccess) {
        return (
            <div className="min-h-screen bg-background text-foreground flex flex-col p-12 justify-center transition-colors duration-500">
                <Motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="max-w-4xl mx-auto w-full border-l-8 border-primary pl-12"
                >
                    <div className="flex items-center space-x-4 mb-12">
                        <CheckCircle size={64} strokeWidth={3} />
                        <h2 className="text-8xl font-black uppercase tracking-tighter italic">DONE.</h2>
                    </div>
                    <p className="text-3xl font-bold mb-12 max-w-2xl uppercase tracking-tighter">Your inventory update is confirmed. Order ID logged as:</p>
                    <div className="text-6xl font-black italic bg-primary text-background px-8 py-4 inline-block mb-20 tracking-tighter">
                        #{orderSuccess.reference || 'MIN-8273'}
                    </div>
                    <div>
                        <button 
                            onClick={() => window.location.href = '/'}
                            className="btn-minimal group"
                        >
                            Return to Base
                            <ArrowRight size={20} className="ml-4 group-hover:translate-x-2 transition-transform" />
                        </button>
                    </div>
                </Motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-foreground pt-32 pb-20 px-6 transition-colors duration-500">
            <Navbar />
            
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
                {/* Minimal Form */}
                <div className="order-2 lg:order-1 border-t-8 border-primary pt-12">
                     <div className="flex items-center justify-between mb-16">
                        <h3 className="text-5xl font-black uppercase tracking-tighter italic">Phase 0{step}.</h3>
                        <div className="text-xs font-black uppercase tracking-widest text-foreground/20">
                            {['Logistics', 'Vector', 'Authorize'][step-1]}
                        </div>
                     </div>

                     <Motion.div
                        key={step}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-12"
                     >
                        {step === 1 && (
                            <>
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <label className="text-xs font-black uppercase tracking-widest border-l-4 border-primary pl-4">First Name</label>
                                        <input name="first_name" value={formData.first_name} onChange={handleInputChange} className="minimal-checkout-input" placeholder="Isabelle" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-xs font-black uppercase tracking-widest border-l-4 border-primary pl-4">Last Name</label>
                                        <input name="last_name" value={formData.last_name} onChange={handleInputChange} className="minimal-checkout-input" placeholder="Marais" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-xs font-black uppercase tracking-widest border-l-4 border-primary pl-4">Email Protocol</label>
                                    <input name="email" value={formData.email} onChange={handleInputChange} className="minimal-checkout-input" placeholder="isabelle@marais.eu" />
                                </div>
                                <button onClick={nextStep} className="w-full py-8 bg-primary text-background text-2xl font-black uppercase italic tracking-tighter flex items-center justify-center group hover:opacity-90 transition-all">
                                    <span>Define Vector</span>
                                    <ArrowRight className="ml-6 group-hover:translate-x-4 transition-transform" />
                                </button>
                            </>
                        )}

                        {step === 2 && (
                            <>
                                <button onClick={prevStep} className="flex items-center text-[10px] font-black uppercase tracking-widest text-brand-black/40 hover:text-brand-black transition-colors">
                                    <ArrowLeft size={16} className="mr-4" /> Go Back
                                </button>
                                <div className="space-y-4">
                                    <label className="text-xs font-black uppercase tracking-widest border-l-4 border-primary pl-4">Shipping Address</label>
                                    <input name="address" value={formData.address} onChange={handleInputChange} className="minimal-checkout-input" placeholder="Station Zero-Alpha" />
                                </div>
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <label className="text-xs font-black uppercase tracking-widest border-l-4 border-primary pl-4">City</label>
                                        <input name="city" value={formData.city} onChange={handleInputChange} className="minimal-checkout-input" placeholder="Cyberia" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-xs font-black uppercase tracking-widest border-l-4 border-primary pl-4">Zip Code</label>
                                        <input name="zip" value={formData.zip} onChange={handleInputChange} className="minimal-checkout-input" placeholder="000101" />
                                    </div>
                                </div>
                                <button onClick={nextStep} className="w-full py-8 bg-primary text-background text-2xl font-black uppercase italic tracking-tighter flex items-center justify-center group hover:opacity-90 transition-all">
                                    <span>Prepare Payment</span>
                                    <ArrowRight className="ml-6 group-hover:translate-x-4 transition-transform" />
                                </button>
                            </>
                        )}

                        {step === 3 && (
                            <>
                                <button onClick={prevStep} className="flex items-center text-[10px] font-black uppercase tracking-widest text-brand-black/40 hover:text-brand-black transition-colors">
                                    <ArrowLeft size={16} className="mr-4" /> Go Back
                                </button>
                                <div className="space-y-4">
                                    <label className="text-xs font-black uppercase tracking-widest border-l-4 border-primary pl-4">Credit Token ID</label>
                                    <input name="card_number" value={formData.card_number} onChange={handleInputChange} className="minimal-checkout-input" placeholder="0000 0000 0000 0000" />
                                </div>
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <label className="text-xs font-black uppercase tracking-widest border-l-4 border-primary pl-4">Exp</label>
                                        <input name="card_expiry" value={formData.card_expiry} onChange={handleInputChange} className="minimal-checkout-input" placeholder="MM/YY" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-xs font-black uppercase tracking-widest border-l-4 border-primary pl-4">CVV</label>
                                        <input name="card_cvc" value={formData.card_cvc} onChange={handleInputChange} className="minimal-checkout-input" placeholder="000" />
                                    </div>
                                </div>
                                <button 
                                    onClick={handleSubmit} 
                                    disabled={loading}
                                    className="w-full py-10 bg-primary text-background text-4xl font-black uppercase italic tracking-tighter flex items-center justify-center space-x-6 hover:opacity-90 active:scale-95 transition-all shadow-2xl"
                                >
                                    {loading ? (
                                        <div className="w-10 h-10 border-8 border-background border-t-transparent animate-spin" />
                                    ) : (
                                        <>
                                            <span>Authorize</span>
                                            <Zap size={32} fill="currentColor" />
                                        </>
                                    )}
                                </button>
                            </>
                        )}
                    </Motion.div>
                </div>

                {/* Minimal Summary */}
                <div className="order-1 lg:order-2 bg-secondary border-4 border-primary p-12 transition-colors duration-500">
                    <h4 className="text-4xl font-black uppercase tracking-tighter italic mb-12 border-b-4 border-primary pb-6">Logistics.</h4>
                    <div className="space-y-12 mb-16 max-h-[500px] overflow-y-auto pr-8 custom-scrollbar-minimal">
                        {cart.map((item) => (
                            <div key={item.id} className="flex justify-between items-start border-l-4 border-primary pl-6 py-2">
                                <div>
                                    <p className="text-xl font-black uppercase tracking-tight leading-none text-foreground">{item.name}</p>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40 mt-2">Qty: {item.quantity}</p>
                                </div>
                                <span className="text-2xl font-black italic tracking-tighter">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-6 pt-12 border-t-4 border-primary">
                        <div className="flex justify-between text-xs font-black uppercase tracking-widest text-foreground/40">
                            <span>Base Capital</span>
                            <span>${subtotal}</span>
                        </div>
                        <div className="flex justify-between text-xs font-black uppercase tracking-widest text-foreground/40">
                            <span>Regulatory Tax</span>
                            <span>${tax}</span>
                        </div>
                        <div className="flex justify-between text-5xl font-black italic tracking-tighter pt-8 border-t-2 border-foreground/10">
                            <span className="uppercase text-sm not-italic font-black flex items-center tracking-widest">Total <ArrowRight size={14} className="ml-2" /></span>
                            <span>${total}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
