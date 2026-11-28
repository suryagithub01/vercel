import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs';
import path from 'node:path';

// Luxury-grade vector master of the Veralica glossy folded-ribbon "V" monogram.
// 100% transparent RGBA PNG, tightly cropped, zero hard seams, works on light & dark backgrounds.
const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 96" width="512" height="439" fill="none">
  <defs>
    <!-- Smooth deep navy to rich cobalt left arm -->
    <linearGradient id="leftArm" x1="12" y1="8" x2="52" y2="88" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#011F4B"/>
      <stop offset="52%" stop-color="#02326B"/>
      <stop offset="100%" stop-color="#0A6699"/>
    </linearGradient>

    <!-- Soft ambient depth near the vertex fold -->
    <linearGradient id="vertexShadow" x1="42" y1="54" x2="54" y2="86" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#01132E" stop-opacity="0"/>
      <stop offset="100%" stop-color="#01132E" stop-opacity="0.58"/>
    </linearGradient>

    <!-- Secondary lower teal ribbon flourish -->
    <linearGradient id="tailRibbon" x1="50" y1="86" x2="98" y2="30" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#024975"/>
      <stop offset="55%" stop-color="#05A495"/>
      <stop offset="100%" stop-color="#06C1A6"/>
    </linearGradient>

    <!-- Primary sweeping ascending teal-emerald right ribbon -->
    <linearGradient id="rightRibbon" x1="44" y1="88" x2="104" y2="8" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#023B76"/>
      <stop offset="30%" stop-color="#03678F"/>
      <stop offset="68%" stop-color="#06C1A6"/>
      <stop offset="100%" stop-color="#2AE8C8"/>
    </linearGradient>

    <!-- Tapered glossy specular ribbon highlight -->
    <linearGradient id="ribbonSpecular" x1="46" y1="84" x2="96" y2="14" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.05"/>
      <stop offset="30%" stop-color="#FFFFFF" stop-opacity="0.58"/>
      <stop offset="72%" stop-color="#E6FFFB" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.08"/>
    </linearGradient>
  </defs>

  <!-- Left Navy Ribbon Arm (clean continuous geometry) -->
  <path
    d="M9.5 14.5 C8.4 12.1 10.1 9.5 12.8 9.5 H31.8 C34.1 9.5 36.1 10.9 37.0 13.0 L61.2 70.4 L51.8 85.2 C49.4 88.9 43.9 88.8 41.7 85.0 L9.5 14.5 Z"
    fill="url(#leftArm)"
  />

  <!-- Smooth soft shadow tucked into the V crease (same silhouette clip via exact overlap) -->
  <path
    d="M36.0 54.0 L58.8 68.5 L51.8 85.2 C49.4 88.9 43.9 88.8 41.7 85.0 L36.0 54.0 Z"
    fill="url(#vertexShadow)"
  />

  <!-- Secondary graceful ribbon tail curling up along the right side -->
  <path
    d="M52.2 84.8 C65.8 75.8 84.4 58.6 97.6 33.2 C93.8 53.8 78.8 76.2 56.8 87.2 C54.1 88.6 50.3 86.1 52.2 84.8 Z"
    fill="url(#tailRibbon)"
  />

  <!-- Primary sweeping teal-emerald ascending ribbon -->
  <path
    d="M44.6 86.0 C47.8 89.2 53.1 88.9 56.0 85.2 C70.8 66.4 90.2 38.8 104.2 11.4 C105.0 9.8 103.5 8.0 101.8 8.6 C88.6 13.0 77.6 20.0 69.2 31.6 C59.8 44.6 51.8 62.6 44.6 86.0 Z"
    fill="url(#rightRibbon)"
  />

  <!-- Tapered glossy silk highlight along the inner right fold -->
  <path
    d="M47.6 82.6 C56.2 63.4 68.6 40.8 85.4 22.0 C90.4 16.4 95.8 12.6 100.6 10.4 C93.8 15.0 87.8 20.4 82.2 27.2 C68.0 44.6 56.8 65.4 49.4 83.4 C48.9 84.5 47.1 83.7 47.6 82.6 Z"
    fill="url(#ribbonSpecular)"
  />
</svg>
`.trim();

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

fs.writeFileSync(path.join(publicDir, 'veralica-logo.svg'), logoSvg, 'utf8');

const png512 = new Resvg(logoSvg, {
  fitTo: { mode: 'width', value: 512 },
  background: 'rgba(0, 0, 0, 0)',
}).render().asPng();
fs.writeFileSync(path.join(publicDir, 'veralica-logo.png'), png512);

const png64 = new Resvg(logoSvg, {
  fitTo: { mode: 'width', value: 64 },
  background: 'rgba(0, 0, 0, 0)',
}).render().asPng();
fs.writeFileSync(path.join(publicDir, 'favicon.png'), png64);

console.log('Generated luxury transparent Veralica PNGs:', {
  logoPngBytes: png512.length,
  faviconPngBytes: png64.length,
});
