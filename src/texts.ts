// Generated from fpvdrone.racing site data by the maintainer. Do not edit by hand.
export type Locale = "en" | "ro";
export const TEXTS = {
  "slug": "gsd-calculator",
  "url": {
    "en": "https://fpvdrone.racing/tools/gsd-calculator",
    "ro": "https://fpvdrone.racing/ro/tools/gsd-calculator"
  },
  "sources": [
    {
      "label": "Pix4D: ground sampling distance",
      "url": "https://support.pix4d.com/hc/en-us/articles/202557469"
    },
    {
      "label": "Pix4D: selecting the image acquisition plan",
      "url": "https://support.pix4d.com/hc/en-us/articles/202559809"
    },
    {
      "label": "DJI Enterprise: ground sample distance",
      "url": "https://enterprise-insights.dji.com/blog/ground-sample-distance"
    }
  ],
  "en": {
    "title": "GSD Calculator for Drone Mapping",
    "intro": "Choose a camera or enter its sensor width, real focal length and image size, then a flight height or the GSD you need. The calculator returns the ground sample distance in centimetres per pixel, the area one photo covers and the spacing between photos and flight lines for your overlap.",
    "howItWorks": [
      "GSD = sensor width (mm) × flight height (m) × 100 ÷ (real focal length (mm) × image width (px)). This is the formula published by photogrammetry software makers such as Pix4D.",
      "Use the real focal length of the lens, not the 35 mm equivalent printed in most drone brochures; the equivalent value gives a wrong GSD.",
      "With front and side overlap, the distance between photos is the photo's ground height × (1 − front overlap), and between flight lines the ground width × (1 − side overlap). The calculator assumes the long side of the image runs across the flight line.",
      "For an area, the length of the flight lines is about the area ÷ the distance between lines. Time on the lines = that length ÷ flight speed, the time between photos = the distance between photos ÷ speed, and the batteries needed = that time ÷ the usable minutes of one battery, rounded up."
    ],
    "factorsTitle": "Real results can differ. They depend on:",
    "factors": [
      "Height above the ground, not above the take-off point: slopes, buildings and trees change the real GSD across the site.",
      "The real focal length and sensor size of your camera; crop modes, digital zoom and video modes change them.",
      "The image size and aspect ratio set in the camera (for example 4:3 versus 16:9, or reduced resolution).",
      "Camera tilt: oblique photos have a larger GSD that changes across the frame.",
      "Motion blur, focus, light, lens distortion and image compression, which lower the detail you can actually use.",
      "Wind, GPS accuracy and how well the drone holds its height and line.",
      "Your mapping app and processing settings. GSD is not positional accuracy: that needs ground control points or RTK and a survey workflow.",
      "The photo count is a rough minimum; edges, turns and extra lines add more.",
      "The mission time counts the flight lines only: turns, the flight to and from the area, wind and battery swaps add more, and your camera must be able to shoot at the interval shown."
    ],
    "disclaimer": "This calculator gives an estimate for planning only. Check the plan in your flight app and the camera maker's specifications. It is not a survey: cadastral and legal measurements require a licensed surveyor. fpvdrone.racing accepts no liability for decisions or results based on these numbers."
  },
  "ro": {
    "title": "Calculator GSD pentru cartografiere cu drona",
    "intro": "Alege o cameră sau introdu lățimea senzorului, distanța focală reală și dimensiunea imaginii, apoi înălțimea de zbor sau GSD-ul dorit. Calculatorul îți arată distanța de eșantionare la sol în centimetri pe pixel, suprafața acoperită de o fotografie și distanța dintre fotografii și dintre liniile de zbor pentru suprapunerea aleasă.",
    "howItWorks": [
      "GSD = lățimea senzorului (mm) × înălțimea de zbor (m) × 100 ÷ (distanța focală reală (mm) × lățimea imaginii (px)). Este formula publicată de producătorii de software de fotogrametrie, precum Pix4D.",
      "Folosește distanța focală reală a obiectivului, nu echivalentul de 35 mm din majoritatea broșurilor de drone; valoarea echivalentă dă un GSD greșit.",
      "Cu suprapunere frontală și laterală, distanța dintre fotografii este înălțimea fotografiei pe teren × (1 − suprapunerea frontală), iar dintre linii, lățimea pe teren × (1 − suprapunerea laterală). Calculatorul presupune că latura lungă a imaginii este perpendiculară pe linia de zbor.",
      "Pentru o suprafață, lungimea liniilor de zbor este aproximativ suprafața ÷ distanța dintre linii. Timpul pe linii = această lungime ÷ viteza de zbor, timpul între fotografii = distanța dintre fotografii ÷ viteză, iar bateriile necesare = acest timp ÷ minutele utilizabile ale unei baterii, rotunjit în sus."
    ],
    "factorsTitle": "Rezultatele reale pot diferi. Ele depind de:",
    "factors": [
      "Înălțimea deasupra terenului, nu deasupra punctului de decolare: pantele, clădirile și copacii schimbă GSD-ul real pe amplasament.",
      "Distanța focală reală și dimensiunea senzorului camerei tale; modurile de decupare, zoomul digital și modurile video le schimbă.",
      "Dimensiunea și formatul imaginii setate în cameră (de exemplu 4:3 față de 16:9 sau rezoluție redusă).",
      "Înclinarea camerei: fotografiile oblice au un GSD mai mare, care variază în cadru.",
      "Neclaritatea de mișcare, focalizarea, lumina, distorsiunea obiectivului și compresia imaginii, care reduc detaliul utilizabil.",
      "Vântul, precizia GPS și cât de bine își păstrează drona înălțimea și linia.",
      "Aplicația de cartografiere și setările de procesare. GSD nu înseamnă precizie de poziționare: pentru asta e nevoie de puncte de control la sol sau RTK și de un flux de lucru topografic.",
      "Numărul de fotografii este un minim aproximativ; marginile, virajele și liniile suplimentare adaugă altele.",
      "Timpul misiunii numără doar liniile de zbor: întoarcerile, drumul până la zonă și înapoi, vântul și schimbarea bateriilor adaugă timp, iar camera ta trebuie să poată fotografia la intervalul afișat."
    ],
    "disclaimer": "Calculatorul oferă o estimare doar pentru planificare. Verifică planul în aplicația de zbor și specificațiile producătorului camerei. Nu este o măsurătoare topografică: lucrările cadastrale și măsurătorile cu valoare juridică cer un topograf autorizat. fpvdrone.racing nu își asumă răspunderea pentru decizii sau rezultate bazate pe aceste cifre."
  }
} as const;
