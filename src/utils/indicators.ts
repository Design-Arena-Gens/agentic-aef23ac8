// Technical Analysis Indicators for Pump Detection

export interface CandleData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Signal {
  type: 'BUY' | 'SELL' | 'HOLD' | 'PUMP_ALERT';
  strength: number; // 0-100
  price: number;
  timestamp: number;
  reason: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  targetPrice?: number;
  stopLoss?: number;
  confidence: number;
}

export interface IndicatorValues {
  rsi: number;
  macd: { macd: number; signal: number; histogram: number };
  volumeSpike: number;
  momentum: number;
  atr: number;
  bollinger: { upper: number; middle: number; lower: number };
  vwap: number;
  ema20: number;
  ema50: number;
  obv: number;
  pumpScore: number;
}

// Calculate RSI (Relative Strength Index)
export function calculateRSI(closes: number[], period: number = 14): number {
  if (closes.length < period + 1) return 50;
  
  let gains = 0;
  let losses = 0;
  
  for (let i = closes.length - period; i < closes.length; i++) {
    const change = closes[i] - closes[i - 1];
    if (change > 0) gains += change;
    else losses -= change;
  }
  
  const avgGain = gains / period;
  const avgLoss = losses / period;
  
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}

// Calculate MACD
export function calculateMACD(closes: number[]): { macd: number; signal: number; histogram: number } {
  const ema12 = calculateEMA(closes, 12);
  const ema26 = calculateEMA(closes, 26);
  const macd = ema12 - ema26;
  
  // Calculate signal line (9-period EMA of MACD)
  const macdHistory: number[] = [];
  for (let i = 26; i < closes.length; i++) {
    const e12 = calculateEMA(closes.slice(0, i + 1), 12);
    const e26 = calculateEMA(closes.slice(0, i + 1), 26);
    macdHistory.push(e12 - e26);
  }
  
  const signal = macdHistory.length >= 9 ? calculateEMA(macdHistory, 9) : macd;
  const histogram = macd - signal;
  
  return { macd, signal, histogram };
}

// Calculate EMA (Exponential Moving Average)
export function calculateEMA(data: number[], period: number): number {
  if (data.length < period) return data[data.length - 1] || 0;
  
  const multiplier = 2 / (period + 1);
  let ema = data.slice(0, period).reduce((a, b) => a + b, 0) / period;
  
  for (let i = period; i < data.length; i++) {
    ema = (data[i] - ema) * multiplier + ema;
  }
  
  return ema;
}

// Calculate Volume Spike (compared to average)
export function calculateVolumeSpike(volumes: number[], period: number = 20): number {
  if (volumes.length < period) return 1;
  
  const avgVolume = volumes.slice(-period - 1, -1).reduce((a, b) => a + b, 0) / period;
  const currentVolume = volumes[volumes.length - 1];
  
  return avgVolume > 0 ? currentVolume / avgVolume : 1;
}

// Calculate Momentum
export function calculateMomentum(closes: number[], period: number = 14): number {
  if (closes.length <= period) return 0;
  return ((closes[closes.length - 1] / closes[closes.length - 1 - period]) - 1) * 100;
}

// Calculate ATR (Average True Range)
export function calculateATR(candles: CandleData[], period: number = 14): number {
  if (candles.length < period + 1) return 0;
  
  const trueRanges: number[] = [];
  for (let i = 1; i < candles.length; i++) {
    const high = candles[i].high;
    const low = candles[i].low;
    const prevClose = candles[i - 1].close;
    
    const tr = Math.max(
      high - low,
      Math.abs(high - prevClose),
      Math.abs(low - prevClose)
    );
    trueRanges.push(tr);
  }
  
  return trueRanges.slice(-period).reduce((a, b) => a + b, 0) / period;
}

// Calculate Bollinger Bands
export function calculateBollinger(closes: number[], period: number = 20, stdDev: number = 2): { upper: number; middle: number; lower: number } {
  if (closes.length < period) {
    const lastClose = closes[closes.length - 1] || 0;
    return { upper: lastClose, middle: lastClose, lower: lastClose };
  }
  
  const recent = closes.slice(-period);
  const middle = recent.reduce((a, b) => a + b, 0) / period;
  
  const squaredDiffs = recent.map(x => Math.pow(x - middle, 2));
  const variance = squaredDiffs.reduce((a, b) => a + b, 0) / period;
  const std = Math.sqrt(variance);
  
  return {
    upper: middle + (std * stdDev),
    middle,
    lower: middle - (std * stdDev)
  };
}

