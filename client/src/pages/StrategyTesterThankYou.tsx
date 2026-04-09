import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle, Copy, Download, ArrowRight, Loader2, AlertTriangle, Key
} from "lucide-react";

const LICENSE_SERVER = "https://web-production-6d63f.up.railway.app";

export default function StrategyTesterThankYou() {
  const [licenseKey, setLicenseKey] = useState("");
  const [validity, setValidity] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Extract order number from URL
    const params = new URLSearchParams(window.location.search);
    const orderNumber = params.get("order") || params.get("order_number") || "";

    if (!orderNumber) {
      setError("No order number found. Please check your email for your license key.");
      setLoading(false);
      return;
    }

    // Fetch license key from server
    fetch(`${LICENSE_SERVER}/order/key?order=${encodeURIComponent(orderNumber)}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) {
          setLicenseKey(data.key);
          setValidity(data.validity);
          setExpiresAt(data.expires_at);
        } else {
          setError("Could not retrieve your license key. It may take a moment to process — try refreshing in 30 seconds.");
        }
      })
      .catch(() => {
        setError("Could not connect to the license server. Please try refreshing the page.");
      })
      .finally(() => setLoading(false));
  }, []);

  const copyKey = () => {
    navigator.clipboard.writeText(licenseKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadKey = () => {
    const content = [
      "═══════════════════════════════════════════════",
      "  Strategy Tester — License Key",
      "═══════════════════════════════════════════════",
      "",
      `  License Key:  ${licenseKey}`,
      `  Validity:     ${validity}`,
      `  Expires:      ${expiresAt === "never" ? "Never (lifetime)" : expiresAt}`,
      "",
      "═══════════════════════════════════════════════",
      "  Setup Instructions",
      "═══════════════════════════════════════════════",
      "",
      "  1. Download Strategy Tester from:",
      "     https://toptradingstrategy.com/strategy-tester",
      "",
      "  2. Unzip and run the setup script:",
      "     macOS/Linux:  bash setup.sh",
      "     Windows:      double-click setup.bat",
      "",
      "  3. When prompted, enter your license key above.",
      "",
      "  4. Start Strategy Tester:",
      "     macOS/Linux:  bash start.sh",
      "     Windows:      double-click start.bat",
      "",
      "  5. Open http://localhost:5050 in your browser.",
      "",
      "═══════════════════════════════════════════════",
      "  Support: https://toptradingstrategy.com/about",
      "═══════════════════════════════════════════════",
      "",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `StrategyTester_License_${licenseKey.slice(-4)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <SEOHead
        title="Thank You — Strategy Tester License Key"
        description="Your Strategy Tester purchase is complete. Here's your license key."
        canonicalPath="/strategy-tester/thank-you"
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navigation />
        <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">

          {loading && (
            <div className="text-center py-20">
              <Loader2 className="w-10 h-10 text-blue-400 mx-auto animate-spin mb-4" />
              <p className="text-slate-400">Retrieving your license key...</p>
            </div>
          )}

          {error && !loading && (
            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-8 text-center">
                <AlertTriangle className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-white mb-3">Almost There</h1>
                <p className="text-slate-400 mb-6">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Refresh Page
                </button>
              </CardContent>
            </Card>
          )}

          {licenseKey && !loading && (
            <>
              {/* Success header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">Thank you for your purchase!</h1>
                <p className="text-slate-400">Your Strategy Tester license is ready.</p>
              </div>

              {/* License key card */}
              <Card className="bg-slate-800/50 border-emerald-500/30 mb-6">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium mb-3">
                    <Key className="w-4 h-4" />
                    Your License Key
                  </div>
                  <div className="bg-slate-900 rounded-xl p-5 mb-4">
                    <p className="text-2xl md:text-3xl font-mono font-bold text-white text-center tracking-wider select-all">
                      {licenseKey}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-400 mb-4">
                    <span>Validity: <strong className="text-slate-200">{validity}</strong></span>
                    {expiresAt && expiresAt !== "never" && (
                      <span>Expires: <strong className="text-slate-200">{expiresAt.slice(0, 10)}</strong></span>
                    )}
                    {expiresAt === "never" && (
                      <span className="text-emerald-400 font-medium">Lifetime License</span>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={copyKey}
                      className="flex-1 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      {copied ? "Copied!" : "Copy Key"}
                    </button>
                    <button
                      onClick={downloadKey}
                      className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download as TXT
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* Setup instructions */}
              <Card className="bg-slate-800/30 border-slate-700">
                <CardContent className="p-6">
                  <h2 className="text-lg font-bold text-white mb-4">Get Started in 3 Steps</h2>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="w-8 h-8 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center shrink-0">
                        <span className="text-blue-400 font-bold text-sm">1</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Download Strategy Tester</p>
                        <p className="text-slate-400 text-sm">Download the zip file and extract it anywhere on your computer.</p>
                        <a href="/strategy-tester" className="text-blue-400 text-sm hover:underline inline-flex items-center gap-1 mt-1">
                          Go to download page <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-8 h-8 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center shrink-0">
                        <span className="text-blue-400 font-bold text-sm">2</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Run Setup</p>
                        <p className="text-slate-400 text-sm">
                          <strong className="text-slate-300">macOS/Linux:</strong> Open terminal → <code className="bg-slate-700 px-1.5 py-0.5 rounded text-xs">bash setup.sh</code><br />
                          <strong className="text-slate-300">Windows:</strong> Double-click <code className="bg-slate-700 px-1.5 py-0.5 rounded text-xs">setup.bat</code>
                        </p>
                        <p className="text-slate-400 text-sm mt-1">When prompted, enter your license key above.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-8 h-8 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center shrink-0">
                        <span className="text-blue-400 font-bold text-sm">3</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Start Backtesting</p>
                        <p className="text-slate-400 text-sm">
                          Run <code className="bg-slate-700 px-1.5 py-0.5 rounded text-xs">bash start.sh</code> (or <code className="bg-slate-700 px-1.5 py-0.5 rounded text-xs">start.bat</code> on Windows) and open <code className="bg-slate-700 px-1.5 py-0.5 rounded text-xs">http://localhost:5050</code> in your browser.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <p className="text-center text-sm text-slate-500 mt-6">
                Save your license key somewhere safe. You can also find it in your purchase receipt email.
              </p>
            </>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
}
