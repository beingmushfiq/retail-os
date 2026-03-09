import React, { useState, useEffect, useCallback } from 'react';
import api from '../../api/client';
import { 
    Receipt, 
    Search, 
    Plus, 
    Calendar,
    ArrowUpRight,
    TrendingUp,
    Filter,
    MoreHorizontal,
    Edit,
    Trash2,
    Loader2,
    CheckCircle2,
    Clock
} from 'lucide-react';
import { motion } from 'framer-motion';

const PurchaseList = () => {
    const [purchases, setPurchases] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPurchases = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get('/purchases');
            setPurchases(res.data.data || []);
        } catch (err) {
            console.error("Error fetching purchases", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchPurchases();
    }, [fetchPurchases]);

    const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Stock Purchases</h1>
                    <p className="text-muted-foreground mt-1">Track incoming stock and supplier invoices.</p>
                </div>
                <button className="primary-gradient text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center shadow-lg shadow-primary/20 transition-all active:scale-95 group">
                    <Plus size={20} className="mr-2 group-hover:scale-110 transition-transform" />
                    New Purchase Order
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card rounded-3xl p-6 border-b-4 border-primary">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Monthly Spending</p>
                    <h2 className="text-2xl font-bold mt-2">$12,450.00</h2>
                </div>
                <div className="glass-card rounded-3xl p-6 border-b-4 border-orange-400">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Pending Orders</p>
                    <h2 className="text-2xl font-bold mt-2">5</h2>
                </div>
                <div className="glass-card rounded-3xl p-6 border-b-4 border-green-500">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Received Today</p>
                    <h2 className="text-2xl font-bold mt-2">3</h2>
                </div>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-secondary">
                            <th className="px-6 py-5">Reference</th>
                            <th className="px-6 py-5">Supplier</th>
                            <th className="px-6 py-5">Date</th>
                            <th className="px-6 py-5">Status</th>
                            <th className="px-6 py-5 text-right">Amount</th>
                            <th className="px-6 py-5 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary">
                        {loading ? (
                            <tr><td colSpan="6" className="py-20 text-center"><Loader2 className="animate-spin inline" size={40} /></td></tr>
                        ) : purchases.length > 0 ? purchases.map((purchase) => (
                            <tr key={purchase.id} className="group hover:bg-secondary/30 transition-colors">
                                <td className="px-6 py-5 font-bold text-sm tracking-tight font-mono">{purchase.reference}</td>
                                <td className="px-6 py-5 text-sm font-medium">{purchase.supplier?.name || 'Walk-in'}</td>
                                <td className="px-6 py-5 text-xs text-muted-foreground">{new Date(purchase.purchase_date).toLocaleDateString()}</td>
                                <td className="px-6 py-5">
                                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${purchase.status === 'received' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-orange-500/10 text-orange-500 border border-orange-500/20'}`}>
                                        {purchase.status}
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-right font-bold text-sm">{formatCurrency(purchase.total_amount)}</td>
                                <td className="px-6 py-5 text-center px-6">
                                    <button className="mx-auto block p-2 hover:bg-secondary rounded-lg transition-all">
                                        <TrendingUp size={16} />
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="6" className="py-20 text-center opacity-50">No purchase records found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PurchaseList;
