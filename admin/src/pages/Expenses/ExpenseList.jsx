import React, { useState, useEffect, useCallback } from 'react';
import api from '../../api/client';
import { 
    FileText, 
    Search, 
    Plus, 
    Calendar,
    Tag,
    Filter,
    MoreHorizontal,
    Edit,
    Trash2,
    Loader2,
    DollarSign
} from 'lucide-react';
import { motion } from 'framer-motion';

const ExpenseList = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchExpenses = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get('/expenses');
            setExpenses(res.data.data || []);
        } catch (err) {
            console.error("Error fetching expenses", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchExpenses();
    }, [fetchExpenses]);

    const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Expenses</h1>
                    <p className="text-muted-foreground mt-1">Log and categorize your business expenditures.</p>
                </div>
                <button className="primary-gradient text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center shadow-lg shadow-primary/20 transition-all active:scale-95 group">
                    <Plus size={20} className="mr-2 group-hover:scale-110 transition-transform" />
                    Log Expense
                </button>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-secondary">
                            <th className="px-6 py-5">Date</th>
                            <th className="px-6 py-5">Category</th>
                            <th className="px-6 py-5">Note</th>
                            <th className="px-6 py-5 text-right">Amount</th>
                            <th className="px-6 py-5 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary">
                        {loading ? (
                            <tr><td colSpan="5" className="py-20 text-center"><Loader2 className="animate-spin inline" size={40} /></td></tr>
                        ) : expenses.length > 0 ? expenses.map((expense) => (
                            <tr key={expense.id} className="group hover:bg-secondary/30 transition-colors">
                                <td className="px-6 py-5 text-sm font-medium">
                                    {new Date(expense.expense_date).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-5 text-xs font-bold uppercase bg-secondary px-2.5 py-1 rounded-lg">
                                    {expense.category}
                                </td>
                                <td className="px-6 py-5 text-sm text-muted-foreground truncate max-w-[200px]">
                                    {expense.note || '---'}
                                </td>
                                <td className="px-6 py-5 text-right font-bold text-sm text-red-500">
                                    -{formatCurrency(expense.amount)}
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
                            <tr><td colSpan="5" className="py-20 text-center opacity-50">No expenses logged.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ExpenseList;
