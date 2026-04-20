import React, { useState, useEffect } from 'react';
import { PricingEngine } from './services/pricingEngine';
import { 
  Search, 
  Car, 
  MapPin, 
  DollarSign, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  ArrowRight, 
  Heart,
  Menu,
  X,
  LayoutDashboard,
  PlusCircle,
  MessageSquare,
  Settings,
  LogOut,
  ChevronLeft,
  Camera,
  CheckCircle2,
  Info,
  TrendingUp,
  Zap,
  Truck,
  Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Types ---
export interface Vehicle {
  id: number;
  title: string;
  make: string;
  model: string;
  price: number;
  year: number;
  mileage: number;
  body_type: string;
  fuel_type: string;
  transmission: string;
  price_score: string;
  primary_image: string;
  is_verified?: boolean;
  is_legarage?: boolean;
  seller_name?: string;
}

// --- Components ---

const Navbar = ({ onNavigate, currentView }: { onNavigate: (view: string) => void, currentView: string }) => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 lg:px-20 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
          <Car size={20} />
        </div>
        <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white uppercase">LeGarage</h2>
      </div>
      <nav className="hidden md:flex items-center gap-10">
        <button onClick={() => onNavigate('inventory')} className={cn("text-sm font-semibold hover:text-primary transition-colors", currentView === 'inventory' && "text-primary")}>Buy</button>
        <button onClick={() => onNavigate('add-vehicle')} className={cn("text-sm font-semibold hover:text-primary transition-colors", currentView === 'add-vehicle' && "text-primary")}>Sell</button>
        <button className="text-sm font-semibold hover:text-primary transition-colors">Dealers</button>
        <button className="text-sm font-semibold hover:text-primary transition-colors">Blog</button>
      </nav>
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-lg hover:bg-primary/10 transition-colors text-slate-600 dark:text-slate-400"
        >
          {isDark ? <Zap size={20} className="text-yellow-400" /> : <Zap size={20} />}
        </button>
        <button onClick={() => onNavigate('dashboard')} className="text-sm font-bold px-4 py-2 hover:text-primary transition-colors">Dashboard</button>
        <button onClick={() => onNavigate('add-vehicle')} className="bg-primary text-white text-sm font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
          Post a Listing
        </button>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-background-light dark:bg-background-dark/80 border-t border-primary/10 px-6 lg:px-20 py-20">
    <div className="grid md:grid-cols-4 gap-12">
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <Car size={18} />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white uppercase">LeGarage</h2>
        </div>
        <p className="text-sm text-slate-500 leading-relaxed">The premier destination for buying and selling high-end vehicles globally. Transparency, trust, and luxury at your fingertips.</p>
      </div>
      <div className="space-y-6">
        <h5 className="font-bold uppercase text-xs tracking-widest text-primary">Quick Links</h5>
        <ul className="space-y-3 text-sm font-medium">
          <li><a className="hover:text-primary transition-colors" href="#">Search Vehicles</a></li>
          <li><a className="hover:text-primary transition-colors" href="#">Sell My Car</a></li>
          <li><a className="hover:text-primary transition-colors" href="#">Dealer Hub</a></li>
          <li><a className="hover:text-primary transition-colors" href="#">Financing</a></li>
        </ul>
      </div>
      <div className="space-y-6">
        <h5 className="font-bold uppercase text-xs tracking-widest text-primary">Support</h5>
        <ul className="space-y-3 text-sm font-medium">
          <li><a className="hover:text-primary transition-colors" href="#">Help Center</a></li>
          <li><a className="hover:text-primary transition-colors" href="#">Trust & Safety</a></li>
          <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
          <li><a className="hover:text-primary transition-colors" href="#">Terms of Service</a></li>
        </ul>
      </div>
      <div className="space-y-6">
        <h5 className="font-bold uppercase text-xs tracking-widest text-primary">Newsletter</h5>
        <p className="text-sm text-slate-500">Subscribe to get the latest listings and news.</p>
        <div className="flex gap-2">
          <input className="bg-primary/5 dark:bg-white/5 border border-primary/10 rounded-xl px-4 py-2 text-sm w-full focus:ring-primary focus:border-primary" placeholder="Your email" type="email" />
          <button className="bg-primary text-white p-2 rounded-xl">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
    <div className="mt-20 pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-xs text-slate-500">© 2026 LeGarage Premium Automotive Marketplace. All rights reserved.</p>
    </div>
  </footer>
);

