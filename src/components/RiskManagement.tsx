'use client';

interface RiskManagementProps {
  accountSize: number;
  riskPerTrade: number;
  currentPrice: number;
  stopLoss: number | undefined;
}

export default function RiskManagement({ accountSize, riskPerTrade, currentPrice, stopLoss }: RiskManagementProps) {
  const maxRiskAmount = accountSize * (riskPerTrade / 100);
  const stopLossPercent = stopLoss ? ((currentPrice - stopLoss) / currentPrice) * 100 : 2;
  const positionSize = maxRiskAmount / (currentPrice * (stopLossPercent / 100));
  const positionValue = positionSize * currentPrice;
  const leverage = positionValue / accountSize;
  
  // Funded account rules
  const maxDrawdown = accountSize * 0.10; // 10% max drawdown
  const dailyLossLimit = accountSize * 0.05; // 5% daily loss limit
  const profitTarget = accountSize * 0.10; // 10% profit target
  
  const rules = [
    { label: 'Max Daily Loss', value: dailyLossLimit, color: 'text-trading-red', passed: true },
    { label: 'Max Total Drawdown', value: maxDrawdown, color: 'text-trading-red', passed: true },
    { label: 'Profit Target', value: profitTarget, color: 'text-trading-green', passed: false },
  ];

  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span>🛡️</span> Risk Management - 100K Funded Account
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Position Calculator */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-300">Position Calculator</h4>
          
          <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-gray-400 block">Account Size</span>
                <span className="text-lg font-bold text-white">${accountSize.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 block">Risk Per Trade</span>
                <span className="text-lg font-bold text-yellow-400">{riskPerTrade}%</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 block">Max Risk Amount</span>
                <span className="text-lg font-bold text-trading-red">${maxRiskAmount.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 block">Stop Loss %</span>
                <span className="text-lg font-bold text-trading-red">{stopLossPercent.toFixed(2)}%</span>
              </div>
            </div>
          </div>

          <div className="bg-trading-green/10 border border-trading-green/30 rounded-lg p-4">
            <span className="text-xs text-gray-400 block mb-1">Recommended Position Size</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-trading-green">{positionSize.toFixed(4)}</span>
              <span className="text-gray-400">units</span>
            </div>
            <span className="text-sm text-gray-400">
              Value: ${positionValue.toFixed(2)} | Leverage: {leverage.toFixed(1)}x
            </span>
          </div>
        </div>

        {/* Funded Account Rules */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-300">Funded Account Rules</h4>
          
          {rules.map((rule, index) => (
            <div key={index} className="bg-dark-bg rounded-lg p-4 border border-dark-border">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-sm text-gray-400 block">{rule.label}</span>
                  <span className={`text-lg font-bold ${rule.color}`}>
                    ${rule.value.toLocaleString()}
                  </span>
                </div>
                <span className={`text-2xl ${rule.passed ? 'text-trading-green' : 'text-gray-500'}`}>
                  {rule.passed ? '✓' : '○'}
                </span>
              </div>
            </div>
          ))}

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
            <h5 className="font-semibold text-blue-400 mb-2">💡 Pro Tips for Funded Accounts</h5>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• Never risk more than 1-2% per trade</li>
              <li>• Wait for pump score &gt; 60 before entering</li>
              <li>• Always set stop-loss before entering</li>
              <li>• Take partial profits at 1:1 R:R</li>
              <li>• Trail stop to break-even after 1:1</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Risk/Reward Calculator */}
      <div className="mt-6 bg-dark-bg rounded-lg p-4 border border-dark-border">
        <h4 className="text-lg font-semibold text-gray-300 mb-4">Risk/Reward Scenarios</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-dark-border">
                <th className="text-left py-2">R:R Ratio</th>
                <th className="text-right py-2">Target Price</th>
                <th className="text-right py-2">Profit</th>
                <th className="text-right py-2">Required Win Rate</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 5, 10].map((rr) => (
                <tr key={rr} className="border-b border-dark-border/50">
                  <td className="py-2 text-white">{rr}:1</td>
                  <td className="py-2 text-right text-trading-green">
                    ${(currentPrice * (1 + (stopLossPercent / 100) * rr)).toFixed(2)}
                  </td>
                  <td className="py-2 text-right text-trading-green">
                    +${(maxRiskAmount * rr).toFixed(2)}
                  </td>
                  <td className="py-2 text-right text-yellow-400">
                    {(100 / (1 + rr)).toFixed(0)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
