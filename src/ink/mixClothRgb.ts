import { inkColors } from '../theme/inkColors';

export type ClothMix = {
  hex: string;
  r: number;
  g: number;
  b: number;
  madderShare: number;
  woadShare: number;
  soak: number;
};

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const raw = hex.replace('#', '');
  return {
    r: parseInt(raw.slice(0, 2), 16),
    g: parseInt(raw.slice(2, 4), 16),
    b: parseInt(raw.slice(4, 6), 16),
  };
}

function toHex(n: number): string {
  return Math.round(n).toString(16).padStart(2, '0');
}

const MADDER_RGB = hexToRgb(inkColors.madder);
const WOAD_RGB = hexToRgb(inkColors.woad);
const UNDYED_RGB = hexToRgb(inkColors.undyed);

const SCOOP_MAX = 12;

/** Cloth color from two dye amounts. Zero scoops leaves undyed linen. */
export function mixClothRgb(madderScoops: number, woadScoops: number): ClothMix {
  const madder = Math.max(0, Math.min(SCOOP_MAX, madderScoops));
  const woad = Math.max(0, Math.min(SCOOP_MAX, woadScoops));
  const total = madder + woad;
  if (total === 0) {
    return {
      hex: inkColors.undyed,
      r: UNDYED_RGB.r,
      g: UNDYED_RGB.g,
      b: UNDYED_RGB.b,
      madderShare: 0,
      woadShare: 0,
      soak: 0,
    };
  }
  const madderShare = madder / total;
  const woadShare = woad / total;
  const soak = Math.min(1, total / 14);
  const dyeR = MADDER_RGB.r * madderShare + WOAD_RGB.r * woadShare;
  const dyeG = MADDER_RGB.g * madderShare + WOAD_RGB.g * woadShare;
  const dyeB = MADDER_RGB.b * madderShare + WOAD_RGB.b * woadShare;
  const r = UNDYED_RGB.r * (1 - soak) + dyeR * soak;
  const g = UNDYED_RGB.g * (1 - soak) + dyeG * soak;
  const b = UNDYED_RGB.b * (1 - soak) + dyeB * soak;
  return {
    hex: `#${toHex(r)}${toHex(g)}${toHex(b)}`,
    r,
    g,
    b,
    madderShare,
    woadShare,
    soak,
  };
}

export function clothMixLabel(mix: ClothMix): string {
  if (mix.soak === 0) {
    return 'Undyed linen';
  }
  if (mix.madderShare > 0.72) {
    return 'Madder-heavy cloth';
  }
  if (mix.woadShare > 0.72) {
    return 'Woad-heavy cloth';
  }
  return 'Mixed cloth';
}
