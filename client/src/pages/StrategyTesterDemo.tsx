import { useState, useRef, useEffect, useCallback } from "react";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Loader2, TrendingUp, TrendingDown, BarChart3, Target,
  Zap, Shield, AlertTriangle, ChevronDown
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "";

interface Strategy {
  id: string;
  name: string;
  desc: string;
}

interface Metrics {
  net_profit: number;
  net_profit_pct: number;
  total_trades: number;
  winning_trades: number;
  losing_trades: number;
  win_rate: number;
  profit_factor: number;
  max_drawdown_pct: number;
  sharpe: number;
  sortino: number;
  avg_trade: number;
  avg_bars: number;
  bnh_pct: number;
  alpha: number;
}

interface Trade {
  num: number;
  dir: string;
  entry_time: string;
  entry_price: number;
  exit_time: string;
  exit_price: number;
  pnl: number;
  pnl_pct: number;
  bars: number;
  reason: string;
}

interface BacktestResult {
  ok: boolean;
  ticker: string;
  strategy: string;
  period: string;
  bars: number;
  duration_ms: number;
  metrics: Metrics;
  chart: {
    ohlc: { time: number; open: number; high: number; low: number; close: number }[];
    markers: any[];
    equity: { time: number; value: number }[];
    bnh: { time: number; value: number }[];
  };
  trades: Trade[];
}

const PERIODS = [
  { value: "3M", label: "3 Months" },
  { value: "6M", label: "6 Months" },
  { value: "1Y", label: "1 Year" },
  { value: "5Y", label: "5 Years" },
];

function MetricCard({ label, value, suffix = "", positive }: {
  label: string; value: string | number; suffix?: string; positive?: boolean;
}) {
  const color = positive === undefined ? "text-slate-200"
    : positive ? "text-emerald-400" : "text-red-400";
  return (
    <div className="bg-slate-800/50 rounded-lg p-3">
      <div className="text-xs text-slate-400 mb-1">{label}</div>
      <div className={`text-lg font-bold ${color}`}>{value}{suffix}</div>
    </div>
  );
}

