// Genera las piezas de la semana 1 de Aizenbot (IG/FB) con Playwright.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const OUT = process.argv[2];
const FR = path.join(OUT, '_frames');
fs.mkdirSync(FR, { recursive: true });

const C = { bg: '#140E2B', bg2: '#22184A', lima: '#D4FF3A', coral: '#FF7A59', crema: '#F6F3EA', gris: '#A59FC2' };
const base = (w, h, body, extra = '') => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;overflow:hidden}
body{background:${C.bg};color:${C.crema};font-family:'Inter Display','Inter',sans-serif;position:relative}
.grid{position:absolute;inset:0;background-image:radial-gradient(${C.bg2} 2px,transparent 2px);background-size:36px 36px;opacity:.9}
.blob{position:absolute;border-radius:50%;filter:blur(2px)}
.marca{position:absolute;left:72px;bottom:60px;display:flex;align-items:center;gap:14px;font-weight:800;font-size:34px;letter-spacing:-.5px}
.marca i{width:26px;height:26px;border-radius:8px;background:${C.lima};display:inline-block;transform:rotate(45deg)}
.mono{font-family:'JetBrains Mono',monospace}
.lima{color:${C.lima}}.coral{color:${C.coral}}
${extra}</style></head><body><div class="grid"></div>${body}</body></html>`;
const marca = (extra = '') => `<div class="marca"><i></i>aizenbot<span class="mono" style="font-weight:500;font-size:22px;color:${C.gris};margin-left:8px">${extra}</span></div>`;


module.exports={C,base,marca,OUT,FR};
