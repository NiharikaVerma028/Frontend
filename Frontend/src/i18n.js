import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./i18nData/en.json";
import hi from "./i18nData/hi.json";
// All translation keys used in the app
const resources = {
  en: { translation: en },
  hi: { translation: hi }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", 
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
