import { useEffect, useMemo, useRef, useState } from 'react';
import { usePriceHistory } from '../hooks/usePriceHistory';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { ChartSkeleton } from './ui/Skeleton';
import TextMotion from './ui/TextMotion';
import './priceChart.css';
import {
  CHART_HEIGHT,
  CHART_PADDING,
  CHART_WIDTH,
  buildChartData,
  computePriceDomain,
  formatCompactPrice,
  getChartGeometry,
  pickLabelIndexes,
} from '../utils/priceChartData';

export function PriceChart({ productId }) {
  const { history, loading, error } = usePriceHistory(productId);
  const [activeIndex, setActiveIndex] = useState(null);
  const [inView, setInView] = useState(false);
  const cardRef = useRef(null);

  const chart = useMemo(() => {
    if (!history || history.data.length < 1) return null;
    const chartData = buildChartData(history.data);
    const domain = computePriceDomain(chartData.map((d) => d.precio));
    return { chartData, geometry: getChartGeometry(chartData, domain) };
  }, [history]);

  useEffect(() => {
    if (loading || error || !chart) return undefined;
    const element = cardRef.current;
    if (!element) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const fullyVisible = entries.some((entry) => {
          if (!entry.isIntersecting) return false;
          if (entry.intersectionRatio >= 0.99) return true;
          const rootHeight = entry.rootBounds?.height;
          return Boolean(rootHeight) && entry.boundingClientRect.height > rootHeight && entry.intersectionRatio >= 0.3;
        });
        if (fullyVisible) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: [0, 0.3, 1] }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [loading, error, chart]);

  if (loading) {
    return <ChartSkeleton />;
  }

  if (error || !history || history.data.length < 1 || !chart) {
    return null;
  }

  const { data, priceChange } = history;
  const { geometry } = chart;
  const { points, linePath, areaPath, yTicks, avgY } = geometry;

  const isPositive = priceChange > 0;
  const isNeutral = priceChange === 0;
  const lineColor = isNeutral ? '#3b82f6' : isPositive ? '#ef4444' : '#10b981';
  const gradientId = `gradient-${String(productId).replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const TrendIcon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown;
  const activePoint = activeIndex != null ? points[activeIndex] : null;
  const labelIndexes = new Set(pickLabelIndexes(points.length));

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0) return;
    const x = ((event.clientX - rect.left) / rect.width) * CHART_WIDTH;
    let nearest = 0;
    let distance = Infinity;
    points.forEach((point, i) => {
      const d = Math.abs(point.x - x);
      if (d < distance) {
        distance = d;
        nearest = i;
      }
    });
    setActiveIndex(nearest);
  };

  return (
    <div
      ref={cardRef}
      className="price-chart bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
      data-inview={inView ? 'true' : undefined}
    >
      <div className="bg-gradient-to-br from-gray-50 to-white px-4 sm:px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base sm:text-lg font-bold text-gray-900 flex-shrink-0">
            <TextMotion when="view" variant="rise">Histórico de Precios</TextMotion>
          </h3>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <div className="text-right">
              <div className="text-xs text-gray-500 font-medium hidden sm:block">Precio Actual</div>
              <div className="text-lg sm:text-xl font-bold text-gray-900">
                ${data[data.length - 1].price.toLocaleString('es-AR')}
              </div>
            </div>

            {!isNeutral && (
              <div className={`flex items-center justify-center p-2 sm:p-3 rounded-lg sm:rounded-xl shadow-md ${
                isPositive
                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white'
                  : 'bg-gradient-to-r from-green-500 to-green-600 text-white'
              }`}>
                <TrendIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            )}

            {isNeutral && (
              <div className="flex items-center justify-center p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md">
                <Minus className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="relative p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-white">
        <svg
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          className="w-full h-auto"
          role="img"
          aria-label="Gráfico del histórico de precios del producto"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setActiveIndex(null)}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={lineColor} stopOpacity={0.3} />
              <stop offset="95%" stopColor={lineColor} stopOpacity={0.05} />
            </linearGradient>
          </defs>

          {yTicks.map((tick) => (
            <g key={tick.value}>
              <line
                x1={CHART_PADDING.left}
                x2={CHART_WIDTH - CHART_PADDING.right}
                y1={tick.y}
                y2={tick.y}
                stroke="#e5e7eb"
                strokeDasharray="3 3"
              />
              <text
                x={CHART_PADDING.left - 8}
                y={tick.y}
                textAnchor="end"
                dominantBaseline="middle"
                fontSize="11"
                fill="#6b7280"
                fontWeight={500}
              >
                {formatCompactPrice(tick.value)}
              </text>
            </g>
          ))}

          <line
            x1={CHART_PADDING.left}
            x2={CHART_WIDTH - CHART_PADDING.right}
            y1={avgY}
            y2={avgY}
            stroke="#9ca3af"
            strokeDasharray="5 5"
          />
          <text
            x={CHART_WIDTH - CHART_PADDING.right}
            y={avgY - 6}
            textAnchor="end"
            fontSize="12"
            fill="#6b7280"
            fontWeight={600}
          >
            Promedio
          </text>

          <path className="price-chart-area" d={areaPath} fill={`url(#${gradientId})`} />
          <path
            className="price-chart-line"
            d={linePath}
            fill="none"
            stroke={lineColor}
            strokeWidth={2.5}
            strokeLinejoin="round"
            pathLength={1}
          />

          {activePoint && (
            <line
              x1={activePoint.x}
              x2={activePoint.x}
              y1={CHART_PADDING.top}
              y2={CHART_HEIGHT - CHART_PADDING.bottom}
              stroke={lineColor}
              strokeOpacity={0.4}
            />
          )}

          {points.map((point, i) => (
            <g key={`${point.index}-${point.fecha}`}>
              <circle
                className="price-chart-point"
                cx={point.x}
                cy={point.y}
                r={i === activeIndex ? 6 : 4}
                fill={lineColor}
                stroke="white"
                strokeWidth={2}
                tabIndex={0}
                onFocus={() => setActiveIndex(i)}
                onBlur={() => setActiveIndex(null)}
                style={{ outline: 'none', '--point-delay': `${Math.min(i, 12) * 140}ms` }}
              >
                <title>{`${point.fechaCompleta}: $${point.precio.toLocaleString('es-AR')}`}</title>
              </circle>
              {labelIndexes.has(i) && (
                <text
                  x={point.x}
                  y={CHART_HEIGHT - CHART_PADDING.bottom + 18}
                  textAnchor="end"
                  fontSize="11"
                  fill="#6b7280"
                  fontWeight={500}
                  transform={`rotate(-25 ${point.x} ${CHART_HEIGHT - CHART_PADDING.bottom + 18})`}
                >
                  {point.fecha}
                </text>
              )}
            </g>
          ))}
        </svg>

        {activePoint && (
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-lg border-2 border-gray-200 bg-white px-3 py-1.5 text-center shadow-lg"
            style={{
              left: `${(activePoint.x / CHART_WIDTH) * 100}%`,
              top: `${(activePoint.y / CHART_HEIGHT) * 100}%`,
              transform: 'translate(-50%, calc(-100% - 14px))',
            }}
          >
            <div className="text-[11px] font-bold text-gray-400">{activePoint.fechaCompleta}</div>
            <div className="text-sm font-semibold text-gray-900">
              ${activePoint.precio.toLocaleString('es-AR')}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
