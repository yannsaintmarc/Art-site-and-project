import apparition from "../assets/images/angels/apparition.jpg";
import enfouissement from "../assets/images/angels/enfouissement.jpg";
import scan031 from "../assets/images/angels/scan031.jpg";
import scan059 from "../assets/images/angels/scan059.jpg";
import veille from "../assets/images/angels/veille.jpg";

const images = [
  { id: "pythie-apparition", src: apparition, orientation: "portrait", legend: { fr: "Apparition", en: "Apparition" }, alt: { fr: "Figure dressée dans un paysage boisé.", en: "Standing figure in a wooded landscape." } },
  { id: "pythie-enfouissement-01", src: enfouissement, orientation: "landscape", legend: { fr: "enfouissement", en: "Covering" }, alt: { fr: "Paysage et matière végétale, photographie du projet Pythie.", en: "Landscape and vegetal matter, photograph from the Pythie project." } },
  { id: "pythie-scan031", src: scan031, orientation: "landscape", legend: { fr: "Fragment", en: "Fragment" }, alt: { fr: "Fragment photographique issu de la recherche Pythie.", en: "Photographic fragment from the Pythie research." } },
  { id: "pythie-scan059", src: scan059, orientation: "landscape", legend: { fr: "Seuil", en: "Threshold" }, alt: { fr: "Paysage photographique issu de la recherche Pythie.", en: "Landscape photograph from the Pythie research." } },
  { id: "pythie-veille", src: veille, orientation: "portrait", legend: { fr: "Veille", en: "Watch" }, alt: { fr: "Figure verticale dans un paysage naturel.", en: "Vertical figure in a natural landscape." } },
];

export const pythieContent = {
  fr: {
    title: "PYTHIE",
    kicker: "Projet en cours",
    intro: `PYTHIE est un dispositif informatique parodique qui permet à l'utilisateur de poser des questions et auxquelles le programme répond par des aphorismes ou par des plaisanteries.
La Pythie vient questionner notre rapport à la croyance et la manière dont les formes de divination perdurent, au travers de l'usage de systèmes informatisés, dans une métamorphose continuelle de la parole d'autorité.
Les images présentées ici sont des repères provisoires. Elles seront remplacées par les œuvres définitives et accompagnées de leurs informations de production.`,
    residence: `La page est pensée comme un espace de travail : une suite ouverte de photographies, de fragments et de textes. Elle pourra évoluer avec le projet, sans figer trop tôt son récit.`,
    sequence: images,
  },
  en: {
    title: "PYTHIE",
    kicker: "Work in progress",
    intro: `PYTHIE is a parodic computer-based system that allows users to ask questions, to which the program responds with aphorisms or jokes.
PYTHIE prompts us to examine our relationship with belief and the ways in which forms of divination persist—now through the use of computerized systems—in a constant metamorphosis of authoritative discourse.

The images shown here are temporary markers. They will be replaced by the final works and their production details.`,
    residence: `This page is conceived as a working space: an open sequence of photographs, fragments, and texts. It can evolve with the project without fixing its narrative too early.`,
    sequence: images,
  },
};
