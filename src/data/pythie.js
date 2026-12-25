import pythie01 from "../assets/images/pyhie/pythie01.png";
import pythie02 from "../assets/images/pyhie/pythie02.png";
import pythie03 from "../assets/images/pyhie/pythie03.png";

const images = [
  { id: "pythie01", src: pythie01, orientation: "landscape", legend: { fr: "Pythie", en: "Pythie" }, alt: { fr: "interface divinatoire informatique minimale.", en: "Minimalistic computer-based divination interface." } },
  { id: "pythie02", src: pythie02, orientation: "landscape", legend: { fr: "Pythie", en: "Pythie" }, alt: { fr: "interface divinatoire informatique minimale.", en: "Minimalistic computer-based divination interface." } },
  { id: "pythie03", src: pythie03, orientation: "landscape", legend: { fr: "Pythie", en: "Pythie" }, alt: { fr: "interface divinatoire informatique minimale.", en: "Minimalistic computer-based divination interface." } },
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
