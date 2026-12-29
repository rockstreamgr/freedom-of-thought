/** Files live in public/media, so every host serves them from the same paths. */
export interface Deck {
  file: string;
  downloadName: string;
  /** Language of the slides themselves, which stay untranslated. */
  lang: "el" | "en";
  slidesPath: string;
  /** One title per slide, in order. The length sets the number of slides. */
  slides: readonly string[];
}

export const schoolDeck: Deck = {
  file: "/media/presentations/vraveio-zacharof.pptx",
  downloadName: "Βραβείο Ζαχάρωφ.pptx",
  lang: "el",
  slidesPath: "/media/slides/school",
  slides: [
    "Βραβείο Ζαχάρωφ: Για την ελευθερία της σκέψης",
    "Τι είναι το βραβείο Ζαχάρωφ;",
    "Πώς λειτουργεί η επιλογή νικητή του βραβείου;",
    "Σε σχεδιάγραμμα η επιλογή νικητή του βραβείου",
    "Ποια είναι τα κριτήρια για να προταθεί κάποιος υποψήφιος;",
    "Ποιος είναι ο Αντρέι Ζαχάρωφ;",
    "Ο Αντρέι Ζαχάρωφ και το βραβείο",
    "Οι νικητές του Βραβείου (1988-1999)",
    "Οι νικητές του Βραβείου (2000-2009)",
    "Οι νικητές του Βραβείου (2010-2019)",
    "Οι νικητές του Βραβείου (2020-2026)",
    "Νέλσον Μαντέλα: Σύμβολο Ελευθερίας & Συμφιλίωσης",
    "Ανατόλι Μαρτσένκο: Η Φωνή των Πολιτικών Κρατουμένων της ΕΣΣΔ",
    "Διεθνές Ποινικό Δικαστήριο: Δικαιοσύνη Χωρίς Φόβο ή Παρεμβάσεις",
    "Πηγές",
    "Ευχαριστούμε για την προσοχή σας",
  ],
};

export const notebookDeck: Deck = {
  file: "/media/presentations/the-sakharov-prize.pptx",
  downloadName: "The_Sakharov_Prize.pptx",
  lang: "en",
  slidesPath: "/media/slides/notebooklm",
  slides: [
    "Sakharov Prize for Freedom of Thought",
    "The Ultimate Recognition",
    "The Namesake: Andrei Sakharov",
    "The Democratic Machinery: Selecting a Laureate",
    "1988: The Inaugural Pioneers",
    "The Anatomy of Resistance",
    "A Global Legacy of Defiance (1988–2025)",
    "2026 Laureate: The International Criminal Court",
    "Justice Without Fear or Favor",
    "Synthesis: The Evolution of Freedom",
    "Takeaways for European Youth",
    "The Sakharov Prize for Freedom of Thought: contributors",
  ],
};

export const audioOverview = {
  file: "/media/audio/how-the-sakharov-prize-shields-dissidents.m4a",
  downloadName: "How_the_Sakharov_Prize_Shields_Dissidents.m4a",
  transcript: "/media/audio/transcript-en.txt",
  durationSeconds: 1337,
};

const pad = (n: number) => String(n).padStart(2, "0");

export const slideImage = (deck: Deck, index: number) =>
  `${deck.slidesPath}/slide-${pad(index + 1)}.webp`;

export const slideThumb = (deck: Deck, index: number) =>
  `${deck.slidesPath}/thumb-${pad(index + 1)}.webp`;
