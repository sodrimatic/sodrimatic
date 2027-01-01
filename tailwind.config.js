/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { themeConfig } from './src/theme/themeConfig.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          ivory: themeConfig.colors.ivory,
          freshLeaf: themeConfig.colors.freshLeaf,
          botanical: themeConfig.colors.botanical,
          naturalGreen: themeConfig.colors.naturalGreen,
          forest: themeConfig.colors.forest,
          lotusPink: themeConfig.colors.lotusPink,
          magentaPink: themeConfig.colors.magentaPink,
          richPink: themeConfig.colors.richPink,
          marigold: themeConfig.colors.marigold,
          warmGold: themeConfig.colors.warmGold,
          sandBeige: themeConfig.colors.sandBeige,
        },
        textColor: themeConfig.colors.text,
      },
      fontFamily: {
        playfair: ["'Playfair Display', Georgia, serif"],
        elsie: ["'Playfair Display', Georgia, serif"],
        lora: ["'Playfair Display', Georgia, serif"],
        quintessential: ["'Lora', Georgia, serif"],
        greatvibes: ["'Lora', Georgia, serif"],
        vibes: ["'Lora', Georgia, serif"],
        montecarlo: ["'Lora', Georgia, serif"],
        heading: ["'Playfair Display', Georgia, serif"],
        cursive: ["'Lora', Georgia, serif"],
        bodoni: ["'Playfair Display', Georgia, serif"],
        beau: ["'Lora', Georgia, serif"],
        josefin: [themeConfig.fonts.josefinSans],
        body: [themeConfig.fonts.josefinSans],
        gujarati: [themeConfig.fonts.gujarati || "'Josefin Sans', sans-serif"],
      },
      boxShadow: themeConfig.shadows,
    },
  },
  plugins: [],
};
