
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import BurnFurnace from './components/BurnFurnace';
import StatsBoard from './components/StatsBoard';
import Leaderboard from './components/Leaderboard';
import DividendPanel from './components/DividendPanel';
import { BurnStats, BurnerRank, UserStats } from './types';
import { getOracleInsight } from './services/gemini';

const HeavenlyFireTongues: React.FC = () => {
  const tongues = useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      left: `${(i * 12.5) + (Math.random() * 5)}%`,
      width: `${Math.random() * 15 + 10}%`,
      height: `${Math.random() * 40 + 20}vh`,
      duration: `${Math.random() * 3 + 2}s`,
      delay: `${Math.random() * 2}s`,
      color: i % 2 === 0 ? 'rgba(220, 38, 38, 0.4)' : 'rgba(22, 163, 74, 0.3)',
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {tongues.map((t) => (
        <div
          key={t.id}
          className="flame-tongue"
          style={{
            left: t.left,
            width: t.width,
            height: t.height,
            background: `linear-gradient(to top, ${t.color}, transparent)`,
            animation: `flame-waver ${t.duration} ease-in-out infinite`,
            animationDelay: t.delay,
          }}
        />
      ))}
    </div>
  );
};

const BackgroundEmbers: React.FC = () => {
  const embers = useMemo(() => {
    return Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 5 + 2}px`,
      duration: `${Math.random() * 5 + 3}s`,
      delay: `${Math.random() * 12}s`,
      opacity: Math.random() * 0.5 + 0.3,
      color: Math.random() > 0.5 
        ? 'radial-gradient(circle, #4ade80 0%, transparent 80%)' 
        : 'radial-gradient(circle, #ef4444 0%, transparent 80%)',
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {embers.map((ember) => (
        <div
          key={ember.id}
          className="ember"
          style={{
            left: ember.left,
            bottom: '-20px',
            width: ember.size,
            height: ember.size,
            opacity: ember.opacity,
            background: ember.color,
            animation: `ember-rise ${ember.duration} linear infinite`,
            animationDelay: ember.delay,
          }}
        />
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [stats, setStats] = useState<BurnStats>({
    totalBurned: 50000000,
    burnRate24h: 8.45,
    currentSupply: 950000000,
    marketCap: 1250000,
    burnVelocity: 14.2,
    dividendPool: 32.8,
    totalDistributed: 480,
  });

  const [user, setUser] = useState<UserStats>({
    address: '0xUSER...1234',
    burnPower: 0,
    tier: 'Ember',
    claimableRewards: 0,
    lastBurnTimestamp: Date.now(),
  });

  const [burners, setBurners] = useState<BurnerRank[]>([
    { address: '0x71C7...E12A', amount: 8500000, rank: 1 },
    { address: '0x2506...4F31', amount: 6200000, rank: 2 },
    { address: '0xAb58...4570', amount: 4100000, rank: 3 },
    { address: '0x1c3b...e4a2', amount: 2800000, rank: 4 },
    { address: '0x8f2a...c9d1', amount: 1500000, rank: 5 },
  ]);

  const [oracleInsight, setOracleInsight] = useState<string>("正在连接异火先知...");
  const [isOracleLoading, setIsOracleLoading] = useState(false);

  const fetchOracle = useCallback(async () => {
    setIsOracleLoading(true);
    const insight = await getOracleInsight(stats);
    setOracleInsight(insight);
    setIsOracleLoading(false);
  }, [stats]);

  useEffect(() => {
    fetchOracle();
  }, []);

  const handleNewBurn = (amount: number) => {
    if (!isConnected) {
      alert("请先连接钱包！");
      return;
    }
    setStats(prev => ({
      ...prev,
      totalBurned: prev.totalBurned + amount,
      currentSupply: prev.currentSupply - amount,
      burnVelocity: prev.burnVelocity + (amount / 3600),
      dividendPool: prev.dividendPool + (amount * 0.05),
    }));

    const newBP = user.burnPower + amount;
    let newTier: 'Ember' | 'Flame' | 'Lava' | 'King' = 'Ember';
    if (newBP > 1000000) newTier = 'King';
    else if (newBP > 100000) newTier = 'Lava';
    else if (newBP > 10000) newTier = 'Flame';

    setUser(prev => ({
      ...prev,
      burnPower: newBP,
      tier: newTier,
      lastBurnTimestamp: Date.now(),
    }));

    setBurners(prev => {
        const newBurners = [...prev];
        const userIndex = newBurners.findIndex(b => b.address === user.address);
        if (userIndex > -1) {
            newBurners[userIndex].amount += amount;
        } else {
            newBurners.push({ address: user.address, amount: amount, rank: 99 });
        }
        return newBurners.sort((a, b) => b.amount - a.amount).map((b, i) => ({ ...b, rank: i + 1 }));
    });
    
    fetchOracle();
  };

  const handleClaim = () => {
    if (!isConnected) return;
    alert(`成功领取 ${user.claimableRewards.toFixed(4)} USDT!`);
    setUser(prev => ({ ...prev, claimableRewards: 0 }));
  };

  const toggleConnection = () => {
    setIsConnected(!isConnected);
  };

  return (
    <div className="min-h-screen burn-gradient selection:bg-green-500/30 overflow-x-hidden">
      <BackgroundEmbers />
      <HeavenlyFireTongues />
      
      {/* Navigation */}
      <nav className="border-b border-white/5 bg-black/60 backdrop-blur-2xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-tr from-green-600 to-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-green-600/20 group-hover:rotate-12 transition-all duration-500">
              <i className="fa-solid fa-fire text-white text-xl animate-pulse"></i>
            </div>
            <span className="text-2xl font-black tracking-tighter text-white uppercase italic lava-text">
              异火
            </span>
          </div>
          
          <div className="flex items-center gap-3 md:gap-6">
             <a 
               href="https://x.com/yh_bsc_" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="flex items-center gap-2 px-3 md:px-5 py-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 hover:bg-blue-500 hover:text-white rounded-full transition-all transform active:scale-95 shadow-[0_0_20px_rgba(59,130,246,0.15)] group"
               title="Follow us on X (Twitter)"
             >
               <i className="fa-brands fa-x-twitter text-lg group-hover:animate-bounce"></i>
               <span className="font-bold text-xs md:text-sm tracking-wide hidden sm:inline">FOLLOW X</span>
             </a>

             {isConnected ? (
               <div className="flex items-center gap-4">
                  <div className="hidden sm:flex flex-col items-end leading-tight">
                    <span className="text-[11px] text-neutral-500 font-bold">钱包地址</span>
                    <span className="text-sm text-white font-mono font-bold tracking-tight">{user.address}</span>
                  </div>
                  <button 
                    onClick={toggleConnection}
                    className="bg-white text-black px-6 py-2.5 rounded-full font-bold hover:bg-neutral-200 transition-all transform active:scale-95 shadow-lg text-sm"
                  >
                    已连接
                  </button>
               </div>
             ) : (
               <button 
                 onClick={toggleConnection}
                 className="bg-gradient-to-r from-red-600 to-green-600 text-white px-8 py-2.5 rounded-full font-bold hover:brightness-110 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-red-900/20 relative overflow-hidden group"
               >
                 <span className="relative z-10">连接钱包</span>
                 <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
               </button>
             )}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-12 relative z-20">
        {/* Oracle Section */}
        <div className="mb-12 relative bg-neutral-900/40 border border-white/5 rounded-[2.5rem] p-8 md:p-12 overflow-hidden group backdrop-blur-md shadow-2xl">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600/10 to-green-600/10 blur-xl opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs font-bold uppercase tracking-widest">
                <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
                Heavenly Flame Oracle
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white leading-none italic uppercase">
                异火重燃，<br />
                <span className="lava-text">
                  赤翠交织化荣光
                </span>
              </h1>
              <div className="bg-black/60 border-l-4 border-green-600 p-8 rounded-r-3xl text-xl text-neutral-200 relative min-h-[120px] flex items-center italic shadow-inner">
                {isOracleLoading ? "先知正在观测火势..." : `"${oracleInsight}"`}
              </div>
            </div>
            <div className="bg-black/80 backdrop-blur-xl border border-white/10 p-10 rounded-[3rem] text-center space-y-4 shadow-2xl relative overflow-hidden heavenly-border">
               <div className="absolute inset-0 bg-gradient-to-b from-green-500/5 to-transparent pointer-events-none"></div>
               <div className="text-sm text-neutral-500 uppercase tracking-widest font-bold">全网分红总额</div>
               <div className="text-6xl font-black text-white tracking-tighter animate-flicker">
                 ${stats.totalDistributed.toLocaleString()}
               </div>
               <div className="text-xs text-neutral-500 flex items-center justify-center gap-2 font-bold bg-neutral-900/80 py-2 px-4 rounded-full w-fit mx-auto border border-white/5">
                 <i className="fa-solid fa-bolt text-green-500"></i>
                 赤火主攻，翠火主御
               </div>
            </div>
          </div>
        </div>

        {/* Stats Board */}
        <StatsBoard stats={stats} />
        
        <div className="grid lg:grid-cols-12 gap-8 items-start pb-20">
          <div className="lg:col-span-4 space-y-8">
            <div className="relative group">
               <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-green-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
               <BurnFurnace onBurn={handleNewBurn} />
            </div>
            <DividendPanel 
              poolAmount={stats.dividendPool} 
              claimable={user.claimableRewards} 
              onClaim={handleClaim}
              burnPower={user.burnPower}
              tier={user.tier}
            />
          </div>

          <div className="lg:col-span-8 space-y-8">
            <Leaderboard burners={burners} />
            
            <div className="grid md:grid-cols-2 gap-8">
               <div className="bg-neutral-900/60 backdrop-blur-xl rounded-[2rem] border border-white/5 p-8 h-full hover:bg-neutral-900/80 transition-all group relative overflow-hidden shadow-xl">
                  <div className="absolute -top-10 -left-10 w-32 h-32 bg-green-500/10 rounded-full blur-2xl"></div>
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <i className="fa-solid fa-fire-flame-curved text-green-500"></i>
                    </div>
                    异火法则
                  </h3>
                  <div className="space-y-6 relative z-10">
                    <div className="space-y-2">
                      <div className="font-bold text-white text-sm uppercase tracking-wide flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        焚毁即通缩
                      </div>
                      <div className="text-xs text-neutral-500 leading-relaxed">每一次燃烧都会增加 “异火” 代币的稀缺性，将价值注入每一个持有者。</div>
                    </div>
                    <div className="space-y-2">
                      <div className="font-bold text-white text-sm uppercase tracking-wide flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        翠焰分红
                      </div>
                      <div className="text-xs text-neutral-500 leading-relaxed">持有燃烧值 (BP) 的用户将按比例实时瓜分 3% 的全网手续费池。</div>
                    </div>
                    <div className="space-y-2">
                      <div className="font-bold text-white text-sm uppercase tracking-wide flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                        永恒王座
                      </div>
                      <div className="text-xs text-neutral-500 leading-relaxed">燃烧最多的勇士将获得“异火王”称号，并获得额外的加权分红比例。</div>
                    </div>
                  </div>
               </div>

               <div className="bg-neutral-900/60 backdrop-blur-xl rounded-[2rem] border border-white/5 p-8 relative overflow-hidden group shadow-xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl group-hover:bg-green-500/10 transition-all"></div>
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-white">
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                      <i className="fa-solid fa-bolt-lightning text-red-500 animate-pulse"></i>
                    </div>
                    焚烧实况
                  </h3>
                  <div className="space-y-4 relative z-10">
                    {burners.length === 0 ? (
                      <div className="text-center py-12 text-neutral-600 text-sm italic">
                        火星四溅，等待首位投币者...
                      </div>
                    ) : (
                      burners.slice(0, 4).map((burner, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-black/60 rounded-2xl text-sm border border-white/5 hover:border-green-500/30 transition-all transform hover:-translate-x-1">
                          <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-full bg-red-600/10 flex items-center justify-center">
                               <i className="fa-solid fa-fire-alt text-red-500 text-xs"></i>
                             </div>
                             <span className="text-neutral-400 font-mono tracking-tight">{burner.address.slice(0, 8)}...</span>
                          </div>
                          <span className={`${i % 2 === 0 ? 'text-green-400' : 'text-red-500'} font-black`}>
                            -{ burner.amount.toLocaleString() } 异火
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                  <button className="w-full mt-6 py-3 text-xs font-black text-neutral-500 hover:text-white transition-all uppercase tracking-[0.2em] border border-white/10 rounded-xl hover:bg-white/10">
                    查看完整区块链数据
                  </button>
               </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-16 mt-20 text-center relative z-20 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-6 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
             <i className="fa-solid fa-shield-halved text-green-500"></i>
             <span className="text-xs font-bold uppercase tracking-widest">已通过异火安防审计</span>
          </div>
          <p className="text-neutral-600 text-sm uppercase tracking-[0.3em] font-black">
            异火 协议 &copy; 2024 - 赤红为骨，翠绿为魂
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
