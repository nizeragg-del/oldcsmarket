import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';

export default function Armory() {
  const stock = [
    {
      name: 'APEX VANGUARD',
      type: 'ASSAULT RIFLE',
      price: '2,400',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAR_Sm8WiRL1T73C836U07xFrM7TZpwH25a12NpcUt1jBhJX7J4io0vBzFf-wF__oVKmLrzsr0PJNyQFzcgNO-IDKNgm60sJpVQJnHF3V_CbNcIh1iRp7Gh7TFnbIwN3NDFNQmeEy76hQFlDORF3bjt6z7z91HGqUYkZMcAU1uUPIOVBwyna0WwOC3rDH_8tasEiIgL-Az-aQQ4otKpfPq9_RVWWU3F3qOjqV-Su_w7oLh_Dv7Yq1WaAMxMZA0tmV-hcmxrE20IGg',
      color: 'text-primary',
      borderColor: 'border-primary/50'
    },
    {
      name: 'NEON SPECTRE',
      type: 'SMG',
      price: '1,850',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDp4XcTh4Qjm17Zgt-fsnFhUZh7RzEi1fT4gXgkLGrgeqqQXpzPu9JtPMApu1iX_fJJ9ABjo3YmHguv9nF4m7oEQUIIqU5G6ALXRyfQUP9gnSde7mTqRV373Jlu3oUijC8ZtJ-YSsdgqpfLUcOFwhQxIM-Ktd2aUHWygzIm15IqSpltnMdOgO1xY4V5WJ17TA-3VFX5yaDrzF-HSmg7M4jQPcrIsBvxNhJTbycRiOuqnMOD_ule2Xa6CoDuZ9C0Aj08NDRLVX3T3w',
      color: 'text-secondary',
      borderColor: 'border-secondary/50'
    },
    {
      name: 'GILDED FANG',
      type: 'TACTICAL KNIFE',
      price: '5,200',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA87flPhBdpccSkbRXGLPYwLgj4kKVVNeEya9eAh9dhDonpfINSgXHWvdJjjyYmcf4NlwXzSQLRTdBavZnFOSanGbfcl9No2tFW_E4AtQihXmLh-GH6X90JQZ3GkLEmwJu2QslgyBm-UqPlWEZxwo8dv3Bhzm_Gwv_BLsOun8oU5RiVjM2nYJx5GRbPcz3-GbNpKQHyUKjCdF8uHcNRYbUYozJ0YpIh4KpuwWegsuUwH-VA7xC1kyxZBJ8UEUU1js7d86qiC3tORA',
      color: 'text-tertiary',
      borderColor: 'border-tertiary/50'
    },
    {
      name: 'ARCTIC STRIKE',
      type: 'HEAVY SNIPER',
      price: '3,100',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSsfRIEtyVRyeF3kpmRapSLqXDKDhZ7pl0CJFSa3fdmd4Rrib5p0bdbTPRwEL5AFdDvENZSbavG7afykHTFIpoRwpCBxvcOYOKEtO096fRKra64Sk8_C_OnRrShtCXhQlHBS7y-hYm6nYz4t1ZwLPmDuwvD-SycyfLNuT8XbilP5yYtkzb-NiYV5vPvC1KV-YbOyg_4trP2c4fT75afb2U0O7Wk4LFY2kF1AMa-mj_T5k9yLrbNFW7Kebj62X7A1vILr3GPucz6g',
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
      <div className="space-y-2">
        <h1 className="text-4xl md:text-5xl font-headline font-black tracking-tighter italic uppercase">ARMORY_DEPT</h1>
        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">OFFICIAL REQUISITIONS // SECURE SUPPLY LINE</p>
      </div>

      {/* Featured Bundle */}
      <div className="relative overflow-hidden rounded-xl bg-surface-container-low group min-h-[300px] flex items-center p-10 border border-primary/20">
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnQ3KXPjmVS6P3TmR-ErxpKSP41olbMggeKHLtA_uP_222fkfZMo5QsPG5omwWx3WfAnXgPc0fJjGWqvap56pJdm6L97D9yG1D76Xgi6nx90jGUo41ihXT0YiW2Kafi0t4YffgTctspNKe14v7lmX9uBbT6VgUxYMFycfppaXpIGMje49xz1G0wUpnoE1epEIJbdKv5xqLKwD8Rliz9N_t95IlGZGnGcdKn-F_iq9WR5IWtR3z8M6W7SvxWKGauz3hJ_z0ZBIs7Q"
          alt="Featured Bundle"
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-screen group-hover:scale-105 transition-transform duration-700"
        />
        <div className="relative z-10 w-full md:w-1/2 space-y-6">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-[10px] font-black uppercase tracking-widest rounded-full neon-glow-primary">
              FEATURED BUNDLE
            </span>
            <h2 className="text-4xl md:text-5xl font-headline font-black tracking-tighter italic leading-none text-white">
              VIOLET PROTOCOL
            </h2>
            <p className="text-sm text-slate-400 font-medium max-w-md">
              Equip the latest experimental tech. Includes 4 weapon blueprints, exclusive operator skin, and animated calling card.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="space-y-1">
              <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-widest line-through">12,000 KC</span>
              <span className="block text-3xl font-headline font-black text-primary">8,500 <span className="text-sm text-primary/50">KC</span></span>
            </div>
            <button className="bg-primary text-on-primary px-8 py-3 font-headline font-extrabold tracking-tighter italic rounded hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" /> ACQUIRE BUNDLE
            </button>
          </div>
        </div>
      </div>

      {/* Available Stock */}
      <div className="space-y-6">
        <h2 className="text-2xl font-headline font-black tracking-tighter italic uppercase">AVAILABLE_STOCK</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stock.map((item, i) => (
            <div key={i} className={`bg-surface-container-low rounded-xl border-t-2 ${item.borderColor} overflow-hidden group hover:bg-surface-container-high transition-all flex flex-col`}>
              <div className="p-4 flex justify-between items-start">
                <span className={`text-[10px] font-bold uppercase tracking-widest ${item.color}`}>{item.type}</span>
              </div>
              <div className="aspect-[4/3] bg-slate-950/30 flex items-center justify-center p-6 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent z-0"></div>
                <img src={item.image} alt={item.name} className="w-full h-auto relative z-10 group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <h3 className="font-headline font-extrabold tracking-tighter text-xl uppercase leading-tight">{item.name}</h3>
                <div className="flex items-end justify-between pt-4 border-t border-white/5">
                  <div className="space-y-1">
                    <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-widest">PRICE</span>
                    <span className="block text-2xl font-headline font-black text-white">{item.price} <span className="text-sm text-slate-500">KC</span></span>
                  </div>
                  <button className="bg-white/5 hover:bg-white/10 text-white border border-white/20 px-4 py-2 rounded text-xs font-bold uppercase tracking-widest transition-all">
                    PURCHASE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
