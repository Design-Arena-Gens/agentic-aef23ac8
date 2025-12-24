'use client';

interface MarketSelectorProps {
  selectedMarket: string;
  onSelectMarket: (market: string) => void;
}

const markets = [
  { id: 'BTC/USDT', name: 'Bitcoin', icon: '₿', category: 'Crypto' },
  { id: 'ETH/USDT', name: 'Ethereum', icon: 'Ξ', category: 'Crypto' },
  { id: 'SOL/USDT', name: 'Solana', icon: '◎', category: 'Crypto' },
  { id: 'BNB/USDT', name: 'BNB', icon: '◈', category: 'Crypto' },
  { id: 'DOGE/USDT', name: 'Dogecoin', icon: 'Ð', category: 'Meme' },
  { id: 'SHIB/USDT', name: 'Shiba Inu', icon: '🐕', category: 'Meme' },
  { id: 'PEPE/USDT', name: 'Pepe', icon: '🐸', category: 'Meme' },
  { id: 'EUR/USD', name: 'Euro/Dollar', icon: '€', category: 'Forex' },
  { id: 'GBP/USD', name: 'Pound/Dollar', icon: '£', category: 'Forex' },
  { id: 'USD/JPY', name: 'Dollar/Yen', icon: '¥', category: 'Forex' },
  { id: 'XAU/USD', name: 'Gold', icon: '🥇', category: 'Commodities' },
  { id: 'XAG/USD', name: 'Silver', icon: '🥈', category: 'Commodities' },
];

export default function MarketSelector({ selectedMarket, onSelectMarket }: MarketSelectorProps) {
  const categories = Array.from(new Set(markets.map(m => m.category)));

  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-4">
      <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
        <span>🌐</span> Select Market
      </h3>
      
      {categories.map(category => (
        <div key={category} className="mb-4">
          <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-2">{category}</h4>
          <div className="flex flex-wrap gap-2">
            {markets
              .filter(m => m.category === category)
              .map(market => (
                <button
                  key={market.id}
                  onClick={() => onSelectMarket(market.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedMarket === market.id
                      ? 'bg-trading-green text-black'
                      : 'bg-dark-bg text-gray-300 hover:bg-dark-border'
                  }`}
                >
                  <span className="mr-1">{market.icon}</span>
                  {market.id}
                </button>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
