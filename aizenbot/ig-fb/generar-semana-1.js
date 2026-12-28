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

// ── Lunes: carrusel 1080x1350 ──────────────────────────────────────────────
const preguntas = [
  ['¿Cuánto cuesta?', 'La escribes 30 veces al día y cada vez pierdes el hilo de lo que estabas haciendo.', 'Tu agente responde con el precio que tú le cargaste. El mismo, siempre, sin errores.'],
  ['¿Hasta qué hora abren?', 'Te la preguntan a las 11 p. m., cuando ya no estás pendiente del celular.', 'Tu agente conoce tu horario y responde a cualquier hora, también domingos.'],
  ['¿Hacen domicilios?', 'Contestas “sí”, luego zonas, luego costo… y el cliente se enfría en el camino.', 'Tu agente explica zonas y costo de una vez y pide la dirección para avanzar.'],
  ['¿Me mandas el catálogo?', 'Buscar fotos, precios y armar el mensaje te toma 10 minutos por cliente.', 'Tu agente envía tus productos con foto y precio en segundos.'],
  ['Quiero hablar con alguien', 'Algunos casos sí necesitan a una persona, y no quieres que se pierdan entre 100 chats.', 'Tu agente te pasa el chat a ti o a tu equipo, con el resumen de lo que pidió el cliente.'],
];
const carrusel = [];
carrusel.push(base(1080, 1350, `
<div class="blob" style="width:520px;height:520px;background:${C.coral};right:-160px;top:-140px;opacity:.9"></div>
<div class="blob" style="width:220px;height:220px;background:${C.lima};right:300px;top:560px;opacity:.95"></div>
<div style="position:absolute;left:72px;top:120px;font-size:32px" class="mono lima">// lunes de ideas</div>
<div style="position:absolute;left:72px;right:72px;top:300px;font-weight:900;font-size:118px;line-height:.98;letter-spacing:-4px">Las 5 preguntas que te <span class="coral">roban</span> la tarde</div>
<div style="position:absolute;left:72px;right:200px;top:820px;font-size:44px;line-height:1.25;color:${C.gris}">…y cómo dejar de contestarlas tú, una por una.</div>
<div style="position:absolute;right:72px;bottom:60px;font-weight:800;font-size:34px;background:${C.lima};color:${C.bg};padding:18px 30px;border-radius:999px">Pasa las fotos 👉</div>
${marca()}`));
preguntas.forEach(([q, prob, sol], i) => {
  carrusel.push(base(1080, 1350, `
<div style="position:absolute;left:72px;top:96px;font-weight:900;font-size:220px;line-height:1;color:${C.bg2};letter-spacing:-8px">0${i + 1}</div>
<div style="position:absolute;left:72px;right:72px;top:250px;background:${C.crema};color:${C.bg};font-weight:800;font-size:72px;line-height:1.05;padding:44px 48px;border-radius:48px 48px 48px 8px;letter-spacing:-2px">“${q}”</div>
<div style="position:absolute;left:72px;right:72px;top:600px">
  <div class="mono coral" style="font-size:26px;margin-bottom:16px">EL PROBLEMA</div>
  <div style="font-size:44px;line-height:1.28;color:${C.crema}">${prob}</div>
</div>
<div style="position:absolute;left:72px;right:72px;top:900px;border-left:10px solid ${C.lima};padding-left:32px">
  <div class="mono lima" style="font-size:26px;margin-bottom:16px">CON AIZENBOT</div>
  <div style="font-size:44px;line-height:1.28;font-weight:700">${sol}</div>
</div>
${marca(`${i + 2}/7`)}`));
});
carrusel.push(base(1080, 1350, `
<div class="blob" style="width:640px;height:640px;background:${C.lima};left:220px;top:-260px"></div>
<div style="position:absolute;left:72px;right:72px;top:420px;font-weight:900;font-size:104px;line-height:1;letter-spacing:-4px">Tú enseñas <span class="lima">una vez.</span><br>Tu agente responde <span class="coral">siempre.</span></div>
<div class="mono" style="position:absolute;left:72px;right:72px;top:820px;font-size:34px;line-height:1.75;color:${C.crema}">
💬 wa.me/573126536667<br>🌐 agente.ia-app.com/r/aizenbot<br>▶️ youtube.com/@aizen-bot</div>
${marca('7/7')}`));

// ── Miércoles: reel 1080x1920 (escenas) ────────────────────────────────────
const chat = (msgs) => msgs.map(([quien, t]) => quien === 'c'
  ? `<div style="align-self:flex-start;max-width:80%;background:${C.crema};color:${C.bg};font-size:46px;line-height:1.3;padding:30px 36px;border-radius:40px 40px 40px 8px">${t}</div>`
  : `<div style="align-self:flex-end;max-width:82%;background:${C.lima};color:${C.bg};font-size:46px;line-height:1.3;padding:30px 36px;border-radius:40px 40px 8px 40px;font-weight:600">${t}<div class="mono" style="font-size:22px;margin-top:12px;opacity:.6">agente aizenbot</div></div>`).join('');
