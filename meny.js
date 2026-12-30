// Åpner og lukker hamburgermenyen på mobil
const knapp = document.querySelector(".meny-knapp");

function settMeny(apen) {
  knapp.setAttribute("aria-expanded", apen);
}

knapp.addEventListener("click", () => {
  settMeny(knapp.getAttribute("aria-expanded") !== "true");
});

// Lukk med Escape, ved trykk utenfor, eller når en lenke velges
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") settMeny(false);
});

document.addEventListener("click", (e) => {
  if (!e.target.closest("nav") || e.target.closest("#meny a")) settMeny(false);
});
