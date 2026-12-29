<template>
  <div id="error404" class="blue fullscreen text-white text-center q-pa-md flex column justify-center align-items-center">
    <h1 class="text-h2 q-mb-md q-mt-xs">{{ $t('notFound.title') }}</h1>

    <p class="text-h5" style="opacity: 0.8">{{ $t('notFound.message') }}</p>

    <q-btn
      class="q-mt-md"
      color="white"
      text-color="blue"
      unelevated
      to="/"
      :label="$t('notFound.goBack')"
      no-caps
    />
  </div>
</template>

<script>
export default {
  name: 'Error 404',
};
</script>

<style lang="sass" scoped>
@import '../css/page-theme'

div#error404
  @include page-theme
</style>
