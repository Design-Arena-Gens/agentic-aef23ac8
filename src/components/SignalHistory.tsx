'use client';

import { Signal } from '@/utils/indicators';

interface SignalHistoryProps {
  signals: Signal[];
}

export default function SignalHistory({ signals }: SignalHistoryProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'BUY': return 'text-trading-green bg-trading-green/10';
      case 'SELL': return 'text-trading-red bg-trading-red/10';
      case 'PUMP_ALERT': return 'text-trading-gold bg-trading-gold/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'BUY': return '📈';
      case 'SELL': return '📉';
      case 'PUMP_ALERT': return '🚀';
      default: return '⏸️';
    }
  };

  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span>📜</span> Signal History
      </h3>

      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {signals.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No signals yet. Analyzing market...</p>
        ) : (
          signals.map((signal, index) => (
            <div 
              key={index}
              className={`rounded-lg p-4 border border-dark-border ${signal.type === 'PUMP_ALERT' ? 'border-trading-gold/50' : ''}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`px-2 py-1 rounded text-sm font-bold ${getTypeColor(signal.type)}`}>
                  {getTypeIcon(signal.type)} {signal.type.replace('_', ' ')}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(signal.timestamp).toLocaleString()}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-300">${signal.price.toFixed(2)}</span>
                <div className="flex items-center gap-4">
                  <span className="text-gray-400">
                    Strength: <span className="text-white font-bold">{signal.strength}%</span>
                  </span>
                  <span className="text-gray-400">
                    Confidence: <span className={`font-bold ${signal.confidence >= 70 ? 'text-trading-green' : 'text-yellow-400'}`}>
                      {signal.confidence}%
                    </span>
                  </span>
                </div>
              </div>
              
              <p className="text-xs text-gray-500 mt-2 line-clamp-2">{signal.reason}</p>
              
              {(signal.targetPrice || signal.stopLoss) && (
                <div className="flex gap-4 mt-2 text-xs">
                  {signal.targetPrice && (
                    <span className="text-trading-green">
                      Target: ${signal.targetPrice.toFixed(2)}
                    </span>
                  )}
                  {signal.stopLoss && (
                    <span className="text-trading-red">
                      Stop: ${signal.stopLoss.toFixed(2)}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
