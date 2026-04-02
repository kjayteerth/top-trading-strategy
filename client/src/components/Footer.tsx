import { Link } from "wouter";
import { strategies } from "@/data/strategies";

export default function Footer() {
  return (
    <footer className="border-t border-slate-700/50 bg-slate-900/50 backdrop-blur-sm py-8 mt-12">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-semibold text-white mb-3">TopTradingStrategy.com</h4>
            <p className="text-sm text-slate-400">Your premier source for proven, backtested trading strategies and professional trading education.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Strategies</h4>
            <ul className="space-y-1 text-sm text-slate-400">
              {strategies.slice(0, 4).map(s => (
                <li key={s.slug}><Link href={`/strategy/${s.slug}`} className="hover:text-blue-400 transition inline-block py-1.5">{s.name}</Link></li>
              ))}
              <li><Link href="/strategy-quiz" className="hover:text-cyan-400 transition inline-block py-1.5">Find Your Strategy (Quiz)</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Resources</h4>
            <ul className="space-y-1 text-sm text-slate-400">
              <li><Link href="/complete-guide" className="hover:text-blue-400 transition inline-block py-1.5">Complete Trading Guide</Link></li>
              <li><Link href="/blog" className="hover:text-blue-400 transition inline-block py-1.5">Blog</Link></li>
              <li><Link href="/glossary" className="hover:text-blue-400 transition inline-block py-1.5">Trading Glossary</Link></li>
              <li><Link href="/pine-script-tutorial" className="hover:text-blue-400 transition inline-block py-1.5">Pine Script Tutorial</Link></li>
              <li><Link href="/how-to-backtest" className="hover:text-blue-400 transition inline-block py-1.5">How to Backtest</Link></li>
              <li><Link href="/position-sizing-calculator" className="hover:text-blue-400 transition inline-block py-1.5">Position Sizing Calculator</Link></li>
              <li><Link href="/custom-index-builder" className="hover:text-blue-400 transition inline-block py-1.5">Custom Index Builder</Link></li>
              <li><Link href="/market-dashboard" className="hover:text-blue-400 transition inline-block py-1.5">Market Dashboard</Link></li>
              <li><Link href="/market-scanner" className="hover:text-blue-400 transition inline-block py-1.5">Daily Market Scanner</Link></li>
              <li><Link href="/stock-screener" className="hover:text-blue-400 transition inline-block py-1.5">Stock Screener</Link></li>
              <li><Link href="/top-traders" className="hover:text-blue-400 transition inline-block py-1.5">Top Traders</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Company</h4>
            <ul className="space-y-1 text-sm text-slate-400">
              <li><Link href="/about" className="hover:text-blue-400 transition inline-block py-1.5">About Us</Link></li>
              <li><Link href="/backtest-results" className="hover:text-blue-400 transition inline-block py-1.5">Backtest Results</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-blue-400 transition inline-block py-1.5">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-blue-400 transition inline-block py-1.5">Terms & Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700/50 pt-8 text-center text-sm text-slate-400">
          <p>&copy; 2026 TopTradingStrategy.com. All rights reserved. | Disclaimer: Past performance does not guarantee future results. Trading involves risk of loss.</p>
        </div>
      </div>
    </footer>
  );
}
