import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { Cpu, HardDrive, Monitor, MousePointer2, Smartphone, Speaker } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    const featuredProducts = [
        {
            id: 1,
            name: "Quantum X1 Processor",
            price: 599.99,
            category: "Processors",
            rating: 4.9,
            description: "128-core architectural marvel for extreme heavy-duty processing.",
            icon: <Cpu size={60} />,
            tag: "Bestseller"
        },
        {
            id: 2,
            name: "Neural Path SSD 4TB",
            price: 349.00,
            category: "Storage",
            rating: 4.8,
            description: "Ultra-fast read/write speeds that blur the line between RAM and Storage.",
            icon: <HardDrive size={60} />,
            tag: "Flagship"
        },
        {
            id: 3,
            name: "CyberVision 8K OLED",
            price: 1299.00,
            category: "Monitors",
            rating: 5.0,
            description: "Infinite contrast and refresh rates that feel like real life.",
            icon: <Monitor size={60} />,
            tag: "Premium"
        },
        {
            id: 4,
            name: "Velocity Pro Mouse",
            price: 129.50,
            category: "Peripherals",
            rating: 4.7,
            description: "Zero-latency optical switches with a weightless magnesium shell.",
            icon: <MousePointer2 size={60} />
        },
        {
            id: 5,
            name: "Aether Phone 5",
            price: 999.00,
            category: "Mobile",
            rating: 4.9,
            description: "The most powerful handheld computing device ever engineered.",
            icon: <Smartphone size={60} />,
            tag: "New Arrival"
        },
        {
            id: 6,
            name: "Sonic Boom Speakers",
            price: 450.00,
            category: "Audio",
            rating: 4.6,
            description: "Studio-grade acoustics in a sleek glassmorphic enclosure.",
            icon: <Speaker size={60} />
        }
    ];

    return (
        <div className="min-h-screen">
            <Navbar />
            <Hero />
            
            {/* Featured Section */}
            <section className="py-20 max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl font-orbitron font-bold">Featured <span className="text-neon-cyan underline decoration-neon-cyan/30 underline-offset-8">Equipment</span></h2>
                        <p className="text-white/40 mt-2">Curated high-performance hardware for the modern engineer.</p>
                    </div>
                    <div className="flex space-x-2">
                        {['All', 'CPU', 'GPU', 'RAM', 'Storage'].map((f) => (
                            <button key={f} className="px-4 py-1.5 rounded-full border border-white/5 bg-white/5 text-[10px] font-bold uppercase tracking-widest hover:border-neon-cyan transition-colors">
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-16 p-12 glass-panel neon-border-cyan flex flex-col md:flex-row items-center justify-between overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/5 to-transparent -z-0" />
                    <div className="relative z-10 max-w-xl text-center md:text-left">
                        <h3 className="text-2xl font-orbitron font-bold mb-4">Build Your Own <span className="text-neon-cyan">Dream PC</span></h3>
                        <p className="text-white/60 mb-6 font-medium">Use our 3D configurator to visualize and benchmark your next rig before you buy.</p>
                        <button className="neon-button-cyan scale-90 origin-left">Launch Configurator</button>
                    </div>
                    <div className="relative z-10 mt-8 md:mt-0">
                        <Cpu size={120} className="text-neon-cyan/20 group-hover:text-neon-cyan/40 transition-colors duration-700 group-hover:scale-125 group-hover:rotate-12 transition-transform" />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-white/5 bg-black/40 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
                    <div className="col-span-2">
                        <h4 className="font-orbitron font-bold text-lg mb-4">BLAST <span className="text-neon-cyan">ELEC</span></h4>
                        <p className="text-white/40 text-sm max-w-xs">The ultimate hardware destination for developers, gamers, and tech enthusiasts. Powering the future of computing.</p>
                    </div>
                    <div>
                        <h5 className="font-bold text-[10px] uppercase tracking-widest mb-4">Explore</h5>
                        <ul className="space-y-2 text-sm text-white/50">
                            <li><a href="#" className="hover:text-neon-cyan transition-colors">Custom PCs</a></li>
                            <li><a href="#" className="hover:text-neon-cyan transition-colors">Components</a></li>
                            <li><a href="#" className="hover:text-neon-cyan transition-colors">Workstations</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-bold text-[10px] uppercase tracking-widest mb-4">Support</h5>
                        <ul className="space-y-2 text-sm text-white/50">
                            <li><a href="#" className="hover:text-neon-cyan transition-colors">Warranty</a></li>
                            <li><a href="#" className="hover:text-neon-cyan transition-colors">Repair Service</a></li>
                            <li><a href="#" className="hover:text-neon-cyan transition-colors">Contact</a></li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/5 text-center text-[10px] text-white/20 font-bold uppercase tracking-widest">
                    &copy; 2026 BLAST OS. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Home;
