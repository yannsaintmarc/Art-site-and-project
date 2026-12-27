import window from "../assets/images/ruines/fenêtre.jpg";
import metal from "../assets/images/ruines/metal.jpg";
import socle from "../assets/images/ruines/socle.jpg";

const images = [
  {
    id: "ruines-fenêtre-01",
    series: null,
    isCover: true,
    src: window,
    legend: null,
    orientation: "portrait",
    alt: {
      fr: "Figure angélique dans l'encoignure d'une fenêtre",
      en: "Angelic figure in the corner of a window",
    },
  },
  {
    id: "ruines-métal-01",
    series: null,
    isCover: false,
    src: metal,
    legend: null,
    orientation: "portrait",
    alt: {
      fr: "tuyaux de métal rouillé dans un paysage de ruines",
      en: "Rusted metal pipes in a ruined landscape",
    },
  },
  {
    id: "ruines-socle-01",
    series: null,
    isCover: false,
    src: socle,
    legend: null,
    orientation: "portrait",
    alt: {
      fr: "socle de pierre dans un paysage de ruines",
      en: "Stone pedestal in a ruined landscape",
    },
  },
];

export const ruinsContent = {
  fr: {
    title: "RUINES",
    intro: `Perdues dans nos paysages, parfois cachées au regards, des ruines attendent.
Un sentier serpentant dans les herbes, un détour de chemin, voici la ruine, insolente, prête à vous défier.
Loin des monuments, admirés, la ruine est celle de nos mains qui s 'agitent, celle de nos machines poussiéreuses et des artefacts silencieux.
L'appareil est là, enregistrant les images de temps révolus, de bruits depuis longtemps tus.
La ruine est tout ce qui a été, et persiste à être. Et dans tout cela, un angelot vient faire un détour.`,
    residence: `Ruines est une suite logique de "Angels" et en prolonge la problématique en venant questionner ce qui reste d'un lieu lorsque sa fonction première a disparu. `,
    sequence: images,
  },
  en: {
    title: "RUINS",
    intro: `Lost in our landscapes, sometimes hidden from view, ruins await. A winding path through the grass, a detour from the road, here is the ruin, insolent, ready to challenge you.
Far from admired monuments, the ruin is that of our hands that stir, that of our dusty machines and silent artifacts.
The device is there, recording images of bygone times, of long-silenced noises.The ruin is all that has been, and persists to be. And in all this, a cherub comes to make a detour.`,
    residence: `Ruins is a logical continuation of "Angels" and extends its theme by questioning what remains of a place when its original function has disappeared.`,
    sequence: images,
  },
};