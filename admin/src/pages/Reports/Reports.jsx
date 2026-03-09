import React, { useState, useEffect, useCallback } from 'react';
import api from '../../api/client';
import { 
    BarChart3, 
    TrendingUp, 
    ArrowUpRight, 
    Calendar, 
    FileText, 
    Download, 
    Layout, 
    PieChart, 
    LineChart,
    Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';

const Reports = () => {
    const [reportData, setReportData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    const fetchReports = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get(`/reports/profit?date_from=${dateFrom}&date_to=${dateTo}`);
            setReportData(res.data);
        } catch (err) {
            console.error("Error fetching report data", err);
        } finally {
            setLoading(false);
        }
    }, [dateFrom, dateTo]);

    useEffect(() => {
        fetchReports();
    }, [fetchReports]);

    const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Intelligence & Reports</h1>
                    <p className="text-muted-foreground mt-1">Deep dive into your business metrics and financial health.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="space-y-6">
                    <div className="glass-card rounded-3xl p-6">
                        <h3 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4">Date Range</h3>
                        <div className="space-y-4">
                            <input 
                                type="date" 
                                className="w-full bg-secondary/50 border border-secondary p-3 rounded-2xl outline-none text-sm font-bold"
                                value={dateFrom}
                                onChange={(e) => setDateFrom(e.target.value)}
                            />
                            <input 
                                type="date" 
                                className="w-full bg-secondary/50 border border-secondary p-3 rounded-2xl outline-none text-sm font-bold"
                                value={dateTo}
                                onChange={(e) => setDateTo(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-3 space-y-8">
                    {loading ? (
                        <div className="h-96 glass-card rounded-3xl flex items-center justify-center"><Loader2 className="animate-spin text-primary" size={40} /></div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { label: 'Total Revenue', value: reportData?.total_revenue },
                                { label: 'Net Profit', value: reportData?.net_profit },
                                { label: 'Total Expenses', value: reportData?.total_expenses },
                            ].map((stat) => (
                                <motion.div 
                                    key={stat.label}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="glass-card rounded-3xl p-6 border-b-4 border-b-primary/30"
                                >
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                                    <h2 className="text-2xl font-bold mt-2">{formatCurrency(stat.value || 0)}</h2>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Reports;
