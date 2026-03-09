import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
    LayoutDashboard, 
    Calculator, 
    Package, 
    History, 
    Users, 
    Truck, 
    BarChart3, 
    Settings, 
    LogOut, 
    Menu, 
    X,
    Bell,
    User,
    Store,
    Receipt,
    FileText,
    ChevronRight,
    Search,
    Sun,
    Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const SidebarLink = ({ to, icon: Icon, label, onClick }) => (
    <NavLink
        to={to}
        onClick={onClick}
        end={to === '/'}
        className={({ isActive }) => `
            flex items-center space-x-3 p-3 rounded-2xl transition-all duration-300 group
            ${isActive 
                ? 'primary-gradient text-white shadow-lg shadow-primary/20' 
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}
        `}
    >
        <Icon size={20} className="transition-transform group-hover:scale-110" />
        <span className="font-medium">{label}</span>
    </NavLink>
);

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const sidebarItems = [
        { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/pos', icon: Calculator, label: 'POS' },
        { to: '/products', icon: Package, label: 'Products' },
        { to: '/inventory', icon: History, label: 'Inventory' },
        { to: '/customers', icon: Users, label: 'Customers' },
        { to: '/suppliers', icon: Truck, label: 'Suppliers' },
        { to: '/purchases', icon: Receipt, label: 'Purchases' },
        { to: '/expenses', icon: FileText, label: 'Expenses' },
        { to: '/reports', icon: BarChart3, label: 'Reports' },
        { to: '/users', icon: User, label: 'Staff' },
        { to: '/audit-logs', icon: History, label: 'Audit Log' },
    ];

    return (
        <div className="flex h-screen bg-background text-foreground overflow-hidden">
            {/* Sidebar Desktop */}
            <aside className="hidden lg:flex flex-col w-72 bg-glass border-r border-glass-border p-6 space-y-8 z-20 overflow-y-auto scrollbar-hide">
                <div className="flex items-center space-x-3 px-2">
                    <div className="primary-gradient p-2 rounded-xl text-white shadow-md">
                        <Store size={24} />
                    </div>
                    <span className="text-xl font-bold tracking-tight">Retail OS</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {sidebarItems.map((item) => (
                        <SidebarLink key={item.to} {...item} />
                    ))}
                </nav>

                <div className="pt-6 border-t border-glass-border space-y-2">
                    <SidebarLink to="/settings" icon={Settings} label="Settings" />
                    <button
                        onClick={handleLogout}
                        className="flex items-center space-x-3 p-3 rounded-2xl w-full text-red-500 hover:bg-red-500/10 transition-all font-medium group"
                    >
                        <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Mobile Sidebar Container */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.aside
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        className="fixed inset-y-0 left-0 w-72 bg-background border-r border-glass-border z-40 p-6 flex flex-col space-y-8 lg:hidden"
                    >
                        <div className="flex items-center justify-between px-2">
                            <div className="flex items-center space-x-3">
                                <div className="primary-gradient p-2 rounded-xl text-white">
                                    <Store size={24} />
                                </div>
                                <span className="text-xl font-bold">Retail OS</span>
                            </div>
                            <button onClick={() => setSidebarOpen(false)} className="text-muted-foreground p-1 rounded-lg hover:bg-secondary">
                                <X size={24} />
                            </button>
                        </div>
                        <nav className="flex-1 space-y-2">
                            {sidebarItems.map((item) => (
                                <SidebarLink key={item.to} {...item} onClick={() => setSidebarOpen(false)} />
                            ))}
                        </nav>
                        <button onClick={handleLogout} className="flex items-center space-x-3 p-3 text-red-500 font-medium">
                            <LogOut size={20} />
                            <span>Logout</span>
                        </button>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col overflow-hidden relative">
                {/* Header */}
                <header className="h-20 border-b border-glass-border flex items-center justify-between px-6 bg-glass/80 backdrop-blur-md z-10">
                    <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-secondary rounded-xl">
                        <Menu size={24} />
                    </button>

                    <div className="hidden md:flex flex-col">
                        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Management Console</span>
                        <span className="font-bold text-lg">{user.name} <span className="text-primary font-medium text-sm ml-1">({user.role})</span></span>
                    </div>

                    <div className="flex items-center space-x-3">
                        {/* Theme Toggle */}
                        <button 
                            onClick={toggleTheme}
                            className="p-2.5 bg-secondary hover:bg-secondary-foreground/10 text-foreground rounded-xl transition-all border border-transparent hover:border-glass-border"
                            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        >
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>

                        <div className="hidden sm:flex items-center bg-secondary rounded-2xl px-4 py-2 border border-glass-border">
                            <Store size={18} className="text-primary mr-2" />
                            <span className="font-semibold text-sm">{user.branch}</span>
                        </div>
                        
                        <button className="p-2.5 bg-secondary hover:bg-secondary-foreground/10 text-foreground rounded-xl relative transition-all border border-transparent hover:border-glass-border">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
                        </button>
                        
                        <div className="flex items-center space-x-3 pl-2 border-l border-glass-border ml-2">
                            <div className="w-10 h-10 rounded-xl primary-gradient flex items-center justify-center text-white shadow-lg overflow-hidden ring-2 ring-primary/20">
                                <User size={20} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-y-auto p-6 scrollbar-hide bg-background/50">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
