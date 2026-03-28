import { useState, useMemo } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { strategies } from "@/data/strategies";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowLeft, CheckCircle, Target, BarChart3, Clock, DollarSign, Brain, TrendingUp, RotateCcw } from "lucide-react";
import Footer from "@/components/Footer";

interface Question {
  id: string;
  question: string;
  icon: React.ReactNode;
  options: { label: string; value: string; description: string }[];
}

const questions: Question[] = [
  {
    id: "experience",
    question: "What's your trading experience level?",
    icon: <Brain className="w-6 h-6 text-purple-400" />,
    options: [
      { label: "Complete Beginner", value: "beginner", description: "I'm new to trading and want to start with something simple and proven" },
      { label: "Some Experience", value: "intermediate", description: "I've traded before but want a systematic, backtested approach" },
      { label: "Experienced Trader", value: "advanced", description: "I have years of experience and want to add quantitative strategies" },
    ],
  },
  {
    id: "time",
    question: "How much time can you dedicate to trading daily?",
    icon: <Clock className="w-6 h-6 text-blue-400" />,
    options: [
      { label: "15-30 Minutes", value: "minimal", description: "I have a full-time job and can only check the market at close" },
      { label: "1-2 Hours", value: "moderate", description: "I can review charts in the evening and place orders before the next open" },
      { label: "4+ Hours", value: "full", description: "I can actively monitor the market during trading hours" },
    ],
  },
  {
    id: "holdingPeriod",
    question: "How long are you comfortable holding a position?",
    icon: <BarChart3 className="w-6 h-6 text-cyan-400" />,
    options: [
      { label: "Intraday Only", value: "intraday", description: "I want to close all positions before the market closes — no overnight risk" },
      { label: "1-5 Days", value: "shortswing", description: "I'm fine holding for a few days but prefer quick turnarounds" },
      { label: "1-4 Weeks", value: "swing", description: "I'm patient and can hold positions for weeks if the trend is intact" },
    ],
  },
  {
    id: "riskTolerance",
    question: "How would you describe your risk tolerance?",
    icon: <Target className="w-6 h-6 text-yellow-400" />,
    options: [
      { label: "Conservative", value: "conservative", description: "I prefer high win rates with small, consistent gains. I hate losing trades." },
      { label: "Moderate", value: "moderate", description: "I can handle some losses if the winners make up for it overall." },
      { label: "Aggressive", value: "aggressive", description: "I'm fine with losing more often if the big winners generate large returns." },
    ],
  },
  {
    id: "capital",
    question: "What's your approximate trading capital?",
    icon: <DollarSign className="w-6 h-6 text-green-400" />,
    options: [
      { label: "Under $10,000", value: "small", description: "Starting small — I need strategies that work with limited capital" },
      { label: "$10,000 - $50,000", value: "medium", description: "Moderate account — enough for proper position sizing across multiple trades" },
      { label: "$50,000+", value: "large", description: "Larger account — I can diversify across multiple strategies simultaneously" },
    ],
  },
  {
    id: "preference",
    question: "Which trading approach appeals to you more?",
    icon: <TrendingUp className="w-6 h-6 text-orange-400" />,
    options: [
      { label: "Buy the Dip", value: "meanreversion", description: "I like buying when prices drop sharply and selling when they bounce back (mean reversion)" },
      { label: "Ride the Trend", value: "trendfollowing", description: "I prefer buying breakouts and riding strong trends for larger gains (trend following)" },
      { label: "Both / No Preference", value: "both", description: "I'm open to either approach — show me what the data says works best" },
    ],
  },
];

