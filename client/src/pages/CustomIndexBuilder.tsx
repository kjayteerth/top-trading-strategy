import { useState, useMemo, useCallback, useRef } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLightweightChart } from "@/hooks/useLightweightChart";
import {
  BarChart3, Plus, X, ArrowRight, AlertTriangle, TrendingUp,
  TrendingDown, Loader2, CheckCircle, Lightbulb
} from "lucide-react";

interface Ticker {
  symbol: string;
  name: string;
  weight: number;
}

interface IndexStats {
  total_return: number;
  annualized_return: number;
  max_drawdown: number;
  volatility: number;
  sharpe_ratio: number;
}

interface ChartPoint {
  time: string;
  value: number;
}

interface ApiResponse {
  index_series: ChartPoint[];
  benchmark_series?: ChartPoint[];
  stats: IndexStats;
  benchmark_stats?: IndexStats;
  benchmark_symbol?: string;
  warnings?: string[];
}

const PRESETS: { label: string; desc: string; tickers: Ticker[] }[] = [
  {
    label: "S&P 500 Top 5",
    desc: "Largest by market cap",
    tickers: [
      { symbol: "AAPL", name: "Apple Inc.", weight: 25 },
      { symbol: "MSFT", name: "Microsoft Corp.", weight: 25 },
      { symbol: "NVDA", name: "NVIDIA Corp.", weight: 20 },
      { symbol: "AMZN", name: "Amazon.com Inc.", weight: 15 },
      { symbol: "GOOGL", name: "Alphabet Inc.", weight: 15 },
    ],
  },
  {
    label: "Magnificent 7",
    desc: "Equal weight",
    tickers: [
      { symbol: "AAPL", name: "Apple Inc.", weight: 14.3 },
      { symbol: "MSFT", name: "Microsoft Corp.", weight: 14.3 },
      { symbol: "NVDA", name: "NVIDIA Corp.", weight: 14.3 },
      { symbol: "AMZN", name: "Amazon.com Inc.", weight: 14.3 },
      { symbol: "GOOGL", name: "Alphabet Inc.", weight: 14.3 },
      { symbol: "META", name: "Meta Platforms Inc.", weight: 14.3 },
      { symbol: "TSLA", name: "Tesla Inc.", weight: 14.2 },
    ],
  },
  {
    label: "Tech vs Finance",
    desc: "50/50 split",
    tickers: [
      { symbol: "QQQ", name: "Nasdaq 100 ETF", weight: 50 },
      { symbol: "XLF", name: "Financial Select ETF", weight: 50 },
    ],
  },
  {
    label: "Global Diversified",
    desc: "US + International + Bonds",
    tickers: [
      { symbol: "VTI", name: "Total US Stock Market", weight: 40 },
      { symbol: "VXUS", name: "Total International", weight: 30 },
      { symbol: "BND", name: "Total Bond Market", weight: 30 },
    ],
  },
];

const PERIODS = ["1M", "3M", "6M", "1Y", "5Y"];
const BENCHMARKS = ["", "SPY", "QQQ", "DIA", "IWM"];

