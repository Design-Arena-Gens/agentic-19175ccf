'use client'

import { useState } from 'react'
import { TrendingUp, DollarSign, PieChart, Activity, Brain, Target, AlertTriangle } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, PieChart as RechartsPie, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function InvestmentAgent() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [analysis, setAnalysis] = useState<any>(null)

  const portfolioData = [
    { name: 'Stocks', value: 45, color: '#3b82f6' },
    { name: 'Bonds', value: 25, color: '#10b981' },
    { name: 'Real Estate', value: 15, color: '#f59e0b' },
    { name: 'Crypto', value: 10, color: '#8b5cf6' },
    { name: 'Cash', value: 5, color: '#6b7280' },
  ]

  const performanceData = [
    { month: 'Jan', value: 100000 },
    { month: 'Feb', value: 105000 },
    { month: 'Mar', value: 103000 },
    { month: 'Apr', value: 108000 },
    { month: 'May', value: 112000 },
    { month: 'Jun', value: 115000 },
  ]

  const stockRecommendations = [
    { symbol: 'AAPL', name: 'Apple Inc.', score: 92, trend: 'bullish', price: 178.45 },
    { symbol: 'MSFT', name: 'Microsoft', score: 89, trend: 'bullish', price: 412.34 },
    { symbol: 'GOOGL', name: 'Alphabet', score: 85, trend: 'neutral', price: 142.67 },
    { symbol: 'TSLA', name: 'Tesla', score: 78, trend: 'neutral', price: 242.89 },
  ]

  const handleAnalyze = async () => {
    setLoading(true)

    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000))

    setAnalysis({
      sentiment: 'Positive',
      confidence: 87,
      recommendation: 'Based on current market conditions and your risk profile, I recommend maintaining your current portfolio allocation with a slight increase in technology sector exposure. The market shows strong momentum with moderate volatility.',
      risks: [
        'Interest rate volatility in Q2 2025',
        'Potential tech sector correction',
        'Global economic uncertainty'
      ],
      opportunities: [
        'AI and machine learning stocks showing 15% growth potential',
        'Green energy sector undervalued by 12%',
        'Emerging markets recovery expected'
      ]
    })

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-blue-800/50 backdrop-blur-sm bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Brain className="w-10 h-10 text-blue-400" />
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Investment Agent
                </h1>
                <p className="text-sm text-blue-300">AI-Powered Portfolio Analysis</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-gray-400">Portfolio Value</p>
                <p className="text-2xl font-bold text-green-400">$115,000</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* AI Query Section */}
        <div className="mb-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/30 shadow-xl">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Brain className="w-6 h-6 mr-2 text-purple-400" />
            Ask Investment Agent
          </h2>
          <div className="flex gap-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about market trends, investment strategies, or portfolio optimization..."
              className="flex-1 px-4 py-3 bg-slate-900/50 border border-blue-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
              onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
            />
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
        </div>

        {/* Analysis Results */}
        {analysis && (
          <div className="mb-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-green-500/30 shadow-xl">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Target className="w-6 h-6 mr-2 text-green-400" />
              AI Analysis Results
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Market Sentiment</p>
                  <p className="text-2xl font-bold text-green-400">{analysis.sentiment}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-400">Confidence Score</p>
                  <p className="text-2xl font-bold text-blue-400">{analysis.confidence}%</p>
                </div>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-blue-500/20">
                <p className="text-gray-300">{analysis.recommendation}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <h4 className="font-semibold flex items-center mb-2 text-red-400">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Risk Factors
                  </h4>
                  <ul className="space-y-1 text-sm text-gray-300">
                    {analysis.risks.map((risk: string, idx: number) => (
                      <li key={idx}>• {risk}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <h4 className="font-semibold flex items-center mb-2 text-green-400">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Opportunities
                  </h4>
                  <ul className="space-y-1 text-sm text-gray-300">
                    {analysis.opportunities.map((opp: string, idx: number) => (
                      <li key={idx}>• {opp}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/30 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-8 h-8 text-green-400" />
              <span className="text-sm text-green-400">+8.2%</span>
            </div>
            <p className="text-gray-400 text-sm">Total Returns</p>
            <p className="text-2xl font-bold">$15,000</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/30 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-8 h-8 text-blue-400" />
              <span className="text-sm text-blue-400">Low</span>
            </div>
            <p className="text-gray-400 text-sm">Risk Level</p>
            <p className="text-2xl font-bold">3.2/10</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/30 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <PieChart className="w-8 h-8 text-purple-400" />
              <span className="text-sm text-purple-400">5 Assets</span>
            </div>
            <p className="text-gray-400 text-sm">Diversification</p>
            <p className="text-2xl font-bold">85%</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/30 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-orange-400" />
              <span className="text-sm text-green-400">+12.4%</span>
            </div>
            <p className="text-gray-400 text-sm">YTD Performance</p>
            <p className="text-2xl font-bold">Strong</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Portfolio Performance */}
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/30 shadow-xl">
            <h2 className="text-xl font-semibold mb-4">Portfolio Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #3b82f6' }}
                  labelStyle={{ color: '#e5e7eb' }}
                />
                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Portfolio Allocation */}
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/30 shadow-xl">
            <h2 className="text-xl font-semibold mb-4">Portfolio Allocation</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPie>
                <Pie
                  data={portfolioData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {portfolioData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #3b82f6' }}
                />
              </RechartsPie>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stock Recommendations */}
        <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/30 shadow-xl">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-green-400" />
            AI-Recommended Stocks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stockRecommendations.map((stock) => (
              <div key={stock.symbol} className="bg-slate-900/50 p-4 rounded-lg border border-blue-500/20 hover:border-blue-500/50 transition-all">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-lg text-blue-400">{stock.symbol}</p>
                    <p className="text-xs text-gray-400">{stock.name}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    stock.trend === 'bullish' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {stock.trend}
                  </span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-gray-400">Score</p>
                    <p className="text-xl font-bold text-green-400">{stock.score}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">Price</p>
                    <p className="text-xl font-bold">${stock.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