// Scoring: each strategy gets points based on answers
function scoreStrategies(answers: Record<string, string>) {
  const scores: Record<string, number> = {};
  strategies.forEach(s => { scores[s.slug] = 0; });

  // Experience
  if (answers.experience === "beginner") {
    scores["rsi-2-mean-reversion"] += 3;
    scores["internal-bar-strength"] += 3;
    scores["bollinger-bands-mean-reversion"] += 2;
    scores["monday-reversal"] += 3;
    scores["overnight-swing-trading"] += 2;
    scores["trend-following-200-day-sma"] += 3;
    scores["gap-and-go"] += 2;
  } else if (answers.experience === "intermediate") {
    scores["rsi-2-mean-reversion"] += 2;
    scores["bollinger-bands-mean-reversion"] += 2;
    scores["volatility-contraction-pattern"] += 2;
    scores["gap-and-go"] += 2;
    scores["trend-following-200-day-sma"] += 2;
  } else {
    scores["volatility-contraction-pattern"] += 3;
    scores["rsi-2-mean-reversion"] += 1;
    scores["overnight-swing-trading"] += 2;
  }

  // Time commitment
  if (answers.time === "minimal") {
    scores["trend-following-200-day-sma"] += 3;
    scores["monday-reversal"] += 2;
    scores["overnight-swing-trading"] += 2;
    scores["volatility-contraction-pattern"] += 1;
  } else if (answers.time === "moderate") {
    scores["rsi-2-mean-reversion"] += 3;
    scores["bollinger-bands-mean-reversion"] += 2;
    scores["internal-bar-strength"] += 2;
    scores["monday-reversal"] += 2;
    scores["volatility-contraction-pattern"] += 2;
  } else {
    scores["gap-and-go"] += 3;
    scores["rsi-2-mean-reversion"] += 2;
    scores["internal-bar-strength"] += 2;
    scores["overnight-swing-trading"] += 1;
  }

  // Holding period
  if (answers.holdingPeriod === "intraday") {
    scores["gap-and-go"] += 3;
    scores["internal-bar-strength"] += 1;
  } else if (answers.holdingPeriod === "shortswing") {
    scores["rsi-2-mean-reversion"] += 3;
    scores["internal-bar-strength"] += 3;
    scores["bollinger-bands-mean-reversion"] += 3;
    scores["monday-reversal"] += 2;
    scores["overnight-swing-trading"] += 2;
  } else {
    scores["volatility-contraction-pattern"] += 3;
    scores["trend-following-200-day-sma"] += 3;
    scores["monday-reversal"] += 1;
  }

  // Risk tolerance
  if (answers.riskTolerance === "conservative") {
    scores["rsi-2-mean-reversion"] += 3;
    scores["internal-bar-strength"] += 2;
    scores["bollinger-bands-mean-reversion"] += 2;
    scores["overnight-swing-trading"] += 2;
    scores["gap-and-go"] += 1;
  } else if (answers.riskTolerance === "moderate") {
    scores["rsi-2-mean-reversion"] += 2;
    scores["monday-reversal"] += 2;
    scores["bollinger-bands-mean-reversion"] += 2;
    scores["trend-following-200-day-sma"] += 2;
  } else {
    scores["volatility-contraction-pattern"] += 3;
    scores["trend-following-200-day-sma"] += 2;
    scores["gap-and-go"] += 1;
  }

  // Capital
  if (answers.capital === "small") {
    scores["rsi-2-mean-reversion"] += 2;
    scores["internal-bar-strength"] += 2;
    scores["bollinger-bands-mean-reversion"] += 2;
    scores["monday-reversal"] += 2;
    scores["overnight-swing-trading"] += 2;
    // VCP needs more capital for individual stocks
  } else if (answers.capital === "medium") {
    scores["rsi-2-mean-reversion"] += 1;
    scores["volatility-contraction-pattern"] += 2;
    scores["trend-following-200-day-sma"] += 2;
  } else {
    scores["volatility-contraction-pattern"] += 2;
    scores["trend-following-200-day-sma"] += 2;
    // Large accounts benefit from running multiple strategies
    Object.keys(scores).forEach(k => { scores[k] += 1; });
  }

  // Preference
  if (answers.preference === "meanreversion") {
    scores["rsi-2-mean-reversion"] += 3;
    scores["internal-bar-strength"] += 3;
    scores["bollinger-bands-mean-reversion"] += 3;
    scores["gap-and-go"] += 2;
    scores["monday-reversal"] += 2;
    scores["overnight-swing-trading"] += 1;
  } else if (answers.preference === "trendfollowing") {
    scores["volatility-contraction-pattern"] += 3;
    scores["trend-following-200-day-sma"] += 3;
  } else {
    // Both — slight boost to all
    Object.keys(scores).forEach(k => { scores[k] += 1; });
  }

  return scores;
}

