const TILE_SIZE = 256;
const MOSAIC_TILES = 2;
const DEFAULT_ZOOM = 16;

export const OSM_ATTRIBUTION_URL = 'https://www.openstreetmap.org/copyright';
const OSM_TILE_HOST = 'https://tile.openstreetmap.org';

/**
 * Builds a keyless static map snippet from OpenStreetMap tiles.
 * The 2x2 tile mosaic is centered so the requested point sits near the middle
 * (between 25% and 75% on both axes), which keeps the marker visible on any
 * cropped container aspect ratio.
 */
export function buildStaticMap(lat, lon, zoom = DEFAULT_ZOOM) {
  const tilesPerAxis = 2 ** zoom;
  const x = ((lon + 180) / 360) * tilesPerAxis;
  const latRad = (lat * Math.PI) / 180;
  const y =
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) *
    tilesPerAxis;

  const tileX = Math.floor(x);
  const tileY = Math.floor(y);
  const fracX = x - tileX;
  const fracY = y - tileY;

  const originX = fracX > 0.5 ? tileX : tileX - 1;
  const originY = fracY > 0.5 ? tileY : tileY - 1;

  const tiles = [];
  for (let row = 0; row < MOSAIC_TILES; row += 1) {
    for (let col = 0; col < MOSAIC_TILES; col += 1) {
      tiles.push(`${OSM_TILE_HOST}/${zoom}/${originX + col}/${originY + row}.png`);
    }
  }

  const mosaicSize = TILE_SIZE * MOSAIC_TILES;
  const toPercent = (value) => `${((value / mosaicSize) * 100).toFixed(2)}%`;

  return {
    zoom,
    tiles,
    marker: {
      x: toPercent((x - originX) * TILE_SIZE),
      y: toPercent((y - originY) * TILE_SIZE),
    },
  };
}
