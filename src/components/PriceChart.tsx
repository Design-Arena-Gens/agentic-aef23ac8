'use client';

import { useEffect, useRef, useState } from 'react';
import { CandleData } from '@/utils/indicators';

interface PriceChartProps {
  candles: CandleData[];
  indicators: {
    ema20: number;
    ema50: number;
    bollinger: { upper: number; middle: number; lower: number };
    vwap: number;
  };
}

export default function PriceChart({ candles, indicators }: PriceChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current?.parentElement) {
        setDimensions({
          width: canvasRef.current.parentElement.clientWidth,
          height: 400
        });
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || candles.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = dimensions;
    const padding = { top: 20, right: 60, bottom: 30, left: 10 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    // Clear canvas
    ctx.fillStyle = '#131722';
    ctx.fillRect(0, 0, width, height);

    // Calculate price range
    const prices = candles.flatMap(c => [c.high, c.low]);
    const minPrice = Math.min(...prices) * 0.995;
    const maxPrice = Math.max(...prices) * 1.005;
    const priceRange = maxPrice - minPrice;

    // Scale functions
    const scaleX = (index: number) => padding.left + (index / (candles.length - 1)) * chartWidth;
    const scaleY = (price: number) => padding.top + ((maxPrice - price) / priceRange) * chartHeight;

    // Draw grid
    ctx.strokeStyle = '#1e2530';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (i / 4) * chartHeight;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(width - padding.right, y);
      ctx.stroke();

      // Price labels
      const price = maxPrice - (i / 4) * priceRange;
      ctx.fillStyle = '#6b7280';
      ctx.font = '10px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`$${price.toFixed(2)}`, width - padding.right + 5, y + 4);
    }

    // Draw Bollinger Bands fill
    if (indicators.bollinger) {
      const upperY = scaleY(indicators.bollinger.upper);
      const lowerY = scaleY(indicators.bollinger.lower);
      ctx.fillStyle = 'rgba(100, 100, 255, 0.1)';
      ctx.fillRect(padding.left, upperY, chartWidth, lowerY - upperY);
    }

    // Draw candlesticks
    const candleWidth = Math.max(2, (chartWidth / candles.length) * 0.7);
    
    candles.forEach((candle, i) => {
      const x = scaleX(i);
      const openY = scaleY(candle.open);
      const closeY = scaleY(candle.close);
      const highY = scaleY(candle.high);
      const lowY = scaleY(candle.low);
      
      const isGreen = candle.close >= candle.open;
      const color = isGreen ? '#00ff88' : '#ff4444';
      
      // Draw wick
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, highY);
      ctx.lineTo(x, lowY);
      ctx.stroke();
      
      // Draw body
      ctx.fillStyle = color;
      const bodyTop = Math.min(openY, closeY);
      const bodyHeight = Math.max(1, Math.abs(closeY - openY));
      ctx.fillRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
    });

    // Draw indicator lines
    const drawLine = (price: number, color: string, dashed: boolean = false) => {
      const y = scaleY(price);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      if (dashed) ctx.setLineDash([5, 5]);
      else ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(width - padding.right, y);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    // Bollinger Bands
    drawLine(indicators.bollinger.upper, '#ff6b6b', true);
    drawLine(indicators.bollinger.middle, '#9ca3af', true);
    drawLine(indicators.bollinger.lower, '#4ade80', true);

    // Current price marker
    const currentPrice = candles[candles.length - 1].close;
    const currentY = scaleY(currentPrice);
    const isUp = currentPrice >= candles[candles.length - 2]?.close;
    
    ctx.fillStyle = isUp ? '#00ff88' : '#ff4444';
    ctx.fillRect(width - padding.right, currentY - 10, padding.right, 20);
    ctx.fillStyle = '#000';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`$${currentPrice.toFixed(2)}`, width - padding.right + 3, currentY + 4);

    // Legend
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'left';
    const legendY = height - 10;
    
    ctx.fillStyle = '#ff6b6b';
    ctx.fillText('● BB Upper', padding.left, legendY);
    ctx.fillStyle = '#9ca3af';
    ctx.fillText('● BB Middle', padding.left + 70, legendY);
    ctx.fillStyle = '#4ade80';
    ctx.fillText('● BB Lower', padding.left + 150, legendY);

  }, [candles, dimensions, indicators]);

  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <span>📈</span> Price Chart
        </h3>
        <div className="flex items-center gap-4 text-sm">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-trading-green"></span>
            Bullish
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-trading-red"></span>
            Bearish
          </span>
        </div>
      </div>
      <canvas 
        ref={canvasRef} 
        width={dimensions.width} 
        height={dimensions.height}
        className="w-full rounded-lg"
      />
    </div>
  );
}
