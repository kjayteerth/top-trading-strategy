import { useEffect, useRef } from "react";
import { createChart, type IChartApi, LineSeries, type LineData } from "lightweight-charts";

const THEME = {
  background: "#0f172a",
  textColor: "#94a3b8",
  gridColor: "#1e293b",
  crosshairColor: "#475569",
  indexColor: "#3b82f6",
  benchmarkColor: "#a855f7",
};

export interface ChartConfig {
  indexData: LineData[];
  benchmarkData?: LineData[];
  indexLabel?: string;
  benchmarkLabel?: string;
}

/**
 * Renders a TradingView Lightweight Chart into the given container ref.
 * Re-creates the chart whenever config changes.
 */
export function useLightweightChart(
  containerRef: React.RefObject<HTMLDivElement | null>,
  config: ChartConfig | null
) {
  const chartRef = useRef<IChartApi | null>(null);

  useEffect(() => {
    // Cleanup previous chart
    if (chartRef.current) {
      chartRef.current.remove();
      chartRef.current = null;
    }

    const container = containerRef.current;
    if (!container || !config || config.indexData.length === 0) return;

    const chart = createChart(container, {
      layout: {
        background: { color: THEME.background },
        textColor: THEME.textColor,
        fontFamily: "system-ui, -apple-system, sans-serif",
      },
      grid: {
        vertLines: { color: THEME.gridColor },
        horzLines: { color: THEME.gridColor },
      },
      crosshair: {
        vertLine: { color: THEME.crosshairColor, labelBackgroundColor: "#334155" },
        horzLine: { color: THEME.crosshairColor, labelBackgroundColor: "#334155" },
      },
      rightPriceScale: { borderColor: THEME.gridColor },
      timeScale: { borderColor: THEME.gridColor, timeVisible: false },
      width: container.clientWidth,
      height: 400,
    });
    chartRef.current = chart;

    // Index line
    const indexSeries = chart.addSeries(LineSeries, {
      color: THEME.indexColor,
      lineWidth: 2,
      title: config.indexLabel || "Custom Index",
      priceFormat: { type: "custom", formatter: (p: number) => p.toFixed(1) },
    });
    indexSeries.setData(config.indexData);

    // Benchmark line
    if (config.benchmarkData && config.benchmarkData.length > 0) {
      const benchSeries = chart.addSeries(LineSeries, {
        color: THEME.benchmarkColor,
        lineWidth: 2,
        lineStyle: 2,
        title: config.benchmarkLabel || "Benchmark",
        priceFormat: { type: "custom", formatter: (p: number) => p.toFixed(1) },
      });
      benchSeries.setData(config.benchmarkData);
    }

    chart.timeScale().fitContent();

    const ro = new ResizeObserver(entries => {
      for (const entry of entries) {
        chart.applyOptions({ width: entry.contentRect.width });
      }
    });
    ro.observe(container);

    return () => {
      ro.disconnect();
      chart.remove();
      chartRef.current = null;
    };
  }, [config]);

  return chartRef;
}