const m = [
  ['c', 'Hola, ¿todavía están despachando? 🍕'],
  ['a', '¡Hola! Sí, hasta las 12:30. La familiar hawaiana sale en $48.000. ¿Te la llevamos o pasas por ella?'],
  ['c', 'Llévenmela porfa 🙏'],
  ['a', 'Listo 🙌 Pásame tu dirección y te confirmo el valor del envío.'],
];
const escenaChat = (n) => base(1080, 1920, `
<div style="position:absolute;left:72px;top:300px;font-size:34px" class="mono lima">11:47 p. m. · Pizzería del barrio</div>
<div style="position:absolute;left:60px;right:60px;top:400px;display:flex;flex-direction:column;gap:34px">${chat(m.slice(0, n))}</div>
${marca()}`);
const reel = [
  base(1080, 1920, `
<div class="blob" style="width:700px;height:700px;background:${C.coral};right:-260px;top:-200px"></div>
<div class="mono lima" style="position:absolute;left:72px;top:620px;font-size:40px">martes, de noche</div>
<div style="position:absolute;left:72px;top:690px;font-weight:900;font-size:230px;letter-spacing:-10px;line-height:1">11:47</div>
<div style="position:absolute;left:72px;right:72px;top:960px;font-weight:800;font-size:76px;line-height:1.05;letter-spacing:-2px">Tu negocio ya cerró.<br><span class="coral">Tu WhatsApp no.</span></div>
${marca()}`),
  escenaChat(1), escenaChat(2), escenaChat(3), escenaChat(4),
  base(1080, 1920, `
<div class="blob" style="width:760px;height:760px;background:${C.lima};right:-260px;top:-260px"></div>
<div style="position:absolute;left:72px;right:72px;top:560px;font-weight:900;font-size:120px;line-height:1;letter-spacing:-5px">Tú dormías.<br><span class="lima">Tu agente</span><br><span class="coral">vendía.</span></div>
<div class="mono" style="position:absolute;left:72px;top:1060px;font-size:36px;line-height:1.7">💬 wa.me/573126536667<br>🌐 agente.ia-app.com/r/aizenbot</div>
${marca()}`),
];

// ── Viernes: caso práctico 1080x1350 ───────────────────────────────────────
const caso = base(1080, 1350, `
<div class="blob" style="width:380px;height:380px;background:${C.coral};right:-120px;top:-120px"></div>
<div class="mono lima" style="position:absolute;left:72px;top:96px;font-size:28px">CASO PRÁCTICO · ÓPTICA</div>
<div style="position:absolute;left:72px;right:200px;top:150px;font-weight:900;font-size:84px;line-height:1;letter-spacing:-3px">Sábado, 40 chats pidiendo cita. Una sola recepcionista.</div>
<div style="position:absolute;left:72px;right:72px;top:520px;display:grid;grid-template-columns:1fr 1fr;gap:28px">
  <div style="background:${C.bg2};border-radius:36px;padding:40px">
    <div class="mono coral" style="font-size:24px;margin-bottom:18px">ANTES</div>
    <div style="font-size:38px;line-height:1.3">Los mensajes se acumulan, la gente espera y algunos se van a otra óptica.</div></div>
  <div style="background:${C.lima};color:${C.bg};border-radius:36px;padding:40px">
    <div class="mono" style="font-size:24px;margin-bottom:18px">CON AIZENBOT</div>
    <div style="font-size:38px;line-height:1.3;font-weight:700">El agente pide nombre y horario, ofrece los cupos libres y deja la cita en la agenda.</div></div>
</div>
<div style="position:absolute;left:72px;right:72px;top:1000px;font-size:44px;line-height:1.25;font-weight:700">La recepción atiende a quien está en la tienda. <span class="lima">El WhatsApp se agenda solo.</span></div>
${marca('wa.me/573126536667')}`);

(async () => {
  const b = await chromium.launch();
  const shot = async (html, file, w, h) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.setContent(html, { waitUntil: 'load' });
    await p.screenshot({ path: file });
    await p.close();
  };
  for (let i = 0; i < carrusel.length; i++) await shot(carrusel[i], path.join(OUT, `lunes-carrusel-${i + 1}.png`), 1080, 1350);
  for (let i = 0; i < reel.length; i++) await shot(reel[i], path.join(FR, `reel-${i + 1}.png`), 1080, 1920);
  await shot(caso, path.join(OUT, 'viernes-caso-optica.png'), 1080, 1350);
  await b.close();
})();
