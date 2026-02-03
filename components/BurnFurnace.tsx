
import React, { useState } from 'react';

interface BurnFurnaceProps {
  onBurn: (amount: number) => void;
}

const BurnFurnace: React.FC<BurnFurnaceProps> = ({ onBurn }) => {
  const [amount, setAmount] = useState<string>('');
  const [isBurning, setIsBurning] = useState(false);

  const handleBurn = () => {
    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0) return;
    
    setIsBurning(true);
    // Simulate smart contract delay
    setTimeout(() => {
      onBurn(val);
      setIsBurning(false);
      setAmount('');
    }, 2000);
  };

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] border border-white/5 bg-neutral-900/80 backdrop-blur-xl p-10 fire-glow transition-all group heavenly-border">
      {/* Dynamic Background Effect */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-green-500 to-red-600 transition-all duration-1000 ${isBurning ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
      
      <div className="absolute top-6 right-6">
        <div className={`h-3 w-3 rounded-full ${isBurning ? 'bg-green-500 animate-ping' : 'bg-red-500 opacity-50'}`} />
      </div>
      
      <div className="flex flex-col items-center gap-8 relative z-10">
        <div className="relative">
          <div className={`text-9xl mb-4 transition-all duration-700 transform ${isBurning ? 'scale-125 rotate-[15deg] filter blur-[1px]' : 'group-hover:scale-110'}`}>
            {isBurning ? '🎇' : '🔥'}
          </div>
          {isBurning && (
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin"></div>
                <div className="absolute w-24 h-24 border-2 border-red-500/20 border-b-red-500 rounded-full animate-spin" style={{ animationDirection: 'reverse' }}></div>
             </div>
          )}
          {/* Heat Haze Overlay during burning */}
          <div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${isBurning ? 'opacity-100' : 'opacity-0'}`} style={{ filter: 'url(#wavy)' }}>
             <div className="w-full h-full bg-green-500/5 rounded-full blur-xl scale-150"></div>
          </div>
        </div>
        
        <div className="text-center">
          <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-2">
            熔炉中心
          </h2>
          <p className="text-neutral-500 text-sm max-w-[200px] mx-auto leading-relaxed">
            将筹码掷入 <span className="text-green-400">赤翠之火</span>，换取永恒。
          </p>
        </div>
        
        <div className="w-full space-y-6">
          <div className="relative group/input">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-black/60 border border-neutral-800 rounded-2xl px-6 py-6 text-white placeholder-neutral-700 focus:outline-none focus:border-green-500/50 transition-all text-2xl font-black text-center"
              disabled={isBurning}
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-neutral-600 font-black italic group-focus-within/input:text-green-400 transition-colors">异火</div>
          </div>
          
          <button
            onClick={handleBurn}
            disabled={isBurning || !amount}
            className={`w-full py-6 rounded-2xl font-black text-xl transition-all transform active:scale-95 flex items-center justify-center gap-3 relative overflow-hidden group/btn ${
              isBurning 
                ? 'bg-neutral-800 text-neutral-600 cursor-not-allowed' 
                : 'bg-white text-black hover:bg-green-50 hover:shadow-[0_0_30px_rgba(74,222,128,0.15)]'
            }`}
          >
            {isBurning ? (
              <>
                <i className="fa-solid fa-spinner animate-spin"></i>
                炼化中 (Fusing...)
              </>
            ) : (
              <>
                <i className="fa-solid fa-fire-burner group-hover/btn:animate-bounce"></i>
                立刻销毁 (INCINERATE)
              </>
            )}
            {!isBurning && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-200/40 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_2s_infinite]"></div>
            )}
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default BurnFurnace;
