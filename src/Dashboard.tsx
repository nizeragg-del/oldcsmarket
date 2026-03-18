import { motion } from 'motion/react';
import { PlusCircle } from 'lucide-react';

export default function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto space-y-8"
    >
      <div className="grid grid-cols-12 gap-6">
        {/* Hero Section */}
        <div className="col-span-12 lg:col-span-8 relative overflow-hidden rounded-xl bg-surface-container-low group min-h-[340px] flex items-end p-10">
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-background via-transparent to-transparent"></div>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1kHApE85jEk3C_evDTwHnqYmYl_2LniRZWao-rB_mXqcwJE_4514vYJrwEz6x_cR-naIMYyCHmRdHxLIbg568XZobWrwsiE7S_E0i8Kx4B4B8kbEDIiO_W8ytIBgYERFyGNbZNbtl7Wq4G6eTIn5YDTczTh7KArRhXoG8idg7gOrm_jfuNh0rFR3dQZ1xYAfmUR8VX9aEkOZJ1aDmOjDhDL02_fPi2BzTXw4-OPOB0fhSI5GlJaU9b8w0AMFGckXWaXMmcdlTGw"
            alt="Tactical Gaming Environment"
            className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700"
          />
          <div className="relative z-10 space-y-6">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary text-[10px] font-black uppercase tracking-widest rounded-full shadow-[0_0_15px_rgba(74,225,118,0.2)]">
                SEASON 04 LIVE
              </span>
              <h1 className="text-5xl md:text-6xl font-headline font-black tracking-tighter italic leading-none">
                READY FOR THE<br />NEXT DROP?
              </h1>
            </div>
            <div className="flex gap-4">
              <button className="bg-gradient-to-r from-primary to-primary-container px-8 py-3 font-headline font-extrabold tracking-tighter italic text-on-primary-container rounded shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:brightness-110 transition-all">
                PLAY MATCH
              </button>
              <button className="bg-surface-bright/50 backdrop-blur-md px-8 py-3 font-headline font-extrabold tracking-tighter italic border border-outline-variant/30 hover:bg-surface-bright transition-all">
                VIEW SCHEDULE
              </button>
            </div>
          </div>
        </div>

        {/* Profile Stat Card */}
        <div className="col-span-12 lg:col-span-4 glass-panel rounded-xl p-8 flex flex-col justify-between border border-white/5">
          <div className="space-y-1">
            <span className="text-[10px] text-on-surface-variant font-bold tracking-[0.2em] uppercase">GLOBAL RANKING</span>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-headline font-black text-primary">#1,402</span>
              <span className="text-secondary text-sm font-bold">▲ 12</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-6 mt-6">
            <div className="space-y-1 text-center">
              <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-widest">K/D</span>
              <span className="block text-xl font-headline font-bold">1.84</span>
            </div>
            <div className="space-y-1 text-center">
              <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-widest">WIN%</span>
              <span className="block text-xl font-headline font-bold">58.2</span>
            </div>
            <div className="space-y-1 text-center">
              <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-widest">MATCH</span>
              <span className="block text-xl font-headline font-bold">422</span>
            </div>
          </div>
        </div>

        {/* Loadout Section */}
        <div className="col-span-12 space-y-4">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <h2 className="text-2xl font-headline font-black tracking-tighter italic">EQUIPPED LOADOUT</h2>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">ACTIVE TERMINAL CONFIGURATION</p>
            </div>
            <button className="text-primary text-[10px] font-bold tracking-widest hover:underline uppercase">MANAGE INVENTORY</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Card 1 */}
            <div className="bg-surface-container-low p-4 rounded-lg group cursor-pointer hover:bg-surface-container-high transition-colors border-l-2 border-primary-container">
              <div className="aspect-square bg-slate-950/50 rounded flex items-center justify-center p-4 mb-4">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAn41oROTpQwhnaYPEbb2JrMBxtEMOo6ynUJyat5T7F5QuEkpIAPTPmyT3GrjyGkCC2RM1oV_r1VgOrZGkOIcnw3Ecbw87qeT2rNM6laFmAA-zmPUZA4JSLiUClgFoxuJ_CtLufaUEUQYo7ZQ4pwDJhoMF57JG9MD9rnDC5sz51ZjGEUuuAp73vhlGv0WOuhJhwu9o4jZev_XNYK5erRjh88ABWpIjMpHxSJFq6dzgTO5-qWKZRuSZIaNT7zBr6sWsI9SfR1W82XA" alt="AK-47 Skin" className="w-full h-auto opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all" />
              </div>
              <span className="text-[10px] text-primary font-bold uppercase tracking-widest">RIFLE</span>
              <h3 className="font-headline font-extrabold tracking-tighter text-lg leading-tight uppercase">AK-47 | NEON RIDER</h3>
            </div>
            {/* Card 2 */}
            <div className="bg-surface-container-low p-4 rounded-lg group cursor-pointer hover:bg-surface-container-high transition-colors border-l-2 border-indigo-400">
              <div className="aspect-square bg-slate-950/50 rounded flex items-center justify-center p-4 mb-4">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjJiqSSgmq10DJ6cbWx2YvGPjJLhlIfUHd_iRV_5ntzw0fNZm-q58ioxVZl5UOl7TQ4xEFvndYALV-E4MRE6R4U8sLNAJ4-GrzTM7t_FGf8l5UT5gTRe397JoVXj2vCPUmLyQmbWBnAZEp4bHoP9tVRj_SrHdT-3Iw_G_DItXdZN_hw5H6qN1aRUr-knR7QdLRzROQnTU-Jvkfs21hhhprLgsjuHjWGr22ry3zNNTAxfP9oZsNF1aca-EZMLTq2a6wZ9Iu4VToew" alt="AWP Skin" className="w-full h-auto opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all" />
              </div>
              <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">SNIPER</span>
              <h3 className="font-headline font-extrabold tracking-tighter text-lg leading-tight uppercase">AWP | DRAGON LORE</h3>
            </div>
            {/* Card 3 */}
            <div className="bg-surface-container-low p-4 rounded-lg group cursor-pointer hover:bg-surface-container-high transition-colors border-l-2 border-slate-500">
              <div className="aspect-square bg-slate-950/50 rounded flex items-center justify-center p-4 mb-4">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfUey-0xeEQrMYz6tdGZwhTwQEEbjz39sQpPH0M55CgmAVj4-QLq2vuCfxpO5RoBirFdi2JWoz454viTBt8JSpiHRMTFbFpafe5bEChC8O956T9p5b1tdspVq8N4HG2aswvgecdoqEEz-pY1alkjqZlawgjtfGCTfkrKyJFf5qoKp-xeXRZBjWRq85W6R-k3LAh2TFmwiGi7C0cnZtyhB77cNyOtSavnWDa3gPNnZMbfQcU9qm3IN7ta47NXcZSCn2eIAbxf7zKg" alt="Deagle Skin" className="w-full h-auto opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all" />
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">PISTOL</span>
              <h3 className="font-headline font-extrabold tracking-tighter text-lg leading-tight uppercase">D_EAGLE | HYPNOTIC</h3>
            </div>
            {/* Card 4 Empty */}
            <div className="bg-surface-container-low/50 border-2 border-dashed border-white/5 p-4 rounded-lg flex flex-col items-center justify-center group cursor-pointer hover:border-primary/20 transition-all">
              <PlusCircle className="w-8 h-8 text-slate-700 group-hover:text-primary/40 mb-2" />
              <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">EMPTY SLOT</span>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="col-span-12 lg:col-span-7 space-y-4">
          <h2 className="text-xl font-headline font-black tracking-tighter italic uppercase">RECENT ACTIVITY</h2>
          <div className="space-y-2">
            {[
              { status: 'WIN', map: 'DE_DUST2', time: '16:12', ago: '24 MINS AGO', lp: '+24 LP', color: 'text-secondary', bg: 'bg-secondary' },
              { status: 'LOSS', map: 'DE_MIRAGE', time: '9:16', ago: '3 HOURS AGO', lp: '-18 LP', color: 'text-error', bg: 'bg-error', opacity: 'opacity-80' },
              { status: 'WIN', map: 'DE_INFERNO', time: '16:8', ago: '1 DAY AGO', lp: '+32 LP', color: 'text-secondary', bg: 'bg-secondary' },
            ].map((match, i) => (
              <div key={i} className={`flex items-center justify-between p-4 bg-surface-container-high/50 rounded-lg hover:bg-surface-container-high transition-all ${match.opacity || ''}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-1.5 h-10 ${match.bg} rounded-full`}></div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`font-headline font-bold uppercase text-lg italic ${match.status === 'LOSS' ? 'text-on-surface-variant' : ''}`}>{match.status}</span>
                      <span className="text-[10px] text-slate-500 font-bold uppercase">{match.map} • {match.time}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">{match.ago}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`${match.color} font-headline font-bold text-lg`}>{match.lp}</span>
                  <div className="flex gap-1 justify-end mt-1">
                    <span className={`w-3 h-1 ${match.bg} rounded-full`}></span>
                    <span className={`w-3 h-1 ${match.bg} rounded-full`}></span>
                    <span className={`w-3 h-1 ${match.bg}/20 rounded-full`}></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Trends */}
        <div className="col-span-12 lg:col-span-5 space-y-4">
          <h2 className="text-xl font-headline font-black tracking-tighter italic uppercase">MARKET TRENDS</h2>
          <div className="bg-surface-container-low rounded-xl overflow-hidden border border-white/5">
            <table className="w-full text-left text-xs uppercase tracking-widest">
              <thead className="bg-white/5 text-slate-500 font-bold">
                <tr>
                  <th className="px-6 py-3">ASSET</th>
                  <th className="px-6 py-3 text-right">VALUE</th>
                  <th className="px-6 py-3 text-right">CHANGE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { name: 'M4A4 | HOWL', value: '8,200 KC', change: '+4.2%', color: 'text-secondary' },
                  { name: 'GLOCK-18 | FADE', value: '1,450 KC', change: '+1.8%', color: 'text-secondary' },
                  { name: 'KARAMBIT | DOPPLER', value: '4,900 KC', change: '-0.4%', color: 'text-error' },
                  { name: 'USP-S | PRINTSTREAM', value: '850 KC', change: '+12.4%', color: 'text-secondary' },
                ].map((item, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-bold">{item.name}</td>
                    <td className="px-6 py-4 text-right font-headline text-primary">{item.value}</td>
                    <td className={`px-6 py-4 text-right ${item.color} font-bold`}>{item.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-4 bg-white/5 text-center">
              <button className="text-slate-400 font-bold text-[10px] hover:text-indigo-400 transition-colors uppercase tracking-widest">OPEN MARKETPLACE HUB</button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
