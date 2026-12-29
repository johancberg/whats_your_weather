<template>
  <div class='col q-px-md' :class="this.checkDevice ? 'q-pt-xl' : 'q-pt-md'">
    <q-input
      v-model="search"
      @keyup.enter="getWeatherBySearch"
      :placeholder="$t('header.searchPlaceholder')"
      dark
      borderless
    >
      <template v-slot:before>
        <q-btn
          v-if="checkRoute"
          round
          dense
          flat
          to="/position"
          icon="my_location"
        />
        <q-btn
          v-else
          round
          dense
          flat
          @click="getLocation"
          icon="my_location"
        />
      </template>

      <template v-slot:append>
        <q-btn
          v-if="search"
          @click="getWeatherBySearch"
          round
          dense
          flat
          icon="search"
        />
        <q-btn
          v-if="weatherData"
          to="/settings"
          round
          dense
          flat
          icon="settings"
        />
      </template>
    </q-input>
  </div>
</template>

<script>
export default {
  data() {
    return {
      search: '',
    };
  },
  props: {
    weatherData: Object,
    route: String,
  },
  computed: {
    checkRoute() {
      return this.route === 'index';
    },
    checkDevice() {
      return this.$q.platform.is.mobile;
    },
  },
  methods: {
    getWeatherBySearch() {
      this.$emit('getWeatherBySearch', this.search);
    },
    getLocation() {
      this.$emit('getLocation');
    },
  },
};
</script>
