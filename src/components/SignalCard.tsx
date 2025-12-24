'use client';

import { Signal } from '@/utils/indicators';

interface SignalCardProps {
  signal: Signal;
}

export default function SignalCard({ signal }: SignalCardProps) {
  const getSignalColor = () => {
    switch (signal.type) {
      case 'BUY': return 'border-trading-green bg-trading-green/10';
      case 'SELL': return 'border-trading-red bg-trading-red/10';
      case 'PUMP_ALERT': return 'border-trading-gold bg-trading-gold/10';
      default: return 'border-gray-500 bg-gray-500/10';
    }
  };

  const getSignalIcon = () => {
    switch (signal.type) {
      case 'BUY': return '📈';
      case 'SELL': return '📉';
      case 'PUMP_ALERT': return '🚀';
      default: return '⏸️';
    }
  };

  const getRiskColor = () => {
    switch (signal.riskLevel) {
      case 'LOW': return 'text-green-400';
      case 'MEDIUM': return 'text-yellow-400';
      case 'HIGH': return 'text-orange-500';
      case 'EXTREME': return 'text-red-500';
      default: return 'text-gray-400';
    }
  };

  const isPumpAlert = signal.type === 'PUMP_ALERT';

  return (
    <div className={`border-2 rounded-xl p-6 ${getSignalColor()} ${isPumpAlert ? 'signal-pulse glow-gold' : 'card-hover'}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{getSignalIcon()}</span>
          <div>
            <h3 className={`text-2xl font-bold ${isPumpAlert ? 'gradient-text animate-glow' : ''}`}>
              {signal.type.replace('_', ' ')}
            </h3>
            <p className="text-sm text-gray-400">
              {new Date(signal.timestamp).toLocaleTimeString()}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-white">${signal.price.toFixed(2)}</div>
          <div className={`text-sm ${getRiskColor()}`}>
            Risk: {signal.riskLevel}
          </div>
        </div>
      </div>

      <div className="bg-dark-bg/50 rounded-lg p-4 mb-4">
        <p className="text-gray-200">{signal.reason}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {signal.targetPrice && (
          <div className="bg-trading-green/20 rounded-lg p-3">
            <p className="text-xs text-gray-400">Target Price</p>
            <p className="text-lg font-bold text-trading-green">
              ${signal.targetPrice.toFixed(2)}
              <span className="text-sm ml-2">
                (+{(((signal.targetPrice - signal.price) / signal.price) * 100).toFixed(1)}%)
              </span>
            </p>
          </div>
        )}
        {signal.stopLoss && (
          <div className="bg-trading-red/20 rounded-lg p-3">
            <p className="text-xs text-gray-400">Stop Loss</p>
            <p className="text-lg font-bold text-trading-red">
              ${signal.stopLoss.toFixed(2)}
              <span className="text-sm ml-2">
                ({(((signal.stopLoss - signal.price) / signal.price) * 100).toFixed(1)}%)
              </span>
            </p>
          </div>
        )}
      </div>

      <div className="mt-4">
        <div className="flex justify-between mb-1">
          <span className="text-sm text-gray-400">Signal Strength</span>
          <span className="text-sm font-bold">{signal.strength}%</span>
        </div>
        <div className="h-2 bg-dark-bg rounded-full overflow-hidden">
          <div 
            className={`h-full progress-animate ${isPumpAlert ? 'bg-gradient-to-r from-yellow-500 to-red-500' : signal.type === 'BUY' ? 'bg-trading-green' : signal.type === 'SELL' ? 'bg-trading-red' : 'bg-gray-500'}`}
            style={{ width: `${signal.strength}%` }}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Confidence:</span>
          <span className={`text-sm font-bold ${signal.confidence >= 70 ? 'text-trading-green' : signal.confidence >= 50 ? 'text-yellow-400' : 'text-gray-400'}`}>
            {signal.confidence}%
          </span>
        </div>
        {isPumpAlert && (
          <span className="px-3 py-1 bg-trading-gold/30 text-trading-gold text-sm font-bold rounded-full blink">
            🔥 HOT OPPORTUNITY
          </span>
        )}
      </div>
    </div>
  );
}
