// Semana 2 de Aizenbot (IG/FB).
const { chromium } = require('playwright');
const path = require('path');
const { C, base, marca, OUT, FR } = require('./base.js');

// ── Lunes 11-01: carrusel «¿Tu agente suena a robot?» ─────────────────────
const burbuja = (txt, bien) => `<div style="background:${bien ? C.lima : C.bg2};color:${bien ? C.tinta : C.gris};font-size:38px;line-height:1.3;padding:28px 34px;border-radius:34px 34px 34px 8px;${bien ? 'font-weight:600' : 'text-decoration:line-through;text-decoration-color:' + C.coral + ';text-decoration-thickness:4px'}">${txt}</div>`;
const ajustes = [
  ['El saludo', 'Estimado cliente, gracias por comunicarse con nosotros. ¿En qué podemos ayudarle?', '¡Hola! 👋 Soy Sofi, de Café La Esquina. ¿Qué se te antoja hoy?', 'Dile cómo saludas tú: nombre, tu negocio y una pregunta corta.'],
  ['Tú o usted', 'Usted puede consultar nuestro catálogo cuando usted lo desee.', 'Te paso el catálogo y me dices cuál te gusta 🙌', 'Elige una forma de trato y pídele que la use siempre.'],
  ['Los emojis', '🎉🔥💯✅👏😍🙌🚀 ¡¡¡Gracias!!!', 'Gracias a ti 😊', 'Dale un límite: uno o dos por mensaje, y cuáles sí.'],
  ['Las frases prohibidas', 'Como modelo de lenguaje, no tengo acceso a esa información.', 'Eso lo confirma Andrés; ya le paso tu mensaje y te escribe.', 'Escríbele lo que nunca debe decir y qué hacer cuando no sabe algo.'],
];
const carrusel = [base(1080, 1350, `
<div class="blob" style="width:560px;height:560px;background:${C.lima};left:-180px;top:-200px"></div>
<div style="position:absolute;left:72px;right:72px;top:380px;font-weight:900;font-size:128px;line-height:.98;letter-spacing:-5px">¿Tu agente suena a <span class="coral">robot?</span></div>
<div style="position:absolute;left:72px;right:160px;top:800px;font-size:46px;line-height:1.25;color:${C.gris}">4 ajustes para que hable como tú (y nadie note la diferencia).</div>
<div style="position:absolute;right:72px;bottom:60px;font-weight:800;font-size:34px;background:${C.coral};color:${C.bg};padding:18px 30px;border-radius:999px">Pasa las fotos 👉</div>
${marca()}`)];
ajustes.forEach(([t, mal, bien, tip], i) => carrusel.push(base(1080, 1350, `
<div class="mono lima" style="position:absolute;left:72px;top:96px;font-size:30px">AJUSTE ${i + 1} DE 4</div>
<div style="position:absolute;left:72px;right:72px;top:150px;font-weight:900;font-size:${t.length>14?76:96}px;letter-spacing:-3px;line-height:1">${t}</div>
<div style="position:absolute;left:72px;right:140px;top:360px">
  <div class="mono coral" style="font-size:24px;margin-bottom:14px">ASÍ SUENA A ROBOT</div>${burbuja(mal, false)}</div>
<div style="position:absolute;left:140px;right:72px;top:650px">
  <div class="mono lima" style="font-size:24px;margin-bottom:14px;text-align:right">ASÍ SUENA A TI</div>${burbuja(bien, true)}</div>
<div style="position:absolute;left:72px;right:72px;top:990px;font-size:42px;line-height:1.3;font-weight:700;border-left:10px solid ${C.coral};padding-left:30px">${tip}</div>
${marca(`${i + 2}/6`)}`)));
carrusel.push(base(1080, 1350, `
<div class="blob" style="width:620px;height:620px;background:${C.coral};right:-220px;top:-220px"></div>
<div style="position:absolute;left:72px;right:72px;top:400px;font-weight:900;font-size:100px;line-height:1;letter-spacing:-4px">Tu cliente no quiere hablar con un bot.<br><span class="lima">Quiere hablar contigo.</span></div>
<div class="mono" style="position:absolute;left:72px;right:72px;top:860px;font-size:34px;line-height:1.75">💬 wa.me/573126536667<br>🌐 agente.ia-app.com/r/aizenbot<br>▶️ youtube.com/@aizen-bot</div>
${marca('6/6')}`));

