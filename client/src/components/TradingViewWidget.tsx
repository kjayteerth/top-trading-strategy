import { useEffect, useRef, memo } from "react";

interface TradingViewWidgetProps {
  widgetType: string;
  config: Record<string, unknown>;
  height?: number | string;
  className?: string;
}

/**
 * Generic TradingView widget wrapper.
 * Embeds any TradingView widget by dynamically creating the script tag.
 * Always injects dark theme to match the site.
 */
function TradingViewWidgetInner({ widgetType, config, height = 400, className = "" }: TradingViewWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear any previous widget (handles StrictMode double-mount)
    container.innerHTML = "";

    // Create the widget container div that TradingView expects
    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    widgetDiv.style.height = typeof height === "number" ? `${height}px` : height;
    widgetDiv.style.width = "100%";
    container.appendChild(widgetDiv);

    // Create the script element
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = `https://s3.tradingview.com/external-embedding/embed-widget-${widgetType}.js`;
    script.async = true;

    // Merge dark theme into config
    const fullConfig = {
      ...config,
      colorTheme: "dark",
      isTransparent: true,
      locale: "en",
      width: "100%",
      height,
    };
    script.innerHTML = JSON.stringify(fullConfig);

    container.appendChild(script);

    return () => {
      if (container) container.innerHTML = "";
    };
  }, [widgetType, height]);

  return (
    <div
      ref={containerRef}
      className={`tradingview-widget-container ${className}`}
      style={{ minHeight: typeof height === "number" ? height : undefined }}
    >
      {/* Skeleton loader shown until widget script renders */}
      <div className="w-full animate-pulse bg-slate-800/50 rounded-lg" style={{ height: typeof height === "number" ? height : 400 }} />
    </div>
  );
}

const TradingViewWidget = memo(TradingViewWidgetInner);
export default TradingViewWidget;
