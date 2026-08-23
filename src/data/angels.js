import englouti from "../assets/images/angels/englouti.jpg";
import assemblee from "../assets/images/angels/assemblee.jpg";
import abri from "../assets/images/angels/abri.jpg";
import apparition from "../assets/images/angels/apparition.jpg";
import enfouissement from "../assets/images/angels/enfouissement.jpg";
import persistance from "../assets/images/angels/persistance.jpg";
import seuil from "../assets/images/angels/seuil.jpg";
import veille from "../assets/images/angels/veille.jpg";
import vestige from "../assets/images/angels/vestige.jpg";

export const angelsIntro = `
ANGELS est un projet de recherche artistique développé sur une
dizaine d’années. Il explore la persistance de figures mythologiques
dans des paysages contemporains marqués par la transformation,
l’effacement et la mémoire.

Les figures qui apparaissent ne relèvent ni de la narration ni de
l’illustration. Elles agissent comme des seuils, des vestiges ou des
apparitions, inscrites dans une temporalité longue.
`;


export const angelsSequence = [
  {
    id: 1,
    src: englouti,
    legend: null,
    orientation: "portrait",
    alt: "Figure angélique partiellement immergée dans l’eau, paysage sombre et silencieux."
  },
  {
    id: 2,
    src: assemblee,
    legend: "Assemblée",
    orientation: "portrait",
    alt: "Trois figures alignées dans le creux d’un tronc d’arbre, surgissant comme une apparition."
  },
  {
    id: 3,
    src: abri,
    legend: "Abri",
    orientation: "landscape",
    alt: "Fragment végétal protecteur évoquant un abri naturel dans le paysage."
  },
  {
    id: 4,
    src: enfouissement,
    legend: "Enfouissement",
    orientation: "landscape",
    alt: "Figure partiellement ensevelie sous des algues sur le rivage."
  },
  {
    id: 5,
    src: seuil,
    legend: "Seuil",
    orientation: "portrait",
    alt: "Trois figures sur un sol cimenté, dont la texture forme une abstraction."
  },
  {
    id: 6,
    src:  apparition,
    legend: "Apparition",
    orientation: "portrait",
    alt: "Figure dressée dans le paysage, semblant veiller silencieusement."
  },
  {
    id: 7,
    src: vestige,
    legend: "Vestige",
    orientation: "portrait",
    alt: "Trois figures disposées sur une grille de métal rouillé."
  },
  {
    id: 8,
    src: veille,
    legend: "Veille",
    orientation: "portrait",
    alt: "Figure dressée dans le paysage, semblant veiller silencieusement."
  },
  {
    id: 9,
    src: persistance,
    legend: "Persistance",
    orientation: "landscape",
    alt: "Figure angélique posée sur une branche, vestige d’une présence ancienne."
  }
];

export const angelsResidence = `
Le projet ANGELS se déploie particulièrement dans le cadre de
résidences artistiques, envisagées comme des temps de recherche,
d’immersion et de production légère.

La résidence est pensée comme un espace d’attention, permettant
une exploration sensible du territoire, sans attente de production
spectaculaire. Les formes de restitution restent sobres et ouvertes.
`;
