// Prikker under bildene på mobil, som viser hvilket bilde du er på
document.querySelectorAll(".karusell").forEach((karusell) => {
  const bilder = [...karusell.children];
  const prikker = document.createElement("div");
  prikker.className = "prikker";
  prikker.setAttribute("aria-hidden", "true");
  bilder.forEach(() => prikker.append(document.createElement("span")));
  karusell.after(prikker);

  function oppdater() {
    const midten = karusell.getBoundingClientRect().left + karusell.clientWidth / 2;
    const avstand = bilder.map((b) => {
      const r = b.getBoundingClientRect();
      return Math.abs(r.left + r.width / 2 - midten);
    });
    const aktiv = avstand.indexOf(Math.min(...avstand));
    [...prikker.children].forEach((p, i) => p.classList.toggle("aktiv", i === aktiv));
  }

  karusell.addEventListener("scroll", oppdater, { passive: true });
  window.addEventListener("resize", oppdater);
  oppdater();
});
