import { motion } from 'motion/react';
import { Search, Filter, ChevronDown } from 'lucide-react';

export default function Marketplace() {
  const items = [
    {
      name: 'M4A4 | HOWL',
      type: 'RIFLE',
      condition: 'FACTORY NEW',
      float: '0.0142',
      price: '8,200',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp8P2tNVEqtCGZBcQYScbwKSthaQTCXRnZVwL6jECb6SSCVfFXNlw1GsZGOvIRK4XZxp5bLF9K1UeJ1upMCm7QgoCjz_JVdtsMAq0cGpH6Dwg2Wg-0-sM3T2jiUbPeMmWTnQ76UOb-n6MvfYtE07Z4AA2R7jpY38N4uh3ij2WFpwnLap1JEFZtWgge4TyNYIrIXJIMTjrwgQ55Dh0Ioqm-HeU-2cZsMABpvkgFS3QzQdFsUfJnW_40yULreUS2R4cXoG4pbqbzTQ',
      color: 'text-error',
      borderColor: 'border-error/50'
    },
    {
      name: 'KARAMBIT | DOPPLER',
      type: 'KNIFE',
      condition: 'FACTORY NEW',
      float: '0.0081',
      price: '4,900',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChgGO9XifP6tqVxTjaMdchgTJf4wJr8FCz6dJHAvqSQDBm0Q9IwXe9td8ciWCkYNnI3tkXJu36k3ZPl4eiZlEr_VJ3iEHH8KL011I4k5EwUiMlSX9aXG0x84LUEuU1oYXHIxghfaPCJ4hje0HUiCJ6jL4ICpJK5qEscSQyQ9cwZxfpixApSsTN-JiO1EJD6HxTUBx2q1XM9HOAIVoYHHi0izf8oNIV5EjwNtm_7uYiBy6_2IfJfqSzS9qztpuYy0nMqzWhcOSXYQ',
      color: 'text-primary',
      borderColor: 'border-primary/50'
    },
    {
      name: 'AWP | DRAGON LORE',
      type: 'SNIPER',
      condition: 'MINIMAL WEAR',
      float: '0.0812',
      price: '12,500',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyMtd14Fk9efrALKEhTYYM8iH1hmtZLbRybxERc13KkBolnwMl3P69P9nZNCCa3-OuB8t6d12FaqFLj-JTCXJs3-YZtOOQIzo5vgbTquf3cH3v5jZYL6bDy1ksJWA4Ke55s_oRCKPYZjcem9K7UWkyykSoHQGY5sQ7rzSOO1hf76ZVXD6UCip1psSkY5oLM3zNHfPnLpTEqFXQR7yGOU-wCTG-3ROfxwlrVhxjFNmGG7y3UjR0JdjZAOuAfO58D3AXXkVqmOI64w',
      color: 'text-tertiary',
      borderColor: 'border-tertiary/50'
    },
    {
      name: 'USP-S | PRINTSTREAM',
      type: 'PISTOL',
      condition: 'FACTORY NEW',
      float: '0.0211',
      price: '850',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHyz331-toz-GYb9dx_7SW5kMSFpxDj2I7V0sLbf0DDjxF-xeEQ0xm-FUL6q3fRgYmHZ99b18oWIrFNCjYVMuBjYGW5s73XvPPn-SGKP8_FB2fch5GfRQBeMkyH1zMxGk0k9Fl8xjiL8srVYTsZPgsPz5RDhlIbLRqVT0K8pJ0ke8tgejhvhIeGTEy9F5YZbLnGZe9z3sNZva6GTkWd4Kav0RnoCmV-oPZgjdhFORoDRNhAzYkrenFFdw8fEvWsdhCK0OxEqG1cg',
      color: 'text-slate-300',
      borderColor: 'border-slate-500/50'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-headline font-black tracking-tighter italic uppercase">MARKET_PLACE</h1>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">LIVE TRADING NETWORK // 14,204 ACTIVE LISTINGS</p>
        </div>
        <button className="bg-primary/10 text-primary border border-primary/30 px-6 py-2 rounded font-headline font-bold italic tracking-widest uppercase hover:bg-primary hover:text-on-primary transition-all">
          + LIST ITEM
        </button>
      </div>

      {/* Filters */}
      <div className="glass-panel p-4 rounded-xl border border-white/5 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-4 items-center flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="SEARCH ASSETS..." 
              className="w-full bg-surface-container-high/50 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
          <div className="h-6 w-px bg-white/10 hidden md:block"></div>
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
            WEAPON TYPE <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
            RARITY <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
            PRICE RANGE <ChevronDown className="w-4 h-4" />
          </button>
        </div>
        <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-primary-container transition-colors">
          <Filter className="w-4 h-4" /> MORE FILTERS
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <div key={i} className={`bg-surface-container-low rounded-xl border-t-2 ${item.borderColor} overflow-hidden group hover:bg-surface-container-high transition-all flex flex-col`}>
            <div className="p-4 flex justify-between items-start">
              <span className={`text-[10px] font-bold uppercase tracking-widest ${item.color}`}>{item.type}</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest bg-white/5 px-2 py-1 rounded">{item.condition}</span>
            </div>
            <div className="aspect-square bg-slate-950/30 flex items-center justify-center p-6 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent z-0"></div>
              <img src={item.image} alt={item.name} className="w-full h-auto relative z-10 group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <h3 className="font-headline font-extrabold tracking-tighter text-xl uppercase leading-tight">{item.name}</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">FLOAT: {item.float}</p>
              </div>
              <div className="flex items-end justify-between pt-4 border-t border-white/5">
                <div className="space-y-1">
                  <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-widest">PRICE</span>
                  <span className="block text-2xl font-headline font-black text-primary">{item.price} <span className="text-sm text-primary/50">KC</span></span>
                </div>
                <button className="bg-white/5 hover:bg-primary hover:text-on-primary text-primary border border-primary/20 px-4 py-2 rounded text-xs font-bold uppercase tracking-widest transition-all">
                  BUY NOW
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
