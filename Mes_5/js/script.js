/* script.js — página de la carta */
const $ = id => document.getElementById(id);
const musica = $("musica");

// ----- Ambiente: cielo, pétalos, corazones (detrás y delante) y luciérnagas -----
Efectos.estrellas($("estrellas"));
Efectos.luciernagas($("luces"), 14);
Efectos.corazones($("corazonesAtras"), 18);
Efectos.petalos($("petalos"), 22);
Efectos.corazones($("corazonesFrente"), 10);
Efectos.estela();

// Entrada fluida con GSAP + lluvia de confeti
if (!Efectos.reducido) {
  gsap.from(".sub", { y: 20, opacity: 0, duration: 1, delay: 1.5 });
  gsap.from(".carta-btn", { y: 90, rotation: -12, opacity: 0, scale: .85, duration: 1.6, delay: 1.8, ease: "back.out(1.4)" });
  gsap.from(".nota, .amor", { y: 24, opacity: 0, duration: 1, delay: 2.8, stagger: .2 });
  setTimeout(() => Efectos.lluvia(3500), 1200);
}

// Tocar el fondo suelta pétalos y corazones
document.addEventListener("click", e => {
  if (e.target.closest("button, a, .zoom")) return;
  Efectos.explosion(e.clientX, e.clientY, 8, ["🌸", "💗", "✨"]);
});

// ----- Música: sigue desde donde iba en la portada -----
const t = Efectos.tiempo.leer();
musica.volume = 0.6;
if (t) {
  if (musica.readyState > 0) musica.currentTime = t;
  else musica.addEventListener("loadedmetadata", () => { musica.currentTime = t; }, { once: true });
}
musica.play().catch(() => {          // si el navegador la bloquea, pedimos un toque
  $("musicaBtn").classList.add("off");
  $("aviso").hidden = false;
});
$("musicaBtn").onclick = () => {
  $("aviso").hidden = true;
  if (musica.paused) { musica.play(); $("musicaBtn").classList.remove("off"); }
  else { musica.pause(); $("musicaBtn").classList.add("off"); }
};

// ----- Carta ampliada -----
$("abrirCarta").onclick = () => { $("zoom").hidden = false; };
$("cerrar").onclick = () => { $("zoom").hidden = true; };
document.onkeydown = e => { if (e.key === "Escape") $("zoom").hidden = true; };
$("foto").onerror = () => {
  $("abrirCarta").replaceWith(Object.assign(document.createElement("p"),
    { textContent: "Falta el archivo Cartamano.jpeg en assets/img." }));
};

// ----- Corazón "Te amo" -----
const frases = ["Yo más.", "Cada día un poco más.", "Gracias por estos cinco meses.", "Eres lo más bonito que me pasó.", "Sigue, no me canso."];
let total = 0;
$("corazon").onclick = e => {
  total++;
  $("total").textContent = total;
  $("msgamor").textContent = frases[total % frases.length];
  const r = e.currentTarget.getBoundingClientRect();
  Efectos.explosion(r.left + r.width / 2, r.top + 10, 14);
};