// Calculate VWAP (Volume Weighted Average Price)
export function calculateVWAP(candles: CandleData[]): number {
  if (candles.length === 0) return 0;
  
  let cumulativeTPV = 0;
  let cumulativeVolume = 0;
  
  for (const candle of candles) {
    const typicalPrice = (candle.high + candle.low + candle.close) / 3;
    cumulativeTPV += typicalPrice * candle.volume;
    cumulativeVolume += candle.volume;
  }
  
  return cumulativeVolume > 0 ? cumulativeTPV / cumulativeVolume : 0;
}

// Calculate OBV (On-Balance Volume)
export function calculateOBV(candles: CandleData[]): number {
  if (candles.length < 2) return 0;
  
  let obv = 0;
  for (let i = 1; i < candles.length; i++) {
    if (candles[i].close > candles[i - 1].close) {
      obv += candles[i].volume;
    } else if (candles[i].close < candles[i - 1].close) {
      obv -= candles[i].volume;
    }
  }
  
  return obv;
}

// PUMP SCORE CALCULATION (0-100)
// This is the main algorithm for detecting potential 150x pumps
export function calculatePumpScore(candles: CandleData[]): number {
  if (candles.length < 30) return 0;
  
  const closes = candles.map(c => c.close);
  const volumes = candles.map(c => c.volume);
  
  let score = 0;
  
  // 1. Volume Spike Analysis (max 25 points)
  const volumeSpike = calculateVolumeSpike(volumes);
  if (volumeSpike > 5) score += 25;
  else if (volumeSpike > 3) score += 20;
  else if (volumeSpike > 2) score += 15;
  else if (volumeSpike > 1.5) score += 10;
  
  // 2. RSI Analysis (max 20 points)
  const rsi = calculateRSI(closes);
  if (rsi < 30) score += 20; // Oversold - potential reversal
  else if (rsi < 40) score += 15;
  else if (rsi > 70 && rsi < 80) score += 10; // Strong momentum
  
  // 3. Momentum Analysis (max 20 points)
  const momentum = calculateMomentum(closes);
  if (momentum > 20) score += 20;
  else if (momentum > 10) score += 15;
  else if (momentum > 5) score += 10;
  
  // 4. Price vs Bollinger Bands (max 15 points)
  const bollinger = calculateBollinger(closes);
  const currentPrice = closes[closes.length - 1];
  if (currentPrice <= bollinger.lower) score += 15; // At lower band
  else if (currentPrice < bollinger.middle) score += 10;
  
  // 5. MACD Analysis (max 10 points)
  const macd = calculateMACD(closes);
  if (macd.histogram > 0 && macd.macd > macd.signal) score += 10;
  else if (macd.histogram > 0) score += 5;
  
  // 6. EMA Crossover (max 10 points)
  const ema20 = calculateEMA(closes, 20);
  const ema50 = calculateEMA(closes, 50);
  if (ema20 > ema50 && closes[closes.length - 1] > ema20) score += 10;
  else if (ema20 > ema50) score += 5;
  
  return Math.min(100, score);
}

