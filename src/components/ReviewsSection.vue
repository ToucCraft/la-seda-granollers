<template>
  <section id="reviews" class="py-24 sm:py-32 px-6 sm:px-12 bg-[#F6F4EF] border-b border-[#161412]/12">
    <div class="max-w-[1320px] mx-auto">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#161412]/12">
        <div>
          <p class="text-[11px] uppercase tracking-[0.24em] text-[#6B645C]">
            04 — {{ copy.reviews.kicker }}
          </p>
          <h2 class="font-serif font-light text-3xl sm:text-4xl text-[#161412] mt-2">
            {{ copy.reviews.title }}
          </h2>
        </div>

        <p class="text-[11px] uppercase tracking-[0.2em] text-[#6B645C]">
          5.0 / 5.0 · {{ copy.reviews.foodRating }} &amp; {{ copy.reviews.serviceRating }}
        </p>
      </div>

      <div class="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#161412]/12 pt-10">
        <blockquote
          v-for="review in copy.reviews.items"
          :key="review.author + review.date"
          class="py-8 md:py-4 md:first:pr-12 md:last:pl-12 flex flex-col justify-between gap-8"
        >
          <p class="font-serif italic font-light text-2xl sm:text-[28px] leading-[1.35] text-[#161412]">
            “{{ review.quote }}”
          </p>
          <footer class="text-[11px] uppercase tracking-[0.2em] text-[#6B645C]">
            {{ review.author }} — {{ review.date }}
          </footer>
        </blockquote>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  copy: { type: Object, required: true },
});
</script>
