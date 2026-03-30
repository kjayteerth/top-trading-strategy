import { useState, useCallback } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Loader2, AlertTriangle, TrendingDown, TrendingUp, ArrowRight,
  ArrowUpDown, Filter, RotateCcw, Search, ChevronUp, ChevronDown
} from "lucide-react";

interface StockRow {
  symbol: string;
  name: string;
  price: number;
  change_pct: number;
  rsi2: number | null;
  rsi14: number | null;
  sma200: number;
  above_sma200: boolean;
  ibs: number | null;
  bb_lower: number;
  bb_middle: number;
  bb_upper: number;
  bb_position: string;
  volume_ratio: number;
}

interface ScreenerResult {
  scan_date: string;
  results: StockRow[];
  total: number;
  universe_size: number;
  filters_applied: Record<string, unknown>;
  scan_duration_ms: number;
}

const PRESETS = [
  { label: "RSI(2) Oversold", desc: "RSI < 10, above 200 SMA", params: { rsi2_max: 10, above_sma200: true, sort_by: "rsi2", sort_dir: "asc" } },
  { label: "Extreme Weakness", desc: "IBS < 0.10", params: { ibs_max: 0.10, sort_by: "ibs", sort_dir: "asc" } },
  { label: "Below Lower BB", desc: "Price below lower Bollinger Band", params: { bb_position: "below_lower", sort_by: "change_pct", sort_dir: "asc" } },
  { label: "Biggest Losers", desc: "Largest daily drop", params: { change_max: -1, sort_by: "change_pct", sort_dir: "asc" } },
  { label: "All Stocks", desc: "No filters, sorted by ticker", params: {} },
];

type SortKey = "symbol" | "price" | "change_pct" | "rsi2" | "ibs" | "rsi14" | "volume_ratio";

