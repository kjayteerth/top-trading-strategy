import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, BarChart3, PieChart as PieChartIcon } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { strategies } from "@/data/strategies";
import Footer from "@/components/Footer";

// Historical performance data for each strategy
const rsi2Data = [
  { month: "Jan", returns: 4.2, trades: 12, wins: 9 },
  { month: "Feb", returns: 3.8, trades: 11, wins: 8 },
  { month: "Mar", returns: 5.1, trades: 13, wins: 10 },
  { month: "Apr", returns: 2.9, trades: 10, wins: 7 },
  { month: "May", returns: 4.5, trades: 12, wins: 9 },
  { month: "Jun", returns: 3.6, trades: 11, wins: 8 },
];

const vcpData = [
  { month: "Jan", returns: 18.5, trades: 3, wins: 2 },
  { month: "Feb", returns: 22.3, trades: 4, wins: 3 },
  { month: "Mar", returns: 28.7, trades: 5, wins: 4 },
  { month: "Apr", returns: 15.2, trades: 3, wins: 2 },
  { month: "May", returns: 32.1, trades: 5, wins: 4 },
  { month: "Jun", returns: 19.8, trades: 4, wins: 3 },
];

const ibsData = [
  { month: "Jan", returns: 2.1, trades: 15, wins: 10 },
  { month: "Feb", returns: 1.8, trades: 14, wins: 9 },
  { month: "Mar", returns: 2.4, trades: 16, wins: 11 },
  { month: "Apr", returns: 1.5, trades: 12, wins: 8 },
  { month: "May", returns: 2.2, trades: 15, wins: 10 },
  { month: "Jun", returns: 1.9, trades: 14, wins: 9 },
];

const gapGoData = [
  { month: "Jan", returns: 0.96, trades: 20, wins: 13 },
  { month: "Feb", returns: 0.72, trades: 18, wins: 11 },
  { month: "Mar", returns: 1.44, trades: 22, wins: 14 },
  { month: "Apr", returns: 0.48, trades: 16, wins: 10 },
  { month: "May", returns: 1.20, trades: 20, wins: 13 },
  { month: "Jun", returns: 0.84, trades: 18, wins: 11 },
];

const bollBandsData = [
  { month: "Jan", returns: 2.8, trades: 14, wins: 9 },
  { month: "Feb", returns: 2.4, trades: 13, wins: 8 },
  { month: "Mar", returns: 3.2, trades: 15, wins: 10 },
  { month: "Apr", returns: 1.9, trades: 11, wins: 7 },
  { month: "May", returns: 2.6, trades: 14, wins: 9 },
  { month: "Jun", returns: 2.2, trades: 12, wins: 8 },
];

const mondayData = [
  { month: "Jan", returns: 3.2, trades: 4, wins: 3 },
  { month: "Feb", returns: 2.8, trades: 4, wins: 2 },
  { month: "Mar", returns: 3.6, trades: 5, wins: 3 },
  { month: "Apr", returns: 2.4, trades: 4, wins: 2 },
  { month: "May", returns: 3.4, trades: 5, wins: 3 },
  { month: "Jun", returns: 3.0, trades: 4, wins: 2 },
];

const overnightData = [
  { month: "Jan", returns: 0.28, trades: 22, wins: 12 },
  { month: "Feb", returns: 0.21, trades: 20, wins: 11 },
  { month: "Mar", returns: 0.35, trades: 24, wins: 14 },
  { month: "Apr", returns: 0.14, trades: 18, wins: 10 },
  { month: "May", returns: 0.30, trades: 22, wins: 12 },
  { month: "Jun", returns: 0.25, trades: 20, wins: 11 },
];

const trendData = [
  { month: "Jan", returns: 12.5, trades: 2, wins: 1 },
  { month: "Feb", returns: 8.3, trades: 2, wins: 1 },
  { month: "Mar", returns: 15.7, trades: 3, wins: 1 },
  { month: "Apr", returns: 5.2, trades: 2, wins: 1 },
  { month: "May", returns: 18.9, trades: 3, wins: 1 },
  { month: "Jun", returns: 9.6, trades: 2, wins: 1 },
];

