
import React from 'react';

interface DividendPanelProps {
  poolAmount: number;
  claimable: number;
  onClaim: () => void;
  burnPower: number;
  tier: string;
}

const DividendPanel: React.FC<DividendPanelProps> = ({ poolAmount, claimable, onClaim, burnPower, tier }) => {
  return (
    <div className="bg-gradient-to-br from-neutral-900 to-black border border-orange-900/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
      <div className="absolute -right-12 -top-12 w-32 h-32 bg-orange-600/10 rounded-full blur-3xl"></div>
      
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2 text-orange-400">
          <i className="fa-solid fa-hand-holding-dollar"></i>
          烈焰收益中心
        </h3>
        <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-tighter ${
          tier === 'King' ? 'bg-yellow-500 text-black' : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
        }`}>
          {tier} 等级
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-black/40 p-4 rounded-2xl border border-neutral-800">
          <div className="text-neutral-500 text-xs mb-1">当前分红池</div>
          <div className="text-xl font-black text-white">${poolAmount.toLocaleString()}</div>
        </div>
        <div className="bg-black/40 p-4 rounded-2xl border border-neutral-800">
          <div className="text-neutral-500 text-xs mb-1">我的燃烧值 (BP)</div>
          <div className="text-xl font-black text-orange-500">{burnPower.toLocaleString()}</div>
        </div>
      </div>

      <div className="bg-orange-600/5 border border-orange-600/20 p-5 rounded-2xl mb-6">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-neutral-400 text-xs mb-1">待领取手续费分红</div>
            <div className="text-3xl font-black text-white flex items-baseline gap-2">
              {claimable.toFixed(4)} <span className="text-sm font-normal text-neutral-500 uppercase">USDT</span>
            </div>
          </div>
          <button 
            onClick={onClaim}
            disabled={claimable <= 0}
            className={`px-6 py-3 rounded-xl font-bold transition-all transform active:scale-95 ${
              claimable > 0 
                ? 'bg-white text-black hover:bg-orange-100 shadow-lg' 
                : 'bg-neutral-800 text-neutral-600 cursor-not-allowed'
            }`}
          >
            领取分红
          </button>
        </div>
      </div>

      <div className="text-xs text-neutral-500 italic flex items-center gap-2">
        <i className="fa-solid fa-circle-info"></i>
        分红基于全网交易手续费的 3% 实时注入，每 24h 自动计算权益。
      </div>
    </div>
  );
};

export default DividendPanel;