// ── Miércoles 13-01: reel «6:10 a. m., nota de voz» ───────────────────────
const onda = () => Array.from({ length: 28 }, (_, i) => `<i style="display:inline-block;width:8px;margin:0 3px;border-radius:4px;background:${C.bg};height:${18 + Math.round(Math.abs(Math.sin(i * 1.7)) * 46)}px"></i>`).join('');
const msgs = [
  ['c', `<div style="display:flex;align-items:center;gap:20px"><span style="font-size:52px">▶</span><span style="display:flex;align-items:center">${onda()}</span><span class="mono" style="font-size:28px">0:14</span></div>`],
  ['a', '¡Buenos días, Laura! ☀️ Te entendí: corte y cepillado este sábado. Tengo 9:00 o 11:30, ¿cuál te sirve?'],
  ['c', 'La de las 9 😍'],
  ['a', 'Listo: sábado a las 9:00 a. m. con Dani. El viernes te escribo para recordártelo.'],
];
const chat = (n) => msgs.slice(0, n).map(([q, t]) => q === 'c'
  ? `<div style="align-self:flex-start;max-width:82%;background:${C.crema};color:${C.bg};font-size:46px;line-height:1.3;padding:30px 36px;border-radius:40px 40px 40px 8px">${t}</div>`
  : `<div style="align-self:flex-end;max-width:82%;background:${C.lima};color:${C.tinta};font-size:46px;line-height:1.3;padding:30px 36px;border-radius:40px 40px 8px 40px;font-weight:600">${t}<div class="mono" style="font-size:22px;margin-top:12px;opacity:.6">agente aizenbot</div></div>`).join('');
const escena = (n) => base(1080, 1920, `
<div class="mono lima" style="position:absolute;left:72px;top:300px;font-size:34px">6:10 a. m. · Salón de belleza</div>
<div style="position:absolute;left:60px;right:60px;top:400px;display:flex;flex-direction:column;gap:34px">${chat(n)}</div>
${marca()}`);
const reel = [
  base(1080, 1920, `
<div class="blob" style="width:720px;height:720px;background:${C.lima};left:-260px;top:-240px"></div>
<div style="position:absolute;left:72px;right:72px;top:640px;font-weight:900;font-size:150px;letter-spacing:-6px;line-height:.95">🎙️<br>Nota de voz.<br><span class="coral">6:10 a. m.</span></div>
<div style="position:absolute;left:72px;right:72px;top:1180px;font-size:56px;font-weight:700;color:${C.gris}">Nadie en tu negocio está despierto.</div>
${marca()}`),
  escena(1), escena(2), escena(3), escena(4),
  base(1080, 1920, `
<div class="blob" style="width:760px;height:760px;background:${C.coral};right:-280px;top:-280px"></div>
<div style="position:absolute;left:72px;right:72px;top:600px;font-weight:900;font-size:124px;line-height:1;letter-spacing:-5px">Ella habló.<br><span class="lima">Tu agente</span><br><span class="lima">agendó.</span></div>
<div class="mono" style="position:absolute;left:72px;top:1120px;font-size:36px;line-height:1.7">💬 wa.me/573126536667<br>🌐 agente.ia-app.com/r/aizenbot</div>
${marca()}`),
];

// ── Viernes 15-01: caso práctico gimnasio ─────────────────────────────────
const pasos = ['Pregunta su objetivo y qué horario le queda bien.', 'Agenda la clase de prueba en un cupo libre.', 'Le escribe la víspera para recordársela.'];
const caso = base(1080, 1350, `
<div class="blob" style="width:380px;height:380px;background:${C.lima};right:-120px;bottom:-120px"></div>
<div class="mono lima" style="position:absolute;left:72px;top:96px;font-size:28px">CASO PRÁCTICO · GIMNASIO</div>
<div style="position:absolute;left:72px;right:120px;top:150px;font-weight:900;font-size:82px;line-height:1;letter-spacing:-3px">“Quiero una clase de prueba.” <span class="coral">Y luego, silencio.</span></div>
<div style="position:absolute;left:72px;right:72px;top:450px;font-size:40px;line-height:1.3;color:${C.gris}">Te escriben con ganas un lunes, nadie les responde hasta el miércoles y ya se enfriaron.</div>
<div class="mono lima" style="position:absolute;left:72px;top:610px;font-size:26px">CON AIZENBOT, EN EL MISMO CHAT:</div>
<div style="position:absolute;left:72px;right:72px;top:665px;display:flex;flex-direction:column;gap:18px">
${pasos.map((p, i) => `<div style="display:flex;gap:28px;align-items:center;background:${C.bg2};border-radius:30px;padding:22px 34px"><span style="flex:none;width:72px;height:72px;border-radius:50%;background:${C.lima};color:${C.tinta};font-weight:900;font-size:40px;display:flex;align-items:center;justify-content:center">${i + 1}</span><span style="font-size:38px;line-height:1.25;font-weight:600">${p}</span></div>`).join('')}
</div>
<div style="position:absolute;left:72px;right:260px;top:1150px;font-size:40px;font-weight:800;line-height:1.2">Llega a la clase. <span class="lima">Tú solo lo recibes.</span></div>
${marca('wa.me/573126536667')}`);

(async () => {
  const b = await chromium.launch();
  const shot = async (html, file, w, h) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(html, { waitUntil: 'load' }); await p.screenshot({ path: file }); await p.close(); };
  for (let i = 0; i < carrusel.length; i++) await shot(carrusel[i], path.join(OUT, `lunes-carrusel-${i + 1}.png`), 1080, 1350);
  for (let i = 0; i < reel.length; i++) await shot(reel[i], path.join(FR, `reel-${i + 1}.png`), 1080, 1920);
  await shot(caso, path.join(OUT, 'viernes-caso-gimnasio.png'), 1080, 1350);
  await b.close();
})();
