import { LocalStorage } from 'quasar';
import { defineStore } from 'pinia'

// The texts for each setting and language are found by id/code in src/i18n
const state = {
  general: {
    GD1: {
      active: false,
    },
  },
  language: {
    EN: {
      code: 'en',
      active: true,
    },
    SV: {
      code: 'sv',
      active: false,
    },
  },
  view: {
    VW1: {
      active: true,
    },
    VW2: {
      active: false,
    },
    VW3: {
      active: true,
    },
    VW4: {
      active: true,
    },
    VW5: {
      active: false,
    },
  },
  graphics: {
    AN1: {
      active: true,
    },
    AN2: {
      active: false,
    },
    AN3: {
      active: false,
    },
  },
  lang: 'en', // Default language
  weatherStorage: {},
};

const actions = {
  switchActive(payload) {
    this.mutateActive(payload);
    this.saveSettings();
  },
  switchWeather(payload) {
    this.mutateWeather(payload);
    this.saveSettings();
  },
  saveSettings() {
    LocalStorage.set('settings', {
      general: this.general,
      view: this.view,
      graphics: this.graphics,
      lang: this.lang,
      weatherStorage: this.weatherStorage,
    });
  },
  getSettings() {
    const memory = LocalStorage.getItem('settings');
    if (memory) {
      this.loadStorage(memory);
    }
  },
  mutateActive({ id, updates }) {
    if (id.slice(0, 2) === 'GD') {
      Object.assign(this.general[id], updates);
    } else if (id.slice(0, 2) === 'VW') {
      Object.assign(this.view[id], updates);
    } else if (id.slice(0, 2) === 'AN') {
      Object.assign(this.graphics[id], updates);
    }
    //this.settings[id].active = updates.active
  },
  mutateWeather({ updates }) {
    Object.assign(this.weatherStorage, updates);
  },
  loadStorage({ general, view, graphics, lang, weatherStorage }) {
    // Check if states/the app have been updted. If it has don't load from storage.
    if (Object.keys(this.general).length === Object.keys(general).length) {
      Object.assign(this.general, general);
    }
    if (Object.keys(this.view).length === Object.keys(view).length) {
      Object.assign(this.view, view);
    }
    if (Object.keys(this.graphics).length === Object.keys(graphics).length) {
      Object.assign(this.graphics, graphics);
    }

    if (weatherStorage && (Date.now() - (weatherStorage?.current?.dt * 1000) < 3600000)) {
      this.weatherStorage = weatherStorage;
    }

    if (lang) {
      this.lang = lang;
    }
    // }
  },
  setLang(lang) {
    this.lang = lang;
    this.saveSettings();
  },
};

const getters = {
  getWeather: (state) => state.weatherStorage,
};

const useStorage = defineStore('storage', {
  state: () => state,
  actions,
  getters,
});

export default useStorage;
