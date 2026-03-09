import React from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { ArrowRight, LucideZap, Shield, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="space-y-32 pb-32">
            <Hero />
            
            {/* Features */}
            <section className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: LucideZap, title: "Hyper-Speed Orders", desc: "Transactions processed in sub-millisecond real-time speeds." },
                        { icon: Shield, title: "Quantum Security", desc: "Next-gen encryption protecting every piece of your valuable data." },
                        { icon: Globe, title: "Global Inventory", desc: "Real-time stock synchronization across all physical and digital nodes." },
                    ].map((f, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-panel p-10 hover:bg-white/10 transition-colors group"
                        >
                            <div className="w-16 h-16 primary-gradient rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
                                <f.icon size={32} />
                            </div>
                            <h3 className="text-2xl font-display font-black uppercase italic mb-4 tracking-tighter">{f.title}</h3>
                            <p className="text-muted-foreground leading-relaxed italic">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-6">
                <div className="relative primary-gradient rounded-[4rem] p-12 lg:p-24 overflow-hidden text-center">
                    <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
                        <h2 className="text-4xl lg:text-7xl font-display font-black uppercase italic tracking-tighter leading-none text-white">
                            Ready to Enter the <br/> Platinum Era?
                        </h2>
                        <p className="text-white/80 text-lg lg:text-xl font-medium italic">
                            Join thousands of elite retailers using the most advanced OS on the market.
                        </p>
                        <Link to="/products" className="inline-flex items-center bg-white text-primary px-12 py-5 rounded-2xl font-black uppercase tracking-tighter text-xl hover:scale-105 active:scale-95 transition-all shadow-2xl">
                            Start Shopping <ArrowRight className="ml-3" />
                        </Link>
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white/20 blur-[100px] rounded-full"></div>
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/20 blur-[100px] rounded-full"></div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
