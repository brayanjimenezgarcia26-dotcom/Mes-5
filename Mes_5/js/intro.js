/* intro.js — portada: cielo, ramo de girasoles y mensaje (GSAP) */
const $ = id => document.getElementById(id);
const musica = $("musica");

// Ambiente desde el primer segundo
Efectos.estrellas($("estrellas"));
Efectos.luciernagas($("luces"));
Efectos.estela();

// El título se divide en letras para animarlas una por una
const titulo = document.querySelector("h1");
titulo.innerHTML = [...titulo.textContent].map(c => `<span class="letra">${c === " " ? "&nbsp;" : c}</span>`).join("");

// Primer toque: música + ramo + mensaje
$("empezar").onclick = e => {
  gsap.to("#empezar", { scale: 0, opacity: 0, duration: .4, onComplete: () => { $("empezar").hidden = true; } });
  musica.volume = 0.6;
  musica.play().catch(() => {});
  Efectos.explosion(e.clientX, e.clientY, 16);

  const ramo = Ramo.crear($("ramo"));
  ramo.eventCallback("onComplete", () => { $("leer").hidden = false; });
  if (Efectos.reducido) { gsap.set("#texto", { opacity: 1 }); $("leer").hidden = false; return; }

  // El mensaje aparece mientras el ramo se arma
  gsap.timeline({ delay: 1.2 })
    .to("#texto", { opacity: 1, y: 0, duration: 1.4, ease: "power3.out" })
    .from(".letra", { y: 30, opacity: 0, rotation: () => Efectos.rnd(-20, 20), duration: .8, stagger: .05, ease: "back.out(2)" }, "<.2")
    .from("#texto p", { opacity: 0, y: 16, duration: 1 }, "-=.3");
  setTimeout(() => Efectos.petalos($("petalos"), 24), 2200);
};

// Al irse a la carta, guarda el segundo de la canción
$("leer").addEventListener("click", () => Efectos.tiempo.guardar(musica));
addEventListener("pagehide", () => Efectos.tiempo.guardar(musica));