import ecorces from "../assets/images/ecorces/Ecorces.jpg";
import ecorces2 from "../assets/images/ecorces/Ecorces2.jpg";
import Goldenrelics from "../assets/images/ecorces/GoldenRelics.jpg";
import sansTitre from "../assets/images/ecorces/IMG_5433.jpg";
import sansTitre2 from "../assets/images/ecorces/IMG_5446.jpg";
import sansTitre3 from "../assets/images/ecorces/IMG_5482.jpg";
import sansTitre4 from "../assets/images/ecorces/IMG_5493.jpg";
import sansTitre5 from "../assets/images/ecorces/IMG_5499.jpg";
import sansTitre6 from "../assets/images/ecorces/IMG_5518.jpg";

const images = [
  { id: "ecorces", src: ecorces, orientation: "landscape", legend: { fr: "Ecorces", en: "Barks" }, alt: { fr: "Dessins au crayon et papiers dorés collés. 2026", en: "Pencil drawings and golden papers stuck together.2026" } },
  { id: "ecorces2", src: ecorces2, orientation: "landscape", legend: { fr: "Ecorces2", en: "Barks2" }, alt: { fr: "Dessins au crayon et papiers dorés collés.2026", en: "Pencil drawings and golden papers stuck together.2026 " } },
  { id: "GoldenRelics", src: Goldenrelics, orientation: "landscape", legend: { fr: "reliques dorées", en: "Golden Relics" }, alt: { fr: "Dessins à la craie et graphite. 2026", en: "Chalk and graphite drawings. 2026" } },
  { id: "sans titre", src: sansTitre, orientation: "portrait", legend: { fr: "sans titre", en: "Untitled" }, alt: { fr: "photographie numérique. 2026", en: "Pencil drawings and golden papers stuck together. 2026" } },
  { id: "sans titre 2", src: sansTitre2, orientation: "portrait", legend: { fr: "sans titre 2", en: "Untitled 2" }, alt: { fr: "photographie numérique. 2026", en: "Digital photography. 2026" } },
  { id: "sans titre 3", src: sansTitre3, orientation: "portrait", legend: { fr: "sans titre 3", en: "Untitled 3" }, alt: { fr: "photographie numérique. 2026", en: "Digital photography. 2026" } },
  { id: "sans titre 4", src: sansTitre4, orientation: "portrait", legend: { fr: "sans titre 4", en: "Untitled 4" }, alt: { fr: "photographie numérique. 2026", en: "Digital photography. 2026" } },
  { id: "sans titre 5", src: sansTitre5, orientation: "portrait", legend: { fr: "sans titre 5", en: "Untitled 5" }, alt: { fr: "photographie numérique. 2026", en: "Digital photography. 2026" } },
  { id: "sans titre 6", src: sansTitre6, orientation: "portrait", legend: { fr: "sans titre 6", en: "Untitled 6" }, alt: { fr: "photographie numérique. 2026", en: "Digital photography. 2026" } },
];

export const ecorcesContent = {
  fr: {
    title: "ECORCES",
    kicker: "Projet en cours",
    intro: `Les objets du réel prennent parfois, au détour d’un sentier, par la magie d’un rai de lumière, ou encore par leur présence incongrue dans le paysage des atours mystérieux. Peu importe leur forme initiale, celle ci s’efface derrière leur toute nouvelle incarnation, et transcendent leur condition modeste.

Par le biais du geste de détournement, du déplacement et du recouvrement, ces objets choisis au hasard, deviennent autant de nouvelle idoles, encore inconnues, qui attendent les rites qui les feront exister.

L’image photographique se fait témoin et complice de leur re-naissance`,
    residence: `La page est pensée comme un espace de travail : une suite ouverte de photographies, de fragments et de textes. Elle pourra évoluer avec le projet, sans figer trop tôt son récit.`,
    sequence: images,
  },
  en: {
    title: "BARKS",
    kicker: "Work in progress",
    intro: `At times, objects from the real world—encountered along a path, illuminated by a stray beam of light, or appearing incongruously within a landscape—take on a mysterious aura. Whatever their original form, it fades away, eclipsed by a brand-new incarnation that transcends their humble origins.

Through the acts of appropriation, displacement, and layering, these objects—chosen at random—are transformed into new, as-yet-unknown idols, awaiting the very rituals that will bring them into existence.

The photographic image serves as both witness and accomplice to their rebirth.`,
    residence: `This page is conceived as a working space: an open sequence of photographs, fragments, and texts. It can evolve with the project without fixing its narrative too early.`,
    sequence: images,
  },
};