const diagrams = [
  {
    "label": "Architecture fonctionnelle",
    "file": "architecture-fonctionnelle.png"
  },
  {
    "label": "Cartographie des fonctionnalités et sous-packages",
    "file": "cartographie-fonctionnalites.png"
  },
  {
    "label": "Activité de déclaration d’une rupture",
    "file": "da-2-du-s-s-1.png"
  },
  {
    "label": "Activité de planification des visites",
    "file": "da-3-du-s-s-3.png"
  },
  {
    "label": "Activité de rédaction et validation du CRV",
    "file": "da-4-redaction-validation-crv.png"
  },
  {
    "label": "Cycle de dépôt et suivi du CRA",
    "file": "da-5-cycle-depot-suivi-cra.png"
  },
  {
    "label": "Cas d’utilisation du pilotage et des comptes",
    "file": "dcu-1-1-comptes-promotions-pilotage.png"
  },
  {
    "label": "Cas d’utilisation des projets, affectations et ruptures",
    "file": "dcu-1-2-projetspro-affectations-ruptures-2.png"
  },
  {
    "label": "Cas d’utilisation du CRA et du forum",
    "file": "dcu-2-cra-forum-structure-2.png"
  },
  {
    "label": "Cas d’utilisation de la planification des visites",
    "file": "dcu-3-1-parametrage-planification-visites-2.png"
  },
  {
    "label": "Cas d’utilisation de la rédaction et co-validation du CRV",
    "file": "dcu-3-2-redaction-validation-crv-2.png"
  },
  {
    "label": "Cas d’utilisation général",
    "file": "dcu-general-final-avec-connexion.png"
  },
  {
    "label": "États du projet professionnel de l’étudiant",
    "file": "diagramme-etat-transition-du-projet-pro-de-l-etudaint.png"
  },
  {
    "label": "Activité de visite du tuteur en entreprise",
    "file": "diagramme-d-activite-concernant-la-visite-du-tuteur-en-entreprise.jpeg"
  },
  {
    "label": "Activité de mise en place d’un dossier étudiant existant",
    "file": "diagramme-d-activite-de-la-mise-en-place-d-un-dossier-d-etudiant-existant.jpeg"
  },
  {
    "label": "Activité du sous-système 1, copie",
    "file": "diagramme-d-activite-du-s-s-1-copie.png"
  },
  {
    "label": "Activité du sous-système 1",
    "file": "diagramme-d-activite-du-s-s-1.png"
  },
  {
    "label": "Séquence du suivi et de la validation dans l’existant",
    "file": "diagramme-de-sequence-concernant-le-suivi-et-la-validation-de-crv-sur-myforma-sup-existant.png"
  },
  {
    "label": "Séquence de la visite et du CRV partagé",
    "file": "diagramme-de-sequence-sur-la-visite-et-la-validation-du-crv-partage.jpeg"
  },
  {
    "label": "Contexte dynamique",
    "file": "diagramme-contexte-dynamique-2-1-4.png"
  }
];
const selector = document.querySelector("#diagram");
const image = document.querySelector("#diagram-image");
const zoom = document.querySelector("#zoom");
const caption = document.querySelector("#caption");
for (let i = 0; i < diagrams.length; i++) {
  const option = document.createElement("option");
  option.value = String(i);
  option.textContent = diagrams[i].label;
  selector.append(option);
}
function showDiagram() {
  const item = diagrams[Number(selector.value)];
  const url = "./diagrammes/" + item.file;
  image.src = url;
  image.alt = item.label;
  zoom.href = url;
  caption.textContent = item.label + " · cliquer sur l’image pour l’agrandir";
}
selector.addEventListener("change", showDiagram);
document.querySelector("#previous-diagram").addEventListener("click", () => {
  selector.value = String((Number(selector.value) + diagrams.length - 1) % diagrams.length);
  showDiagram();
});
document.querySelector("#next-diagram").addEventListener("click", () => {
  selector.value = String((Number(selector.value) + 1) % diagrams.length);
  showDiagram();
});
showDiagram();

let step = 0;
const date = document.querySelector("#visit-date");
const report = document.querySelector("#report");
const next = document.querySelector("#next");
const back = document.querySelector("#back");
const labels = ["Planifier une visite", "Rédiger le compte rendu", "Co-valider le compte rendu", "Parcours terminé"];
const buttons = ["Planifier la visite", "Préparer la validation", "Valider le compte rendu", "Recommencer"];
date.value = new Date().toISOString().slice(0, 10);
report.value = "Visite de suivi effectuée. Les objectifs de la période ont été abordés.";
function showStep() {
  for (const [i, id] of ["step-one", "step-two", "step-three", "step-done"].entries()) {
    document.getElementById(id).hidden = i !== step;
  }
  document.querySelector("#step-label").textContent = "Étape " + Math.min(step + 1, 3) + " sur 3 · " + labels[step];
  next.textContent = buttons[step];
  back.hidden = step === 0 || step === 3;
  if (step === 2) document.querySelector("#summary").textContent = date.value + " · " + report.value;
}
next.addEventListener("click", () => {
  if (step === 0 && !date.reportValidity()) return;
  if (step === 1 && !report.reportValidity()) return;
  step = step === 3 ? 0 : step + 1;
  showStep();
});
back.addEventListener("click", () => { if (step > 0) step--; showStep(); });
showStep();
