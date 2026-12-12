<template>
  <section id="reviews" class="py-20 sm:py-24 bg-white border-b border-[#E2D5C5]">
    <div class="max-w-7xl mx-auto px-5 sm:px-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div class="space-y-2">
          <p class="text-xs font-bold uppercase tracking-[0.22em] text-[#B85D3B]">
            {{ copy.reviews.kicker }}
          </p>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-[#171412]">
            {{ copy.reviews.title }}
          </h2>
        </div>

        <div class="flex flex-wrap items-center gap-4">
          <div class="px-5 py-3 rounded-2xl bg-[#F8F4EE] border border-[#E2D5C5] flex items-center gap-3">
            <div class="flex items-center gap-0.5 text-[#C99449] text-sm">
              <i v-for="n in 5" :key="n" class="fas fa-star"></i>
            </div>
            <span class="text-xs font-bold text-[#171412]">{{ copy.reviews.foodRating }} · 5.0</span>
          </div>
          <div class="px-5 py-3 rounded-2xl bg-[#F8F4EE] border border-[#E2D5C5] flex items-center gap-3">
            <div class="flex items-center gap-0.5 text-[#C99449] text-sm">
              <i v-for="n in 5" :key="n" class="fas fa-star"></i>
            </div>
            <span class="text-xs font-bold text-[#171412]">{{ copy.reviews.serviceRating }} · 5.0</span>
          </div>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        <article
          v-for="rev in copy.reviews.items"
          :key="rev.author + rev.date"
          class="p-7 rounded-3xl bg-[#F8F4EE] border border-[#E2D5C5] flex flex-col justify-between gap-6"
        >
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-1 text-[#C99449] text-xs">
                <i v-for="n in 5" :key="n" class="fas fa-star"></i>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-white border border-[#E2D5C5] text-[10px] font-bold uppercase tracking-wider text-[#6B5E53]">
                {{ rev.langBadge }}
              </span>
            </div>
            <blockquote class="font-display text-xl text-[#171412] leading-relaxed italic">
              “{{ rev.quote }}”
            </blockquote>
          </div>

          <div class="flex items-center justify-between text-xs text-[#6B5E53] pt-4 border-t border-[#E2D5C5]">
            <span class="font-bold text-[#171412]">{{ rev.author }}</span>
            <span>{{ rev.date }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  copy: { type: Object, required: true },
});
</script>
