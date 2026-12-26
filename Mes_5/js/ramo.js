/* =====================================================
   ramo.js — ramo de girasoles con papel de envoltorio.
   Se dibuja en SVG y se anima con GSAP (línea de tiempo).
   Uso:  Ramo.crear(contenedor)  ->  devuelve la timeline
   ===================================================== */
const Ramo = (() => {
  const rnd = (a, b) => a + Math.random() * (b - a);
  const BASE = { x: 200, y: 458 };                       // donde se juntan los tallos
  // [x, y, radio] de cada girasol (el lienzo mide 400 x 520)
  const FLORES = [[200, 92, 52], [120, 142, 46], [280, 142, 46], [66, 212, 38], [334, 212, 38], [152, 206, 42], [248, 206, 42]];

  const DEFS = `<defs>
    <linearGradient id="gPetalo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe45c"/><stop offset="1" stop-color="#ffb000"/></linearGradient>
    <radialGradient id="gCentro"><stop offset="0" stop-color="#8a5a2b"/><stop offset="1" stop-color="#3f230e"/></radialGradient>
    <linearGradient id="gPapel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9fc0"/><stop offset="1" stop-color="#ff5c93"/></linearGradient>
    <pattern id="puntos" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.6" fill="#fff" opacity=".45"/><circle cx="17" cy="17" r="2.6" fill="#fff" opacity=".45"/></pattern>
    <filter id="sombra" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity=".3"/></filter>
  </defs>`;

  // ---------- piezas del dibujo ----------
  function girasol(cx, cy, r) {
    let petalos = "", semillas = "";
    for (let k = 0; k < 18; k++) petalos += `<ellipse cy="${-r * .72}" rx="${r * .17}" ry="${r * .4}" transform="rotate(${k * 20 + 10})" fill="#f2a100"/>`;
    for (let k = 0; k < 18; k++) petalos += `<ellipse cy="${-r * .74}" rx="${r * .17}" ry="${r * .4}" transform="rotate(${k * 20})" fill="url(#gPetalo)"/>`;
    for (let i = 1; i < 36; i++) {                       // semillas en espiral
      const a = i * 2.4, d = r * .38 * Math.sqrt(i / 36);
      semillas += `<circle cx="${Math.cos(a) * d}" cy="${Math.sin(a) * d}" r="${r * .03}" fill="#2a1508" opacity=".7"/>`;
    }
    return `<g transform="translate(${cx} ${cy})"><g class="giro">${petalos}<circle r="${r * .42}" fill="url(#gCentro)"/>${semillas}</g></g>`;
  }

  function tallo(cx, cy, r) {
    const mx = (BASE.x + cx) / 2 + rnd(-18, 18), my = (BASE.y + cy) / 2, ey = cy + r * .3;
    const t = .55, u = 1 - t;                            // punto del tallo donde nace la hoja
    const hx = u * u * BASE.x + 2 * u * t * mx + t * t * cx, hy = u * u * BASE.y + 2 * u * t * my + t * t * ey;
    const lado = cx < 200 ? -1 : 1;
    return {
      tallo: `<path class="tallo" d="M${BASE.x} ${BASE.y} Q${mx} ${my} ${cx} ${ey}" fill="none" stroke="#3f8f4f" stroke-width="5" stroke-linecap="round"/>`,
      hoja: `<g transform="translate(${hx} ${hy}) rotate(${lado * -35}) scale(${lado} 1)"><path class="hoja" d="M0 0 Q16 -14 38 0 Q16 14 0 0Z" fill="#4fae5f"/></g>`
    };
  }

  function gypsophila(n) {                               // florecitas blancas de relleno
    let s = "";
    for (let i = 0; i < n; i++) {
      const a = rnd(0, 6.28), d = rnd(60, 175);
      const x = 200 + Math.cos(a) * d * 1.05, y = 160 + Math.sin(a) * d * .55;
      if (y < 250) s += `<circle cx="${x}" cy="${y}" r="${rnd(2.4, 4.2)}" fill="#fff" opacity=".9"/>`;
    }
    return s;
  }

  const PAPEL_ATRAS = `<g class="papel-atras" filter="url(#sombra)"><path d="M70 255 L330 255 L232 478 Q200 494 168 478Z" fill="#f6dcc8"/><path d="M70 255 L200 270 L168 478Z" fill="#fff" opacity=".25"/></g>`;
  const CONO = "M62 300 Q200 262 338 300 L232 484 Q200 500 168 484Z";
  const PAPEL_FRENTE = `<g class="papel-frente"><path d="${CONO}" fill="url(#gPapel)"/><path d="${CONO}" fill="url(#puntos)"/><path d="M62 300 Q130 284 200 290 L172 486 L168 484Z" fill="#fff" opacity=".16"/><path d="M338 300 Q270 284 200 290 L228 486 L232 484Z" fill="#000" opacity=".1"/></g>`;
  const LAZO = `<g class="lazo"><path class="banda" d="M111 382 Q200 404 289 382 L283 400 Q200 422 117 400Z" fill="#c2335f"/>
    <g class="nudo"><path d="M200 392 C160 354 126 384 158 404 C174 412 194 402 200 392Z" fill="#e0457a"/><path d="M200 392 C240 354 274 384 242 404 C226 412 206 402 200 392Z" fill="#e0457a"/>
    <path d="M198 396 L176 446 L192 438 L200 452Z" fill="#c2335f"/><path d="M202 396 L224 446 L208 438 L200 452Z" fill="#c2335f"/><circle cx="200" cy="394" r="10" fill="#c2335f"/></g></g>`;

  // ---------- dibujar ----------
  function crear(cont) {
    const partes = FLORES.map(([x, y, r]) => tallo(x, y, r));
    cont.innerHTML = `<svg viewBox="0 0 400 520" role="img" aria-label="Ramo de girasoles"><title>Ramo de girasoles</title>${DEFS}
      <g class="ramo-g">${PAPEL_ATRAS}<g>${partes.map(p => p.tallo).join("")}</g><g>${partes.map(p => p.hoja).join("")}</g>
      <g class="gyp">${gypsophila(34)}</g>${FLORES.map(([x, y, r]) => girasol(x, y, r)).join("")}${PAPEL_FRENTE}${LAZO}</g></svg>`;
    return animar(cont);
  }

  // ---------- animación (GSAP) ----------
  function animar(cont) {
    const q = s => cont.querySelectorAll(s), U = s => cont.querySelector(s);
    const tallos = q(".tallo");
    tallos.forEach(t => { const L = t.getTotalLength(); t.style.strokeDasharray = L; t.style.strokeDashoffset = L; });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(U(".papel-atras"), { y: 90, opacity: 0, scale: .85, transformOrigin: "50% 100%", duration: 1, ease: "back.out(1.5)" })
      .to(tallos, { strokeDashoffset: 0, duration: .9, stagger: .1 }, "-=.3")
      .from(q(".hoja"), { scale: 0, transformOrigin: "0% 50%", duration: .6, stagger: .05, ease: "back.out(2)" }, "-=.6")
      .addLabel("flores", "-=.1")
      .from(q(".giro"), { scale: 0, rotation: -140, transformOrigin: "50% 50%", duration: 1.5, stagger: .22, ease: "elastic.out(1,.5)" }, "flores")
      .from(q(".gyp circle"), { scale: 0, transformOrigin: "50% 50%", duration: .5, stagger: .03, ease: "back.out(3)" }, "flores+=.8")
      .from(U(".papel-frente"), { y: 70, opacity: 0, duration: .9, ease: "power2.out" }, "flores+=1.2")
      .from(U(".banda"), { scaleX: 0, transformOrigin: "50% 50%", duration: .6 }, ">-.3")
      .from(U(".nudo"), { scale: 0, transformOrigin: "50% 50%", duration: .8, ease: "back.out(3)" }, ">-.2");

    // un destello de confeti cuando se abre cada girasol
    q(".giro").forEach((g, i) => tl.call(() => {
      const b = g.getBoundingClientRect();
      Efectos.explosion(b.left + b.width / 2, b.top + b.height / 2, 5, ["🌼", "✨"]);
    }, null, `flores+=${i * .22 + .4}`));

    tl.call(() => { reposo(); Efectos.lluvia(3200); });

    // movimiento suave cuando el ramo ya está armado
    function reposo() {
      if (Efectos.reducido) return;
      gsap.to(U(".ramo-g"), { rotation: 1.8, transformOrigin: "50% 100%", duration: 3.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
      q(".giro").forEach(g => gsap.to(g, { rotation: "+=7", duration: rnd(2, 3.4), yoyo: true, repeat: -1, ease: "sine.inOut" }));
      gsap.to(q(".gyp circle"), { opacity: .45, duration: 1.2, stagger: .1, yoyo: true, repeat: -1 });
    }
    if (Efectos.reducido) tl.progress(1);
    return tl;
  }

  return { crear };
})();