export default function CustomIndexBuilder() {
  // Ticker management
  const [tickers, setTickers] = useState<Ticker[]>([]);
  const [inputTicker, setInputTicker] = useState("");
  const [validating, setValidating] = useState(false);
  const [inputError, setInputError] = useState("");

  // Configuration
  const [period, setPeriod] = useState("1Y");
  const [benchmark, setBenchmark] = useState("SPY");

  // Results
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ApiResponse | null>(null);

  const totalWeight = useMemo(() => tickers.reduce((s, t) => s + t.weight, 0), [tickers]);
  const isValid = tickers.length >= 2 && Math.abs(totalWeight - 100) < 0.5;

  const chartConfig = useMemo(() => {
    if (!result) return null;
    return {
      indexData: result.index_series,
      benchmarkData: result.benchmark_series,
      indexLabel: "Your Index",
      benchmarkLabel: result.benchmark_symbol || "Benchmark",
    };
  }, [result]);

  // Chart
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useLightweightChart(chartContainerRef, chartConfig);

  // Chart navigation controls
  const chartZoomIn = useCallback(() => {
    const chart = chartInstanceRef.current;
    if (!chart) return;
    const ts = chart.timeScale();
    const range = ts.getVisibleLogicalRange();
    if (range) {
      const center = (range.from + range.to) / 2;
      const halfSpan = (range.to - range.from) / 2 * 0.6;
      ts.setVisibleLogicalRange({ from: center - halfSpan, to: center + halfSpan });
    }
  }, []);

  const chartZoomOut = useCallback(() => {
    const chart = chartInstanceRef.current;
    if (!chart) return;
    const ts = chart.timeScale();
    const range = ts.getVisibleLogicalRange();
    if (range) {
      const center = (range.from + range.to) / 2;
      const halfSpan = (range.to - range.from) / 2 * 1.5;
      ts.setVisibleLogicalRange({ from: center - halfSpan, to: center + halfSpan });
    }
  }, []);

  const chartPanLeft = useCallback(() => {
    const chart = chartInstanceRef.current;
    if (!chart) return;
    const ts = chart.timeScale();
    const range = ts.getVisibleLogicalRange();
    if (range) {
      const shift = (range.to - range.from) * 0.2;
      ts.setVisibleLogicalRange({ from: range.from - shift, to: range.to - shift });
    }
  }, []);

  const chartPanRight = useCallback(() => {
    const chart = chartInstanceRef.current;
    if (!chart) return;
    const ts = chart.timeScale();
    const range = ts.getVisibleLogicalRange();
    if (range) {
      const shift = (range.to - range.from) * 0.2;
      ts.setVisibleLogicalRange({ from: range.from + shift, to: range.to + shift });
    }
  }, []);

  const chartFitAll = useCallback(() => {
    chartInstanceRef.current?.timeScale().fitContent();
  }, []);

  // --- localStorage persistence ---
  const STORAGE_KEY = "tts_saved_indices";

  const savedIndices = useMemo(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) as { name: string; tickers: Ticker[]; period: string; benchmark: string }[] : [];
    } catch { return []; }
  }, [result]); // re-read after building (forces re-render)

  const saveCurrentIndex = useCallback(() => {
    if (tickers.length < 2) return;
    const name = tickers.map(t => t.symbol).join("/") + ` (${period})`;
    const entry = { name, tickers: [...tickers], period, benchmark };
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      // Keep max 10, replace if same name
      const filtered = existing.filter((e: any) => e.name !== name);
      filtered.unshift(entry);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered.slice(0, 10)));
    } catch { /* ignore */ }
  }, [tickers, period, benchmark]);

  const loadSavedIndex = useCallback((entry: { tickers: Ticker[]; period: string; benchmark: string }) => {
    setTickers(entry.tickers);
    setPeriod(entry.period);
    setBenchmark(entry.benchmark);
    setResult(null);
  }, []);

  const deleteSavedIndex = useCallback((name: string) => {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.filter((e: any) => e.name !== name)));
    } catch { /* ignore */ }
  }, []);

  // Add ticker
  const addTicker = useCallback(async () => {
    const symbol = inputTicker.trim().toUpperCase();
    if (!symbol) return;
    if (tickers.some(t => t.symbol === symbol)) {
      setInputError("Already added");
      return;
    }

    setValidating(true);
    setInputError("");

    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${apiBase}/api/validate-ticker?symbol=${encodeURIComponent(symbol)}`);
      const data = await res.json();
      if (data.valid) {
        const defaultWeight = tickers.length === 0 ? 100 : Math.max(1, Math.round((100 - totalWeight) / 1));
        setTickers(prev => [...prev, { symbol: data.symbol, name: data.name, weight: Math.min(defaultWeight, 100) }]);
        setInputTicker("");
        setResult(null);
      } else {
        setInputError(`"${symbol}" not found`);
      }
    } catch {
      setInputError("Failed to validate. Is the API running?");
    } finally {
      setValidating(false);
    }
  }, [inputTicker, tickers, totalWeight]);

  const removeTicker = (symbol: string) => {
    setTickers(prev => prev.filter(t => t.symbol !== symbol));
    setResult(null);
  };

  const updateWeight = (symbol: string, weight: number) => {
    setTickers(prev => prev.map(t => t.symbol === symbol ? { ...t, weight } : t));
    setResult(null);
  };

  const applyPreset = (preset: typeof PRESETS[0]) => {
    setTickers(preset.tickers);
    setResult(null);
  };

  const equalizeWeights = () => {
    const w = Math.round((100 / tickers.length) * 10) / 10;
    const remainder = 100 - w * (tickers.length - 1);
    setTickers(prev => prev.map((t, i) => ({ ...t, weight: i === 0 ? Math.round(remainder * 10) / 10 : w })));
    setResult(null);
  };

  // Build index
  const buildIndex = async () => {
    if (!isValid) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${apiBase}/api/index-data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tickers: tickers.map(t => ({ symbol: t.symbol, weight: t.weight })),
          period,
          benchmark: benchmark || undefined,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({ detail: "Server error" }));
        throw new Error(errData.detail || `Error ${res.status}`);
      }

      const data: ApiResponse = await res.json();
      setResult(data);
    } catch (e: any) {
      setError(e.message || "Failed to build index");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Custom Index Builder — Create Your Own Weighted Stock Index | Free Tool"
        description="Build and visualize custom weighted stock indices. Compare your custom index against SPY, QQQ, or any benchmark. Free tool with performance stats, Sharpe ratio, max drawdown, and TradingView charts."
        canonicalPath="/custom-index-builder"
        type="website"
        keywords="custom index builder, create stock index, portfolio index tool, weighted stock index, custom benchmark builder, portfolio performance tracker, stock index calculator, build your own index"
      />
      <Navigation />

      <main className="container py-10">
        <Breadcrumbs items={[{ label: "Tools" }, { label: "Custom Index Builder" }]} />

        <div className="grid lg:grid-cols-[1fr_340px] gap-8">
          {/* Left: Main Content */}
          <div>
            <h1 className="text-4xl font-bold text-white mb-3 flex items-center gap-3">
              <BarChart3 className="w-9 h-9 text-blue-400 flex-shrink-0" />
              Custom Index Builder
            </h1>
            <p className="text-slate-300 mb-6 max-w-2xl">
              Create your own <strong>weighted stock index</strong> from any combination of tickers. Visualize performance over time and compare against benchmarks like SPY. Powered by real market data.
            </p>

            <img
              src="/images/tools/custom-index-builder-og.jpeg"
              alt="Custom Index Builder tool showing a weighted stock index performance chart compared against the S&P 500 benchmark"
              loading="eager"
              className="w-full rounded-xl mb-8 border border-slate-700/50 max-h-[250px] object-cover"
            />

            {/* Ticker Input */}
            <Card className="bg-slate-800/50 border-slate-700/50 mb-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-white">Add Stocks to Your Index</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={inputTicker}
                    onChange={e => { setInputTicker(e.target.value.toUpperCase()); setInputError(""); }}
                    onKeyDown={e => e.key === "Enter" && addTicker()}
                    placeholder="Enter ticker (e.g. AAPL)"
                    className="flex-1 px-4 py-2.5 bg-slate-900/50 border border-slate-700/50 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/50 text-sm"
                  />
                  <button
                    onClick={addTicker}
                    disabled={validating || !inputTicker.trim()}
                    className="px-4 py-2.5 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-700 disabled:text-slate-500 text-white font-medium rounded-lg transition flex items-center gap-1 text-sm"
                  >
                    {validating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                    Add
                  </button>
                </div>
                {inputError && <p className="text-red-400 text-xs mb-3">{inputError}</p>}

                {/* Ticker List */}
                {tickers.length > 0 && (
                  <div className="space-y-2 mb-4">
                    {tickers.map(t => (
                      <div key={t.symbol} className="flex items-center gap-3 bg-slate-900/30 rounded-lg p-2.5">
                        <div className="flex-1 min-w-0">
                          <span className="font-semibold text-white text-sm">{t.symbol}</span>
                          <span className="text-slate-500 text-xs ml-2 truncate">{t.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            value={t.weight}
                            onChange={e => updateWeight(t.symbol, Math.max(0, Math.min(100, Number(e.target.value))))}
                            min={0}
                            max={100}
                            step={0.1}
                            className="w-20 px-2 py-1.5 bg-slate-800 border border-slate-700/50 rounded text-white text-sm text-right focus:outline-none focus:border-blue-500/50"
                          />
                          <span className="text-slate-500 text-xs w-4">%</span>
                          <button onClick={() => removeTicker(t.symbol)} className="p-1 text-slate-500 hover:text-red-400 transition">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {/* Weight summary */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-slate-700/50 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${Math.abs(totalWeight - 100) < 0.5 ? "bg-green-500" : totalWeight > 100 ? "bg-red-500" : "bg-yellow-500"}`}
                            style={{ width: `${Math.min(totalWeight, 100)}%` }}
                          />
                        </div>
                        <span className={`text-sm font-semibold ${Math.abs(totalWeight - 100) < 0.5 ? "text-green-400" : "text-yellow-400"}`}>
                          {totalWeight.toFixed(1)}%
                        </span>
                      </div>
                      {tickers.length >= 2 && (
                        <button onClick={equalizeWeights} className="text-xs text-blue-400 hover:text-blue-300 transition">
                          Equalize weights
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {tickers.length === 0 && (
                  <p className="text-slate-500 text-sm text-center py-4">Add at least 2 tickers to build your index. Try a preset from the sidebar.</p>
                )}
              </CardContent>
            </Card>

            {/* Period + Benchmark + Build */}
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="pt-4 pb-4">
                  <label className="text-xs text-slate-400 mb-2 block">Time Period</label>
                  <div className="flex gap-1.5">
                    {PERIODS.map(p => (
                      <button
                        key={p}
                        onClick={() => { setPeriod(p); setResult(null); }}
                        className={`px-3 py-1.5 rounded text-xs font-medium transition ${
                          period === p ? "bg-blue-500 text-white" : "bg-slate-900/50 text-slate-400 hover:text-white border border-slate-700/50"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="pt-4 pb-4">
                  <label className="text-xs text-slate-400 mb-2 block">Compare Against</label>
                  <select
                    value={benchmark}
                    onChange={e => { setBenchmark(e.target.value); setResult(null); }}
                    className="w-full px-3 py-1.5 bg-slate-900/50 border border-slate-700/50 rounded text-sm text-white focus:outline-none focus:border-blue-500/50"
                  >
                    <option value="">No Benchmark</option>
                    {BENCHMARKS.filter(b => b).map(b => (
                      <option key={b} value={b}>{b} ({b === "SPY" ? "S&P 500" : b === "QQQ" ? "Nasdaq 100" : b === "DIA" ? "Dow Jones" : "Russell 2000"})</option>
                    ))}
                  </select>
                </CardContent>
              </Card>
            </div>

            <button
              onClick={buildIndex}
              disabled={!isValid || loading}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-500 text-white font-bold rounded-lg transition flex items-center justify-center gap-2 mb-6"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <TrendingUp className="w-5 h-5" />}
              {loading ? "Building Index..." : "Build Index"}
            </button>

            {!isValid && tickers.length > 0 && (
              <p className="text-yellow-400 text-xs text-center -mt-4 mb-4">
                {tickers.length < 2 ? "Add at least 2 tickers" : `Weights must sum to 100% (currently ${totalWeight.toFixed(1)}%)`}
              </p>
            )}

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-6 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-300">{error}</p>
              </div>
            )}

            {result?.warnings && result.warnings.length > 0 && (
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-6 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-yellow-300">{result.warnings.join(", ")}</p>
              </div>
            )}

            {/* Chart with navigation controls */}
            <div className={`relative mb-6 ${result ? "" : "hidden"}`}>
              {/* Chart header */}
              <div className="flex items-center justify-between mb-2 px-1">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <BarChart3 className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-semibold text-white">Index Performance</span>
                    {benchmark && result?.benchmark_symbol && (
                      <span className="text-xs text-slate-400">vs {result.benchmark_symbol}</span>
                    )}
                  </div>
                  <div className="flex gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-blue-500 inline-block rounded" /> Your Index</span>
                    {result?.benchmark_series && (
                      <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-purple-500 inline-block rounded" /> {result.benchmark_symbol}</span>
                    )}
                  </div>
                </div>
                {/* Save button */}
                <button
                  onClick={saveCurrentIndex}
                  className="text-xs text-slate-400 hover:text-blue-400 transition px-2 py-1 rounded bg-slate-800/50 border border-slate-700/50"
                >
                  Save Index
                </button>
              </div>

              {/* Chart canvas */}
              <div ref={chartContainerRef} className="w-full rounded-lg overflow-hidden" style={{ minHeight: 400 }} />

              {/* Navigation buttons — centered overlay at bottom of chart */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-lg px-1.5 py-1 z-10">
                <button onClick={chartPanLeft} className="w-8 h-8 flex items-center justify-center rounded hover:bg-slate-700/50 text-slate-400 hover:text-white transition" title="Pan left">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
                <button onClick={chartZoomOut} className="w-8 h-8 flex items-center justify-center rounded hover:bg-slate-700/50 text-slate-400 hover:text-white transition" title="Zoom out">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
                <button onClick={chartFitAll} className="w-8 h-8 flex items-center justify-center rounded hover:bg-slate-700/50 text-slate-400 hover:text-white transition text-xs font-medium" title="Fit all data">
                  All
                </button>
                <button onClick={chartZoomIn} className="w-8 h-8 flex items-center justify-center rounded hover:bg-slate-700/50 text-slate-400 hover:text-white transition" title="Zoom in">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
                <button onClick={chartPanRight} className="w-8 h-8 flex items-center justify-center rounded hover:bg-slate-700/50 text-slate-400 hover:text-white transition" title="Pan right">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
              </div>
            </div>

            {/* Stats */}
            {result && (
              <Card className="bg-slate-800/50 border-slate-700/50 mb-6">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-white">Performance Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
                    <StatBox label="Total Return" value={`${result.stats.total_return > 0 ? "+" : ""}${result.stats.total_return}%`} color={result.stats.total_return >= 0 ? "text-green-400" : "text-red-400"} />
                    <StatBox label="Annualized" value={`${result.stats.annualized_return > 0 ? "+" : ""}${result.stats.annualized_return}%`} color={result.stats.annualized_return >= 0 ? "text-green-400" : "text-red-400"} />
                    <StatBox label="Max Drawdown" value={`${result.stats.max_drawdown}%`} color="text-orange-400" />
                    <StatBox label="Volatility" value={`${result.stats.volatility}%`} color="text-cyan-400" />
                    <StatBox label="Sharpe Ratio" value={result.stats.sharpe_ratio.toFixed(2)} color={result.stats.sharpe_ratio >= 1 ? "text-green-400" : "text-yellow-400"} />
                  </div>

                  {result.benchmark_stats && result.benchmark_symbol && (
                    <>
                      <div className="text-xs text-slate-500 mb-2 mt-4">Benchmark: {result.benchmark_symbol}</div>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        <StatBox label="Total Return" value={`${result.benchmark_stats.total_return > 0 ? "+" : ""}${result.benchmark_stats.total_return}%`} color={result.benchmark_stats.total_return >= 0 ? "text-green-400" : "text-red-400"} />
                        <StatBox label="Annualized" value={`${result.benchmark_stats.annualized_return > 0 ? "+" : ""}${result.benchmark_stats.annualized_return}%`} color={result.benchmark_stats.annualized_return >= 0 ? "text-green-400" : "text-red-400"} />
                        <StatBox label="Max Drawdown" value={`${result.benchmark_stats.max_drawdown}%`} color="text-orange-400" />
                        <StatBox label="Volatility" value={`${result.benchmark_stats.volatility}%`} color="text-cyan-400" />
                        <StatBox label="Sharpe Ratio" value={result.benchmark_stats.sharpe_ratio.toFixed(2)} color={result.benchmark_stats.sharpe_ratio >= 1 ? "text-green-400" : "text-yellow-400"} />
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Empty state placeholder */}
            {!result && !loading && (
              <div className="border-2 border-dashed border-slate-700/50 rounded-xl p-12 text-center mb-6">
                <BarChart3 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-500 text-sm">Add tickers, set weights to 100%, then click "Build Index" to see your chart here.</p>
              </div>
            )}
            {loading && (
              <div className="flex items-center justify-center py-16 mb-6">
                <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
                <span className="ml-3 text-slate-400">Fetching market data...</span>
              </div>
            )}
          </div>

          {/* Right: Sidebar */}
          <aside className="space-y-4">
            {/* Presets */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">Quick Presets</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {PRESETS.map(preset => (
                  <button
                    key={preset.label}
                    onClick={() => applyPreset(preset)}
                    className="w-full text-left px-3 py-2.5 rounded-lg bg-slate-900/50 border border-slate-700/50 hover:border-blue-500/50 transition"
                  >
                    <span className="text-white font-medium text-sm">{preset.label}</span>
                    <span className="text-xs text-slate-500 block">{preset.desc} &middot; {preset.tickers.length} tickers</span>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Saved Indices */}
            {savedIndices.length > 0 && (
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">Saved Indices</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {savedIndices.map((entry: any) => (
                    <div key={entry.name} className="flex items-center gap-2">
                      <button
                        onClick={() => loadSavedIndex(entry)}
                        className="flex-1 text-left px-3 py-2 rounded-lg bg-slate-900/50 border border-slate-700/50 hover:border-blue-500/50 transition"
                      >
                        <span className="text-white font-medium text-xs block truncate">{entry.name}</span>
                        <span className="text-slate-500 text-xs">{entry.tickers.length} tickers</span>
                      </button>
                      <button
                        onClick={() => deleteSavedIndex(entry.name)}
                        className="p-1.5 text-slate-600 hover:text-red-400 transition"
                        title="Delete saved index"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* How It Works */}
            <Card className="bg-blue-500/5 border-blue-500/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-blue-400 flex items-center gap-1">
                  <Lightbulb className="w-4 h-4" /> How It Works
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-300 space-y-2">
                <p><strong>1.</strong> Add stock tickers and assign each a weight (must total 100%).</p>
                <p><strong>2.</strong> Your custom index starts at 100 and tracks the weighted daily returns of all stocks combined.</p>
                <p><strong>3.</strong> Compare against a benchmark to see if your combination outperforms the market.</p>
                <p className="text-slate-500 pt-1">Data sourced from Yahoo Finance. All values are adjusted for splits and dividends.</p>
              </CardContent>
            </Card>

            {/* Related Tools */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">More Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5">
                <Link href="/position-sizing-calculator" className="flex items-center gap-1 text-sm text-slate-400 hover:text-blue-400 transition py-1">
                  <ArrowRight className="w-3 h-3" /> Position Sizing Calculator
                </Link>
                <Link href="/strategy-quiz" className="flex items-center gap-1 text-sm text-slate-400 hover:text-blue-400 transition py-1">
                  <ArrowRight className="w-3 h-3" /> Find Your Strategy (Quiz)
                </Link>
                <Link href="/backtest-results" className="flex items-center gap-1 text-sm text-slate-400 hover:text-blue-400 transition py-1">
                  <ArrowRight className="w-3 h-3" /> Backtest Results
                </Link>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>

      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Custom Index Builder",
        description: "Build and visualize custom weighted stock indices. Compare against SPY, QQQ, and other benchmarks.",
        url: "https://toptradingstrategy.com/custom-index-builder",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }) }} />
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-slate-900/50 rounded-lg p-3 text-center">
      <div className={`text-lg font-bold ${color}`}>{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}
