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
                payment_method: 'credit_card',
                branch_id: 1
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
            <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 transition-colors duration-500">
                <Motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-background p-16 text-center max-w-xl w-full shadow-2xl border border-foreground/5 transition-colors duration-500"
                >
                    <h2 className="font-playfair italic text-5xl mb-8">Merci.</h2>
                    <p className="text-foreground/60 mb-12 font-medium tracking-wide">Your selection has been reserved. Reservation Reference:</p>
                    <div className="bg-secondary p-6 rounded-sm font-serif italic text-2xl mb-12 border-y border-foreground/10">
                        {orderSuccess.reference || 'REF-8273'}
                    </div>
                    <button 
                        onClick={() => window.location.href = '/'}
                        className="px-12 py-5 bg-primary text-background font-bold uppercase tracking-widest hover:opacity-90 transition-all"
                    >
                        Return to Maison
                    </button>
                </Motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-foreground py-32 px-6 transition-colors duration-500">
            <Navbar />
            
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
                {/* Checkout Steps */}
                <div className="lg:col-span-7">
                    <div className="flex justify-between border-b border-brand-charcoal/10 pb-4 mb-12">
                        {['Identification', 'Delivery', 'Finalization'].map((label, idx) => (
                            <div key={label} className={`text-[10px] items-center space-x-2 font-bold uppercase tracking-[0.3em] flex ${step > idx ? 'text-foreground' : 'text-foreground/30'}`}>
                                <span>0{idx + 1}</span>
                                <span>{label}</span>
                            </div>
                        ))}
                    </div>

                    <Motion.div
                        key={step}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-12"
                    >
                        {step === 1 && (
                            <div className="space-y-8">
                                <h3 className="font-playfair italic text-3xl mb-8">Personal Details</h3>
                                <div className="grid grid-cols-2 gap-10">
                                    <div className="space-y-3">
                                        <label className="fashion-label">First Name</label>
                                        <input name="first_name" value={formData.first_name} onChange={handleInputChange} className="fashion-input" placeholder="Isabelle" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="fashion-label">Last Name</label>
                                        <input name="last_name" value={formData.last_name} onChange={handleInputChange} className="fashion-input" placeholder="Marais" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="fashion-label">Direct Email</label>
                                    <input name="email" value={formData.email} onChange={handleInputChange} className="fashion-input" placeholder="isabelle@marais.eu" />
                                </div>
                                <button onClick={nextStep} className="mt-12 group flex items-center space-x-4 text-xs font-bold uppercase tracking-widest border-b-2 border-primary pb-2 hover:pb-4 transition-all text-primary">
                                    <span>Continue to Shipping</span>
                                    <ChevronRight size={14} className="group-hover:translate-x-2 transition-transform" />
                                </button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-8">
                                <button onClick={prevStep} className="flex items-center text-[10px] font-bold text-brand-charcoal/40 uppercase tracking-widest mb-8">
                                    <ArrowLeft size={12} className="mr-2" /> Back
                                </button>
                                <h3 className="font-playfair italic text-3xl mb-8">Shipping Address</h3>
                                <div className="space-y-3">
                                    <label className="fashion-label">Address Line</label>
                                    <input name="address" value={formData.address} onChange={handleInputChange} className="fashion-input" placeholder="Rue de Rivoli 75" />
                                </div>
                                <div className="grid grid-cols-3 gap-10">
                                    <div className="space-y-3">
                                        <label className="fashion-label">City</label>
                                        <input name="city" value={formData.city} onChange={handleInputChange} className="fashion-input" placeholder="Paris" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="fashion-label">Region</label>
                                        <input name="state" value={formData.state} onChange={handleInputChange} className="fashion-input" placeholder="IDF" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="fashion-label">Postal</label>
                                        <input name="zip" value={formData.zip} onChange={handleInputChange} className="fashion-input" placeholder="75001" />
                                    </div>
                                </div>
                                <button onClick={nextStep} className="mt-12 group flex items-center space-x-4 text-xs font-bold uppercase tracking-widest border-b-2 border-primary pb-2 hover:pb-4 transition-all text-primary">
                                    <span>Move to Payment</span>
                                    <ChevronRight size={14} className="group-hover:translate-x-2 transition-transform" />
                                </button>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-8">
                                <button onClick={prevStep} className="flex items-center text-[10px] font-bold text-brand-charcoal/40 uppercase tracking-widest mb-8">
                                    <ArrowLeft size={12} className="mr-2" /> Back
                                </button>
                                <h3 className="font-playfair italic text-3xl mb-8">Payment Method</h3>
                                <div className="space-y-3">
                                    <label className="fashion-label">Cardholder Credentials</label>
                                    <input name="card_number" value={formData.card_number} onChange={handleInputChange} className="fashion-input" placeholder="0000 0000 0000 0000" />
                                </div>
                                <div className="grid grid-cols-2 gap-10">
                                    <div className="space-y-3">
                                        <label className="fashion-label">Date</label>
                                        <input name="card_expiry" value={formData.card_expiry} onChange={handleInputChange} className="fashion-input" placeholder="MM/YY" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="fashion-label">Security</label>
                                        <input name="card_cvc" value={formData.card_cvc} onChange={handleInputChange} className="fashion-input" placeholder="***" />
                                    </div>
                                </div>
                                <button 
                                    onClick={handleSubmit} 
                                    disabled={loading}
                                    className="mt-16 w-full py-6 bg-primary text-background font-bold uppercase tracking-[0.4em] flex items-center justify-center space-x-4 hover:opacity-90 disabled:bg-primary/50 transition-all shadow-xl"
                                >
                                    {loading ? (
                                        <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <span>Place Order</span>
                                    )}
                                </button>
                            </div>
                        )}
                    </Motion.div>
                </div>

                {/* Editorial Summary */}
                <div className="lg:col-span-5">
                    <div className="bg-background p-12 sticky top-32 shadow-sm border border-foreground/5 transition-colors duration-500">
                        <h4 className="font-playfair italic text-2xl mb-10 border-b border-foreground/10 pb-6">Your Selection</h4>
                        <div className="space-y-8 mb-12 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                            {cart.map((item) => (
                                <div key={item.id} className="flex space-x-6">
                                    <div className="w-20 aspect-[3/4] bg-secondary overflow-hidden flex-shrink-0 border border-foreground/10">
                                        <div className="w-full h-full bg-gradient-to-br from-primary/10 to-foreground/5" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-bold uppercase tracking-widest truncate">{item.name}</p>
                                        <p className="text-[10px] text-foreground/40 mt-1 uppercase tracking-widest">Quantity: {item.quantity}</p>
                                        <p className="text-xs font-bold mt-2">${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-4 pt-10 border-t border-foreground/10 font-bold text-[10px] uppercase tracking-[0.2em]">
                            <div className="flex justify-between text-foreground/40">
                                <span>Subtotal</span>
                                <span>${subtotal}</span>
                            </div>
                            <div className="flex justify-between text-foreground/40">
                                <span>Handling & Tax</span>
                                <span>${tax}</span>
                            </div>
                            <div className="flex justify-between text-foreground text-xl pt-6 italic font-playfair lowercase tracking-tighter">
                                <span className="font-bold uppercase tracking-[0.1em] text-[10px] not-italic">Total Payment</span>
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
