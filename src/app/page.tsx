'use client';

import { useState, useEffect, useCallback } from 'react';
import SignalCard from '@/components/SignalCard';
import IndicatorPanel from '@/components/IndicatorPanel';
import RiskManagement from '@/components/RiskManagement';
import PriceChart from '@/components/PriceChart';
import SignalHistory from '@/components/SignalHistory';
import MarketSelector from '@/components/MarketSelector';
import TradingRules from '@/components/TradingRules';
import { 
  CandleData, 
  Signal, 
  IndicatorValues,
  generateMockData,
  calculateAllIndicators,
  generateSignal
} from '@/utils/indicators';

export default function Home() {
  const [candles, setCandles] = useState<CandleData[]>([]);
  const [currentSignal, setCurrentSignal] = useState<Signal | null>(null);
  const [indicators, setIndicators] = useState<IndicatorValues | null>(null);
  const [signalHistory, setSignalHistory] = useState<Signal[]>([]);
  const [selectedMarket, setSelectedMarket] = useState('BTC/USDT');
  const [isSimulating, setIsSimulating] = useState(true);
  const [simulatePump, setSimulatePump] = useState(false);
  const [accountSize] = useState(100000);
  const [riskPerTrade, setRiskPerTrade] = useState(1);

  // Initialize data
  useEffect(() => {
    const initialData = generateMockData(100, simulatePump);
    setCandles(initialData);
  }, [selectedMarket, simulatePump]);

  // Calculate indicators and signals
  useEffect(() => {
    if (candles.length > 0) {
      const newIndicators = calculateAllIndicators(candles);
      setIndicators(newIndicators);
      
      const signal = generateSignal(candles, 'funded');
      setCurrentSignal(signal);
      
      // Add significant signals to history
      if (signal.type !== 'HOLD' || signal.strength >= 50) {
        setSignalHistory(prev => {
          const newHistory = [signal, ...prev].slice(0, 50);
          return newHistory;
        });
      }
    }
  }, [candles]);

  // Simulate real-time updates
  useEffect(() => {
    if (!isSimulating) return;
    
    const interval = setInterval(() => {
      setCandles(prev => {
        if (prev.length === 0) return prev;
        
        const lastCandle = prev[prev.length - 1];
        const volatility = simulatePump ? 0.03 : 0.015;
        const trend = simulatePump ? 0.01 : 0;
        const change = (Math.random() - 0.5 + trend) * volatility;
        
        const newClose = lastCandle.close * (1 + change);
        const newHigh = Math.max(lastCandle.close, newClose) * (1 + Math.random() * 0.005);
        const newLow = Math.min(lastCandle.close, newClose) * (1 - Math.random() * 0.005);
        const volumeMultiplier = simulatePump ? 2 + Math.random() * 3 : 0.5 + Math.random();
        
        const newCandle: CandleData = {
          time: Date.now(),
          open: lastCandle.close,
          high: newHigh,
          low: newLow,
          close: newClose,
          volume: lastCandle.volume * volumeMultiplier
        };
        
        return [...prev.slice(1), newCandle];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isSimulating, simulatePump]);

  const currentPrice = candles[candles.length - 1]?.close || 0;

  return (
    <main className="min-h-screen bg-dark-bg p-4 md:p-6">
      {/* Header */}
      <header className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold gradient-text">
              🚀 TradingBot Pro
            </h1>
            <p className="text-gray-400 mt-1">
              150x Pump Signal Detector | 100K Funded Account Strategy
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Simulation Controls */}
            <div className="flex items-center gap-2 bg-dark-card rounded-lg p-2 border border-dark-border">
              <button
                onClick={() => setIsSimulating(!isSimulating)}
                className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                  isSimulating ? 'bg-trading-green text-black' : 'bg-dark-bg text-gray-400'
                }`}
              >
                {isSimulating ? '⏸ Pause' : '▶ Start'}
              </button>
              
              <button
                onClick={() => setSimulatePump(!simulatePump)}
                className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                  simulatePump ? 'bg-trading-gold text-black' : 'bg-dark-bg text-gray-400'
                }`}
              >
                {simulatePump ? '🚀 Pump Mode' : '📊 Normal'}
              </button>
            </div>

            {/* Status Indicator */}
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
              isSimulating ? 'border-trading-green/50 bg-trading-green/10' : 'border-gray-500/50 bg-gray-500/10'
            }`}>
              <span className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-trading-green blink' : 'bg-gray-500'}`}></span>
              <span className={`text-sm ${isSimulating ? 'text-trading-green' : 'text-gray-400'}`}>
                {isSimulating ? 'LIVE' : 'PAUSED'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left Sidebar */}
        <div className="xl:col-span-1 space-y-6">
          <MarketSelector 
            selectedMarket={selectedMarket} 
            onSelectMarket={setSelectedMarket} 
          />
          
          {/* Quick Stats */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-4">
            <h3 className="text-lg font-bold mb-3">📊 Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Current Price</span>
                <span className="text-xl font-bold text-white">${currentPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Market</span>
                <span className="text-lg font-semibold text-trading-green">{selectedMarket}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Pump Score</span>
                <span className={`text-lg font-bold ${
                  (indicators?.pumpScore || 0) >= 80 ? 'text-trading-gold' :
                  (indicators?.pumpScore || 0) >= 60 ? 'text-trading-green' :
                  'text-gray-400'
                }`}>
                  {indicators?.pumpScore.toFixed(0) || 0}/100
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">RSI</span>
                <span className={`text-lg font-bold ${
                  (indicators?.rsi || 50) > 70 ? 'text-trading-red' :
                  (indicators?.rsi || 50) < 30 ? 'text-trading-green' :
                  'text-yellow-400'
                }`}>
                  {indicators?.rsi.toFixed(1) || 50}
                </span>
              </div>
            </div>
          </div>

          {/* Risk Settings */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-4">
            <h3 className="text-lg font-bold mb-3">⚙️ Risk Settings</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-400 block mb-1">Risk Per Trade (%)</label>
                <input
                  type="range"
                  min="0.5"
                  max="5"
                  step="0.5"
                  value={riskPerTrade}
                  onChange={(e) => setRiskPerTrade(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">0.5%</span>
                  <span className={`font-bold ${riskPerTrade > 2 ? 'text-trading-red' : 'text-trading-green'}`}>
                    {riskPerTrade}%
                  </span>
                  <span className="text-gray-500">5%</span>
                </div>
              </div>
              <div className="text-xs text-gray-500">
                <p className={riskPerTrade > 2 ? 'text-trading-red' : 'text-trading-green'}>
                  {riskPerTrade <= 1 ? '✓ Conservative (Recommended for Funded)' :
                   riskPerTrade <= 2 ? '⚠ Moderate Risk' :
                   '⚠ High Risk - Be Careful!'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="xl:col-span-3 space-y-6">
          {/* Current Signal Card */}
          {currentSignal && (
            <SignalCard signal={currentSignal} />
          )}

          {/* Price Chart */}
          {indicators && candles.length > 0 && (
            <PriceChart candles={candles} indicators={indicators} />
          )}

          {/* Indicators Panel */}
          {indicators && (
            <IndicatorPanel indicators={indicators} currentPrice={currentPrice} />
          )}

          {/* Risk Management */}
          <RiskManagement
            accountSize={accountSize}
            riskPerTrade={riskPerTrade}
            currentPrice={currentPrice}
            stopLoss={currentSignal?.stopLoss}
          />

          {/* Signal History */}
          <SignalHistory signals={signalHistory} />

          {/* Trading Rules */}
          <TradingRules />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 text-center text-gray-500 text-sm">
        <p>⚠️ Disclaimer: This is a simulation tool for educational purposes only. Past performance does not guarantee future results.</p>
        <p className="mt-1">Always trade responsibly and never risk more than you can afford to lose.</p>
        <p className="mt-2">Built for 100K Funded Account Competitions | 150x Pump Detection Technology</p>
      </footer>
    </main>
  );
}