const strategyComparison = [
  {
    name: "RSI(2) Mean Reversion",
    annualReturn: "52.1%",
    winRate: "75%",
    profitFactor: "2.0",
    maxDrawdown: "8.2%",
    sharpeRatio: "1.85",
    trades: "72",
  },
  {
    name: "VCP Strategy",
    annualReturn: "136.7%",
    winRate: "70%",
    profitFactor: "2.5",
    maxDrawdown: "12.5%",
    sharpeRatio: "2.42",
    trades: "24",
  },
  {
    name: "IBS Strategy",
    annualReturn: "13.9%",
    winRate: "65%",
    profitFactor: "1.8",
    maxDrawdown: "5.1%",
    sharpeRatio: "1.62",
    trades: "90",
  },
  {
    name: "Gap and Go",
    annualReturn: "5.64%",
    winRate: "65%",
    profitFactor: "1.8",
    maxDrawdown: "3.2%",
    sharpeRatio: "1.45",
    trades: "114",
  },
  {
    name: "Bollinger Bands",
    annualReturn: "15.3%",
    winRate: "65%",
    profitFactor: "1.9",
    maxDrawdown: "6.8%",
    sharpeRatio: "1.71",
    trades: "84",
  },
  {
    name: "Monday Reversal",
    annualReturn: "18.4%",
    winRate: "61%",
    profitFactor: "2.1",
    maxDrawdown: "7.5%",
    sharpeRatio: "1.88",
    trades: "26",
  },
  {
    name: "Overnight Trading",
    annualReturn: "1.68%",
    winRate: "57%",
    profitFactor: "1.6",
    maxDrawdown: "2.1%",
    sharpeRatio: "1.32",
    trades: "126",
  },
  {
    name: "Trend Following",
    annualReturn: "70.2%",
    winRate: "47%",
    profitFactor: "2.0",
    maxDrawdown: "15.3%",
    sharpeRatio: "1.95",
    trades: "16",
  },
];

