/**
 * Hollyberry Letters — the file you edit.
 *
 * After a change, run:  npm run build
 * Then upload the `dist` folder to Cloudflare Pages.
 *
 * Leave a shop link as "" until you are ready. The button will say “Coming soon”.
 * Links must start with https://
 */

export const site = {
  name: "Hollyberry Letters",
  /** Public site address. No slash at the end. Change this if you add a custom domain, then rebuild. */
  url: "https://hollyberryletters.com",
  contactEmail: "hello@hollyberryletters.com",
  /** Personalized letters are emailed within this many hours. */
  deliveryHours: 24,
  /** Order-by day for delivery before Christmas. Month is 1–12. */
  orderByMonth: 12,
  orderByDay: 23,
  seasonYear: 2026,
  /** Letter details are deleted from our own files within this many days. */
  retentionDays: 60,
};

export const locales = ["en", "fr", "de", "es"];
export const defaultLocale = "en";

/**
 * Paste a Gumroad product URL into the matching line.
 * The same link is used on the Packages page and, for the starter letter, on the Letter library page.
 */
export const gumroad = {
  letterToSanta: "https://mokrooussov.gumroad.com/l/letter-to-santa",
  starter: "https://mokrooussov.gumroad.com/l/starter-letter",
  personal: "https://mokrooussov.gumroad.com/l/personal-letter",
  surprise: "https://mokrooussov.gumroad.com/l/special-surprise",
  magicalMessage: "https://mokrooussov.gumroad.com/l/magical-message",
};

/**
 * Packages, in the order they appear. Prices are in US dollars.
 * priceUsd: null hides the price (used for “coming soon”).
 * gumroadKey points at a line in `gumroad` above.
 * Do not rename `id` unless you also update the translation files.
 */
export const packages = [
  {
    id: "letter-to-santa",
    gumroadKey: "letterToSanta",
    priceUsd: 0,
  },
  {
    id: "starter",
    gumroadKey: "starter",
    priceUsd: 2.99,
  },
  {
    id: "personal",
    gumroadKey: "personal",
    priceUsd: 4.99,
  },
  {
    id: "surprise",
    gumroadKey: "surprise",
    priceUsd: 7.99,
    featured: true,
  },
  {
    id: "magical",
    gumroadKey: "magicalMessage",
    priceUsd: 9.99,
  },
];

/**
 * Sample PDFs shown on the home page. Files live in public/samples/.
 * Preview images live in src/assets/previews/ and use the same name (without .jpg).
 */
export const samples = [
  {
    id: "personal-emma",
    packageId: "personal",
    pdf: "/samples/santas-personal-letter-emma-en.pdf",
    previews: ["personal-emma"],
  },
  {
    id: "surprise-leo",
    packageId: "surprise",
    pdf: "/samples/santas-special-surprise-leo-fr.pdf",
    previews: ["surprise-leo-1", "surprise-leo-2"],
  },
  {
    id: "library-fill-in-name",
    packageId: "starter",
    pdf: "/samples/library-letter-fill-in-name-en.pdf",
    previews: ["library-fill-in-name"],
  },
];

/**
 * Ready-made letters on the Letter library page.
 * To add one: put the PDF in public/samples/, put preview JPGs in src/assets/previews/,
 * then copy the block below and fill it in.
 */
export const libraryLetters = [
  {
    id: "fill-in-name",
    priceUsd: 2.99,
    /** Uses gumroad.starter so you only paste that link once. Or set gumroadUrl to override it. */
    gumroadKey: "starter",
    gumroadUrl: "",
    samplePdf: "/samples/library-letter-fill-in-name-en.pdf",
    previews: ["library-fill-in-name"],
    title: {
      en: "Fill-in-the-name letter",
      fr: "Lettre à compléter avec le prénom",
      de: "Brief mit Platz für den Vornamen",
      es: "Carta para completar con el nombre",
    },
    summary: {
      en: "A ready-made letter from Santa with a blank for the child’s first name. You print it and write the name in yourself. The sample file is in English; at checkout you can ask for English, French, German, or Spanish.",
      fr: "Une lettre du père Noël déjà rédigée, avec un espace pour le prénom de l’enfant. Vous l’imprimez et vous écrivez le prénom. L’exemple est en anglais; à la caisse, vous pouvez demander l’anglais, le français, l’allemand ou l’espagnol.",
      de: "Ein fertiger Brief vom Weihnachtsmann mit einer Lücke für den Vornamen des Kindes. Sie drucken ihn aus und tragen den Namen ein. Die Beispieldatei ist auf Englisch; an der Kasse können Sie Englisch, Französisch, Deutsch oder Spanisch wählen.",
      es: "Una carta de Papá Noel ya escrita, con un espacio para el nombre del niño. La imprime y escribe el nombre. El ejemplo está en inglés; al pagar puede pedirla en inglés, francés, alemán o español.",
    },
    alt: {
      en: "Preview of a sample English letter from Santa with the child’s name left blank, holly in the corner, and a red reindeer border.",
      fr: "Aperçu d’une lettre-exemple du père Noël en anglais, avec le prénom laissé en blanc, du houx dans le coin et une bordure de rennes.",
      de: "Vorschau eines englischen Beispielbriefs vom Weihnachtsmann, der Vorname ist frei, Stechpalme in der Ecke, Rentiere am unteren Rand.",
      es: "Vista previa de una carta de muestra de Papá Noel en inglés, con el nombre en blanco, acebo en la esquina y un borde de renos.",
    },
  },
  // Copy this block to add another ready-made letter.
  // {
  //   id: "another-letter",
  //   priceUsd: 2.99,
  //   gumroadKey: "",
  //   gumroadUrl: "",
  //   samplePdf: "/samples/another-letter.pdf",
  //   previews: ["another-letter"],
  //   title: { en: "", fr: "", de: "", es: "" },
  //   summary: { en: "", fr: "", de: "", es: "" },
  //   alt: { en: "", fr: "", de: "", es: "" },
  // },
];

/**
 * Gift-idea links for parents. Empty lists stay hidden and the page says “coming soon”.
 * These links must never be placed inside a child’s letter.
 *
 * Shape of one link:
 * { label: "Name of the thing", url: "https://…", note: "Optional short note" }
 */
export const affiliateLinks = {
  books: [
    {
      label: "Christmas picture books for kids",
      url: "https://www.amazon.ca/s?k=christmas+picture+books+for+kids&tag=hollyberry0f3-20",
      note: "Amazon.ca search",
    },
  ],
  artSupplies: [
    {
      label: "Christmas art supplies for kids",
      url: "https://www.amazon.ca/s?k=christmas+art+supplies+for+kids&tag=hollyberry0f3-20",
      note: "Amazon.ca search",
    },
  ],
  cozyPajamas: [
    {
      label: "Cozy holiday pajamas for kids",
      url: "https://www.amazon.ca/s?k=kids+cozy+holiday+pajamas&tag=hollyberry0f3-20",
      note: "Amazon.ca search",
    },
  ],
  familyGames: [
    {
      label: "Family Christmas board games",
      url: "https://www.amazon.ca/s?k=family+christmas+board+games&tag=hollyberry0f3-20",
      note: "Amazon.ca search",
    },
  ],
  winterFun: [
    {
      label: "Winter fun for kids",
      url: "https://www.amazon.ca/s?k=kids+winter+outdoor+fun&tag=hollyberry0f3-20",
      note: "Amazon.ca search",
    },
  ],
};
