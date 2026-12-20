import englouti from "../assets/images/angels/englouti.jpg";
import assemblee from "../assets/images/angels/assemblee.jpg";
import abri from "../assets/images/angels/abri.jpg";
import apparition from "../assets/images/angels/apparition.jpg";
import enfouissement from "../assets/images/angels/enfouissement.jpg";
import persistance from "../assets/images/angels/persistance.jpg";
import seuil from "../assets/images/angels/seuil.jpg";
import veille from "../assets/images/angels/veille.jpg";
import vestige from "../assets/images/angels/vestige.jpg";

const sequence = [
  {
    id: "angels-englouti-01",
    series: null,
    isCover: true,
    src: englouti,
    legend: null,
    orientation: "portrait",
    alt: {
      fr: "Figure angélique partiellement immergée dans l’eau, paysage sombre et silencieux.",
      en: "Angel-like figure partially submerged in water, in a dark and silent landscape.",
    },
  },
  {
    id: "angels-assemblee-01",
    series: "assemblee",
    isCover: true,
    src: assemblee,
    legend: { fr: "Assemblée", en: "Assembly" },
    orientation: "portrait",
    alt: {
      fr: "Trois figures alignées dans le creux d’un tronc d’arbre, surgissant comme une apparition.",
      en: "Three figures aligned in the hollow of a tree trunk, emerging like an apparition.",
    },
  },
  {
    id: "angels-abri-01",
    series: "abri",
    isCover: true,
    src: abri,
    legend: { fr: "Abri", en: "Shelter" },
    orientation: "landscape",
    alt: {
      fr: "Fragment végétal protecteur évoquant un abri naturel dans le paysage.",
      en: "A protective vegetal fragment evoking a natural shelter in the landscape.",
    },
  },
  {
    id: "angels-enfouissement-01",
    series: "enfouissement",
    isCover: true,
    src: enfouissement,
    legend: { fr: "Enfouissement", en: "Burial" },
    orientation: "landscape",
    alt: {
      fr: "Figure partiellement ensevelie sous des algues sur le rivage.",
      en: "Figure partially buried beneath seaweed on the shore.",
    },
  },
  {
    id: "angels-seuil-01",
    series: "seuil",
    isCover: true,
    src: seuil,
    legend: { fr: "Seuil", en: "Threshold" },
    orientation: "portrait",
    alt: {
      fr: "Trois figures sur un sol cimenté, dont la texture forme une abstraction.",
      en: "Three figures on a concrete ground whose texture forms an abstraction.",
    },
  },
  {
    id: "angels-apparition-01",
    series: "apparition",
    isCover: true,
    src:  apparition,
    legend: { fr: "Apparition", en: "Apparition" },
    orientation: "portrait",
    alt: {
      fr: "Figure dressée dans le paysage, semblant veiller silencieusement.",
      en: "A standing figure in the landscape, seemingly keeping silent watch.",
    },
  },
  {
    id: "angels-vestige-01",
    series: "vestige",
    isCover: true,
    src: vestige,
    legend: { fr: "Vestige", en: "Vestige" },
    orientation: "portrait",
    alt: {
      fr: "Trois figures disposées sur une grille de métal rouillé.",
      en: "Three figures arranged on a rusted metal grid.",
    },
  },
  {
    id: "angels-veille-01",
    series: "veille",
    isCover: true,
    src: veille,
    legend: { fr: "Veille", en: "Watch" },
    orientation: "portrait",
    alt: {
      fr: "Figure dressée dans le paysage, semblant veiller silencieusement.",
      en: "A standing figure in the landscape, seemingly keeping silent watch.",
    },
  },
  {
    id: "angels-persistance-01",
    series: "persistance",
    isCover: true,
    src: persistance,
    legend: { fr: "Persistance", en: "Persistence" },
    orientation: "landscape",
    alt: {
      fr: "Figure angélique posée sur une branche, vestige d’une présence ancienne.",
      en: "Angel-like figure resting on a branch, a vestige of an ancient presence.",
    },
  }
];

export const angelsContent = {
  fr: {
    quote: "«Au-delà du paysage physique, esthétique, il y a le paysage mental, qui est en étroit rapport avec le premier ( en fait, les deux s'interpénètrent )».",
    quoteAuthor: " Kenneth White, Le chemin des crêtes, avec Stevenson dans les Cévennes.",
    title: "ANGELS",
    intro: `ANGELS est un projet de recherche artistique développé sur une dizaine d’années. Il explore la persistance de figures mythologiques dans des paysages contemporains marqués par la transformation, l’effacement et la mémoire.

Les figures qui apparaissent ne relèvent ni de la narration ni de l’illustration. Elles agissent comme des seuils, des vestiges ou des apparitions, inscrites dans une temporalité longue.`,
    residence: `Le projet ANGELS se déploie particulièrement dans le cadre de résidences artistiques, envisagées comme des temps de recherche, d’immersion et de production légère.

La résidence est pensée comme un espace d’attention, permettant une exploration sensible du territoire, sans attente de production spectaculaire. Les formes de restitution restent sobres et ouvertes.`,
    sequence,
  },
  en: {
    quote: "Beyond the physical, aesthetic landscape, there lies the mental landscape, which is closely linked to the former (in fact, the two interpenetrate).",
    quoteAuthor: "Kenneth White, The High Line: With Stevenson in the Cévennes",
    title: "ANGELS",
    intro: `ANGELS is a long-term artistic research project developed over more than a decade. It explores the persistence of mythological figures within contemporary landscapes shaped by transformation, erasure, and memory.

The figures that appear do not belong to narration or illustration. They act as thresholds, vestiges, or apparitions, embedded in extended temporalities.`,
    residence: `ANGELS unfolds particularly within the context of artistic residencies, conceived as moments of research, immersion, and light production.

The residency is understood as a space of attention, allowing a sensitive exploration of a territory, without expectations of spectacular outcomes. Forms of presentation remain sober and open.`,
    sequence,
  },
};
