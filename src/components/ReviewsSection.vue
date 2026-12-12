<template>
  <section id="reviews" class="py-28 sm:py-40">
    <div class="container-x">
      <p v-reveal class="label text-muted text-center mb-16">{{ copy.reviews.kicker }} — 5.0 / 5</p>

      <div class="max-w-4xl mx-auto space-y-20">
        <figure v-for="(rev, i) in copy.reviews.items" :key="rev.author + rev.date" v-reveal="i * 120" class="text-center">
          <blockquote class="font-display font-light italic text-[30px] sm:text-[44px] leading-[1.2]">
            “{{ rev.quote }}”
          </blockquote>
          <figcaption class="mt-8 label text-muted">
            {{ rev.author }} <span class="mx-2 opacity-50">/</span> {{ rev.date }}
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  copy: { type: Object, required: true },
});
</script>
