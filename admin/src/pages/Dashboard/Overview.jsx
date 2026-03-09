import React, { useEffect, useState } from 'react';
import { DollarSign, ShoppingCart, Package, Users, TrendingUp, ArrowUpRight, Clock, MapPin, Loader2 } from 'lucide-react';
import KPICard from '../../components/KPICard';
import api from '../../api/client';
import { motion } from 'framer-motion';

const Overview = () => {
    const [stats, setStats] = useState({
        revenue: 0,
        sales: 0,
        inventory_value: 0,
        customers: 0,
    });
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [salesRes, inventoryRes, customerRes, recentRes] = await Promise.all([
                    api.get('/reports/sales'),
                    api.get('/reports/inventory'),
                    api.get('/customers'),
                    api.get('/sales?per_page=5')
                ]);
                
                setStats({
                    revenue: salesRes.data.total_revenue || 0,
                    sales: salesRes.data.total_sales || 0,
                    inventory_value: inventoryRes.data.total_stock_value || 0,
                    customers: customerRes.data.total || 0,
                });

                setRecentTransactions(recentRes.data.data || []);
            } catch (err) {
                console.error("Failed to fetch dashboard stats", err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

    if (loading) {
        return (
            <div className="h-full flex items-center justify-center">
                <Loader2 className="animate-spin text-primary" size={40} />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
                    <p className="text-muted-foreground mt-1">Real-time performance metrics for your retail network.</p>
                </div>
                 <div className="flex items-center space-x-3 bg-glass p-2 rounded-2xl border border-glass-border self-start">
                    <div className="px-4 py-1.5 rounded-xl bg-primary text-white text-sm font-medium shadow-lg shadow-primary/20 transition-all">Daily</div>
                    <div className="px-4 py-1.5 rounded-xl hover:bg-secondary text-sm font-medium transition-all cursor-pointer">Weekly</div>
                    <div className="px-4 py-1.5 rounded-xl hover:bg-secondary text-sm font-medium transition-all cursor-pointer">Monthly</div>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard 
                    title="Total Revenue" 
                    value={formatCurrency(stats.revenue)} 
                    icon={DollarSign} 
                    trend="up" 
                    trendValue="12.5" 
                    color="bg-primary"
                />
                <KPICard 
                    title="Sales Volume" 
                    value={stats.sales} 
                    icon={ShoppingCart} 
                    trend="up" 
                    trendValue="8.2" 
                    color="bg-blue-500"
                />
                <KPICard 
                    title="Inventory Val." 
                    value={formatCurrency(stats.inventory_value)} 
                    icon={Package} 
                    trend="down" 
                    trendValue="2.1" 
                    color="bg-purple-500"
                />
                <KPICard 
                    title="Active Customers" 
                    value={stats.customers} 
                    icon={Users} 
                    trend="up" 
                    trendValue="5.4" 
                    color="bg-pink-500"
                />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Recent Sales Table */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="xl:col-span-2 glass-card rounded-3xl p-8"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-bold flex items-center">
                            <Clock size={20} className="mr-2 text-primary" />
                            Recent Transactions
                        </h2>
                        <button className="text-sm font-semibold text-primary hover:underline flex items-center">
                            View all <ArrowUpRight size={16} className="ml-1" />
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-glass-border">
                                    <th className="pb-4">Invoice</th>
                                    <th className="pb-4">Customer</th>
                                    <th className="pb-4">Status</th>
                                    <th className="pb-4 border-r-0">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-glass-border">
                                {recentTransactions.length > 0 ? recentTransactions.map((sale) => (
                                    <tr key={sale.id} className="group transition-colors hover:bg-secondary/20">
                                        <td className="py-5 font-semibold text-sm tracking-tight">{sale.invoice_number}</td>
                                        <td className="py-5">
                                            <div className="flex items-center">
                                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-[10px] font-bold mr-3 border border-primary/20">
                                                    {(sale.customer?.name || 'WC').substring(0, 2).toUpperCase()}
                                                </div>
                                                <span className="text-sm font-medium">{sale.customer?.name || 'Walk-in Customer'}</span>
                                            </div>
                                        </td>
                                        <td className="py-5">
                                            <span className="bg-green-500/10 text-green-500 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">{sale.status}</span>
                                        </td>
                                        <td className="py-5 text-sm font-bold">{formatCurrency(sale.total_amount)}</td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="4" className="py-10 text-center text-muted-foreground">No recent transactions.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* Branch Matrix/Stats */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card rounded-3xl p-8"
                >
                    <h2 className="text-xl font-bold mb-8 flex items-center">
                        <MapPin size={20} className="mr-2 text-primary" />
                        Branch Performance
                    </h2>
                    
                    <div className="space-y-6">
                        {[
                            { name: 'Main Branch', rev: stats.revenue, color: 'bg-primary' },
                        ].map((branch) => (
                            <div key={branch.name} className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="font-semibold">{branch.name}</span>
                                    <span className="text-muted-foreground font-bold">{formatCurrency(branch.rev)}</span>
                                </div>
                                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `100%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className={`h-full ${branch.color}`}
                                    ></motion.div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 p-6 primary-gradient rounded-3xl text-white shadow-xl shadow-primary/20 relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="font-bold flex items-center">
                                Upgrade to ERP <TrendingUp size={16} className="ml-2" />
                            </h3>
                            <p className="text-white/80 text-xs mt-2 leading-relaxed">Unlock advanced inventory management and multi-currency support.</p>
                            <button className="bg-white text-primary px-4 py-2 rounded-xl text-xs font-bold mt-4 shadow-lg hover:scale-105 transition-transform">Get Started</button>
                        </div>
                        <div className="absolute -right-4 -bottom-4 bg-white/10 w-24 h-24 rounded-full blur-2xl"></div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Overview;