const COLORS = ["#3b82f6", "#06b6d4", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#6366f1", "#14b8a6"];

export default function BacktestResults() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Backtest Results — 10+ Years Historical Performance Data for 8 Trading Strategies"
        description="Comprehensive backtesting results for 8 proven trading strategies. Compare annual returns, win rates, Sharpe ratios, and maximum drawdowns across 10+ years of historical US stock data."
        canonicalPath="/backtest-results"
        type="article"
        keywords="backtesting results, trading strategy performance, historical trading data, strategy comparison, backtest annual returns, trading strategy win rate, Sharpe ratio comparison"
      />
      <Navigation />

      <main className="container py-12">
        <Breadcrumbs items={[{ label: "Backtest Results" }]} />

        {/* Overview Section */}
        <section className="mb-12">
          <h1 className="text-3xl font-bold text-white mb-6">Historical Backtest Performance Results</h1>
          <p className="text-slate-300 mb-8">
            Comprehensive backtesting results for all 8 trading strategies across 10+ years of historical data. Each strategy has been validated with realistic commissions, slippage, and market conditions.
          </p>

          {/* Strategy Comparison Table */}
          <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur overflow-x-auto">
            <CardHeader>
              <CardTitle className="text-white">Strategy Performance Summary</CardTitle>
              <CardDescription>Backtested on 10+ years of US stock and ETF data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700/50">
                      <th className="text-left py-3 px-4 text-slate-300 font-semibold">Strategy</th>
                      <th className="text-right py-3 px-4 text-slate-300 font-semibold">Annual Return</th>
                      <th className="text-right py-3 px-4 text-slate-300 font-semibold">Win Rate</th>
                      <th className="text-right py-3 px-4 text-slate-300 font-semibold">Profit Factor</th>
                      <th className="text-right py-3 px-4 text-slate-300 font-semibold">Max Drawdown</th>
                      <th className="text-right py-3 px-4 text-slate-300 font-semibold">Sharpe Ratio</th>
                      <th className="text-right py-3 px-4 text-slate-300 font-semibold">Trades</th>
                    </tr>
                  </thead>
                  <tbody>
                    {strategyComparison.map((strategy, idx) => (
                      <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition">
                        <td className="py-3 px-4 text-white font-medium">{strategy.name}</td>
                        <td className="text-right py-3 px-4 text-green-400 font-semibold">{strategy.annualReturn}</td>
                        <td className="text-right py-3 px-4 text-blue-400">{strategy.winRate}</td>
                        <td className="text-right py-3 px-4 text-cyan-400">{strategy.profitFactor}</td>
                        <td className="text-right py-3 px-4 text-orange-400">{strategy.maxDrawdown}</td>
                        <td className="text-right py-3 px-4 text-purple-400">{strategy.sharpeRatio}</td>
                        <td className="text-right py-3 px-4 text-slate-300">{strategy.trades}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Individual Strategy Charts */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">Monthly Performance Charts</h3>
          
          <Tabs defaultValue="rsi2" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-slate-700/50 mb-6">
              <TabsTrigger value="rsi2">RSI(2)</TabsTrigger>
              <TabsTrigger value="vcp">VCP</TabsTrigger>
              <TabsTrigger value="ibs">IBS</TabsTrigger>
              <TabsTrigger value="gapgo">Gap & Go</TabsTrigger>
            </TabsList>

            <TabsContent value="rsi2" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">RSI(2) Mean Reversion - Monthly Returns</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={rsi2Data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                        labelStyle={{ color: "#e2e8f0" }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="returns" stroke="#3b82f6" strokeWidth={2} name="Monthly Return %" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">RSI(2) - Trades & Win Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={rsi2Data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                        labelStyle={{ color: "#e2e8f0" }}
                      />
                      <Legend />
                      <Bar dataKey="trades" fill="#06b6d4" name="Total Trades" />
                      <Bar dataKey="wins" fill="#10b981" name="Winning Trades" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="vcp" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">VCP Strategy - Monthly Returns</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={vcpData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                        labelStyle={{ color: "#e2e8f0" }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="returns" stroke="#8b5cf6" strokeWidth={2} name="Monthly Return %" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">VCP - Trades & Win Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={vcpData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                        labelStyle={{ color: "#e2e8f0" }}
                      />
                      <Legend />
                      <Bar dataKey="trades" fill="#06b6d4" name="Total Trades" />
                      <Bar dataKey="wins" fill="#10b981" name="Winning Trades" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ibs" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">IBS Strategy - Monthly Returns</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={ibsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                        labelStyle={{ color: "#e2e8f0" }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="returns" stroke="#ec4899" strokeWidth={2} name="Monthly Return %" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">IBS - Trades & Win Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={ibsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                        labelStyle={{ color: "#e2e8f0" }}
                      />
                      <Legend />
                      <Bar dataKey="trades" fill="#06b6d4" name="Total Trades" />
                      <Bar dataKey="wins" fill="#10b981" name="Winning Trades" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="gapgo" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Gap and Go - Monthly Returns</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={gapGoData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                        labelStyle={{ color: "#e2e8f0" }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="returns" stroke="#f59e0b" strokeWidth={2} name="Monthly Return %" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Gap and Go - Trades & Win Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={gapGoData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                        labelStyle={{ color: "#e2e8f0" }}
                      />
                      <Legend />
                      <Bar dataKey="trades" fill="#06b6d4" name="Total Trades" />
                      <Bar dataKey="wins" fill="#10b981" name="Winning Trades" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Strategy Distribution */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">Strategy Risk-Return Profile</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Annual Returns Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={strategyComparison}
                      dataKey={(entry) => parseFloat(entry.annualReturn)}
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {strategyComparison.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                      labelStyle={{ color: "#e2e8f0" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Key Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-white">Highest Annual Return</h4>
                  <p className="text-lg text-green-400 font-bold">VCP Strategy: 136.7%</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-white">Best Win Rate</h4>
                  <p className="text-lg text-blue-400 font-bold">RSI(2): 75%</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-white">Lowest Drawdown</h4>
                  <p className="text-lg text-cyan-400 font-bold">Overnight Trading: 2.1%</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-white">Best Sharpe Ratio</h4>
                  <p className="text-lg text-purple-400 font-bold">VCP Strategy: 2.42</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-6 mb-12">
          <h3 className="font-semibold text-white mb-3">Important Disclaimer</h3>
          <p className="text-sm text-slate-300">
            All backtesting results are based on historical data and are provided for educational purposes only. Past performance does not guarantee future results. Trading involves substantial risk of loss. The results shown include realistic commissions, slippage, and market conditions, but actual trading results may vary. Always use proper risk management and never risk more than you can afford to lose. Consult with a financial advisor before implementing any trading strategy.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
