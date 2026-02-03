
export interface BurnStats {
  totalBurned: number;
  burnRate24h: number;
  currentSupply: number;
  marketCap: number;
  burnVelocity: number;
  dividendPool: number; // Current USDT in pool
  totalDistributed: number; // Total rewards paid out
}

export interface UserStats {
  address: string;
  burnPower: number;
  tier: 'Ember' | 'Flame' | 'Lava' | 'King';
  claimableRewards: number;
  lastBurnTimestamp: number;
}

export interface BurnerRank {
  address: string;
  amount: number;
  rank: number;
  isKing?: boolean;
}
