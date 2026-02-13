import usFlag from "./assets/us.svg";

// Mexican flag (used for Spanish) - from CDN so no local asset needed
const MEXICO_FLAG_URL = "https://flagcdn.com/w40/mx.png";

export const languageList = [
  {
    languageName: "English",
    languageCode: "en",
    countryCode: "US",
    countryFlag: usFlag.src,
  },
  {
    languageName: "Spanish",
    languageCode: "es",
    countryCode: "MX",
    countryFlag: MEXICO_FLAG_URL,
  },
];
