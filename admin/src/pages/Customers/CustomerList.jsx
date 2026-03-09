import React, { useState, useEffect, useCallback } from 'react';
import api from '../../api/client';
import { 
    Users, 
    Search, 
    Plus, 
    Mail, 
    Phone, 
    ShoppingBag, 
    ChevronRight,
    Filter,
    MoreHorizontal,
    Edit,
    Trash2,
    Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';

const CustomerList = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    const fetchCustomers = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get(`/customers?search=${search}`);
            setCustomers(res.data.data || []);
        } catch (err) {
            console.error("Error fetching customers", err);
        } finally {
            setLoading(false);
        }
    }, [search]);

    useEffect(() => {
        fetchCustomers();
    }, [fetchCustomers]);

    const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
                    <p className="text-muted-foreground mt-1">Manage your customer relationships and loyalty.</p>
                </div>
                <button className="primary-gradient text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center shadow-lg shadow-primary/20 transition-all active:scale-95 group">
                    <Plus size={20} className="mr-2 group-hover:rotate-90 transition-transform" />
                    New Customer
                </button>
            </div>

            <div className="glass-card rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 group">
                    <Search className="absolute left-3 top-3 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
                    <input 
                        type="text" 
                        placeholder="Search by name, email, or phone..." 
                        className="w-full bg-secondary/50 border border-secondary p-2.5 pl-10 rounded-xl outline-none focus:ring-2 focus:ring-primary/10 transition-all font-medium"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    <div className="col-span-full py-20 text-center"><Loader2 className="animate-spin inline" size={40} /></div>
                ) : customers.length > 0 ? customers.map((customer, idx) => (
                    <motion.div
                        key={customer.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="glass-card rounded-3xl p-6 group hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer"
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-xl font-bold">
                                    {customer.name && customer.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg leading-tight">{customer.name}</h3>
                                    <p className="text-xs text-muted-foreground mt-1 flex items-center italic">
                                        <Users size={12} className="mr-1" /> General Customer
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 space-y-3">
                            <div className="flex items-center text-sm text-muted-foreground">
                                <Mail size={16} className="mr-3 text-primary/60" />
                                {customer.email || 'No email provided'}
                            </div>
                            <div className="flex items-center text-sm text-muted-foreground">
                                <Phone size={16} className="mr-3 text-primary/60" />
                                {customer.phone || 'No phone provided'}
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-secondary flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Total Spent</p>
                                <p className="text-lg font-bold text-primary">{formatCurrency(customer.total_spent || 0)}</p>
                            </div>
                        </div>

                        <button className="w-full mt-6 py-2.5 rounded-2xl bg-secondary font-bold text-sm group-hover:bg-primary group-hover:text-white transition-all flex items-center justify-center">
                            View Profile <ChevronRight size={16} className="ml-1" />
                        </button>
                    </motion.div>
                )) : (
                    <div className="col-span-full py-20 text-center opacity-50">No customers found.</div>
                )}
            </div>
        </div>
    );
};

export default CustomerList;
