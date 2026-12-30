// Kontaktskjema
//
// Fyll inn de tre kodene fra emailjs.com for at skjemaet skal sende selv.
// Så lenge de er tomme, åpnes e-postprogrammet med meldingen ferdig utfylt.
// I EmailJS-malen heter feltene {{navn}}, {{telefon}} og {{melding}}.
const EMAILJS = {
  service_id: "",
  template_id: "",
  user_id: "",   // "Public Key"
};

const EPOST = "post@melbyetreogbetong.no";

const skjema = document.querySelector("#skjema");
const statusTekst = skjema.querySelector(".skjema-status");
const sendKnapp = skjema.querySelector("button");

// Faste biter som brukes i meldingene under knappen
const BLANDER = `<img src="bilder/blander.svg" alt="" width="64" height="64">`;
const TLF = `<a href="tel:+4795931652">959 31 652</a>`;
const EPOST_LENKE = `<a href="mailto:${EPOST}">${EPOST}</a>`;

const vindu = document.querySelector("#skjema-vindu");

// På mobil vises meldingen i et vindu øverst, ellers under knappen
function visMelding(html) {
  const erMobil = window.matchMedia("(max-width: 700px)").matches;

  if (erMobil && vindu.showModal) {
    statusTekst.textContent = "";
    vindu.querySelector(".vindu-tekst").innerHTML = html;
    if (!vindu.open) vindu.showModal();
  } else {
    statusTekst.innerHTML = html;
    statusTekst.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

skjema.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(skjema);
  const erKoblet = EMAILJS.service_id && EMAILJS.template_id && EMAILJS.user_id;

  if (!erKoblet) {
    const emne = `Henvendelse fra ${data.get("navn")}`;
    const tekst = `${data.get("melding")}\n\nNavn: ${data.get("navn")}\nTelefon: ${data.get("telefon")}`;
    location.href = `mailto:${EPOST}?subject=${encodeURIComponent(emne)}&body=${encodeURIComponent(tekst)}`;
    visMelding(`${BLANDER}<span>Meldingen åpnes i <span class="hel">e-postprogrammet</span> ditt. Trykk send der. Skjer det ingenting, ring ${TLF}.</span>`);
    return;
  }

  for (const [navn, verdi] of Object.entries(EMAILJS)) data.append(navn, verdi);
  sendKnapp.disabled = true;
  statusTekst.textContent = "Sender ...";

  try {
    const svar = await fetch("https://api.emailjs.com/api/v1.0/email/send-form", {
      method: "POST",
      body: data,
    });
    if (!svar.ok) throw new Error(await svar.text());
    skjema.reset();
    visMelding(`${BLANDER}<span>Takk! Meldingen er sendt.</span>`);
  } catch (feil) {
    console.error(feil);
    visMelding(`<span>Meldingen ble ikke sendt. Ring ${TLF} eller skriv til ${EPOST_LENKE}.</span>`);
  } finally {
    sendKnapp.disabled = false;
  }
});