export default function StrategyQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      setTimeout(() => setShowResults(true), 300);
    }
  };

  const results = useMemo(() => {
    if (!showResults) return [];
    const scores = scoreStrategies(answers);
    return strategies
      .map(s => ({ strategy: s, score: scores[s.slug] || 0 }))
      .sort((a, b) => b.score - a.score);
  }, [showResults, answers]);

  const maxScore = results.length > 0 ? results[0].score : 1;
  const topRecommendations = results.slice(0, 3);
  const otherStrategies = results.slice(3);

  const restart = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const currentQuestion = questions[currentStep];
  const progress = showResults ? 100 : ((currentStep) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Which Trading Strategy Is Right for You? — Free Strategy Quiz"
        description="Take our free 2-minute quiz to find the best trading strategy for your experience level, time commitment, risk tolerance, and capital. Personalized recommendations from 8 backtested strategies."
        canonicalPath="/strategy-quiz"
        type="website"
        keywords="which trading strategy is best for me, trading strategy quiz, best strategy for beginners, trading style quiz, find my trading strategy, trading personality test"
      />
      <Navigation />

      <main className="container py-10 max-w-2xl">
        <Breadcrumbs items={[{ label: "Strategy Quiz" }]} />

        {!showResults ? (
          <>
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2 text-center">
              Which Trading Strategy Is Right for You?
            </h1>
            <p className="text-slate-400 text-center mb-8">
              Answer 6 questions to get personalized strategy recommendations based on your trading profile.
            </p>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>Question {currentStep + 1} of {questions.length}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-slate-700/50 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <Card className="bg-slate-800/50 border-slate-700/50 mb-6">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center gap-3">
                  {currentQuestion.icon}
                  {currentQuestion.question}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentQuestion.options.map(option => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(currentQuestion.id, option.value)}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      answers[currentQuestion.id] === option.value
                        ? "border-blue-500 bg-blue-500/10"
                        : "border-slate-700/50 bg-slate-900/30 hover:border-slate-600 hover:bg-slate-800/50"
                    }`}
                  >
                    <div className="font-medium text-white text-sm mb-1">{option.label}</div>
                    <div className="text-xs text-slate-400">{option.description}</div>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Back button */}
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex items-center gap-1 text-sm text-slate-400 hover:text-white transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous question
              </button>
            )}
          </>
        ) : (
          <>
            {/* Results */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Your Personalized Recommendations</h2>
              <p className="text-slate-400">Based on your answers, here are the best strategies for you:</p>
            </div>

            {/* Top 3 Recommendations */}
            <div className="space-y-4 mb-8">
              {topRecommendations.map((result, i) => (
                <Card key={result.strategy.slug} className={`border-2 ${
                  i === 0 ? "border-yellow-500/50 bg-yellow-500/5" :
                  i === 1 ? "border-slate-500/50 bg-slate-500/5" :
                  "border-orange-800/50 bg-orange-900/5"
                }`}>
                  <CardContent className="pt-5 pb-5">
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg ${
                        i === 0 ? "bg-yellow-500/20 text-yellow-400" :
                        i === 1 ? "bg-slate-500/20 text-slate-300" :
                        "bg-orange-800/20 text-orange-400"
                      }`}>
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h2 className="text-lg font-bold text-white">{result.strategy.name}</h2>
                          {i === 0 && <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/50 text-xs">Best Match</Badge>}
                        </div>
                        <p className="text-sm text-slate-400 mb-2">
                          By {result.strategy.creator} &bull; {result.strategy.type}
                        </p>

                        {/* Match bar */}
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex-1 bg-slate-700/50 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${i === 0 ? "bg-yellow-500" : i === 1 ? "bg-slate-400" : "bg-orange-600"}`}
                              style={{ width: `${(result.score / maxScore) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-500">{Math.round((result.score / maxScore) * 100)}% match</span>
                        </div>

                        {/* Key metrics */}
                        <div className="grid grid-cols-3 gap-3 mb-3">
                          <div className="text-center bg-slate-900/30 rounded-lg p-2">
                            <div className="text-sm font-bold text-green-400">{result.strategy.winRate}</div>
                            <div className="text-xs text-slate-500">Win Rate</div>
                          </div>
                          <div className="text-center bg-slate-900/30 rounded-lg p-2">
                            <div className="text-sm font-bold text-blue-400">{result.strategy.avgGain}</div>
                            <div className="text-xs text-slate-500">Avg Gain</div>
                          </div>
                          <div className="text-center bg-slate-900/30 rounded-lg p-2">
                            <div className="text-sm font-bold text-cyan-400">{result.strategy.holdingPeriod}</div>
                            <div className="text-xs text-slate-500">Hold Time</div>
                          </div>
                        </div>

                        <p className="text-sm text-slate-300 mb-3">{result.strategy.description}</p>

                        <Link
                          href={`/strategy/${result.strategy.slug}`}
                          className="inline-flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition font-medium"
                        >
                          View full strategy guide <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Why these strategies */}
            <Card className="bg-blue-500/5 border-blue-500/20 mb-8">
              <CardHeader>
                <CardTitle className="text-base text-white">Why These Strategies?</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-300 space-y-2">
                {answers.experience === "beginner" && (
                  <p><CheckCircle className="w-3.5 h-3.5 text-green-400 inline mr-1" />
                    As a beginner, we prioritized strategies with simple, mechanical rules and higher win rates for psychological comfort.</p>
                )}
                {answers.riskTolerance === "conservative" && (
                  <p><CheckCircle className="w-3.5 h-3.5 text-green-400 inline mr-1" />
                    Your conservative risk tolerance matches mean reversion strategies that have high win rates (60-80%) and small, consistent gains.</p>
                )}
                {answers.riskTolerance === "aggressive" && (
                  <p><CheckCircle className="w-3.5 h-3.5 text-green-400 inline mr-1" />
                    Your aggressive risk tolerance matches trend following and breakout strategies that capture large moves (20-35% per trade).</p>
                )}
                {answers.time === "minimal" && (
                  <p><CheckCircle className="w-3.5 h-3.5 text-green-400 inline mr-1" />
                    With limited daily time, we focused on strategies that only require end-of-day analysis and order placement.</p>
                )}
                {answers.holdingPeriod === "intraday" && (
                  <p><CheckCircle className="w-3.5 h-3.5 text-green-400 inline mr-1" />
                    For intraday trading, the Gap and Go strategy is specifically designed for same-day entries and exits.</p>
                )}
                {answers.preference === "meanreversion" && (
                  <p><CheckCircle className="w-3.5 h-3.5 text-green-400 inline mr-1" />
                    Your preference for "buy the dip" aligns with our mean reversion strategies (RSI(2), IBS, Bollinger Bands).</p>
                )}
                {answers.preference === "trendfollowing" && (
                  <p><CheckCircle className="w-3.5 h-3.5 text-green-400 inline mr-1" />
                    Your preference for "ride the trend" aligns with the VCP breakout and 200-day SMA trend following strategies.</p>
                )}
                {answers.capital === "small" && (
                  <p><CheckCircle className="w-3.5 h-3.5 text-green-400 inline mr-1" />
                    With a smaller account, we focused on ETF-friendly strategies that don't require large position sizes in individual stocks.</p>
                )}
              </CardContent>
            </Card>

            {/* Other strategies */}
            {otherStrategies.length > 0 && (
              <div className="mb-8">
                <h3 className="font-semibold text-slate-400 text-sm uppercase tracking-wider mb-3">Also Worth Exploring</h3>
                <div className="space-y-2">
                  {otherStrategies.map(result => (
                    <Link key={result.strategy.slug} href={`/strategy/${result.strategy.slug}`} className="group block">
                      <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-slate-800/30 border border-slate-700/30 hover:border-slate-600 transition">
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-slate-300 group-hover:text-blue-400 transition">{result.strategy.name}</span>
                          <span className="text-xs text-slate-600">{result.strategy.winRate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-600">{Math.round((result.score / maxScore) * 100)}%</span>
                          <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-blue-400 transition" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={restart}
                className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-medium py-2.5 px-5 rounded-lg transition"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Quiz
              </button>
              <Link
                href="/position-sizing-calculator"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-medium py-2.5 px-5 rounded-lg transition"
              >
                Calculate Position Size <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </>
        )}
      </main>
      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Trading Strategy Quiz — Which Strategy Is Right for You?",
        description: "Free interactive quiz to find the best trading strategy for your experience level, time commitment, and risk tolerance.",
        url: "https://toptradingstrategy.com/strategy-quiz",
        applicationCategory: "FinanceApplication",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }) }} />
    </div>
  );
}
