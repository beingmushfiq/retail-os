import React, { useState, useEffect, useCallback } from 'react';
import { ShoppingCart, Search, User, CreditCard, Trash2, Tag, Loader2, Barcode, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../api/client';

const POS = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [cart, setCart] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [scanning, setScanning] = useState(false);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    const fetchInitialData = useCallback(async () => {
        try {
            const [prodRes, catRes] = await Promise.all([
                api.get('/products?per_page=100'),
                api.get('/categories')
            ]);
            setProducts(prodRes.data.data);
            setCategories(catRes.data);
        } catch (err) {
            console.error("Failed to fetch POS data", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchInitialData();
    }, [fetchInitialData]);

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const updateQuantity = (id, delta) => {
        setCart(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const handleBarcodeSearch = async (e) => {
        if (e.key === 'Enter' && search) {
            try {
                const res = await api.get(`/products/barcode?barcode=${search}`);
                if (res.data) {
                    addToCart(res.data);
                    setSearch('');
                }
            } catch (err) {
                console.error("Barcode not found", err);
            }
        }
    };

    const handleCharge = async () => {
        if (cart.length === 0) return;
        setProcessing(true);
        try {
            const payload = {
                branch_id: 1, // Default branch
                customer_id: 1, // Walk-in customer
                items: cart.map(item => ({
                    product_id: item.id,
                    quantity: item.quantity,
                    unit_price: item.selling_price,
                    discount: 0
                })),
                amount_paid: total,
                payment_method: 'cash',
                discount_amount: 0,
                tax_amount: tax
            };
            await api.post('/sales', payload);
            setCart([]);
            alert('Sale completed successfully!');
            fetchInitialData(); // Refresh stock
        } catch (err) {
            alert('Failed to process sale. Check inventory levels.');
        } finally {
            setProcessing(false);
        }
    };

    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = !selectedCategory || p.category_id === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const subtotal = cart.reduce((acc, item) => acc + (item.selling_price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    return (
        <div className="h-full flex flex-col gap-6 lg:flex-row animate-fade-in">
            {/* Products Area */}
            <div className="flex-1 flex flex-col space-y-6 min-w-0">
                <div className="glass-card rounded-3xl p-6 flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1 group w-full">
                        <Search className="absolute left-4 top-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
                        <input 
                            type="text" 
                            placeholder="Scan barcode [Enter] or type product name..." 
                            className="w-full bg-secondary/50 border border-secondary py-3.5 pl-12 pr-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={handleBarcodeSearch}
                        />
                    </div>
                    <button 
                        className={`p-3.5 rounded-2xl border border-glass-border flex items-center justify-center transition-all ${scanning ? 'bg-primary text-white shadow-lg' : 'bg-glass hover:bg-secondary text-foreground'}`}
                        onClick={() => setScanning(!scanning)}
                    >
                        {scanning ? <Loader2 className="animate-spin" size={24} /> : <Barcode size={24} />}
                        <span className="ml-2 font-bold hidden sm:inline">{scanning ? 'Scanning...' : 'Scan'}</span>
                    </button>
                </div>

                <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
                    <button 
                        onClick={() => setSelectedCategory(null)}
                        className={`px-5 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all border ${!selectedCategory ? 'primary-gradient text-white border-transparent shadow-lg shadow-primary/20' : 'bg-glass border-glass-border text-muted-foreground hover:text-foreground hover:bg-secondary'}`}
                    >
                        All Products
                    </button>
                    {categories.map((cat) => (
                        <button 
                            key={cat.id} 
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-5 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all border ${selectedCategory === cat.id ? 'primary-gradient text-white border-transparent shadow-lg shadow-primary/20' : 'bg-glass border-glass-border text-muted-foreground hover:text-foreground hover:bg-secondary'}`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 overflow-y-auto pr-2 scrollbar-hide">
                    {loading ? (
                        <div className="col-span-full h-96 flex items-center justify-center">
                            <Loader2 className="animate-spin text-primary" size={40} />
                        </div>
                    ) : (
                        filteredProducts.map((p) => (
                            <motion.button 
                                key={p.id}
                                whileHover={{ y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => addToCart(p)}
                                className="glass-card rounded-3xl p-4 text-left group transition-all hover:ring-2 hover:ring-primary/20"
                            >
                                <div className="aspect-square bg-primary/5 rounded-2xl mb-4 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <Tag size={40} />
                                </div>
                                <div className="font-bold text-sm line-clamp-1">{p.name}</div>
                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-primary font-bold">${parseFloat(p.selling_price).toFixed(2)}</span>
                                    <span className={`text-[10px] font-bold ${p.stock_quantity < 10 ? 'text-red-500' : 'text-muted-foreground'}`}>
                                        {p.stock_quantity} in stock
                                    </span>
                                </div>
                            </motion.button>
                        ))
                    )}
                </div>
            </div>

            {/* Cart Sidebar */}
            <div className="w-full lg:w-96 flex flex-col h-[600px] lg:h-auto">
                <div className="glass-card flex-1 rounded-3xl flex flex-col overflow-hidden shadow-2xl">
                    <div className="p-6 border-b border-secondary flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <ShoppingCart size={20} className="text-primary" />
                            <h2 className="text-lg font-bold">Current Order</h2>
                        </div>
                        <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-lg">
                            {cart.length} Items
                        </span>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
                        {cart.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                                <div className="p-4 bg-secondary rounded-full">
                                    <ShoppingCart size={32} />
                                </div>
                                <p className="text-sm font-medium">Your cart is empty.<br/>Select products or scan barcode.</p>
                            </div>
                        ) : (
                            cart.map((item) => (
                                <div key={item.id} className="flex items-center space-x-3 group">
                                    <div className="w-12 h-12 bg-secondary rounded-xl flex-shrink-0 flex items-center justify-center text-primary">
                                        <Tag size={20} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-xs font-bold line-clamp-1">{item.name}</div>
                                        <div className="text-[10px] text-muted-foreground font-bold">${parseFloat(item.selling_price).toFixed(2)}</div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-secondary rounded-md"><Minus size={12} /></button>
                                        <span className="text-sm font-bold min-w-[20px] text-center">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-secondary rounded-md"><Plus size={12} /></button>
                                    </div>
                                    <div className="text-xs font-bold w-16 text-right">${(item.selling_price * item.quantity).toFixed(2)}</div>
                                    <button onClick={() => removeFromCart(item.id)} className="p-1 text-red-500 hover:bg-red-500/10 rounded-lg transition-all">
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="p-6 bg-glass/50 space-y-3">
                        <div className="flex justify-between text-sm text-muted-foreground font-medium">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-muted-foreground font-medium">
                            <span>Tax (5.0%)</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold pt-2 border-t border-secondary">
                            <span>Total</span>
                            <span className="text-primary">${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="p-6 space-y-3 bg-glass border-t border-glass-border">
                        <button className="w-full flex items-center justify-center space-x-2 border-2 border-primary/20 bg-primary/5 p-3.5 rounded-2xl font-bold text-primary hover:bg-primary/10 transition-all">
                            <User size={18} />
                            <span>Select Customer (Walk-in)</span>
                        </button>
                        <button 
                            onClick={handleCharge}
                            disabled={processing || cart.length === 0}
                            className="w-full primary-gradient text-white p-4 rounded-2xl font-bold font-orbitron tracking-tighter shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:scale-100"
                        >
                            {processing ? <Loader2 className="animate-spin" size={20} /> : <CreditCard size={20} />}
                            <span>CHARGE ${total.toFixed(2)}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default POS;
