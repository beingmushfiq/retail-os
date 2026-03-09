import React, { useState, useEffect, useCallback } from 'react';
import api from '../../api/client';
import { 
    Users, 
    Search, 
    Plus, 
    Shield, 
    Store, 
    CheckCircle2, 
    XCircle,
    MoreVertical,
    Edit,
    Trash2,
    Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get('/users');
            setUsers(res.data.data || []);
        } catch (err) {
            console.error("Error fetching users", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Staff Management</h1>
                    <p className="text-muted-foreground mt-1">Control access, roles, and branch assignments.</p>
                </div>
                <button className="primary-gradient text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center shadow-lg shadow-primary/20 transition-all active:scale-95 group">
                    <Plus size={20} className="mr-2 group-hover:scale-110 transition-transform" />
                    Invite Team Member
                </button>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-secondary">
                            <th className="px-6 py-5">User</th>
                            <th className="px-6 py-5">Role</th>
                            <th className="px-6 py-5">Branch</th>
                            <th className="px-6 py-5">Status</th>
                            <th className="px-6 py-5 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary">
                        {loading ? (
                            <tr><td colSpan="5" className="py-20 text-center"><Loader2 className="animate-spin inline" size={40} /></td></tr>
                        ) : users.length > 0 ? users.map((user) => (
                            <tr key={user.id} className="group hover:bg-secondary/30 transition-colors">
                                <td className="px-6 py-5">
                                    <div className="flex items-center text-sm font-bold tracking-tight">
                                        <div className="w-8 h-8 rounded-lg primary-gradient text-white flex items-center justify-center text-[10px] mr-3 shadow-md">
                                            {user.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            {user.name}
                                            <p className="text-[10px] text-muted-foreground font-normal lowercase">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5 text-xs font-bold uppercase text-primary">
                                    <Shield size={14} className="mr-2 inline" /> {user.role?.name || 'User'}
                                </td>
                                <td className="px-6 py-5 text-xs text-muted-foreground">
                                    <Store size={14} className="mr-2 inline" /> {user.branch?.name || 'Regional'}
                                </td>
                                <td className="px-6 py-5">
                                    {user.is_active ? (
                                        <span className="flex items-center text-green-500 text-[10px] font-bold uppercase">
                                            <CheckCircle2 size={12} className="mr-1" /> Active
                                        </span>
                                    ) : (
                                        <span className="flex items-center text-red-500 text-[10px] font-bold uppercase">
                                            <XCircle size={12} className="mr-1" /> Inactive
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-5 text-center">
                                    <div className="flex items-center justify-center space-x-2">
                                        <Edit size={16} className="cursor-pointer hover:text-primary transition-colors" />
                                        <Trash2 size={16} className="cursor-pointer hover:text-red-500 transition-colors" />
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="5" className="py-20 text-center opacity-50">No team members found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserList;