export default function StockScreener() {
  // Filters
  const [rsi2Max, setRsi2Max] = useState<string>("");
  const [aboveSma200, setAboveSma200] = useState<string>("any");
  const [ibsMax, setIbsMax] = useState<string>("");
  const [bbPosition, setBbPosition] = useState<string>("any");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [changeMax, setChangeMax] = useState<string>("");

  // Results
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<ScreenerResult | null>(null);

  // Client-side sorting
  const [sortKey, setSortKey] = useState<SortKey>("symbol");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const buildQueryString = useCallback((overrides?: Record<string, unknown>) => {
    const params = new URLSearchParams();
    const vals = overrides || {
      rsi2_max: rsi2Max ? Number(rsi2Max) : undefined,
      above_sma200: aboveSma200 !== "any" ? aboveSma200 === "true" : undefined,
      ibs_max: ibsMax ? Number(ibsMax) : undefined,
      bb_position: bbPosition !== "any" ? bbPosition : undefined,
      min_price: minPrice ? Number(minPrice) : undefined,
      max_price: maxPrice ? Number(maxPrice) : undefined,
      change_max: changeMax ? Number(changeMax) : undefined,
    };
    Object.entries(vals).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") params.set(k, String(v));
    });
    return params.toString();
  }, [rsi2Max, aboveSma200, ibsMax, bbPosition, minPrice, maxPrice, changeMax]);

  const fetchScreener = useCallback(async (overrides?: Record<string, unknown>) => {
    setLoading(true);
    setError("");
    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const qs = overrides ? new URLSearchParams(Object.entries(overrides).filter(([, v]) => v !== undefined).map(([k, v]) => [k, String(v)])).toString() : buildQueryString();
      const res = await fetch(`${apiBase}/api/screener${qs ? "?" + qs : ""}`);
      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: "Server error" }));
        throw new Error(err.detail || `Error ${res.status}`);
      }
      const result: ScreenerResult = await res.json();
      setData(result);
      setSortKey("symbol");
      setSortDir("asc");
    } catch (e: any) {
      setError(e.message || "Failed to load screener results");
    } finally {
      setLoading(false);
    }
  }, [buildQueryString]);

  const applyPreset = (params: Record<string, unknown>) => {
    setRsi2Max(params.rsi2_max !== undefined ? String(params.rsi2_max) : "");
    setAboveSma200(params.above_sma200 !== undefined ? String(params.above_sma200) : "any");
    setIbsMax(params.ibs_max !== undefined ? String(params.ibs_max) : "");
    setBbPosition((params.bb_position as string) || "any");
    setMinPrice(params.min_price !== undefined ? String(params.min_price) : "");
    setMaxPrice(params.max_price !== undefined ? String(params.max_price) : "");
    setChangeMax(params.change_max !== undefined ? String(params.change_max) : "");
    fetchScreener(params);
  };

  const resetFilters = () => {
    setRsi2Max(""); setAboveSma200("any"); setIbsMax(""); setBbPosition("any");
    setMinPrice(""); setMaxPrice(""); setChangeMax("");
    setData(null);
  };

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => d === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir(key === "symbol" ? "asc" : "desc");
    }
  };

  // Client-side sort the results
  const sortedResults = data ? [...data.results].sort((a, b) => {
    const av = a[sortKey]; const bv = b[sortKey];
    if (av === null || av === undefined) return 1;
    if (bv === null || bv === undefined) return -1;
    if (typeof av === "string") return sortDir === "asc" ? av.localeCompare(bv as string) : (bv as string).localeCompare(av);
    return sortDir === "asc" ? (av as number) - (bv as number) : (bv as number) - (av as number);
  }) : [];

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown className="w-3 h-3 text-slate-600" />;
    return sortDir === "asc" ? <ChevronUp className="w-3 h-3 text-blue-400" /> : <ChevronDown className="w-3 h-3 text-blue-400" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Free Stock Screener — Filter S&P 100 by RSI, Bollinger Bands, IBS & More"
        description="Free technical stock screener for S&P 100 stocks. Filter by RSI(2), Bollinger Bands position, IBS, price, daily change, and 200-day SMA. Sortable results table with real-time data."
        canonicalPath="/stock-screener"
        type="website"
        keywords="free stock screener, stock screener RSI, oversold stocks screener, technical analysis screener, S&P 100 stock filter, mean reversion stock screener, stock screener above 200 day moving average, Bollinger Bands screener, IBS screener"
      />
      <Navigation />

      <main className="container py-8">
        <Breadcrumbs items={[{ label: "Stock Screener" }]} />

        <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <Search className="w-8 h-8 text-blue-400 flex-shrink-0" />
          Stock Screener
        </h1>
        <p className="text-slate-300 mb-6 max-w-3xl">
          Filter S&P 100 stocks by <strong>technical indicators</strong> — RSI(2), Bollinger Bands, IBS, 200-day SMA, price, and daily change. Choose your own criteria or use a preset. Powered by the same indicators from our <Link href="/strategy/rsi-2-mean-reversion" className="text-blue-400 hover:text-blue-300">backtested strategies</Link>.
        </p>

        {/* Presets */}
        <div className="flex flex-wrap gap-2 mb-6">
          {PRESETS.map(p => (
            <button
              key={p.label}
              onClick={() => applyPreset(p.params)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:text-white hover:border-blue-500/50 transition"
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Filter Bar */}
        <Card className="bg-slate-800/50 border-slate-700/50 mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-slate-400 flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 mb-4">
              <div>
                <label className="text-xs text-slate-500 mb-1 block">RSI(2) Max</label>
                <input type="number" value={rsi2Max} onChange={e => setRsi2Max(e.target.value)} placeholder="e.g. 10" min={0} max={100}
                  className="w-full px-3 py-1.5 bg-slate-900/50 border border-slate-700/50 rounded text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50" />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Above 200 SMA</label>
                <select value={aboveSma200} onChange={e => setAboveSma200(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-900/50 border border-slate-700/50 rounded text-sm text-white focus:outline-none focus:border-blue-500/50">
                  <option value="any">Any</option>
                  <option value="true">Yes (Uptrend)</option>
                  <option value="false">No (Downtrend)</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">IBS Max</label>
                <input type="number" value={ibsMax} onChange={e => setIbsMax(e.target.value)} placeholder="e.g. 0.20" min={0} max={1} step={0.05}
                  className="w-full px-3 py-1.5 bg-slate-900/50 border border-slate-700/50 rounded text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50" />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">BB Position</label>
                <select value={bbPosition} onChange={e => setBbPosition(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-900/50 border border-slate-700/50 rounded text-sm text-white focus:outline-none focus:border-blue-500/50">
                  <option value="any">Any</option>
                  <option value="below_lower">Below Lower</option>
                  <option value="inside">Inside Bands</option>
                  <option value="above_upper">Above Upper</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Min Price ($)</label>
                <input type="number" value={minPrice} onChange={e => setMinPrice(e.target.value)} placeholder="0" min={0}
                  className="w-full px-3 py-1.5 bg-slate-900/50 border border-slate-700/50 rounded text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50" />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Max Price ($)</label>
                <input type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="Any" min={0}
                  className="w-full px-3 py-1.5 bg-slate-900/50 border border-slate-700/50 rounded text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50" />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Max Change %</label>
                <input type="number" value={changeMax} onChange={e => setChangeMax(e.target.value)} placeholder="e.g. -1" step={0.5}
                  className="w-full px-3 py-1.5 bg-slate-900/50 border border-slate-700/50 rounded text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50" />
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => fetchScreener()} disabled={loading}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-700 text-white text-sm font-medium rounded-lg transition flex items-center gap-1">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                Screen Stocks
              </button>
              <button onClick={resetFilters} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm rounded-lg transition flex items-center gap-1">
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-red-300">{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
            <span className="ml-3 text-slate-400">Screening S&P 100 stocks...</span>
          </div>
        )}

        {/* Results Table */}
        {data && !loading && (
          <>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-400">
                {data.total} of {data.universe_size} stocks match &middot; Scanned {data.scan_date} &middot; {data.scan_duration_ms}ms
              </span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-700/50">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-800/80">
                    {([
                      ["symbol", "Symbol"],
                      ["price", "Price"],
                      ["change_pct", "Change %"],
                      ["rsi2", "RSI(2)"],
                      ["rsi14", "RSI(14)"],
                      ["ibs", "IBS"],
                      ["volume_ratio", "Vol Ratio"],
                    ] as [SortKey, string][]).map(([key, label]) => (
                      <th key={key} className="text-left py-2.5 px-3 text-slate-400 font-medium cursor-pointer hover:text-white transition select-none" onClick={() => toggleSort(key)}>
                        <span className="flex items-center gap-1">{label} <SortIcon col={key} /></span>
                      </th>
                    ))}
                    <th className="text-left py-2.5 px-3 text-slate-400 font-medium">SMA200</th>
                    <th className="text-left py-2.5 px-3 text-slate-400 font-medium">BB</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedResults.map(s => (
                    <tr key={s.symbol} className="border-t border-slate-700/30 hover:bg-slate-800/30 transition">
                      <td className="py-2 px-3 font-bold text-white">{s.symbol}</td>
                      <td className="py-2 px-3 text-white">${s.price}</td>
                      <td className={`py-2 px-3 flex items-center gap-0.5 ${s.change_pct >= 0 ? "text-green-400" : "text-red-400"}`}>
                        {s.change_pct >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {s.change_pct > 0 ? "+" : ""}{s.change_pct}%
                      </td>
                      <td className="py-2 px-3">
                        <span className={s.rsi2 !== null && s.rsi2 < 10 ? "text-red-400 font-semibold" : s.rsi2 !== null && s.rsi2 > 70 ? "text-green-400" : "text-slate-300"}>
                          {s.rsi2 ?? "—"}
                        </span>
                      </td>
                      <td className="py-2 px-3">
                        <span className={s.rsi14 !== null && s.rsi14 < 30 ? "text-red-400" : s.rsi14 !== null && s.rsi14 > 70 ? "text-green-400" : "text-slate-300"}>
                          {s.rsi14 ?? "—"}
                        </span>
                      </td>
                      <td className="py-2 px-3">
                        <span className={s.ibs !== null && s.ibs < 0.2 ? "text-red-400 font-semibold" : s.ibs !== null && s.ibs > 0.8 ? "text-green-400" : "text-slate-300"}>
                          {s.ibs ?? "—"}
                        </span>
                      </td>
                      <td className="py-2 px-3">
                        <span className={s.volume_ratio > 1.5 ? "text-yellow-400" : "text-slate-400"}>
                          {s.volume_ratio}x
                        </span>
                      </td>
                      <td className="py-2 px-3">
                        <Badge className={s.above_sma200 ? "bg-green-500/20 text-green-300 border-green-500/50 text-xs" : "bg-red-500/20 text-red-300 border-red-500/50 text-xs"}>
                          {s.above_sma200 ? "Above" : "Below"}
                        </Badge>
                      </td>
                      <td className="py-2 px-3">
                        <Badge className={`text-xs ${
                          s.bb_position === "below_lower" ? "bg-red-500/20 text-red-300 border-red-500/50" :
                          s.bb_position === "above_upper" ? "bg-green-500/20 text-green-300 border-green-500/50" :
                          "bg-slate-700/50 text-slate-400 border-slate-600"
                        }`}>
                          {s.bb_position === "below_lower" ? "Below" : s.bb_position === "above_upper" ? "Above" : "Inside"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {sortedResults.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <p>No stocks match your filters. Try loosening the criteria or click "All Stocks".</p>
              </div>
            )}

            {/* Disclaimer */}
            <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4 mt-6">
              <p className="text-xs text-slate-400">
                <AlertTriangle className="w-3.5 h-3.5 text-yellow-400 inline mr-1" />
                <strong>Disclaimer:</strong> This screener is for educational and informational purposes only. It does not constitute investment advice. See our <Link href="/terms" className="text-blue-400">Terms & Disclaimer</Link>.
              </p>
            </div>
          </>
        )}

        {/* Empty state */}
        {!data && !loading && !error && (
          <div className="border-2 border-dashed border-slate-700/50 rounded-xl p-12 text-center">
            <Search className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500 text-sm mb-2">Set your filters above and click "Screen Stocks" — or use a preset to get started.</p>
            <p className="text-slate-600 text-xs">Screens the S&P 100 for stocks matching your technical criteria using real market data.</p>
          </div>
        )}

        {/* Cross-links */}
        <section className="mt-8">
          <h2 className="text-lg font-bold text-white mb-4">Use These Strategies with Your Screener Results</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            <Link href="/strategy/rsi-2-mean-reversion" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-4 pb-4">
                  <h3 className="font-semibold text-white text-sm group-hover:text-blue-400 transition mb-1">RSI(2) Mean Reversion</h3>
                  <p className="text-xs text-slate-500">75-79% win rate. Buy when RSI(2) &lt; 10 and above 200 SMA.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/strategy/bollinger-bands-mean-reversion" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-purple-500/50 transition h-full">
                <CardContent className="pt-4 pb-4">
                  <h3 className="font-semibold text-white text-sm group-hover:text-purple-400 transition mb-1">Bollinger Bands Reversal</h3>
                  <p className="text-xs text-slate-500">60-70% win rate. Buy when price bounces from lower band.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/market-scanner" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-green-500/50 transition h-full">
                <CardContent className="pt-4 pb-4">
                  <h3 className="font-semibold text-white text-sm group-hover:text-green-400 transition mb-1">Daily Market Scanner</h3>
                  <p className="text-xs text-slate-500">Today's automatic signals — no filters needed.</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Stock Screener",
        description: "Free technical stock screener for S&P 100. Filter by RSI, Bollinger Bands, IBS, SMA, and more.",
        url: "https://toptradingstrategy.com/stock-screener",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }) }} />
    </div>
  );
}
