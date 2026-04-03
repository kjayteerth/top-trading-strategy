import { useState } from "react";
import { Link, useLocation } from "wouter";
import { TrendingUp, Menu, X, ChevronDown } from "lucide-react";
import { strategies } from "@/data/strategies";

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [strategiesOpen, setStrategiesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <header className="border-b border-slate-700/50 bg-slate-900/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="container py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-white">TopTradingStrategy.com</span>
              <p className="text-xs text-slate-400">Proven Backtested Trading Systems</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link href="/" className={`px-3 py-2 rounded-lg text-sm font-medium transition ${isActive("/") ? "text-blue-400 bg-blue-500/10" : "text-slate-300 hover:text-white hover:bg-slate-800"}`}>
              Home
            </Link>

            {/* Strategies Dropdown */}
            <div className="relative" onMouseEnter={() => setStrategiesOpen(true)} onMouseLeave={() => setStrategiesOpen(false)}>
              <button className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1 ${location.startsWith("/strategy") ? "text-blue-400 bg-blue-500/10" : "text-slate-300 hover:text-white hover:bg-slate-800"}`}>
                Strategies <ChevronDown className="w-3 h-3" />
              </button>
              {strategiesOpen && (
                <div className="absolute top-full left-0 pt-2 z-50">
                  <div className="w-72 bg-slate-800 border border-slate-700 rounded-lg shadow-xl py-2">
                    {strategies.map(s => (
                      <Link key={s.slug} href={`/strategy/${s.slug}`} className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                        <span className="font-medium">{s.name}</span>
                        <span className="text-xs text-slate-500 ml-2">{s.winRate} win rate</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/top-traders" className={`px-3 py-2 rounded-lg text-sm font-medium transition ${isActive("/top-traders") ? "text-blue-400 bg-blue-500/10" : "text-slate-300 hover:text-white hover:bg-slate-800"}`}>
              Top Traders
            </Link>

            <Link href="/strategy-quiz" className={`px-3 py-2 rounded-lg text-sm font-medium transition ${isActive("/strategy-quiz") ? "text-blue-400 bg-blue-500/10" : "text-cyan-400 hover:text-white hover:bg-slate-800"}`}>
              Find Your Strategy
            </Link>

            <Link href="/strategy-tester" className={`px-3 py-2 rounded-lg text-sm font-medium transition ${isActive("/strategy-tester") ? "text-blue-400 bg-blue-500/10" : "text-emerald-400 hover:text-white hover:bg-slate-800"}`}>
              Strategy Tester
            </Link>

            <Link href="/custom-index-builder" className={`px-3 py-2 rounded-lg text-sm font-medium transition ${isActive("/custom-index-builder") ? "text-blue-400 bg-blue-500/10" : "text-cyan-400 hover:text-white hover:bg-slate-800"}`}>
              Build Your Index
            </Link>

            <Link href="/market-dashboard" className={`px-3 py-2 rounded-lg text-sm font-medium transition ${isActive("/market-dashboard") ? "text-blue-400 bg-blue-500/10" : "text-cyan-400 hover:text-white hover:bg-slate-800"}`}>
              Market Dashboard
            </Link>

            {/* Resources Dropdown */}
            <div className="relative" onMouseEnter={() => setResourcesOpen(true)} onMouseLeave={() => setResourcesOpen(false)}>
              <button className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1 ${["/trading-strategy-vs-setup", "/best-trading-journal", "/backtest-results", "/glossary", "/how-to-backtest", "/about"].includes(location) ? "text-blue-400 bg-blue-500/10" : "text-slate-300 hover:text-white hover:bg-slate-800"}`}>
                Resources <ChevronDown className="w-3 h-3" />
              </button>
              {resourcesOpen && (
                <div className="absolute top-full left-0 pt-2 z-50">
                <div className="w-64 bg-slate-800 border border-slate-700 rounded-lg shadow-xl py-2">
                  <Link href="/complete-guide" className="block px-4 py-2 text-sm text-cyan-400 hover:text-white hover:bg-slate-700/50 transition font-medium">
                    Complete Trading Guide
                  </Link>
                  <Link href="/market-scanner" className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                    Daily Market Scanner
                  </Link>
                  <Link href="/stock-screener" className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                    Stock Screener
                  </Link>
                  <Link href="/glossary" className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                    Trading Glossary A-Z
                  </Link>
                  <Link href="/how-to-backtest" className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                    How to Backtest
                  </Link>
                  <Link href="/pine-script-tutorial" className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                    Pine Script Tutorial
                  </Link>
                  <Link href="/position-sizing-calculator" className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                    Position Sizing Calculator
                  </Link>
                  <Link href="/blog" className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                    Blog
                  </Link>
                  <Link href="/trading-strategy-vs-setup" className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                    Trading Strategy vs Setup
                  </Link>
                  <Link href="/best-trading-journal" className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                    Best Trading Journal
                  </Link>
                  <Link href="/backtest-results" className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                    Backtest Results
                  </Link>
                  <Link href="/about" className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition">
                    About Us
                  </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-slate-300 hover:text-white">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-slate-700/50 pt-4 space-y-1">
            <Link href="/" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800">
              Home
            </Link>
            <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Strategies</div>
            {strategies.map(s => (
              <Link key={s.slug} href={`/strategy/${s.slug}`} onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
                {s.name}
              </Link>
            ))}
            <Link href="/strategy-quiz" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-cyan-400 hover:text-white hover:bg-slate-800">
              Find Your Strategy (Quiz)
            </Link>
            <Link href="/strategy-tester" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-emerald-400 hover:text-white hover:bg-slate-800">
              Strategy Tester
            </Link>
            <Link href="/custom-index-builder" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-cyan-400 hover:text-white hover:bg-slate-800">
              Build Your Index
            </Link>
            <Link href="/market-dashboard" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-cyan-400 hover:text-white hover:bg-slate-800">
              Market Dashboard
            </Link>
            <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Resources</div>
            <Link href="/complete-guide" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-cyan-400 hover:text-white hover:bg-slate-800 rounded-lg font-medium">
              Complete Trading Guide
            </Link>
            <Link href="/top-traders" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Top Traders
            </Link>
            <Link href="/market-scanner" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Daily Market Scanner
            </Link>
            <Link href="/stock-screener" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Stock Screener
            </Link>
            <Link href="/glossary" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Trading Glossary A-Z
            </Link>
            <Link href="/how-to-backtest" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              How to Backtest
            </Link>
            <Link href="/pine-script-tutorial" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Pine Script Tutorial
            </Link>
            <Link href="/position-sizing-calculator" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Position Sizing Calculator
            </Link>
            <Link href="/blog" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Blog
            </Link>
            <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Compare</div>
            <Link href="/compare/rsi-vs-bollinger-bands" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              RSI vs Bollinger Bands
            </Link>
            <Link href="/compare/day-trading-vs-swing-trading" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Day Trading vs Swing Trading
            </Link>
            <Link href="/compare/mean-reversion-vs-trend-following" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Mean Reversion vs Trend Following
            </Link>
            <Link href="/trading-strategy-vs-setup" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Trading Strategy vs Setup
            </Link>
            <Link href="/best-trading-journal" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Best Trading Journal
            </Link>
            <Link href="/backtest-results" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              Backtest Results
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
              About Us
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
