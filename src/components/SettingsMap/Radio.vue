<template>
  <q-item>
    <q-item
      v-for="lang in languages"
      :key="lang.code"
      @click="toggleActive({ id: lang.code })"
      tag="label"
      clickable
      v-ripple
    >
      <q-item-section side top>
        <q-radio
          :model-value="currentLang"
          :val="lang.code"
          class="no-pointer-events"
        />
      </q-item-section>

      <q-item-section>
        <q-item-label>{{ $t(`language.${lang.code}`) }}</q-item-label>
      </q-item-section>
    </q-item>
  </q-item>
</template>

<script>
import useStorage from 'stores/storage';

export default {
  data() {
    return {};
  },
  props: {
    languages: {
      type: Object,
      required: true,
    },
    currentLang: {
      type: String,
      required: false,
    },
  },
  methods: {
    toggleActive({ id }) {
      const storage = useStorage();
      storage.setLang(id.toLowerCase());
    },
  },
};
</script>

<style></style>
