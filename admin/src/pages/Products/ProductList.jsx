import React, { useState, useEffect, useCallback } from 'react';
import api from '../../api/client';
import { 
    Plus, 
    Search, 
    Filter, 
    MoreVertical, 
    Edit, 
    Trash2, 
    Package, 
    Barcode, 
    Tag,
    ChevronLeft,
    ChevronRight,
    Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get(`/products?page=${page}&search=${search}`);
            setProducts(res.data.data);
            setTotalPages(res.data.last_page);
        } catch (err) {
            console.error("Error fetching products", err);
        } finally {
            setLoading(false);
        }
    }, [page, search]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Products</h1>
                    <p className="text-muted-foreground mt-1">Manage your catalog, variants, and stock levels.</p>
                </div>
                <button className="primary-gradient text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all self-start md:self-auto group active:scale-95">
                    <Plus size={20} className="mr-2 group-hover:rotate-90 transition-transform" />
                    Add New Product
                </button>
            </div>

            <div className="glass-card rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 group">
                    <Search className="absolute left-3 top-3 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
                    <input 
                        type="text" 
                        placeholder="Search by name, SKU, or barcode..." 
                        className="w-full bg-secondary/50 border border-secondary p-2.5 pl-10 rounded-xl outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden relative">
                <AnimatePresence mode='wait'>
                    {loading ? (
                        <motion.div 
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="bg-glass backdrop-blur-sm h-96 flex items-center justify-center"
                        >
                            <Loader2 className="animate-spin text-primary" size={40} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="content"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="overflow-x-auto"
                        >
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-secondary">
                                        <th className="px-6 py-5">Product</th>
                                        <th className="px-6 py-5">Category</th>
                                        <th className="px-6 py-5">Stock</th>
                                        <th className="px-6 py-5 text-right">Price</th>
                                        <th className="px-6 py-5 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-secondary">
                                    {products.length > 0 ? products.map((product) => (
                                        <tr key={product.id} className="group hover:bg-secondary/30 transition-colors">
                                            <td className="px-6 py-5">
                                                <div className="flex items-center">
                                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mr-4 overflow-hidden">
                                                        <Package size={24} />
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-sm tracking-tight">{product.name}</div>
                                                        <div className="text-[10px] text-muted-foreground flex items-center mt-0.5">
                                                            <Barcode size={10} className="mr-1" /> {product.sku}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5 text-xs font-medium bg-secondary px-2.5 py-1 rounded-lg">
                                                {product.category?.name || 'Uncategorized'}
                                            </td>
                                            <td className="px-6 py-5 text-sm font-bold">
                                                {product.stock_quantity} in stock
                                            </td>
                                            <td className="px-6 py-5 text-right font-bold text-sm">
                                                ${parseFloat(product.selling_price).toFixed(2)}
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
                                        <tr><td colSpan="5" className="py-20 text-center opacity-50">No products found.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="bg-glass px-6 py-4 border-t border-secondary flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                        Showing page {page} of {totalPages}
                    </span>
                    <div className="flex space-x-2">
                        <button 
                            disabled={page === 1}
                            onClick={() => setPage(p => p - 1)}
                            className="p-2 border border-secondary rounded-xl hover:bg-secondary transition-all disabled:opacity-30"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button 
                            disabled={page === totalPages}
                            onClick={() => setPage(p => p + 1)}
                            className="p-2 border border-secondary rounded-xl hover:bg-secondary transition-all disabled:opacity-30"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductList;
