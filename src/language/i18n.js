import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { english } from "./en";
import { spain } from "./es";

// the translations (English and Spanish only; Arabic removed)
const resources = {
  en: {
    translation: english,
  },
  es: {
    translation: spain,
  },
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "en", // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
