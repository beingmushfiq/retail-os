import React, { useState, useEffect, useCallback } from 'react';
import api from '../../api/client';
import { 
    Activity, 
    Search, 
    Filter, 
    Calendar,
    Clock,
    User,
    Shield,
    Database,
    Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';

const AuditLog = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLogs = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get('/audit-logs');
            setLogs(res.data.data || []);
        } catch (err) {
            console.error("Error fetching audit logs", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLogs();
    }, [fetchLogs]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">System Audit Log</h1>
                    <p className="text-muted-foreground mt-1">Full transparency of every action taken within the system.</p>
                </div>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-secondary">
                            <th className="px-6 py-5">Timestamp</th>
                            <th className="px-6 py-5">User</th>
                            <th className="px-6 py-5">Action</th>
                            <th className="px-6 py-5">Resource</th>
                            <th className="px-6 py-5">IP Address</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary">
                        {loading ? (
                            <tr><td colSpan="5" className="py-20 text-center"><Loader2 className="animate-spin inline" size={40} /></td></tr>
                        ) : logs.length > 0 ? logs.map((log) => (
                            <tr key={log.id} className="group hover:bg-secondary/30 transition-colors">
                                <td className="px-6 py-5 text-xs font-medium text-muted-foreground flex items-center">
                                    <Clock size={12} className="mr-2" />
                                    {new Date(log.created_at).toLocaleString()}
                                </td>
                                <td className="px-6 py-5 text-sm font-bold tracking-tight">
                                    <User size={14} className="mr-2 text-primary inline" />
                                    {log.user?.name || 'System'}
                                </td>
                                <td className="px-6 py-5">
                                    <span className="text-[10px] font-bold uppercase bg-primary/10 text-primary px-2.5 py-1 rounded-lg">
                                        {log.action}
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-sm font-medium">
                                    <Database size={14} className="mr-2 text-muted-foreground inline" />
                                    {log.entity_type} #{log.entity_id}
                                </td>
                                <td className="px-6 py-5 text-sm font-mono text-muted-foreground">
                                    {log.ip_address || '---'}
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="5" className="py-20 text-center opacity-50"><Activity size={40} className="mx-auto mb-2" /> No activity recorded yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AuditLog;