export default function StrategyTester() {
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const [selectedStrategy, setSelectedStrategy] = useState("");
  const [ticker, setTicker] = useState("AAPL");
  const [period, setPeriod] = useState("1Y");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<BacktestResult | null>(null);
  const [activeTab, setActiveTab] = useState<"chart" | "trades">("chart");
  const chartRef = useRef<HTMLDivElement>(null);
  const equityRef = useRef<HTMLDivElement>(null);

  // Load strategies on mount
  useEffect(() => {
    fetch(`${API}/api/strategies`)
      .then((r) => r.json())
      .then((data) => {
        setStrategies(data);
        if (data.length > 0) setSelectedStrategy(data[0].id);
      })
      .catch(() => setError("Failed to load strategies"));
  }, []);

  // Render chart when result changes
  useEffect(() => {
    if (!result || !chartRef.current) return;

    // Dynamic import of lightweight-charts
    const script = document.createElement("script");
    script.src = "https://unpkg.com/lightweight-charts@4.2.2/dist/lightweight-charts.standalone.production.js";
    script.onload = () => {
      renderCharts();
    };
    if (!(window as any).LightweightCharts) {
      document.head.appendChild(script);
    } else {
      renderCharts();
    }
  }, [result]);

  const renderCharts = useCallback(() => {
    if (!result || !chartRef.current) return;
    const LWC = (window as any).LightweightCharts;
    if (!LWC) return;

    // Clear previous
    chartRef.current.innerHTML = "";
    if (equityRef.current) equityRef.current.innerHTML = "";

    // Price chart
    const priceChart = LWC.createChart(chartRef.current, {
      width: chartRef.current.clientWidth,
      height: 400,
      layout: { background: { type: "solid", color: "#0f172a" }, textColor: "#94a3b8", fontSize: 11 },
      grid: { vertLines: { color: "#1e293b" }, horzLines: { color: "#1e293b" } },
      crosshair: { mode: LWC.CrosshairMode.Normal },
      rightPriceScale: { borderColor: "#1e293b" },
      timeScale: { borderColor: "#1e293b", timeVisible: true },
    });
    const candleSeries = priceChart.addCandlestickSeries({
      upColor: "#26a69a", downColor: "#ef5350",
      borderUpColor: "#26a69a", borderDownColor: "#ef5350",
      wickUpColor: "#26a69a", wickDownColor: "#ef5350",
    });
    candleSeries.setData(result.chart.ohlc);
    if (result.chart.markers.length > 0) {
      candleSeries.setMarkers(result.chart.markers);
    }
    priceChart.timeScale().fitContent();

    // Equity chart
    if (equityRef.current && result.chart.equity.length > 0) {
      const eqChart = LWC.createChart(equityRef.current, {
        width: equityRef.current.clientWidth,
        height: 200,
        layout: { background: { type: "solid", color: "#0f172a" }, textColor: "#94a3b8", fontSize: 11 },
        grid: { vertLines: { color: "#1e293b" }, horzLines: { color: "#1e293b" } },
        rightPriceScale: { borderColor: "#1e293b" },
        timeScale: { borderColor: "#1e293b", timeVisible: true },
      });
      const eqSeries = eqChart.addBaselineSeries({
        baseValue: { type: "price", price: 100000 },
        topLineColor: "#26a69a", topFillColor1: "rgba(38,166,154,0.25)", topFillColor2: "rgba(38,166,154,0.01)",
        bottomLineColor: "#ef5350", bottomFillColor1: "rgba(239,83,80,0.01)", bottomFillColor2: "rgba(239,83,80,0.25)",
        lineWidth: 2,
      });
      eqSeries.setData(result.chart.equity);
      // B&H line
      if (result.chart.bnh.length > 0) {
        const bnhSeries = eqChart.addLineSeries({
          color: "#475569", lineWidth: 1, lineStyle: 2,
          priceLineVisible: false, lastValueVisible: true,
        });
        bnhSeries.setData(result.chart.bnh);
      }
      eqChart.timeScale().fitContent();

      // Sync scroll
      priceChart.timeScale().subscribeVisibleLogicalRangeChange((range: any) => {
        if (range) eqChart.timeScale().setVisibleLogicalRange(range);
      });
    }

    // Resize handler
    const handleResize = () => {
      if (chartRef.current) priceChart.resize(chartRef.current.clientWidth, 400);
      if (equityRef.current) {
        const eqCharts = (equityRef.current as any)?._lwChart;
        // Charts auto-handle this via the container
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [result]);

  const runBacktest = async () => {
    if (!selectedStrategy || !ticker.trim()) {
      setError("Please select a strategy and enter a ticker symbol");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(`${API}/api/backtest`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticker: ticker.trim().toUpperCase(),
          strategy: selectedStrategy,
          period,
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        setError(data.detail || "Backtest failed");
      } else {
        setResult(data);
        setActiveTab("chart");
      }
    } catch (e: any) {
      setError(e.message || "Network error");
    } finally {
      setLoading(false);
    }
  };

  const m = result?.metrics;
  const selectedInfo = strategies.find((s) => s.id === selectedStrategy);

  return (
    <>
      <SEOHead
        title="Strategy Tester — Backtest Trading Strategies Instantly"
        description="Test trading strategies on any stock with real historical data. RSI, MACD, Bollinger Bands, Supertrend and more. Free online backtesting tool."
        canonicalPath="/strategy-tester/demo"
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Strategy Tester", href: "/strategy-tester" },
              { label: "Live Demo" },
            ]}
          />

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Strategy Tester
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl">
              Backtest proven trading strategies on any stock with real historical data.
              100% TradingView-accurate execution model.
            </p>
          </div>

          {/* Controls */}
          <Card className="bg-slate-800/50 border-slate-700 mb-6">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                {/* Strategy */}
                <div>
                  <label className="text-sm text-slate-400 mb-1 block">Strategy</label>
                  <select
                    value={selectedStrategy}
                    onChange={(e) => setSelectedStrategy(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-3 py-2.5 text-sm"
                  >
                    {strategies.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                  {selectedInfo && (
                    <p className="text-xs text-slate-500 mt-1">{selectedInfo.desc}</p>
                  )}
                </div>

                {/* Ticker */}
                <div>
                  <label className="text-sm text-slate-400 mb-1 block">Ticker Symbol</label>
                  <input
                    type="text"
                    value={ticker}
                    onChange={(e) => setTicker(e.target.value.toUpperCase())}
                    placeholder="AAPL"
                    className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-3 py-2.5 text-sm uppercase"
                    onKeyDown={(e) => e.key === "Enter" && runBacktest()}
                  />
                </div>

                {/* Period */}
                <div>
                  <label className="text-sm text-slate-400 mb-1 block">Period</label>
                  <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-3 py-2.5 text-sm"
                  >
                    {PERIODS.map((p) => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </div>

                {/* Run */}
                <button
                  onClick={runBacktest}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 text-white font-semibold rounded-lg px-6 py-2.5 text-sm transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Running...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      Run Backtest
                    </>
                  )}
                </button>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2 text-red-400 text-sm">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results */}
          {m && result && (
            <>
              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-6">
                <MetricCard label="Net P/L" value={`$${m.net_profit.toLocaleString()}`} positive={m.net_profit >= 0} />
                <MetricCard label="Return" value={`${m.net_profit_pct >= 0 ? "+" : ""}${m.net_profit_pct}%`} positive={m.net_profit_pct >= 0} />
                <MetricCard label="Trades" value={m.total_trades} />
                <MetricCard label="Win Rate" value={`${m.win_rate}%`} positive={m.win_rate >= 50} />
                <MetricCard label="Profit Factor" value={m.profit_factor.toFixed(2)} positive={m.profit_factor >= 1} />
                <MetricCard label="Sharpe" value={m.sharpe.toFixed(2)} positive={m.sharpe >= 0} />
                <MetricCard label="Max DD" value={`${m.max_drawdown_pct}%`} positive={false} />
                <MetricCard label="vs B&H" value={`${m.alpha >= 0 ? "+" : ""}${m.alpha}%`} positive={m.alpha >= 0} />
              </div>

              {/* Chart / Trades toggle */}
              <div className="flex gap-1 mb-4">
                <button
                  onClick={() => setActiveTab("chart")}
                  className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                    activeTab === "chart"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  <BarChart3 className="w-4 h-4 inline mr-1" />
                  Chart
                </button>
                <button
                  onClick={() => setActiveTab("trades")}
                  className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                    activeTab === "trades"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  <Target className="w-4 h-4 inline mr-1" />
                  Trades ({m.total_trades})
                </button>
              </div>

              {/* Chart */}
              {activeTab === "chart" && (
                <Card className="bg-slate-800/30 border-slate-700 mb-6">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-slate-400">
                      {result.ticker} — {result.strategy} — {result.period}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div ref={chartRef} className="w-full" />
                    <div className="px-4 py-1 text-xs text-slate-500">Equity Curve (green = above initial, red = below) | Dashed = Buy & Hold</div>
                    <div ref={equityRef} className="w-full" />
                  </CardContent>
                </Card>
              )}

              {/* Trades Table */}
              {activeTab === "trades" && (
                <Card className="bg-slate-800/30 border-slate-700 mb-6">
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-slate-700">
                            <th className="text-left p-3 text-slate-400 font-medium">#</th>
                            <th className="text-left p-3 text-slate-400 font-medium">Dir</th>
                            <th className="text-left p-3 text-slate-400 font-medium">Entry</th>
                            <th className="text-right p-3 text-slate-400 font-medium">Price</th>
                            <th className="text-left p-3 text-slate-400 font-medium">Exit</th>
                            <th className="text-right p-3 text-slate-400 font-medium">Price</th>
                            <th className="text-right p-3 text-slate-400 font-medium">P&L</th>
                            <th className="text-right p-3 text-slate-400 font-medium">%</th>
                            <th className="text-right p-3 text-slate-400 font-medium">Bars</th>
                            <th className="text-left p-3 text-slate-400 font-medium">Reason</th>
                          </tr>
                        </thead>
                        <tbody>
                          {result.trades.map((t) => (
                            <tr key={t.num} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                              <td className="p-3 text-slate-300">{t.num}</td>
                              <td className={`p-3 font-medium ${t.dir === "LONG" ? "text-emerald-400" : "text-red-400"}`}>
                                {t.dir}
                              </td>
                              <td className="p-3 text-slate-300">{t.entry_time}</td>
                              <td className="p-3 text-right text-slate-300">{t.entry_price.toLocaleString()}</td>
                              <td className="p-3 text-slate-300">{t.exit_time}</td>
                              <td className="p-3 text-right text-slate-300">{t.exit_price.toLocaleString()}</td>
                              <td className={`p-3 text-right font-medium ${t.pnl >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                                ${t.pnl.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                              </td>
                              <td className={`p-3 text-right ${t.pnl_pct >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                                {t.pnl_pct >= 0 ? "+" : ""}{t.pnl_pct}%
                              </td>
                              <td className="p-3 text-right text-slate-400">{t.bars}</td>
                              <td className="p-3 text-slate-400">{t.reason}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Info */}
              <div className="text-center text-xs text-slate-500 mt-4">
                Computed in {result.duration_ms}ms — {result.bars} bars — 100% TradingView-accurate execution
              </div>
            </>
          )}

          {/* Empty state */}
          {!result && !loading && (
            <Card className="bg-slate-800/30 border-slate-700">
              <CardContent className="p-12 text-center">
                <BarChart3 className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-300 mb-2">
                  Select a strategy and ticker to get started
                </h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  Pick from 5 proven strategies, enter any US stock ticker, and see
                  exactly how the strategy would have performed with real historical data.
                </p>
              </CardContent>
            </Card>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
}
