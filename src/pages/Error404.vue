<template>
  <q-page
    class="blue fullscreen text-white text-center q-pa-sm flex flex-center"
  >
    <div>
      <div style="font-size: 20vh">{{ $t('notFound.title') }}</div>

      <div class="text-h2" style="opacity: 0.8">{{ $t('notFound.message') }}</div>

      <q-btn
        class="q-mt-xl"
        color="white"
        text-color="blue"
        unelevated
        to="/"
        :label="$t('notFound.goBack')"
        no-caps
      />
    </div>
  </q-page>
</template>

<script>
export default {
  name: 'Error 404',
};
</script>

<style lang="sass" scoped>
@import '../css/page-theme'

.q-page
  @include page-theme
</style>
