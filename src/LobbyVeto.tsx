import { motion } from 'motion/react';
import { Shield, Swords, Ban, CheckCircle2 } from 'lucide-react';

export default function LobbyVeto() {
  const maps = [
    { name: 'DE_DUST2', status: 'banned', by: 'ALPHA', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8sinfHFFRh8ZpkxM3BeiZy20i9nlmRoCViO3qqR0yEGdYd5WR6odCq_dBhLWnc6MeufBxUw8ZlwoI0--IO5gcPdugdtQErEv8TOmyAdviH15flGrao-dH_1iJKsaEIPh-2DnvddNqQmu7dBEcjqUKRTtS8HDvbJy2qYEljxegIut5W88d8i016CXiJAIfZniumE6VXfnFzN3a_a_0it3tB4awrGYrEDG9b2DGFXW9VAlScBlahhfOcMqt9pUmUSjcSTJ0OJ2Qgg' },
    { name: 'DE_INFERNO', status: 'banned', by: 'BRAVO', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe-GZBFXpeGVrAwRt7VWn6ZjuE4Fmf9e_pxEvT8v0qnTLpP3wsnF7PU7e1JnideO6bsFU0z7T1V7hZFw15GORww2bYu0b2xKJAvfjlKcNJeYNT7afDKxOPhuSaiKC-yl78p6V3d86fqcGHjG1aG85bSPtJ8ajQ-SWSvXihetnfHZpLeWmQlqQswxTMf7wcCOn4pzpjKVM1wmkHjst7NdPvLcSbLrqiSjKfiz1-c5kjJTcGPEiWMpITVmCoSP5sAN5KOP6wPsxenQ' },
    { name: 'DE_NUKE', status: 'banned', by: 'ALPHA', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPmMTbWbbIpXnmAXrklSJQZVs29h_St066IgQtjMn_8ZmHm8mlAD2_vX-bvi-Nq9W2GsNY8uZmo5874ryOeDQyW1d7Kj3x3_yD9A2FMDWBuWoKgHv_ZMmdKF0Zd274EPcRginfDZPvj2qcNniQ6HGlXMprWc6KzooXjn040W8w2WkLv2gWirZzrOscUIVnf_zpV8ayPtsn_0d-U19-CBFp-39RT4Izpsyxyferkqvq6STlcIqs2qp0KW7EcadftismQbUKtRMRYg' },
    { name: 'DE_MIRAGE', status: 'picked', by: 'SYSTEM', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8sinfHFFRh8ZpkxM3BeiZy20i9nlmRoCViO3qqR0yEGdYd5WR6odCq_dBhLWnc6MeufBxUw8ZlwoI0--IO5gcPdugdtQErEv8TOmyAdviH15flGrao-dH_1iJKsaEIPh-2DnvddNqQmu7dBEcjqUKRTtS8HDvbJy2qYEljxegIut5W88d8i016CXiJAIfZniumE6VXfnFzN3a_a_0it3tB4awrGYrEDG9b2DGFXW9VAlScBlahhfOcMqt9pUmUSjcSTJ0OJ2Qgg' },
    { name: 'DE_TRAIN', status: 'available', by: '', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIdHALUODDB2YQ1sJO1AyDmqO61L591Iv2tmzMonI_9GA99Gzl1gZ_A99X40aQGaSKR_fEb6z6WaCBMi_6ihvr8r883dmTeNedoy5m3pbXf9FdpfMJ9hkqt8TKanQtJxxU9yOUdHfwuIovjc_3rZHy_jXlBjV2yH-yqdrxLXFzJzymajJliu0ZTV-y6epAbyqLen01c9VJl8iW2N-a_jE7ku1RxjzHnSFOwUMxhOMjPLkDaIprp2E0Te2Qq3_IKg9QgbuxIFvfpQ' },
  ];

  const teamAlpha = [
    { name: 'CYPHER', elo: '2450', avatar: 'https://i.pravatar.cc/150?u=cypher' },
    { name: 'GHOST', elo: '2390', avatar: 'https://i.pravatar.cc/150?u=ghost' },
    { name: 'VIPER', elo: '2410', avatar: 'https://i.pravatar.cc/150?u=viper' },
    { name: 'JESTER', elo: '2385', avatar: 'https://i.pravatar.cc/150?u=jester' },
    { name: 'RONIN', elo: '2420', avatar: 'https://i.pravatar.cc/150?u=ronin' },
  ];

  const teamBravo = [
    { name: 'REAPER', elo: '2480', avatar: 'https://i.pravatar.cc/150?u=reaper' },
    { name: 'NOVA', elo: '2415', avatar: 'https://i.pravatar.cc/150?u=nova' },
    { name: 'ECHO', elo: '2395', avatar: 'https://i.pravatar.cc/150?u=echo' },
    { name: 'BLAZE', elo: '2430', avatar: 'https://i.pravatar.cc/150?u=blaze' },
    { name: 'TITAN', elo: '2405', avatar: 'https://i.pravatar.cc/150?u=titan' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-surface-container-low p-6 rounded-xl border border-white/5">
        <div className="space-y-1 text-center md:text-left">
          <h1 className="text-3xl font-headline font-black tracking-tighter italic uppercase">LOBBY VETO</h1>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">SESSION ID: #8842-X9 // COMPETITIVE 5V5</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-widest">STATUS</span>
            <span className="block text-lg font-headline font-bold text-secondary animate-pulse">MAP PICKED</span>
          </div>
          <div className="h-10 w-px bg-white/10"></div>
          <div className="text-center">
            <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-widest">STARTING IN</span>
            <span className="block text-3xl font-headline font-black text-primary">00:45</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Team Alpha */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between border-b border-primary/30 pb-2">
            <div className="flex items-center gap-2 text-primary">
              <Shield className="w-5 h-5" />
              <h2 className="font-headline font-black tracking-tighter italic text-xl">TEAM ALPHA</h2>
            </div>
            <span className="text-xs font-bold text-slate-400">AVG ELO: 2411</span>
          </div>
          <div className="space-y-2">
            {teamAlpha.map((player, i) => (
              <div key={i} className="flex items-center gap-3 bg-surface-container-high/50 p-2 rounded hover:bg-surface-container-high transition-colors">
                <img src={player.avatar} alt={player.name} className="w-8 h-8 rounded bg-slate-800" />
                <div className="flex-1">
                  <span className="block text-sm font-bold uppercase">{player.name}</span>
                  <span className="block text-[10px] text-slate-500 font-bold">ELO: {player.elo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map Pool */}
        <div className="lg:col-span-6 space-y-4">
          <div className="text-center space-y-1">
            <h2 className="font-headline font-black tracking-tighter italic text-xl uppercase">ACTIVE MAP POOL</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">FINAL SELECTION LOCKED</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {maps.map((map, i) => (
              <div key={i} className={`relative rounded-lg overflow-hidden border-2 ${map.status === 'picked' ? 'border-secondary shadow-[0_0_20px_rgba(74,225,118,0.2)]' : map.status === 'banned' ? 'border-error/30 opacity-60 grayscale' : 'border-white/10'}`}>
                <div className="aspect-video relative">
                  <img src={map.image} alt={map.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
                  
                  {/* Status Overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    {map.status === 'banned' && (
                      <>
                        <Ban className="w-12 h-12 text-error mb-2 drop-shadow-lg" />
                        <span className="text-error font-black tracking-widest text-sm uppercase bg-background/80 px-2 py-1 rounded">BANNED BY {map.by}</span>
                      </>
                    )}
                    {map.status === 'picked' && (
                      <>
                        <CheckCircle2 className="w-12 h-12 text-secondary mb-2 drop-shadow-lg" />
                        <span className="text-secondary font-black tracking-widest text-sm uppercase bg-background/80 px-2 py-1 rounded">SELECTED</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="p-3 bg-surface-container-low text-center">
                  <span className="font-headline font-bold uppercase tracking-widest text-sm">{map.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Bravo */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between border-b border-error/30 pb-2">
            <div className="flex items-center gap-2 text-error">
              <Swords className="w-5 h-5" />
              <h2 className="font-headline font-black tracking-tighter italic text-xl">TEAM BRAVO</h2>
            </div>
            <span className="text-xs font-bold text-slate-400">AVG ELO: 2425</span>
          </div>
          <div className="space-y-2">
            {teamBravo.map((player, i) => (
              <div key={i} className="flex items-center gap-3 bg-surface-container-high/50 p-2 rounded hover:bg-surface-container-high transition-colors flex-row-reverse text-right">
                <img src={player.avatar} alt={player.name} className="w-8 h-8 rounded bg-slate-800" />
                <div className="flex-1">
                  <span className="block text-sm font-bold uppercase">{player.name}</span>
                  <span className="block text-[10px] text-slate-500 font-bold">ELO: {player.elo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
