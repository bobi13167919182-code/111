
import React from 'react';
import { BurnerRank } from '../types';

interface LeaderboardProps {
  burners: BurnerRank[];
}

const Leaderboard: React.FC<LeaderboardProps> = ({ burners }) => {
  return (
    <div className="bg-neutral-900/50 backdrop-blur-md rounded-3xl border border-neutral-800 overflow-hidden">
      <div className="p-6 border-b border-neutral-800 flex justify-between items-center bg-neutral-900">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <i className="fa-solid fa-crown text-yellow-500"></i>
          燃烧英雄榜
        </h3>
        <span className="text-xs font-bold text-neutral-500 uppercase">实时更新</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-black/20 text-neutral-500 text-sm">
            <tr>
              <th className="px-6 py-4 font-medium">排名</th>
              <th className="px-6 py-4 font-medium">地址</th>
              <th className="px-6 py-4 font-medium text-right">销毁数量</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800">
            {burners.map((burner) => (
              <tr key={burner.address} className={`hover:bg-red-500/5 transition-colors group ${burner.rank === 1 ? 'bg-yellow-500/5' : ''}`}>
                <td className="px-6 py-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    burner.rank === 1 ? 'bg-yellow-500 text-black' : 
                    burner.rank === 2 ? 'bg-gray-300 text-black' : 
                    burner.rank === 3 ? 'bg-orange-400 text-black' : 'text-neutral-400'
                  }`}>
                    {burner.rank}
                  </div>
                </td>
                <td className="px-6 py-4 font-mono text-neutral-300">
                  {burner.address.slice(0, 6)}...{burner.address.slice(-4)}
                  {burner.rank === 1 && <i className="fa-solid fa-fire ml-2 text-red-500"></i>}
                </td>
                <td className="px-6 py-4 text-right font-bold text-white">
                  {burner.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;