// Generate Trading Signal
export function generateSignal(candles: CandleData[], accountType: 'funded' | 'personal' = 'funded'): Signal {
  if (candles.length < 30) {
    return {
      type: 'HOLD',
      strength: 0,
      price: candles[candles.length - 1]?.close || 0,
      timestamp: Date.now(),
      reason: 'Insufficient data for analysis',
      riskLevel: 'LOW',
      confidence: 0
    };
  }
  
  const closes = candles.map(c => c.close);
  const volumes = candles.map(c => c.volume);
  const currentPrice = closes[closes.length - 1];
  
  const pumpScore = calculatePumpScore(candles);
  const rsi = calculateRSI(closes);
  const macd = calculateMACD(closes);
  const volumeSpike = calculateVolumeSpike(volumes);
  const momentum = calculateMomentum(closes);
  const atr = calculateATR(candles);
  const bollinger = calculateBollinger(closes);
  
  // Risk management for funded accounts (more conservative)
  const riskMultiplier = accountType === 'funded' ? 1.5 : 2.5;
  
  let signal: Signal;
  
  // PUMP ALERT - Very high probability setup
  if (pumpScore >= 80 && volumeSpike > 3) {
    signal = {
      type: 'PUMP_ALERT',
      strength: pumpScore,
      price: currentPrice,
      timestamp: Date.now(),
      reason: `🚀 PUMP DETECTED! Score: ${pumpScore}/100 | Volume ${volumeSpike.toFixed(1)}x avg | RSI: ${rsi.toFixed(1)} | Momentum: ${momentum.toFixed(2)}%`,
      riskLevel: 'EXTREME',
      targetPrice: currentPrice * (1 + (pumpScore / 100) * 0.5), // Up to 50% target based on score
      stopLoss: currentPrice * (1 - atr / currentPrice * riskMultiplier),
      confidence: Math.min(95, pumpScore + 10)
    };
  }
  // STRONG BUY Signal
  else if (pumpScore >= 60 && rsi < 40 && macd.histogram > 0) {
    signal = {
      type: 'BUY',
      strength: pumpScore,
      price: currentPrice,
      timestamp: Date.now(),
      reason: `Strong buy setup | Pump Score: ${pumpScore}/100 | RSI: ${rsi.toFixed(1)} (oversold) | MACD bullish | Volume: ${volumeSpike.toFixed(1)}x`,
      riskLevel: 'HIGH',
      targetPrice: currentPrice * 1.15, // 15% target
      stopLoss: currentPrice * 0.95, // 5% stop for funded account
      confidence: pumpScore
    };
  }
  // MODERATE BUY Signal
  else if (pumpScore >= 40 && currentPrice <= bollinger.lower) {
    signal = {
      type: 'BUY',
      strength: pumpScore,
      price: currentPrice,
      timestamp: Date.now(),
      reason: `Bounce from lower Bollinger | Score: ${pumpScore}/100 | Price at support`,
      riskLevel: 'MEDIUM',
      targetPrice: bollinger.middle,
      stopLoss: currentPrice * 0.97, // 3% stop
      confidence: pumpScore - 10
    };
  }
  // SELL Signal - Take profits
  else if (rsi > 75 && momentum > 15 && currentPrice >= bollinger.upper) {
    signal = {
      type: 'SELL',
      strength: 100 - pumpScore,
      price: currentPrice,
      timestamp: Date.now(),
      reason: `Take profit! | RSI: ${rsi.toFixed(1)} (overbought) | At upper Bollinger | Lock in gains!`,
      riskLevel: 'LOW',
      targetPrice: bollinger.middle,
      confidence: Math.min(90, 100 - pumpScore + 20)
    };
  }
  // SELL Signal - Bearish divergence
  else if (macd.histogram < 0 && rsi > 60 && momentum < 0) {
    signal = {
      type: 'SELL',
      strength: 50,
      price: currentPrice,
      timestamp: Date.now(),
      reason: `Bearish divergence | MACD histogram negative | Momentum turning down`,
      riskLevel: 'MEDIUM',
      stopLoss: currentPrice * 1.02,
      confidence: 60
    };
  }
  // HOLD - No clear signal
  else {
    signal = {
      type: 'HOLD',
      strength: pumpScore,
      price: currentPrice,
      timestamp: Date.now(),
      reason: `Waiting for setup | Pump Score: ${pumpScore}/100 | RSI: ${rsi.toFixed(1)} | Watch for volume spike`,
      riskLevel: 'LOW',
      confidence: 30
    };
  }
  
  return signal;
}

// Calculate all indicators
export function calculateAllIndicators(candles: CandleData[]): IndicatorValues {
  const closes = candles.map(c => c.close);
  const volumes = candles.map(c => c.volume);
  
  return {
    rsi: calculateRSI(closes),
    macd: calculateMACD(closes),
    volumeSpike: calculateVolumeSpike(volumes),
    momentum: calculateMomentum(closes),
    atr: calculateATR(candles),
    bollinger: calculateBollinger(closes),
    vwap: calculateVWAP(candles),
    ema20: calculateEMA(closes, 20),
    ema50: calculateEMA(closes, 50),
    obv: calculateOBV(candles),
    pumpScore: calculatePumpScore(candles)
  };
}

// Generate mock market data for demo
export function generateMockData(numCandles: number = 100, withPump: boolean = false): CandleData[] {
  const candles: CandleData[] = [];
  let basePrice = 100;
  let baseVolume = 1000000;
  const now = Date.now();
  
  for (let i = 0; i < numCandles; i++) {
    // Add pump scenario in the last 10 candles if enabled
    let volatility = 0.02;
    let volumeMultiplier = 1;
    let trend = 0;
    
    if (withPump && i > numCandles - 15) {
      volatility = 0.05 + (i - (numCandles - 15)) * 0.01;
      volumeMultiplier = 2 + (i - (numCandles - 15)) * 0.5;
      trend = 0.03;
    }
    
    const change = (Math.random() - 0.5 + trend) * volatility;
    const open = basePrice;
    const close = basePrice * (1 + change);
    const high = Math.max(open, close) * (1 + Math.random() * 0.01);
    const low = Math.min(open, close) * (1 - Math.random() * 0.01);
    const volume = baseVolume * (0.5 + Math.random()) * volumeMultiplier;
    
    candles.push({
      time: now - (numCandles - i) * 60000,
      open,
      high,
      low,
      close,
      volume
    });
    
    basePrice = close;
  }
  
  return candles;
}
