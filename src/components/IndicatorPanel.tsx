'use client';

import { IndicatorValues } from '@/utils/indicators';

interface IndicatorPanelProps {
  indicators: IndicatorValues;
  currentPrice: number;
}

export default function IndicatorPanel({ indicators, currentPrice }: IndicatorPanelProps) {
  const getRSIColor = () => {
    if (indicators.rsi > 70) return 'text-trading-red';
    if (indicators.rsi < 30) return 'text-trading-green';
    return 'text-yellow-400';
  };

  const getRSILabel = () => {
    if (indicators.rsi > 70) return 'Overbought';
    if (indicators.rsi < 30) return 'Oversold';
    return 'Neutral';
  };

  const getMACDColor = () => {
    return indicators.macd.histogram > 0 ? 'text-trading-green' : 'text-trading-red';
  };

  const getPumpScoreColor = () => {
    if (indicators.pumpScore >= 80) return 'text-trading-gold';
    if (indicators.pumpScore >= 60) return 'text-trading-green';
    if (indicators.pumpScore >= 40) return 'text-yellow-400';
    return 'text-gray-400';
  };

  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span>📊</span> Technical Indicators
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Pump Score - Most Important */}
        <div className="col-span-2 bg-dark-bg rounded-lg p-4 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">🚀 Pump Score</span>
            <span className={`text-2xl font-bold ${getPumpScoreColor()}`}>
              {indicators.pumpScore.toFixed(0)}/100
            </span>
          </div>
          <div className="h-3 bg-dark-border rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${
                indicators.pumpScore >= 80 ? 'bg-gradient-to-r from-yellow-500 to-red-500' :
                indicators.pumpScore >= 60 ? 'bg-trading-green' :
                indicators.pumpScore >= 40 ? 'bg-yellow-500' : 'bg-gray-500'
              }`}
              style={{ width: `${indicators.pumpScore}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {indicators.pumpScore >= 80 ? '🔥 HIGH PROBABILITY PUMP!' :
             indicators.pumpScore >= 60 ? '⚡ Strong Setup' :
             indicators.pumpScore >= 40 ? '👀 Watching' : '😴 Low Activity'}
          </p>
        </div>

        {/* RSI */}
        <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
          <span className="text-xs text-gray-400 block mb-1">RSI (14)</span>
          <span className={`text-xl font-bold ${getRSIColor()}`}>
            {indicators.rsi.toFixed(1)}
          </span>
          <span className={`text-xs block ${getRSIColor()}`}>{getRSILabel()}</span>
        </div>

        {/* MACD */}
        <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
          <span className="text-xs text-gray-400 block mb-1">MACD</span>
          <span className={`text-xl font-bold ${getMACDColor()}`}>
            {indicators.macd.histogram > 0 ? '↑' : '↓'} {Math.abs(indicators.macd.histogram).toFixed(2)}
          </span>
          <span className={`text-xs block ${getMACDColor()}`}>
            {indicators.macd.histogram > 0 ? 'Bullish' : 'Bearish'}
          </span>
        </div>

        {/* Volume Spike */}
        <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
          <span className="text-xs text-gray-400 block mb-1">Volume Spike</span>
          <span className={`text-xl font-bold ${indicators.volumeSpike > 2 ? 'text-trading-gold' : indicators.volumeSpike > 1.5 ? 'text-trading-green' : 'text-gray-400'}`}>
            {indicators.volumeSpike.toFixed(1)}x
          </span>
          <span className="text-xs block text-gray-500">vs 20-period avg</span>
        </div>

        {/* Momentum */}
        <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
          <span className="text-xs text-gray-400 block mb-1">Momentum</span>
          <span className={`text-xl font-bold ${indicators.momentum > 0 ? 'text-trading-green' : 'text-trading-red'}`}>
            {indicators.momentum > 0 ? '+' : ''}{indicators.momentum.toFixed(2)}%
          </span>
          <span className="text-xs block text-gray-500">14-period</span>
        </div>

        {/* ATR */}
        <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
          <span className="text-xs text-gray-400 block mb-1">ATR (Volatility)</span>
          <span className="text-xl font-bold text-white">
            ${indicators.atr.toFixed(2)}
          </span>
          <span className="text-xs block text-gray-500">
            {((indicators.atr / currentPrice) * 100).toFixed(2)}% of price
          </span>
        </div>

        {/* Bollinger Position */}
        <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
          <span className="text-xs text-gray-400 block mb-1">Bollinger Bands</span>
          <div className="text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Upper:</span>
              <span className="text-trading-red">${indicators.bollinger.upper.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Middle:</span>
              <span className="text-white">${indicators.bollinger.middle.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Lower:</span>
              <span className="text-trading-green">${indicators.bollinger.lower.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* VWAP */}
        <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
          <span className="text-xs text-gray-400 block mb-1">VWAP</span>
          <span className={`text-xl font-bold ${currentPrice > indicators.vwap ? 'text-trading-green' : 'text-trading-red'}`}>
            ${indicators.vwap.toFixed(2)}
          </span>
          <span className={`text-xs block ${currentPrice > indicators.vwap ? 'text-trading-green' : 'text-trading-red'}`}>
            Price {currentPrice > indicators.vwap ? 'above' : 'below'}
          </span>
        </div>

        {/* EMA Trend */}
        <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
          <span className="text-xs text-gray-400 block mb-1">EMA Trend</span>
          <div className="text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">EMA20:</span>
              <span className={currentPrice > indicators.ema20 ? 'text-trading-green' : 'text-trading-red'}>
                ${indicators.ema20.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">EMA50:</span>
              <span className={currentPrice > indicators.ema50 ? 'text-trading-green' : 'text-trading-red'}>
                ${indicators.ema50.toFixed(2)}
              </span>
            </div>
          </div>
          <span className={`text-xs block mt-1 ${indicators.ema20 > indicators.ema50 ? 'text-trading-green' : 'text-trading-red'}`}>
            {indicators.ema20 > indicators.ema50 ? '↑ Golden Cross' : '↓ Death Cross'}
          </span>
        </div>
      </div>
    </div>
  );
}
