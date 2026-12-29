import { boot } from 'quasar/wrappers';
import { Lang } from 'quasar';
import quasarEn from 'quasar/lang/en-US';
import quasarSv from 'quasar/lang/sv';
import { watch } from 'vue';
import useStorage from '../stores/storage';
import en from '../i18n/en.json';
import sv from '../i18n/sv.json';

declare module 'vue' {
  interface ComponentCustomProperties {
    $t: (key: string) => string;
  }
}

type Messages = Record<string, string>;

// To add a language: create its json file, list it here and add it to
// `language` in stores/storage.ts
const languages: Record<string, { messages: Messages; quasar: typeof quasarEn }> = {
  en: { messages: en, quasar: quasarEn },
  sv: { messages: sv, quasar: quasarSv },
};

// Must run after the store boot file, since the language is kept in the store
export default boot(({ app }) => {
  const storage = useStorage();

  // Reads storage.lang on every call, so templates re-render when it changes.
  // Missing translations fall back to English.
  app.config.globalProperties.$t = (key: string) =>
    languages[storage.lang]?.messages[key] ?? languages.en.messages[key] ?? key;

  // Quasar's own texts, including day and month names in date.formatDate
  watch(
    () => storage.lang,
    (lang) => {
      const { quasar } = languages[lang] ?? languages.en;
      // Quasar's own type for its language files doesn't match Lang.set
      Lang.set(quasar as Parameters<typeof Lang.set>[0]);
    },
    { immediate: true }
  );
});
