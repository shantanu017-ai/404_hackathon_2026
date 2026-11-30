import type { Lang } from "./lang";

export const LANGS: { code: Lang; short: string; label: string }[] = [
  { code: "en", short: "EN", label: "English" },
  { code: "hi", short: "हि", label: "हिन्दी" },
  { code: "es", short: "ES", label: "Español" },
];

export type MissCopy = {
  eyebrow: string;
  titleA: string;
  titleB: string;
  intro: string;
  heldFor: string;
  received: (receipt: string) => string;
  lostTimes: (count: number) => string;
  lastTime: (path: string) => string;
  explain: string;
  offline: string;
  open: string;
  orStraight: (room: string) => string;
  counterLine: string;
  deskLine: string;
  language: string;
  roomsHeading: string;
  roomsNote: string;
  filingDesk: string;
  filedAsk: string;
  filedDone: string;
  guess: string;
  guessMarked: string;
  noGuess: string;
  filedWith: (room: string) => string;
  takeTo: (room: string) => string;
  sealAgain: string;
  leaveNote: string;
};

export const COPY: Record<Lang, MissCopy> = {
  en: {
    eyebrow: "Room 404 · Undeliverable mail · Held since 1987",
    titleA: "This address was",
    titleB: "never built.",
    intro:
      "The mail arrived anyway. Your letter has been on this counter since 1987 — the wax never quite set. Warm it and read what the last occupant left behind.",
    heldFor: "Held for the occupant of",
    received: (receipt) => `Received number ${receipt}`,
    lostTimes: (count) => `This browser has been lost ${count} times.`,
    lastTime: (path) => `Last time you asked for ${path}.`,
    explain:
      "Nothing is broken on your side. This address isn't deleted or moved — it was never built. The building has four rooms that do exist, listed below.",
    offline:
      "No network. This is the copy of the counter kept in your browser — the way home will be here when the connection comes back.",
    open: "Open the letter",
    orStraight: (room) => `Or go straight to the ${room}`,
    counterLine: "Counter, 6:40 p.m.",
    deskLine: "nobody at the desk",
    language: "Language",
    roomsHeading: "Rooms that exist",
    roomsNote: "No. 04 was struck from the plan in 1987.",
    filingDesk: "Filing desk",
    filedAsk: "Where does this one belong?",
    filedDone: "Stamped. Nothing else to do here.",
    guess: "clerk's guess",
    guessMarked: "The clerk's guess is marked. You may disagree.",
    noGuess: "The clerk has no guess. Pick a tray; any of them will hold it.",
    filedWith: (room) => `Filed with the ${room}. The clerk will look there.`,
    takeTo: (room) => `Take the letter to the ${room}`,
    sealAgain: "Seal it again",
    leaveNote: "Leave a note in the letterbox",
  },
  hi: {
    eyebrow: "कमरा 404 · अवितरित डाक · 1987 से रखी हुई",
    titleA: "यह पता",
    titleB: "कभी बना ही नहीं।",
    intro:
      "चिट्ठी फिर भी आ गई। आपका ख़त 1987 से इसी काउंटर पर रखा है — मोम कभी पूरी तरह जमी ही नहीं। उसे गरम कीजिए और पढ़िए कि पिछले रहने वाले ने क्या छोड़ा।",
    heldFor: "इस पते के रहने वाले के नाम",
    received: (receipt) => `प्राप्ति संख्या ${receipt}`,
    lostTimes: (count) => `यह ब्राउज़र ${count} बार खो गया है।`,
    lastTime: (path) => `पिछली बार आपने ${path} माँगा था।`,
    explain:
      "आपकी तरफ़ कुछ भी टूटा नहीं है। यह पता हटाया या आगे नहीं बढ़ाया गया — यह कभी बना ही नहीं था। इमारत में ऐसे चार कमरे हैं जो सचमुच हैं, नीचे दिए गए हैं।",
    offline:
      "नेटवर्क नहीं है। यह काउंटर की वह प्रति है जो आपके ब्राउज़र में रखी है — कनेक्शन लौटते ही घर का रास्ता यहीं रहेगा।",
    open: "ख़त खोलिए",
    orStraight: (room) => `या सीधे ${room} चलिए`,
    counterLine: "काउंटर, शाम 6:40",
    deskLine: "डेस्क पर कोई नहीं",
    language: "भाषा",
    roomsHeading: "जो कमरे हैं",
    roomsNote: "क्रमांक 04 को 1987 में योजना से काट दिया गया था।",
    filingDesk: "फ़ाइलिंग डेस्क",
    filedAsk: "यह किसका है?",
    filedDone: "मोहर लग गई। यहाँ और कुछ नहीं।",
    guess: "क्लर्क का अनुमान",
    guessMarked: "क्लर्क का अनुमान अंकित है। आप असहमत हो सकते हैं।",
    noGuess: "क्लर्क के पास कोई अनुमान नहीं। कोई भी ट्रे चुनिए; हर एक इसे रख लेगी।",
    filedWith: (room) => `${room} के साथ फ़ाइल कर दिया। क्लर्क वहीं देखेगा।`,
    takeTo: (room) => `ख़त ${room} ले चलिए`,
    sealAgain: "फिर से सील कीजिए",
    leaveNote: "जाने से पहले लेटरबॉक्स में नोट छोड़िए",
  },
  es: {
    eyebrow: "Sala 404 · Correo no entregado · Retenido desde 1987",
    titleA: "Esta dirección",
    titleB: "nunca se construyó.",
    intro:
      "El correo llegó igual. Tu carta lleva en este mostrador desde 1987 — la cera nunca terminó de secarse. Caliéntala y lee lo que dejó el último inquilino.",
    heldFor: "Retenida para el inquilino de",
    received: (receipt) => `Número de recibo ${receipt}`,
    lostTimes: (count) => `Este navegador se ha perdido ${count} veces.`,
    lastTime: (path) => `La última vez pediste ${path}.`,
    explain:
      "No se ha roto nada de tu lado. Esta dirección no se borró ni se movió: nunca existió. El edificio tiene cuatro salas que sí existen, abajo.",
    offline:
      "Sin red. Esta es la copia del mostrador que guarda tu navegador; la salida seguirá aquí cuando vuelva la conexión.",
    open: "Abrir la carta",
    orStraight: (room) => `O ve directo a ${room}`,
    counterLine: "Mostrador, 18:40",
    deskLine: "nadie en el escritorio",
    language: "Idioma",
    roomsHeading: "Salas que existen",
    roomsNote: "La n.º 04 se tachó del plano en 1987.",
    filingDesk: "Mesa de archivo",
    filedAsk: "¿Dónde va esta?",
    filedDone: "Sellada. Aquí no queda nada más.",
    guess: "conjetura del escribiente",
    guessMarked: "La conjetura está marcada. Puedes no estar de acuerdo.",
    noGuess: "El escribiente no tiene conjetura. Elige una bandeja; cualquiera la guardará.",
    filedWith: (room) => `Archivada con ${room}. El escribiente buscará allí.`,
    takeTo: (room) => `Llevar la carta a ${room}`,
    sealAgain: "Sellarla de nuevo",
    leaveNote: "Deja una nota en el buzón antes de irte",
  },
};

export const ROOM_COPY: Record<Lang, Record<string, { name: string; blurb: string }>> = {
  en: {},
  hi: {
    "01": { name: "काउंटर", blurb: "जहाँ कोई नज़र उठाकर आपकी मदद करता है।" },
    "02": { name: "रजिस्टर", blurb: "इमारत का हर कमरा, और चाबी किसके पास है।" },
    "03": { name: "अभिलेखागार", blurb: "पहले भेजे गए ख़त, और उनका हश्र।" },
    "05": { name: "लेटरबॉक्स", blurb: "अगले भटके हुए के लिए नोट छोड़िए।" },
  },
  es: {
    "01": { name: "Mostrador", blurb: "Donde alguien levanta la vista y te ayuda." },
    "02": { name: "Registro", blurb: "Cada sala del edificio y quién tiene la llave." },
    "03": { name: "Archivo", blurb: "Cartas ya archivadas, y qué fue de ellas." },
    "05": { name: "Buzón", blurb: "Deja una nota para el próximo que se pierda." },
  },
};