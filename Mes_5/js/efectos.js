/* =====================================================
   efectos.js — motor de efectos compartido por las dos páginas.
   Cada función crea elementos dentro de una "capa" (div) de la página.
   Los estilos de cada efecto están en css/style.css.
   ===================================================== */
const Efectos = (() => {
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const COLORES = ["#ff8fb8", "#ff5c93", "#ffc2d6", "#ffd9e6", "#c88bff"];

  // Crea <span class="..."> dentro de un contenedor y le pone variables CSS
  function crear(clase, capa, vars = {}, texto = "") {
    const e = document.createElement("span");
    e.className = clase;
    if (texto) e.textContent = texto;
    for (const k in vars) e.style.setProperty("--" + k, vars[k]);
    capa.appendChild(e);
    return e;
  }

  function estrellas(capa, n = 70) {
    for (let i = 0; i < n; i++) {
      crear("estrella", capa, {
        x: rnd(0, 100) + "%", y: rnd(0, 70) + "%", s: rnd(1, 3) + "px",
        t: rnd(2, 5) + "s", d: rnd(-5, 0) + "s"
      });
    }
  }

  function petalos(capa, n = 26) {
    if (reducido) return;
    for (let i = 0; i < n; i++) {
      crear("petalo", capa, {
        x: rnd(0, 100) + "vw", s: rnd(10, 22) + "px", t: rnd(9, 17) + "s", d: rnd(-17, 0) + "s",
        v: rnd(40, 140) + "px", c: COLORES[i % COLORES.length]
      });
    }
  }

  function corazones(capa, n = 22, formas = ["♥", "💗", "💖", "♥"]) {
    if (reducido) return;
    for (let i = 0; i < n; i++) {
      crear("corazonito", capa, {
        x: rnd(0, 96) + "%", s: rnd(14, 34) + "px", t: rnd(7, 15) + "s", d: rnd(-15, 0) + "s",
        v: rnd(-60, 60) + "px"
      }, formas[i % formas.length]);
    }
  }

  function luciernagas(capa, n = 22) {
    if (reducido) return;
    for (let i = 0; i < n; i++) {
      crear("luz", capa, {
        x: rnd(2, 98) + "%", y: rnd(25, 90) + "%", t: rnd(5, 11) + "s", d: rnd(-8, 0) + "s",
        v: rnd(-80, 80) + "px"
      });
    }
  }

  // Explosión de emojis desde un punto (al tocar algo)
  const formasCache = {};
  function explosion(x, y, n = 10, formas = ["💗", "🌸", "✨"]) {
    if (reducido) return;
    if (window.confetti) {
      const shapes = formas.map(t => formasCache[t] || (formasCache[t] = confetti.shapeFromText({ text: t, scalar: 2 })));
      confetti({ particleCount: n * 2, spread: 75, startVelocity: 28, gravity: .8, scalar: 2, ticks: 130, shapes,
                 origin: { x: x / innerWidth, y: y / innerHeight } });
      return;
    }
    for (let i = 0; i < n; i++) {
      const s = crear("estela", document.body, {}, formas[i % formas.length]);
      s.style.left = x + "px"; s.style.top = y + "px"; s.style.fontSize = rnd(16, 32) + "px";
      const a = rnd(0, 6.28), d = rnd(40, 120);
      s.animate([
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 40}px) scale(.4) rotate(120deg)`, opacity: 0 }
      ], { duration: 1000, easing: "ease-out" }).onfinish = () => s.remove();
    }
  }

  // Lluvia de confeti amarillo y rosa desde los dos lados
  function lluvia(ms = 3000) {
    if (reducido || !window.confetti) return;
    const fin = Date.now() + ms, colores = ["#ffd23f", "#ffb000", "#ff8fb8", "#ff5c93", "#ffffff"];
    (function paso() {
      confetti({ particleCount: 3, angle: 60, spread: 60, origin: { x: 0, y: .75 }, colors: colores });
      confetti({ particleCount: 3, angle: 120, spread: 60, origin: { x: 1, y: .75 }, colors: colores });
      if (Date.now() < fin) requestAnimationFrame(paso);
    })();
  }

  // Estela de destellos que sigue el dedo o el mouse
  function estela() {
    if (reducido) return;
    let ultimo = 0;
    addEventListener("pointermove", e => {
      const ahora = performance.now();
      if (ahora - ultimo < 70) return;
      ultimo = ahora;
      const s = crear("estela", document.body, {}, ["✦", "♥", "✧"][Math.floor(rnd(0, 3))]);
      s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
      s.animate([
        { transform: "translate(0,0) scale(1)", opacity: .9 },
        { transform: `translate(${rnd(-20, 20)}px,${rnd(20, 50)}px) scale(.3)`, opacity: 0 }
      ], { duration: 900, easing: "ease-out" }).onfinish = () => s.remove();
    });
  }

  // Música: guardar y recuperar el segundo por el que va la canción
  const tiempo = {
    guardar(audio) { try { sessionStorage.setItem("t", audio.currentTime); } catch (e) {} },
    leer() { try { return parseFloat(sessionStorage.getItem("t")) || 0; } catch (e) { return 0; } }
  };

  return { reducido, rnd, crear, estrellas, petalos, corazones, luciernagas, explosion, lluvia, estela, tiempo };
})();