<template>
  <header class="text-center max-w-4xl mx-auto">
    <p v-reveal class="label mb-6" :class="dark ? 'text-white/55' : 'text-muted'">
      <span v-if="index">{{ index }} — </span>{{ kicker }}
    </p>
    <h2
      v-reveal="80"
      :data-tc-editable="editable || undefined"
      class="font-display text-[36px] leading-[1.08] sm:text-[54px] lg:text-[66px]"
    >
      {{ title }}
    </h2>
    <p
      v-if="subtitle"
      v-reveal="160"
      class="mt-6 text-[15px] leading-relaxed max-w-xl mx-auto"
      :class="dark ? 'text-white/60' : 'text-muted'"
    >
      {{ subtitle }}
    </p>
  </header>
</template>

<script setup>
defineProps({
  index: { type: String, default: '' },
  kicker: { type: String, default: '' },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  editable: { type: String, default: '' },
  dark: { type: Boolean, default: false },
});
</script>
