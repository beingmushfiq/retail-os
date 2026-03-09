import React from 'react';
import { motion } from 'framer-motion';

const KPICard = ({ title, value, icon: Icon, trend, trendValue, color }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-3xl p-6 flex items-center space-x-4 relative overflow-hidden group hover:shadow-2xl transition-all duration-300"
        >
            <div className={`p-4 rounded-2xl ${color} bg-opacity-10 dark:bg-opacity-20 text-foreground shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                <Icon size={24} />
            </div>
            <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
                <h3 className="text-2xl font-bold tracking-tight mt-1">{value}</h3>
                {trend && (
                    <div className="flex items-center mt-2 space-x-1">
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded-lg ${trend === 'up' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                            {trend === 'up' ? '+' : '-'}{trendValue}%
                        </span>
                        <span className="text-[10px] text-muted-foreground font-medium">vs last month</span>
                    </div>
                )}
            </div>
            
            {/* Background Decoration */}
            <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full opacity-5 pointer-events-none ${color}`}></div>
        </motion.div>
    );
};

export default KPICard;
