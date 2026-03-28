import { Button } from "@/components/ui/button";
import { AlertCircle, Home, ArrowRight } from "lucide-react";
import { useLocation, Link } from "wouter";
import Navigation from "@/components/Navigation";
import SEOHead from "@/components/SEOHead";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="404 — Page Not Found | TopTradingStrategy.com"
        description="The page you're looking for doesn't exist."
        canonicalPath="/404"
        robots="noindex, nofollow"
      />
      <Navigation />

      <main className="container py-24 text-center">
        <div className="max-w-lg mx-auto">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center">
              <AlertCircle className="h-10 w-10 text-red-400" />
            </div>
          </div>

          <h1 className="text-5xl font-bold text-white mb-3">404</h1>
          <h2 className="text-xl font-semibold text-slate-300 mb-4">Page Not Found</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            The page you're looking for doesn't exist or has been moved.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
            <Button
              onClick={() => setLocation("/")}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-2.5 rounded-lg"
            >
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Button>
          </div>

          <div className="text-left bg-slate-800/50 border border-slate-700/50 rounded-lg p-6">
            <h3 className="font-semibold text-white mb-3">Popular pages you might be looking for:</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/strategy/rsi-2-mean-reversion" className="text-blue-400 hover:text-blue-300 transition flex items-center gap-1"><ArrowRight className="w-3 h-3" /> RSI(2) Mean Reversion Strategy</Link></li>
              <li><Link href="/strategy/volatility-contraction-pattern" className="text-blue-400 hover:text-blue-300 transition flex items-center gap-1"><ArrowRight className="w-3 h-3" /> VCP Trading Strategy</Link></li>
              <li><Link href="/top-traders" className="text-blue-400 hover:text-blue-300 transition flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Top Traders of All Time</Link></li>
              <li><Link href="/best-trading-journal" className="text-blue-400 hover:text-blue-300 transition flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Best Trading Journal</Link></li>
              <li><Link href="/backtest-results" className="text-blue-400 hover:text-blue-300 transition flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Backtest Results</Link></li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
