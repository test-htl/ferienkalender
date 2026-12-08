// Ferienkalender: lädt ferien.json und zeigt alle Einträge als Liste.

const BUNDESLAENDER = [
  "Burgenland",
  "Kärnten",
  "Niederösterreich",
  "Oberösterreich",
  "Salzburg",
  "Steiermark",
  "Tirol",
  "Vorarlberg",
  "Wien",
];

const liste = document.querySelector("#liste");
const auswahl = document.querySelector("#bundesland");

let termine = [];

// "2027-02-01" -> "01.02.2027"
function formatiereDatum(isoDatum) {
  const [jahr, monat, tag] = isoDatum.split("-");
  return `${tag}.${monat}.${jahr}`;
}

function zeitraum(termin) {
  if (!termin.ende || termin.ende === termin.start) {
    return formatiereDatum(termin.start);
  }
  return `${formatiereDatum(termin.start)} – ${formatiereDatum(termin.ende)}`;
}

// Vergleich ohne Groß-/Kleinschreibung: "SEMESTER" findet auch "Semesterferien".
// Ein leerer Suchbegriff passt zu jedem Termin.
function passtZurSuche(termin, suchbegriff) {
  const name = termin.name.toLocaleLowerCase("de");
  const begriff = suchbegriff.trim().toLocaleLowerCase("de");
  return name.includes(begriff);
}

function giltFuer(termin, bundesland) {
  if (bundesland === "") return true;
  return termin.bundeslaender.includes("alle") || termin.bundeslaender.includes(bundesland);
}

function zeigeListe() {
  const bundesland = auswahl.value;
  liste.innerHTML = "";

  for (const termin of termine) {
    if (!giltFuer(termin, bundesland)) continue;

    const eintrag = document.createElement("li");
    eintrag.innerHTML = `<span class="name">${termin.name}</span>
      <span class="datum">${zeitraum(termin)}</span>`;
    liste.appendChild(eintrag);
  }
}

function fuelleAuswahl() {
  for (const land of BUNDESLAENDER) {
    const option = document.createElement("option");
    option.value = land;
    option.textContent = land;
    auswahl.appendChild(option);
  }
}

async function start() {
  fuelleAuswahl();
  const antwort = await fetch("ferien.json");
  termine = await antwort.json();
  zeigeListe();
}

auswahl.addEventListener("change", zeigeListe);
start();
