import { useEffect } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import {
  Download, Monitor, Apple, CheckCircle, ArrowRight,
  Terminal, FileText, Globe, Key, Shield, Zap
} from "lucide-react";

const DOWNLOAD_URL = "/downloads/StrategyTester_v2.0.zip";
const VERSION = "2.0";
const FILE_SIZE = "221 KB";

export default function StrategyTesterDownload() {
  useEffect(() => {
    if (!document.querySelector('script[src*="lemon.js"]')) {
      const script = document.createElement("script");
      script.src = "https://assets.lemonsqueezy.com/lemon.js";
      script.defer = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <>
      <SEOHead
        title="Download Strategy Tester — Free Backtesting Software for Trading Strategies"
        description="Download Strategy Tester — the most accurate backtesting software that matches TradingView trade-for-trade. Test RSI, MACD, Bollinger Bands, Supertrend strategies. Monte Carlo simulation, walk-forward optimization, AI analysis. Free download, works on Windows and macOS."
        canonicalPath="/strategy-tester/download"
        keywords="download strategy tester, download backtesting software, free backtesting tool download, trading strategy backtester download, strategy tester for windows, strategy tester for mac, download strategy backtester, backtesting software free download, TradingView backtester download"
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navigation />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">

          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium mb-6">
              <Download className="w-4 h-4" />
              Version {VERSION} — Latest Release
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Download Strategy Tester
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              The most accurate trading strategy backtesting software. 100% TradingView match.
              Works on Windows, macOS, and Linux. No subscription — one-time purchase.
            </p>
          </div>

          {/* Download Card */}
          <Card className="bg-slate-800/50 border-emerald-500/20 mb-8">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white mb-2">
                    Strategy Tester v{VERSION}
                  </h2>
                  <p className="text-slate-400 text-sm mb-3">
                    Complete backtesting engine with 50+ indicators, Monte Carlo simulation,
                    walk-forward optimization, AI assistant, and TradingView-style charts.
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Monitor className="w-3 h-3" /> Windows</span>
                    <span className="flex items-center gap-1"><Apple className="w-3 h-3" /> macOS</span>
                    <span className="flex items-center gap-1"><Terminal className="w-3 h-3" /> Linux</span>
                    <span>•</span>
                    <span>ZIP • {FILE_SIZE}</span>
                    <span>•</span>
                    <span>Requires Python 3.9+</span>
                  </div>
                </div>
                <a
                  href={DOWNLOAD_URL}
                  download="StrategyTester_v2.0.zip"
                  className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-emerald-500/20 flex items-center gap-2 shrink-0"
                >
                  <Download className="w-5 h-5" />
                  Download ZIP
                </a>
              </div>
            </CardContent>
          </Card>

          {/* What's Included */}
          <Card className="bg-slate-800/30 border-slate-700 mb-8">
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-white mb-4">What's Included</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "100% TradingView-accurate backtesting engine",
                  "50+ technical indicators (EMA, RSI, MACD, Supertrend...)",
                  "Interactive TradingView-style charts",
                  "Monte Carlo simulation (1000+ simulations)",
                  "Walk-forward optimization with robustness scoring",
                  "Backtest confidence scoring (A-F grade)",
                  "Curve-fit / overfitting detection",
                  "Regime-aware analysis (trending/ranging/volatile)",
                  "AI-powered strategy assistant (BYOK)",
                  "PineScript translator (auto + AI)",
                  "Multi-symbol backtesting (50+ stocks at once)",
                  "Bar replay with keyboard shortcuts",
                  "Parameter grid-search optimizer",
                  "Buy-and-hold benchmark comparison",
                  "CSV trade export and equity curve download",
                  "Web dashboard UI — no coding required",
                  "yfinance data fetcher (any US/global stock)",
                  "23 built-in TradingView native strategies",
                  "Strategy template generator CLI",
                  "Full Python API for custom analysis",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Installation Guide */}
          <Card className="bg-slate-800/30 border-slate-700 mb-8">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-white mb-6" id="install">
                Installation & Activation Guide
              </h2>

              {/* Prerequisites */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Prerequisites</h3>
                <div className="bg-slate-900/50 rounded-lg p-4">
                  <p className="text-slate-300 text-sm mb-2">
                    <strong>Python 3.9 or higher</strong> must be installed on your computer.
                  </p>
                  <p className="text-slate-400 text-sm">
                    Don't have Python? Download it from{" "}
                    <a href="https://www.python.org/downloads/" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">
                      python.org/downloads
                    </a>
                    {" "}— check <strong className="text-slate-300">"Add Python to PATH"</strong> during installation.
                  </p>
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-6">
                {/* Step 1 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-blue-400 font-bold">1</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">Download & Extract</h3>
                    <p className="text-slate-400 text-sm mb-3">
                      Click the download button above to get <code className="bg-slate-700 px-1.5 py-0.5 rounded text-xs text-slate-300">StrategyTester_v2.0.zip</code>.
                      Extract (unzip) it to any folder on your computer.
                    </p>
                    <div className="bg-slate-900/50 rounded-lg p-3 text-xs font-mono text-slate-400">
                      <span className="text-slate-500"># Example: extract to your home folder</span><br />
                      <span className="text-slate-500"># Windows: Right-click → Extract All</span><br />
                      <span className="text-slate-500"># macOS: Double-click the zip file</span>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-blue-400 font-bold">2</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">Run Setup</h3>
                    <p className="text-slate-400 text-sm mb-3">
                      Open a terminal (Command Prompt on Windows, Terminal on macOS) in the extracted folder and run:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-slate-900/50 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                          <Apple className="w-3 h-3" /> macOS / Linux
                        </div>
                        <code className="text-emerald-400 text-sm">bash setup.sh</code>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                          <Monitor className="w-3 h-3" /> Windows
                        </div>
                        <code className="text-emerald-400 text-sm">double-click setup.bat</code>
                      </div>
                    </div>
                    <p className="text-slate-400 text-sm mt-3">
                      This creates a virtual environment and installs all dependencies automatically.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center shrink-0">
                    <Key className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">Activate Your License</h3>
                    <p className="text-slate-400 text-sm mb-3">
                      During setup, you'll be prompted to enter your license key. Paste the key
                      you received after purchase (format: <code className="bg-slate-700 px-1.5 py-0.5 rounded text-xs text-slate-300">BTE-XXXX-XXXX-XXXX-XXXX</code>).
                    </p>
                    <div className="bg-slate-900/50 rounded-lg p-3 text-xs font-mono text-slate-400">
                      <span className="text-slate-500">════════════════════════════════════════</span><br />
                      <span className="text-slate-500">  STRATEGY TESTER — LICENSE ACTIVATION</span><br />
                      <span className="text-slate-500">════════════════════════════════════════</span><br />
                      <span className="text-slate-300">  Machine ID: BTE-XXXX-XXXX</span><br />
                      <br />
                      <span className="text-slate-300">  Enter your license key: </span>
                      <span className="text-emerald-400">BTE-XXXX-XXXX-XXXX-XXXX</span><br />
                      <br />
                      <span className="text-emerald-400">  License activated successfully!</span>
                    </div>
                    <p className="text-slate-500 text-xs mt-2">
                      Don't have a key? <a href="https://strategytester.lemonsqueezy.com/checkout/buy/34983d31-af2c-4ec1-8ddb-e85571be3405?embed=1" className="text-blue-400 hover:underline lemonsqueezy-button">Purchase a license</a> to get one instantly.
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-blue-400 font-bold">4</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">Start Strategy Tester</h3>
                    <p className="text-slate-400 text-sm mb-3">
                      After setup, start the application:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-slate-900/50 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                          <Apple className="w-3 h-3" /> macOS / Linux
                        </div>
                        <code className="text-emerald-400 text-sm">bash start.sh</code>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                          <Monitor className="w-3 h-3" /> Windows
                        </div>
                        <code className="text-emerald-400 text-sm">double-click start.bat</code>
                      </div>
                    </div>
                    <p className="text-slate-400 text-sm mt-3">
                      Your browser opens at{" "}
                      <code className="bg-slate-700 px-1.5 py-0.5 rounded text-xs text-slate-300">http://localhost:5050</code>{" "}
                      — you're ready to backtest!
                    </p>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-blue-400 font-bold">5</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">Run Your First Backtest</h3>
                    <p className="text-slate-400 text-sm">
                      In the web dashboard: select a strategy from the dropdown (or upload your own PineScript/.py file),
                      enter a ticker symbol (e.g., <strong className="text-slate-300">AAPL</strong>),
                      click <strong className="text-slate-300">Fetch</strong>, then click{" "}
                      <strong className="text-emerald-400">Run Backtest</strong>. Results, charts, and advanced analysis
                      appear instantly.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* System Requirements */}
          <Card className="bg-slate-800/30 border-slate-700 mb-8">
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-white mb-4">System Requirements</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h3 className="text-slate-400 font-medium mb-2">Operating System</h3>
                  <ul className="text-slate-300 space-y-1">
                    <li>• Windows 10/11</li>
                    <li>• macOS 11+ (Big Sur or later)</li>
                    <li>• Linux (Ubuntu 20.04+, Debian 11+)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-slate-400 font-medium mb-2">Software</h3>
                  <ul className="text-slate-300 space-y-1">
                    <li>• Python 3.9 or higher</li>
                    <li>• pip (included with Python)</li>
                    <li>• Any modern web browser</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-slate-400 font-medium mb-2">Hardware</h3>
                  <ul className="text-slate-300 space-y-1">
                    <li>• 4 GB RAM minimum</li>
                    <li>• 500 MB free disk space</li>
                    <li>• Internet (for data fetching & activation)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* FAQ */}
          <Card className="bg-slate-800/30 border-slate-700 mb-8">
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-white mb-4">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {[
                  {
                    q: "Is Strategy Tester free to download?",
                    a: "The download is free. You need a license key to activate it. License keys are available after purchase."
                  },
                  {
                    q: "Does it work offline?",
                    a: "Yes. After activation, Strategy Tester runs 100% on your machine. Internet is only needed for fetching market data and the initial license activation."
                  },
                  {
                    q: "Can I use my TradingView strategies?",
                    a: "Yes. Upload .pine files directly — simple strategies are auto-translated. For complex strategies, our AI translator handles the conversion."
                  },
                  {
                    q: "What markets are supported?",
                    a: "Any market available on Yahoo Finance: US stocks, Indian stocks (NSE/BSE), forex, crypto, indices, and ETFs."
                  },
                  {
                    q: "How many machines can I activate?",
                    a: "Each license key can be activated on up to 3 machines."
                  },
                  {
                    q: "I lost my license key. How do I recover it?",
                    a: "Visit the thank-you page and enter the email you used during purchase. Your key will be displayed."
                  },
                ].map((faq) => (
                  <div key={faq.q}>
                    <h3 className="text-white font-medium text-sm mb-1">{faq.q}</h3>
                    <p className="text-slate-400 text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Bottom CTA */}
          <div className="text-center">
            <a
              href={DOWNLOAD_URL}
              download="StrategyTester_v2.0.zip"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-emerald-500/20"
            >
              <Download className="w-5 h-5" />
              Download Strategy Tester v{VERSION}
            </a>
            <p className="text-sm text-slate-500 mt-3">
              ZIP • {FILE_SIZE} • Windows, macOS, Linux • Requires Python 3.9+
            </p>
          </div>

        </main>
        <Footer />
      </div>
    </>
  );
}
