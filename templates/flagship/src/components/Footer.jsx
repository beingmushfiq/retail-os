import React from 'react';
import { Sparkles, Facebook, Twitter, Instagram, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-background border-t border-white/5 pt-32 pb-12">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-32">
                    <div className="space-y-8">
                        <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 primary-gradient rounded-xl flex items-center justify-center text-white">
                                <Sparkles size={24} />
                            </div>
                            <span className="text-2xl font-display font-black tracking-tighter uppercase italic">
                                PLATINUM<span className="text-primary">OS</span>
                            </span>
                        </div>
                        <p className="text-muted-foreground italic leading-relaxed">
                            The definitive operating system for the modern retailer. Experience the peak of fluid commerce.
                        </p>
                        <div className="flex items-center space-x-4">
                            {[Facebook, Twitter, Instagram, Github].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 glass-panel flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-black uppercase tracking-widest mb-8 text-primary">Dimensions</h4>
                        <ul className="space-y-4">
                            {['Store', 'Collections', 'Archive', 'Lab'].map(link => (
                                <li key={link}><a href="#" className="text-muted-foreground hover:text-foreground transition-colors italic uppercase text-xs font-bold tracking-widest">{link}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-black uppercase tracking-widest mb-8 text-primary">Protocol</h4>
                        <ul className="space-y-4">
                            {['Shipping', 'Returns', 'Warranty', 'Security'].map(link => (
                                <li key={link}><a href="#" className="text-muted-foreground hover:text-foreground transition-colors italic uppercase text-xs font-bold tracking-widest">{link}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-sm font-black uppercase tracking-widest text-primary">Intelligence</h4>
                        <p className="text-xs text-muted-foreground italic leading-relaxed uppercase tracking-wider">Subscribe to our quantum stream for the latest hardware drops.</p>
                        <div className="relative">
                            <input type="email" placeholder="ENCRYPTION EMAIL..." className="w-full bg-glass-panel border-white/10 p-4 rounded-xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold italic text-[10px]" />
                            <button className="absolute right-2 top-2 bg-primary text-white p-2 rounded-lg hover:scale-105 transition-transform"><Sparkles size={16} /></button>
                        </div>
                    </div>
                </div>
                
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">© 2026 BLAST OS INTELLECTUAL PROPERTY</p>
                    <div className="flex items-center space-x-8 text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-50">
                        <a href="#">Privacy Protocol</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
