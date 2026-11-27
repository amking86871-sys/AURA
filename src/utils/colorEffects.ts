import React from 'react';

export interface ColorVisualEffect {
  filter: string;
  overlayColor: string;
  mixBlendMode: React.CSSProperties['mixBlendMode'];
  ringGlow: string;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return { r, g, b };
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return { r, g, b };
  }
  return null;
}

/**
 * Computes realistic visual tint & tonal shifts for a product image
 * when the user clicks a color swatch. Index 0 keeps the original photograph intact,
 * while subsequent swatches apply calibrated tonal filters and color blending.
 */
export function getColorVisualEffect(
  colorName: string,
  hex: string,
  colorIndex: number
): ColorVisualEffect {
  // Default / primary photographed variant
  if (colorIndex <= 0 || !colorName) {
    return {
      filter: 'none',
      overlayColor: 'transparent',
      mixBlendMode: 'normal',
      ringGlow: hex || '#1c1917',
    };
  }

  const lower = colorName.toLowerCase();

  // Black / Obsidian / Charcoal / Onyx / Coal
  if (
    lower.includes('black') ||
    lower.includes('obsidian') ||
    lower.includes('charcoal') ||
    lower.includes('onyx') ||
    lower.includes('coal') ||
    lower.includes('stealth')
  ) {
    return {
      filter: 'grayscale(92%) brightness(0.68) contrast(1.24)',
      overlayColor: 'rgba(15, 23, 42, 0.24)',
      mixBlendMode: 'multiply',
      ringGlow: hex,
    };
  }

  // Espresso / Dark Brown / Smoked Oak / Walnut
  if (
    lower.includes('espresso') ||
    lower.includes('dark brown') ||
    lower.includes('smoked') ||
    lower.includes('mahogany')
  ) {
    return {
      filter: 'saturate(0.82) brightness(0.68) contrast(1.2)',
      overlayColor: 'rgba(69, 26, 3, 0.30)',
      mixBlendMode: 'multiply',
      ringGlow: hex,
    };
  }

  // Silver / Titanium / Slate / Ghost White / White
  if (
    lower.includes('silver') ||
    lower.includes('titanium') ||
    lower.includes('slate') ||
    lower.includes('white') ||
    lower.includes('platinum')
  ) {
    return {
      filter: 'grayscale(90%) brightness(1.18) contrast(1.06)',
      overlayColor: 'rgba(203, 213, 225, 0.22)',
      mixBlendMode: 'color',
      ringGlow: hex,
    };
  }

  // Rose Gold / Blush / Copper
  if (lower.includes('rose') || lower.includes('copper')) {
    return {
      filter: 'sepia(0.45) hue-rotate(-22deg) saturate(1.45) brightness(0.98)',
      overlayColor: 'rgba(244, 114, 182, 0.16)',
      mixBlendMode: 'color',
      ringGlow: hex,
    };
  }

  // Gold / Champagne / Cognac / Amber / Honey
  if (
    lower.includes('gold') ||
    lower.includes('champagne') ||
    lower.includes('cognac') ||
    lower.includes('amber') ||
    lower.includes('ochre')
  ) {
    return {
      filter: 'sepia(0.55) saturate(1.5) hue-rotate(-8deg) brightness(1.02)',
      overlayColor: 'rgba(217, 119, 6, 0.22)',
      mixBlendMode: 'color',
      ringGlow: hex,
    };
  }

  // Green / Olive / Forest / Moss / Emerald
  if (
    lower.includes('green') ||
    lower.includes('olive') ||
    lower.includes('forest') ||
    lower.includes('moss') ||
    lower.includes('emerald')
  ) {
    return {
      filter: 'sepia(0.45) hue-rotate(58deg) saturate(1.45) brightness(0.86) contrast(1.08)',
      overlayColor: 'rgba(20, 83, 45, 0.28)',
      mixBlendMode: 'color',
      ringGlow: hex,
    };
  }

  // Navy / Blue / Cobalt
  if (lower.includes('navy') || lower.includes('blue') || lower.includes('cobalt')) {
    return {
      filter: 'grayscale(35%) brightness(0.68) contrast(1.18) sepia(0.35) hue-rotate(175deg) saturate(1.9)',
      overlayColor: 'rgba(30, 58, 138, 0.30)',
      mixBlendMode: 'color',
      ringGlow: hex,
    };
  }

  // Burgundy / Red / Crimson / Wine
  if (lower.includes('red') || lower.includes('burgundy') || lower.includes('wine') || lower.includes('crimson')) {
    return {
      filter: 'sepia(0.5) hue-rotate(-45deg) saturate(1.75) brightness(0.84) contrast(1.1)',
      overlayColor: 'rgba(127, 29, 29, 0.28)',
      mixBlendMode: 'color',
      ringGlow: hex,
    };
  }

  // Generic intelligent fallback based on hex RGB
  const rgb = hexToRgb(hex);
  if (rgb) {
    const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
    if (luminance < 0.22) {
      return {
        filter: 'grayscale(85%) brightness(0.70) contrast(1.2)',
        overlayColor: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.28)`,
        mixBlendMode: 'multiply',
        ringGlow: hex,
      };
    }
    return {
      filter: 'saturate(1.15) contrast(1.04)',
      overlayColor: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.35)`,
      mixBlendMode: 'color',
      ringGlow: hex,
    };
  }

  return {
    filter: 'saturate(1.1) contrast(1.05)',
    overlayColor: 'transparent',
    mixBlendMode: 'normal',
    ringGlow: hex,
  };
}
