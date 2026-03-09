import React, { useState, useEffect, useCallback } from 'react';
import api from '../../api/client';
import { 
    Truck, 
    Search, 
    Plus, 
    Mail, 
    Phone, 
    MapPin, 
    ChevronRight,
    Filter,
    MoreHorizontal,
    Edit,
    Trash2,
    Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';

const SupplierList = () => {
    const [suppliers, setSuppliers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    const fetchSuppliers = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get(`/suppliers?search=${search}`);
            setSuppliers(res.data.data || []);
        } catch (err) {
            console.error("Error fetching suppliers", err);
        } finally {
            setLoading(false);
        }
    }, [search]);

    useEffect(() => {
        fetchSuppliers();
    }, [fetchSuppliers]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Suppliers</h1>
                    <p className="text-muted-foreground mt-1">Manage your supply chain and partner contacts.</p>
                </div>
                <button className="primary-gradient text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center shadow-lg shadow-primary/20 transition-all active:scale-95 group">
                    <Plus size={20} className="mr-2 group-hover:rotate-90 transition-transform" />
                    Add Supplier
                </button>
            </div>

            <div className="glass-card rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 group">
                    <Search className="absolute left-3 top-3 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
                    <input 
                        type="text" 
                        placeholder="Search by company name, contact person..." 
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
                            <th className="px-6 py-5">Company</th>
                            <th className="px-6 py-5">Contact Person</th>
                            <th className="px-6 py-5">Contact Info</th>
                            <th className="px-6 py-5">Address</th>
                            <th className="px-6 py-5 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary">
                        {loading ? (
                            <tr><td colSpan="5" className="py-20 text-center"><Loader2 className="animate-spin inline" size={40} /></td></tr>
                        ) : suppliers.length > 0 ? suppliers.map((supplier) => (
                            <tr key={supplier.id} className="group hover:bg-secondary/30 transition-colors">
                                <td className="px-6 py-5">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 mr-4">
                                            <Truck size={20} />
                                        </div>
                                        <div className="font-bold text-sm tracking-tight">{supplier.name}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-5 text-sm font-medium">{supplier.contact_person || 'N/A'}</td>
                                <td className="px-6 py-5 space-y-1">
                                    <div className="flex items-center text-xs text-muted-foreground">
                                        <Mail size={12} className="mr-2" /> {supplier.email || 'N/A'}
                                    </div>
                                    <div className="flex items-center text-xs text-muted-foreground">
                                        <Phone size={12} className="mr-2" /> {supplier.phone || 'N/A'}
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center text-xs text-muted-foreground">
                                        <MapPin size={12} className="mr-2 flex-shrink-0" />
                                        <span className="truncate max-w-[200px]">{supplier.address || 'N/A'}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center justify-center space-x-2">
                                        <button className="p-2 hover:bg-primary/10 hover:text-primary rounded-lg transition-all">
                                            <Edit size={16} />
                                        </button>
                                        <button className="p-2 hover:bg-red-500/10 hover:text-red-500 rounded-lg transition-all">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="5" className="py-20 text-center opacity-50">No suppliers found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SupplierList;