// --- Views ---

const HomeView = ({ onNavigate }: { onNavigate: (view: string) => void }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    fetch('/api/vehicles')
      .then(res => res.json())
      .then(data => setVehicles(data.slice(0, 4)));
  }, []);

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative px-6 lg:px-20 py-12 md:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-40 brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white">
              Find Your Perfect Car on <span className="text-primary">LeGarage</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 font-medium max-w-2xl mx-auto">
              Browse thousands of verified vehicles from premium sellers worldwide.
            </p>
          </motion.div>
          <div className="w-full bg-white/10 dark:bg-background-dark/60 backdrop-blur-xl p-2 rounded-2xl border border-white/20 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
              <div className="flex items-center px-4 py-3 bg-white/5 rounded-xl border border-white/10">
                <Search className="text-primary mr-2" size={18} />
                <input className="bg-transparent border-none focus:ring-0 text-sm w-full text-white placeholder:text-slate-400" placeholder="Make, Model..." type="text" />
              </div>
              <div className="flex items-center px-4 py-3 bg-white/5 rounded-xl border border-white/10">
                <DollarSign className="text-primary mr-2" size={18} />
                <select className="bg-transparent border-none focus:ring-0 text-sm w-full text-white appearance-none">
                  <option className="bg-background-dark">Price Range</option>
                  <option className="bg-background-dark">€50k - €100k</option>
                  <option className="bg-background-dark">€100k - €250k</option>
                </select>
              </div>
              <div className="flex items-center px-4 py-3 bg-white/5 rounded-xl border border-white/10 opacity-0 pointer-events-none">
                <MapPin className="text-primary mr-2" size={18} />
                <input className="bg-transparent border-none focus:ring-0 text-sm w-full text-white placeholder:text-slate-400" placeholder="Location" type="text" />
              </div>
              <button 
                onClick={() => onNavigate('inventory')}
                className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl h-full py-3 transition-all"
              >
                Search 12k+ Cars
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16 bg-primary/5">
        <div className="px-6 lg:px-20 mb-10 flex justify-between items-end">
          <h2 className="text-2xl font-bold">Featured Premium Listings</h2>
          <button onClick={() => onNavigate('inventory')} className="text-primary font-bold text-sm flex items-center gap-1">
            View All <ChevronRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6 lg:px-20">
          {vehicles.map((v) => (
            <motion.div 
              key={v.id}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-background-dark/40 rounded-2xl overflow-hidden border border-primary/10 shadow-xl group cursor-pointer"
              onClick={() => onNavigate(`vehicle-${v.id}`)}
            >
              <div className="relative h-48 overflow-hidden">
                <img src={v.primary_image} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {v.is_legarage && (
                    <span className="bg-primary text-white px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter shadow-lg border border-primary/20 flex items-center gap-1">
                      <ShieldCheck size={10} /> LeGarage Official
                    </span>
                  )}
                  {v.is_verified && !v.is_legarage && (
                    <span className="bg-white/90 dark:bg-background-dark/90 backdrop-blur px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-1">
                      <CheckCircle2 size={10} className="text-primary" /> Verified Seller
                    </span>
                  )}
                </div>
                <div className="absolute top-3 right-3">
                  <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors">
                    <Heart size={18} />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">{v.title}</h3>
                  <div className="flex flex-col items-end">
                    <span className="text-primary font-black text-lg">€{v.price.toLocaleString()}</span>
                    <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded mt-1", PricingEngine.getBadgeColor(v.price_score))}>
                      {v.price_score}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-slate-500 mb-4">{v.year} • {v.mileage.toLocaleString()} mi</p>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-5 h-5 rounded bg-primary/10 text-primary flex items-center justify-center text-[8px] font-bold">
                    {v.is_legarage ? 'LG' : (v.seller_name?.[0] || 'S')}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    {v.is_legarage ? 'LeGarage Official' : (v.is_verified ? 'Verified Seller' : 'Private Seller')}
                  </span>
                </div>
                <button className="w-full bg-slate-100 dark:bg-white/5 py-2.5 rounded-xl text-sm font-bold hover:bg-primary hover:text-white transition-all">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="px-6 lg:px-20 py-20 bg-background-light dark:bg-background-dark">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold mb-4 uppercase tracking-widest text-primary/60">Trust & Transparency</h2>
          <p className="text-slate-500 max-w-xl mx-auto">We prioritize safety and value in every transaction on our platform.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { icon: ShieldCheck, title: "Verified Sellers", desc: "Every dealer and private seller goes through a rigorous verification process." },
            { icon: Shield, title: "Secure Transactions", desc: "Encryption and secure payment protocols protect your financial data." },
            { icon: TrendingUp, title: "Price Comparison", desc: "Real-time market data to ensure you're getting the best possible deal." }
          ].map((item, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                <item.icon size={32} />
              </div>
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const InventoryView = ({ onNavigate }: { onNavigate: (view: string) => void }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    fetch('/api/vehicles')
      .then(res => res.json())
      .then(data => setVehicles(data));
  }, []);

  return (
    <div className="flex-1 flex flex-col lg:flex-row max-w-[1440px] mx-auto w-full px-4 lg:px-20 py-8 gap-8">
      <aside className="w-full lg:w-72 shrink-0 space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Filters</h3>
          <button className="text-xs font-bold text-primary uppercase tracking-wider">Reset All</button>
        </div>
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <DollarSign className="text-primary" size={20} />
              <label className="text-sm font-bold uppercase tracking-wide opacity-70">Price Range</label>
            </div>
            <div className="px-2">
              <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full relative">
                <div className="absolute left-1/4 right-1/4 h-full bg-primary rounded-full"></div>
                <div className="absolute left-1/4 -top-1.5 h-4 w-4 bg-white border-2 border-primary rounded-full shadow-lg"></div>
                <div className="absolute right-1/4 -top-1.5 h-4 w-4 bg-white border-2 border-primary rounded-full shadow-lg"></div>
              </div>
              <div className="flex justify-between mt-4 text-xs font-medium">
                <span>€15,000</span>
                <span>€85,000</span>
              </div>
            </div>
          </div>
          {['Make', 'Model', 'Year', 'Mileage', 'Fuel Type', 'Transmission'].map(filter => (
            <div key={filter} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 cursor-pointer">
              <span className="text-sm font-medium">{filter}</span>
              <ChevronRight size={16} className="rotate-90" />
            </div>
          ))}
        </div>
        <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl shadow-lg shadow-primary/20 transition-all">
          Apply Filters
        </button>
      </aside>

      <section className="flex-1 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black">Used Cars for Sale</h1>
            <p className="text-slate-500 text-sm mt-1">Found {vehicles.length} vehicles matching your criteria</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-slate-500 uppercase">Sort by:</span>
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
              <button className="px-3 py-1.5 text-xs font-bold rounded-md bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white">Best Deals</button>
              <button className="px-3 py-1.5 text-xs font-bold rounded-md text-slate-500">Newest</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {vehicles.map(v => (
            <div key={v.id} className="group bg-white dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-primary/50 transition-all flex flex-col cursor-pointer" onClick={() => onNavigate(`vehicle-${v.id}`)}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={v.primary_image} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {v.is_legarage && (
                    <span className="bg-primary text-white px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter shadow-lg border border-primary/20 flex items-center gap-1">
                      <ShieldCheck size={10} /> LeGarage Official
                    </span>
                  )}
                  {v.is_verified && !v.is_legarage && (
                    <span className="bg-white/90 dark:bg-background-dark/90 backdrop-blur px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-1">
                      <CheckCircle2 size={10} className="text-primary" /> Verified Seller
                    </span>
                  )}
                  {!v.is_verified && !v.is_legarage && (
                    <span className="bg-white/90 dark:bg-background-dark/90 backdrop-blur px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter shadow-sm border border-slate-200 dark:border-slate-700">Dealer Listing</span>
                  )}
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-black leading-tight">{v.title}</h3>
                  <div className="flex flex-col items-end">
                    <span className="text-xl font-black text-primary">€{v.price.toLocaleString()}</span>
                    <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded mt-1", PricingEngine.getBadgeColor(v.price_score))}>
                      {v.price_score}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-y-2 gap-x-4 mt-3 mb-6">
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs font-semibold">
                    <TrendingUp size={14} /> {v.mileage.toLocaleString()} mi
                  </div>
                </div>
                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">
                      {v.is_legarage ? 'LG' : (v.seller_name?.[0] || 'S')}
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                      {v.is_legarage ? 'LeGarage Official' : (v.is_verified ? 'Verified Seller' : 'Private Seller')}
                    </span>
                  </div>
                  <button className="text-primary text-xs font-black uppercase tracking-widest hover:underline">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const DashboardView = ({ onNavigate }: { onNavigate: (view: string) => void }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    fetch('/api/vehicles')
      .then(res => res.json())
      .then(data => setVehicles(data));
  }, []);

  return (
    <div className="flex h-full overflow-hidden">
      <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark flex flex-col">
        <nav className="flex-1 px-4 py-6 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary font-medium">
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Car size={20} /> My Listings
          </button>
          <button onClick={() => onNavigate('add-vehicle')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <PlusCircle size={20} /> Add Vehicle
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <MessageSquare size={20} /> Messages
          </button>
        </nav>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Seller Dashboard</h1>
          <button onClick={() => onNavigate('add-vehicle')} className="bg-primary text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2">
            <PlusCircle size={18} /> New Listing
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Listings', value: vehicles.length, change: '+2%' },
            { label: 'Total Views', value: '1,284', change: '+15%' },
            { label: 'Messages', value: '48', change: '-5%' },
            { label: 'Saved', value: '156', change: '+10%' }
          ].map((stat, i) => (
            <div key={i} className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <div className="flex items-end justify-between mt-1">
                <h3 className="text-2xl font-bold">{stat.value}</h3>
                <span className={cn("text-xs font-medium px-2 py-1 rounded-full", stat.change.startsWith('+') ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500")}>
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h2 className="font-bold">Recent Listings</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50">
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Vehicle</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Price</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {vehicles.map(v => (
                  <tr key={v.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img src={v.primary_image} className="size-12 rounded-lg object-cover" alt="" />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <p className="font-semibold text-sm">{v.title}</p>
                            {v.is_legarage && <ShieldCheck size={14} className="text-primary" />}
                            {v.is_verified && !v.is_legarage && <CheckCircle2 size={14} className="text-primary" />}
                          </div>
                          <p className="text-xs text-slate-500">ID: #LG-{v.id}000</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold">€{v.price.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500">
                        <span className="size-1.5 rounded-full bg-emerald-500"></span> Live
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-primary p-2"><Settings size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

const AddVehicleView = ({ onNavigate }: { onNavigate: (view: string) => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    make: '',
    model: '',
    year: '',
    price: '',
    mileage: '',
    body_type: '',
    fuel_type: '',
    transmission: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('/api/vehicles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    }).then(() => onNavigate('dashboard'));
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 w-full">
      <div className="mb-10">
        <div className="flex justify-between items-center mb-6">
          {[1, 2, 3, 4, 5].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold", step >= s ? "bg-primary text-white" : "border-2 border-slate-200 text-slate-400")}>
                {s}
              </div>
              <span className={cn("text-sm font-medium hidden md:block", step >= s ? "text-primary" : "text-slate-400")}>
                {['Information', 'Photos', 'Description', 'Pricing', 'Preview'][s-1]}
              </span>
              {s < 5 && <div className="h-px bg-slate-200 w-8 mx-2"></div>}
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-xl">
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-2">Vehicle Information</h3>
            <p className="text-slate-500">Provide the core technical specifications and identity of your vehicle.</p>
          </div>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Title</label>
                <input 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3" 
                  placeholder="e.g. 2023 BMW M4 Competition" 
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Make</label>
                <input 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3" 
                  placeholder="e.g. BMW" 
                  value={formData.make}
                  onChange={e => setFormData({ ...formData, make: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Model</label>
                <input 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3" 
                  placeholder="e.g. M4" 
                  value={formData.model}
                  onChange={e => setFormData({ ...formData, model: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Year</label>
                <input 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3" 
                  placeholder="e.g. 2023" 
                  value={formData.year}
                  onChange={e => setFormData({ ...formData, year: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Mileage (mi)</label>
                <input 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3" 
                  placeholder="e.g. 15000" 
                  value={formData.mileage}
                  onChange={e => setFormData({ ...formData, mileage: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Body Type</label>
                <select 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 appearance-none"
                  value={formData.body_type}
                  onChange={e => setFormData({ ...formData, body_type: e.target.value })}
                >
                  <option value="">Select Body Type</option>
                  <option value="Sedan">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="Coupe">Coupe</option>
                  <option value="Convertible">Convertible</option>
                  <option value="Hatchback">Hatchback</option>
                  <option value="Wagon">Wagon</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Fuel Type</label>
                <select 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 appearance-none"
                  value={formData.fuel_type}
                  onChange={e => setFormData({ ...formData, fuel_type: e.target.value })}
                >
                  <option value="">Select Fuel Type</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Transmission</label>
                <select 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 appearance-none"
                  value={formData.transmission}
                  onChange={e => setFormData({ ...formData, transmission: e.target.value })}
                >
                  <option value="">Select Transmission</option>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Price (€)</label>
                <input 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3" 
                  placeholder="e.g. 82900" 
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
            </div>
            <div className="pt-8 flex items-center justify-between border-t border-slate-100 dark:border-slate-700">
              <button type="button" className="px-6 py-3 text-slate-600 font-bold hover:text-primary transition-colors">Save Draft</button>
              <button type="submit" className="bg-primary text-white px-10 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 flex items-center gap-2">
                Publish Listing <ArrowRight size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const VehicleDetailView = ({ id, onNavigate }: { id: string, onNavigate: (view: string) => void }) => {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);

  useEffect(() => {
    fetch(`/api/vehicles/${id}`)
      .then(res => res.json())
      .then(data => setVehicle(data));
  }, [id]);

  if (!vehicle) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6 uppercase tracking-widest">
        <button onClick={() => onNavigate('home')} className="hover:text-primary">Home</button>
        <ChevronRight size={12} />
        <button onClick={() => onNavigate('inventory')} className="hover:text-primary">Inventory</button>
        <ChevronRight size={12} />
        <span className="text-primary">{vehicle.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <img src={vehicle.primary_image} className="w-full h-full object-cover" alt="" />
          </div>
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold mb-4">Vehicle Description</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              This {vehicle.year} {vehicle.make} {vehicle.model} is a masterpiece of precision engineering and understated luxury. 
              This specimen represents the pinnacle of its generation. 
              It features exceptional performance and a meticulously maintained interior.
            </p>
          </div>
        </div>
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl">
            <div className="flex flex-col gap-3 mb-4">
              {vehicle.is_legarage && (
                <span className="bg-primary text-white px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest shadow-lg border border-primary/20 flex items-center gap-2 w-fit">
                  <ShieldCheck size={14} /> LeGarage Official Listing
                </span>
              )}
              {vehicle.is_verified && !vehicle.is_legarage && (
                <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-2 w-fit">
                  <CheckCircle2 size={14} className="text-primary" /> Verified Seller
                </span>
              )}
            </div>
            <h1 className="text-3xl font-black mb-2">{vehicle.title}</h1>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-black text-primary">€{vehicle.price.toLocaleString()}</span>
              <span className={cn("text-xs font-bold px-3 py-1 rounded-full", PricingEngine.getBadgeColor(vehicle.price_score))}>
                {vehicle.price_score}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 uppercase font-bold">Mileage</p>
                <p className="text-sm font-bold">{vehicle.mileage.toLocaleString()} mi</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 uppercase font-bold">Body Type</p>
                <p className="text-sm font-bold">{vehicle.body_type}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 uppercase font-bold">Fuel Type</p>
                <p className="text-sm font-bold">{vehicle.fuel_type}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 uppercase font-bold">Transmission</p>
                <p className="text-sm font-bold">{vehicle.transmission}</p>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Seller Information</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                    {vehicle.is_legarage ? 'LG' : (vehicle.seller_name?.[0] || 'S')}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-bold text-sm">{vehicle.is_legarage ? 'LeGarage Official' : vehicle.seller_name}</p>
                      {vehicle.is_verified && <CheckCircle2 size={14} className="text-primary" />}
                    </div>
                    <p className="text-xs text-slate-500">{vehicle.is_legarage ? 'Official Platform Inventory' : 'Verified Partner'}</p>
                  </div>
                </div>
                <button className="text-primary text-xs font-bold hover:underline">View Profile</button>
              </div>
              <button className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20">Contact Seller</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState('home');

  const renderView = () => {
    if (view === 'home') return <HomeView onNavigate={setView} />;
    if (view === 'inventory') return <InventoryView onNavigate={setView} />;
    if (view === 'dashboard') return <DashboardView onNavigate={setView} />;
    if (view === 'add-vehicle') return <AddVehicleView onNavigate={setView} />;
    if (view.startsWith('vehicle-')) {
      const id = view.split('-')[1];
      return <VehicleDetailView id={id} onNavigate={setView} />;
    }
    return <HomeView onNavigate={setView} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
      <Navbar onNavigate={setView} currentView={view} />
      <AnimatePresence mode="wait">
        <motion.div 
          key={view}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          className="flex-1 flex flex-col"
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
