'use client';

export default function TradingRules() {
  const rules = [
    {
      icon: '🎯',
      title: 'Wait for High Pump Score',
      description: 'Only enter trades when Pump Score > 60. Scores above 80 indicate extreme setups.',
    },
    {
      icon: '📊',
      title: 'Confirm with Volume',
      description: 'Volume spike should be at least 2x average. Higher volume = stronger signal.',
    },
    {
      icon: '⚠️',
      title: 'Risk Management First',
      description: 'Never risk more than 1-2% per trade. Set stop-loss BEFORE entering.',
    },
    {
      icon: '🎰',
      title: 'Take Partial Profits',
      description: 'Close 50% at 1:1 R:R, trail stop on remainder. Lock in gains!',
    },
    {
      icon: '📈',
      title: 'Trade with the Trend',
      description: 'EMA20 > EMA50 = Bullish. Only take long signals in uptrends.',
    },
    {
      icon: '🧘',
      title: 'Patience Pays',
      description: 'Wait for confluence of signals. Quality over quantity of trades.',
    },
  ];

  const fundedRules = [
    { label: 'Max Daily Loss', value: '5%', color: 'text-trading-red' },
    { label: 'Max Total Drawdown', value: '10%', color: 'text-trading-red' },
    { label: 'Profit Target', value: '10%', color: 'text-trading-green' },
    { label: 'Min Trading Days', value: '5 days', color: 'text-yellow-400' },
    { label: 'Position Sizing', value: '1-2% risk', color: 'text-blue-400' },
  ];

  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span>📋</span> Trading Rules for 100K Funded Account
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strategy Rules */}
        <div>
          <h4 className="text-lg font-semibold text-gray-300 mb-4">Strategy Checklist</h4>
          <div className="space-y-3">
            {rules.map((rule, index) => (
              <div 
                key={index}
                className="bg-dark-bg rounded-lg p-4 border border-dark-border card-hover"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{rule.icon}</span>
                  <div>
                    <h5 className="font-semibold text-white">{rule.title}</h5>
                    <p className="text-sm text-gray-400">{rule.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Funded Account Rules */}
        <div>
          <h4 className="text-lg font-semibold text-gray-300 mb-4">Funded Account Limits</h4>
          <div className="bg-dark-bg rounded-lg p-4 border border-dark-border mb-4">
            <table className="w-full">
              <tbody>
                {fundedRules.map((rule, index) => (
                  <tr key={index} className="border-b border-dark-border last:border-0">
                    <td className="py-3 text-gray-400">{rule.label}</td>
                    <td className={`py-3 text-right font-bold ${rule.color}`}>{rule.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-gradient-to-r from-trading-gold/20 to-trading-green/20 rounded-lg p-4 border border-trading-gold/30">
            <h5 className="font-bold text-trading-gold mb-2 flex items-center gap-2">
              🏆 Path to Passing the Challenge
            </h5>
            <ol className="text-sm text-gray-300 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-trading-gold font-bold">1.</span>
                <span>Trade conservatively for first 5 days (0.5% risk)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-trading-gold font-bold">2.</span>
                <span>Only take PUMP_ALERT or high-confidence BUY signals</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-trading-gold font-bold">3.</span>
                <span>Scale up risk to 1% after hitting 3% profit</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-trading-gold font-bold">4.</span>
                <span>Never hold positions overnight during news events</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-trading-gold font-bold">5.</span>
                <span>Hit 10% target = Challenge Passed! 🎉</span>
              </li>
            </ol>
          </div>

          <div className="mt-4 bg-trading-red/10 rounded-lg p-4 border border-trading-red/30">
            <h5 className="font-bold text-trading-red mb-2 flex items-center gap-2">
              ⚠️ Avoid These Mistakes
            </h5>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• Revenge trading after a loss</li>
              <li>• Increasing position size to recover</li>
              <li>• Trading without a stop-loss</li>
              <li>• Ignoring pump score signals</li>
              <li>• Over-trading on low-confidence setups</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
