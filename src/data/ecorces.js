import apparition from "../assets/images/angels/apparition.jpg";

const images = [
  { id: "ecorces-apparition", src: apparition, orientation: "portrait", legend: { fr: "Apparition", en: "Apparition" }, alt: { fr: "Figure dressée dans un paysage boisé.", en: "Standing figure in a wooded landscape." } },
];

export const ecorceContent = {
  fr: {
    title: "ECORCES",
    kicker: "Projet en cours",
    intro: `texte`,
    residence: `La page est pensée comme un espace de travail : une suite ouverte de photographies, de fragments et de textes. Elle pourra évoluer avec le projet, sans figer trop tôt son récit.`,
    sequence: images,
  },
  en: {
    title: "BARKS",
    kicker: "Work in progress",
    intro: `The images shown here are temporary markers. They will be replaced by the final works and their production details.`,
    residence: `This page is conceived as a working space: an open sequence of photographs, fragments, and texts. It can evolve with the project without fixing its narrative too early.`,
    sequence: images,
  },
};