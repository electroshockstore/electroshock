/**
 * Transformaciones puras del grafico de historico de precios.
 * Sin React ni DOM: testeable y reutilizable por cualquier renderer.
 */

export const formatCompactPrice = (value) => {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}k`;
  return `$${value}`;
};

/**
 * Normaliza la serie para graficar. Con un solo punto duplica la entrada
 * como "Actual" para que la linea tenga un tramo visible.
 */
export const buildChartData = (data) => {
  const chartData = data.map((d, index) => ({
    fecha: d.formattedDate.split(' ').slice(0, 2).join(' '),
    fechaCompleta: d.formattedDate,
    precio: d.price,
    index,
  }));

  if (chartData.length === 1) {
    chartData.push({ ...chartData[0], fecha: 'Actual', index: 1 });
  }

  return chartData;
};

/** Dominio Y con padding del 10% redondeado a miles, igual que la version previa. */
export const computePriceDomain = (prices) => {
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const padding = (maxPrice - minPrice) * 0.1 || maxPrice * 0.05;
  const yMin = Math.floor((minPrice - padding) / 1000) * 1000;
  const yMax = Math.ceil((maxPrice + padding) / 1000) * 1000;
  const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;

  return { minPrice, maxPrice, yMin, yMax, avgPrice };
};

export const CHART_WIDTH = 720;
export const CHART_HEIGHT = 300;
export const CHART_PADDING = { top: 16, right: 16, bottom: 44, left: 64 };

const pointX = (index, count) => {
  const { left, right } = CHART_PADDING;
  if (count <= 1) return left;
  return left + (index * (CHART_WIDTH - left - right)) / (count - 1);
};

const pointY = (price, yMin, yMax) => {
  const { top, bottom } = CHART_PADDING;
  const plotHeight = CHART_HEIGHT - top - bottom;
  if (yMax === yMin) return top + plotHeight / 2;
  return top + ((yMax - price) / (yMax - yMin)) * plotHeight;
};

/**
 * Geometria lista para SVG: puntos, path de la linea, path del area
 * y ticks del eje Y (5 lineas equiespaciadas dentro del dominio).
 */
export const getChartGeometry = (chartData, { yMin, yMax, avgPrice }) => {
  const points = chartData.map((d, i) => ({
    ...d,
    x: pointX(i, chartData.length),
    y: pointY(d.precio, yMin, yMax),
  }));

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`)
    .join(' ');

  const baselineY = CHART_HEIGHT - CHART_PADDING.bottom;
  const areaPath =
    points.length > 0
      ? `${linePath} L${points[points.length - 1].x.toFixed(2)},${baselineY} L${points[0].x.toFixed(2)},${baselineY} Z`
      : '';

  const yTicks = Array.from({ length: 5 }, (_, i) => {
    const value = yMin + ((yMax - yMin) * i) / 4;
    return { value, y: pointY(value, yMin, yMax) };
  });

  return {
    points,
    linePath,
    areaPath,
    yTicks,
    avgY: pointY(avgPrice, yMin, yMax),
    baselineY,
  };
};

/** Indices de etiquetas X a mostrar (maximo `max` repartidas parejo). */
export const pickLabelIndexes = (count, max = 6) => {
  if (count <= max) return Array.from({ length: count }, (_, i) => i);
  const indexes = new Set();
  for (let i = 0; i < max; i += 1) {
    indexes.add(Math.round((i * (count - 1)) / (max - 1)));
  }
  return [...indexes].sort((a, b) => a - b);
};
