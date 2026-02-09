'use strict';

function hexToRgb(hex) {
  // HEX TO RGB

  // Supprimer le # si présent
  hex = hex.replace(/^#/, '');

  // Extraire les composantes R, G, B
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  return `rgb(${r}, ${g}, ${b})`;
}

function hexToHsl(hex) {
  // HEX TO HSL

  // Supprimer le # si présent
  hex = hex.replace(/^#/, '');

  // Extraire les composantes R, G, B
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h,
    s,
    l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // gris
  } else {
    let d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  // Convertir en valeurs standards
  h = Math.round(h * 360);
  s = Math.round(s * 100);
  l = Math.round(l * 100);

  return `hsl(${h}, ${s}%, ${l}%)`;
}

const colorPicker = document.getElementById('theme-picker');
const root = document.documentElement;

document.getElementById(
  'output'
).textContent = `Couleur de base : #00ffae - rgb(0, 255, 174)`;

colorPicker.addEventListener('input', (e) => {
  const color = e.target.value;
  const rgb = hexToRgb(color);
  const hsl = hexToHsl(color);

  const output = document.getElementById('output');
  root.style.setProperty('--color', rgb);
  output.textContent = `Couleur choisie : ${colorPicker.value} - ${rgb} - ${hsl}`;
});
