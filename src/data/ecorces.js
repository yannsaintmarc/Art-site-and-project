import apparition from "../assets/images/angels/apparition.jpg";

const images = [
  { id: "ecorces-apparition", src: apparition, orientation: "portrait", legend: { fr: "Apparition", en: "Apparition" }, alt: { fr: "Figure dressée dans un paysage boisé.", en: "Standing figure in a wooded landscape." } },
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