
import React from 'react';
import { BurnStats } from '../types';

interface StatsBoardProps {
  stats: BurnStats;
}

const StatsBoard: React.FC<StatsBoardProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <StatCard 
        label="累计销毁总量" 
        value={stats.totalBurned.toLocaleString()} 
        subValue={`占总量 ${((stats.totalBurned / (stats.totalBurned + stats.currentSupply)) * 100).toFixed(2)}%`}
        icon="fa-fire-flame-curved"
        color="text-red-500"
      />
      <StatCard 
        label="24h 销毁速度" 
        value={`+${stats.burnRate24h}%`} 
        subValue="较昨日增加"
        icon="fa-bolt"
        color="text-orange-400"
      />
      <StatCard 
        label="当前流通供应" 
        value={stats.currentSupply.toLocaleString()} 
        subValue={`市值: $${(stats.marketCap / 1000000).toFixed(1)}M`}
        icon="fa-coins"
        color="text-yellow-500"
      />
      <StatCard 
        label="燃烧强度指数" 
        value={stats.burnVelocity.toFixed(1)} 
        subValue="每秒平均销毁"
        icon="fa-gauge-high"
        color="text-red-600"
      />
    </div>
  );
};

const StatCard = ({ label, value, subValue, icon, color }: any) => (
  <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl hover:border-red-900/50 transition-colors group">
    <div className="flex justify-between items-start mb-4">
      <span className="text-neutral-500 font-medium">{label}</span>
      <i className={`fa-solid ${icon} ${color} group-hover:scale-110 transition-transform`}></i>
    </div>
    <div className="text-2xl font-black text-white mb-1">{value}</div>
    <div className="text-xs text-neutral-600 font-mono uppercase tracking-wider">{subValue}</div>
  </div>
);

export default StatsBoard;
