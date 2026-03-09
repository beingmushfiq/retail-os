import React, { useState, useEffect, useCallback } from 'react';
import api from '../../api/client';
import { 
    History, 
    Search, 
    ArrowUpRight, 
    ArrowDownLeft, 
    AlertTriangle,
    Filter,
    ArrowUpDown,
    Package,
    Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Inventory = () => {
    const [inventory, setInventory] = useState([]);
    const [movements, setMovements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [tab, setTab] = useState('current'); 

    const fetchInventory = useCallback(async () => {
        try {
            const res = await api.get('/inventory');
            setInventory(res.data.data || []);
        } catch (err) {
            console.error("Error fetching inventory", err);
        }
    }, []);

    const fetchMovements = useCallback(async () => {
        try {
            const res = await api.get('/inventory/movements');
            setMovements(res.data.data || []);
        } catch (err) {
            console.error("Error fetching movements", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchInventory();
        fetchMovements();
    }, [fetchInventory, fetchMovements]);

    const lowStockItems = inventory.filter(p => p.stock_quantity <= p.min_stock_alert);

    const filteredInventory = inventory.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) || 
        p.sku.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
                    <p className="text-muted-foreground mt-1">Monitor stock levels and historical movements.</p>
                </div>
                <div className="flex items-center space-x-2 bg-white/50 dark:bg-black/20 p-1.5 rounded-2xl border border-secondary shadow-sm">
                    <button 
                        onClick={() => setTab('current')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'current' ? 'primary-gradient text-white shadow-lg' : 'hover:bg-secondary text-muted-foreground'}`}
                    >
                        Stock Levels
                    </button>
                    <button 
                        onClick={() => setTab('movements')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'movements' ? 'primary-gradient text-white shadow-lg' : 'hover:bg-secondary text-muted-foreground'}`}
                    >
                        Movements
                    </button>
                </div>
            </div>

            {lowStockItems.length > 0 && (
                <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-500/10 border border-red-500/20 rounded-3xl flex items-center space-x-3 text-red-500"
                >
                    <AlertTriangle size={20} />
                    <span className="text-sm font-bold">{lowStockItems.length} items are running low on stock. Consider restocking soon.</span>
                </motion.div>
            )}

            <AnimatePresence mode="wait">
                {tab === 'current' ? (
                    <motion.div 
                        key="current"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-6"
                    >
                        <div className="glass-card rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center">
                            <div className="relative flex-1 group">
                                <Search className="absolute left-3 top-3 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
                                <input 
                                    type="text" 
                                    placeholder="Search inventory by name, code..." 
                                    className="w-full bg-secondary/50 border border-secondary p-2.5 pl-10 rounded-xl outline-none focus:ring-2 focus:ring-primary/10 transition-all font-medium"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="glass-card rounded-3xl overflow-hidden">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-secondary">
                                        <th className="px-6 py-5">Product</th>
                                        <th className="px-6 py-5">SKU / Code</th>
                                        <th className="px-6 py-5">Current Stock</th>
                                        <th className="px-6 py-5">Restock Level</th>
                                        <th className="px-6 py-5 text-center">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-secondary">
                                    {!loading ? filteredInventory.map((product) => (
                                        <tr key={product.id} className="group hover:bg-secondary/30 transition-colors">
                                            <td className="px-6 py-5 font-bold text-sm tracking-tight">{product.name}</td>
                                            <td className="px-6 py-5 text-sm font-medium text-muted-foreground font-mono">{product.sku}</td>
                                            <td className="px-6 py-5">
                                                <span className={`text-sm font-bold px-2 py-1 rounded-lg ${product.stock_quantity <= product.min_stock_alert ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                                                    {product.stock_quantity}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-sm font-medium text-muted-foreground">{product.min_stock_alert}</td>
                                            <td className="px-6 py-5 text-center">
                                                {product.stock_quantity <= product.min_stock_alert ? (
                                                    <span className="text-[10px] font-bold uppercase text-red-500 px-2 py-1 border border-red-500/20 rounded-full">Alert</span>
                                                ) : (
                                                    <span className="text-[10px] font-bold uppercase text-green-500 px-2 py-1 border border-green-500/20 rounded-full">Healthy</span>
                                                )}
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan="5" className="py-20 text-center opacity-50"><Loader2 className="animate-spin inline mr-2" /> Loading...</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div 
                        key="movements"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="glass-card rounded-3xl overflow-hidden"
                    >
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-secondary">
                                    <th className="px-6 py-5">Date</th>
                                    <th className="px-6 py-5">Product</th>
                                    <th className="px-6 py-5">Type</th>
                                    <th className="px-6 py-5">Qty</th>
                                    <th className="px-6 py-5">Balance</th>
                                    <th className="px-6 py-5">Reference</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-secondary">
                                {movements.length > 0 ? movements.map((m) => (
                                    <tr key={m.id} className="group hover:bg-secondary/30 transition-colors">
                                        <td className="px-6 py-5 text-xs font-medium text-muted-foreground">
                                            {new Date(m.created_at).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-5 font-bold text-sm">{m.product?.name || 'Unknown'}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center">
                                                {m.type === 'in' || m.type === 'purchase' || m.type === 'return' ? (
                                                    <ArrowDownLeft className="text-green-500 mr-2" size={14} />
                                                ) : (
                                                    <ArrowUpRight className="text-red-500 mr-2" size={14} />
                                                )}
                                                <span className="text-xs font-bold uppercase tracking-tight">{m.type}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-sm font-bold">
                                            {m.quantity > 0 ? `+${m.quantity}` : m.quantity}
                                        </td>
                                        <td className="px-6 py-5 text-sm font-medium">{m.quantity_after}</td>
                                        <td className="px-6 py-5 text-xs text-muted-foreground font-mono">{m.reference || '---'}</td>
                                    </tr>
                                )) : (
                                    <tr><td colSpan="6" className="py-20 text-center opacity-50"><Package size={40} className="mx-auto mb-2" /> No movements recorded yet.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Inventory;
