import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import ScrollToTop from "./components/ScrollToTop";

// Eagerly load critical pages
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

// Lazy load secondary pages for smaller initial bundle
const StrategyPage = lazy(() => import("./pages/StrategyPage"));
const TopTraders = lazy(() => import("./pages/TopTraders"));
const StrategyVsSetup = lazy(() => import("./pages/StrategyVsSetup"));
const TradingJournal = lazy(() => import("./pages/TradingJournal"));
const BacktestResults = lazy(() => import("./pages/BacktestResults"));
const Glossary = lazy(() => import("./pages/Glossary"));
const HowToBacktest = lazy(() => import("./pages/HowToBacktest"));
const About = lazy(() => import("./pages/About"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Terms = lazy(() => import("./pages/Terms"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const PositionSizingCalculator = lazy(() => import("./pages/PositionSizingCalculator"));
const PineScriptTutorial = lazy(() => import("./pages/PineScriptTutorial"));
const ComparisonPage = lazy(() => import("./pages/ComparisonPage"));
const StrategyQuiz = lazy(() => import("./pages/StrategyQuiz"));
const CustomIndexBuilder = lazy(() => import("./pages/CustomIndexBuilder"));
const MarketDashboard = lazy(() => import("./pages/MarketDashboard"));
const MarketScanner = lazy(() => import("./pages/MarketScanner"));
const StockScreener = lazy(() => import("./pages/StockScreener"));
const CompleteGuide = lazy(() => import("./pages/CompleteGuide"));
const StrategyTesterLanding = lazy(() => import("./pages/StrategyTesterLanding"));
const StrategyTesterDemo = lazy(() => import("./pages/StrategyTesterDemo"));
const StrategyTesterThankYou = lazy(() => import("./pages/StrategyTesterThankYou"));
const StrategyTesterDownload = lazy(() => import("./pages/StrategyTesterDownload"));

function PageLoader() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path={"/"} component={Home} />
          <Route path={"/strategy/:slug"} component={StrategyPage} />
          <Route path={"/top-traders"} component={TopTraders} />
          <Route path={"/trading-strategy-vs-setup"} component={StrategyVsSetup} />
          <Route path={"/best-trading-journal"} component={TradingJournal} />
          <Route path={"/backtest-results"} component={BacktestResults} />
          <Route path={"/glossary"} component={Glossary} />
          <Route path={"/how-to-backtest"} component={HowToBacktest} />
          <Route path={"/blog"} component={Blog} />
          <Route path={"/blog/:slug"} component={BlogPost} />
          <Route path={"/position-sizing-calculator"} component={PositionSizingCalculator} />
          <Route path={"/pine-script-tutorial"} component={PineScriptTutorial} />
          <Route path={"/compare/:slug"} component={ComparisonPage} />
          <Route path={"/strategy-quiz"} component={StrategyQuiz} />
          <Route path={"/custom-index-builder"} component={CustomIndexBuilder} />
          <Route path={"/market-dashboard"} component={MarketDashboard} />
          <Route path={"/market-scanner"} component={MarketScanner} />
          <Route path={"/stock-screener"} component={StockScreener} />
          <Route path={"/complete-guide"} component={CompleteGuide} />
          <Route path={"/strategy-tester"} component={StrategyTesterLanding} />
          <Route path={"/strategy-tester/demo"} component={StrategyTesterDemo} />
          <Route path={"/strategy-tester/thank-you"} component={StrategyTesterThankYou} />
          <Route path={"/strategy-tester/download"} component={StrategyTesterDownload} />
          <Route path={"/about"} component={About} />
          <Route path={"/privacy-policy"} component={PrivacyPolicy} />
          <Route path={"/terms"} component={Terms} />
          <Route path={"/404"} component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
