<template>
  <section id="rooftop" class="py-20 sm:py-28 bg-[#18221D] text-[#F8F4EE] relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
      <!-- Left Copy & Evening Pillars -->
      <div class="lg:col-span-6 space-y-6">
        <p class="text-xs font-bold uppercase tracking-[0.22em] text-[#D9AE68]">
          {{ copy.rooftop.kicker }}
        </p>
        <h2
          data-tc-editable="rooftop_title"
          class="font-display text-3xl sm:text-5xl font-bold leading-tight text-white"
        >
          {{ copy.rooftop.title }}
        </h2>
        <p data-tc-editable="rooftop_text" class="text-base text-[#D3DDD6] leading-relaxed">
          {{ copy.rooftop.desc }}
        </p>

        <div class="space-y-3.5 pt-2">
          <div
            v-for="card in copy.rooftop.cards"
            :key="card.title"
            class="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4"
          >
            <div class="w-10 h-10 rounded-xl bg-[#C99449]/20 text-[#D9AE68] flex items-center justify-center shrink-0">
              <i class="fas text-sm" :class="card.icon"></i>
            </div>
            <div>
              <h3 class="font-sans font-bold text-sm text-white">{{ card.title }}</h3>
              <p class="text-xs text-[#B9C7BE] mt-0.5 leading-relaxed">{{ card.desc }}</p>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            @click="$emit('open-reserve')"
            class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B85D3B] hover:bg-[#9A482A] text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
          >
            <i class="fas fa-calendar-check"></i>
            <span>{{ copy.rooftop.reserveBtn }}</span>
          </button>
          <a
            href="#contact"
            class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-[#F8F4EE] text-xs font-bold uppercase tracking-wider transition"
          >
            <i class="fas fa-envelope"></i>
            <span>{{ copy.rooftop.inquireBtn }}</span>
          </a>
        </div>
      </div>

      <!-- Right Rooftop & Dessert Visual Stack -->
      <div class="lg:col-span-6 space-y-4">
        <div class="rounded-3xl overflow-hidden shadow-2xl border border-white/15 aspect-[16/10]">
          <img
            src="/images/rooftop-bar.jpg"
            alt="La Seda Granollers rooftop cocktail bar terrace at dusk"
            class="w-full h-full object-cover"
          />
        </div>
        <div class="grid grid-cols-12 gap-4 items-center">
          <div class="col-span-7 rounded-2xl overflow-hidden border border-white/15 aspect-[4/3]">
            <img
              src="/images/dessert-craft.jpg"
              alt="Artisan dessert and spritz cocktail at La Seda"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="col-span-5 rounded-2xl bg-white/5 border border-white/10 p-5 space-y-2">
            <i class="fas fa-cocktail text-[#D9AE68] text-xl"></i>
            <p class="font-display text-lg font-semibold text-white leading-snug">
              Twilight Cocktails &amp; Sweets
            </p>
            <p class="text-xs text-[#B9C7BE] leading-relaxed">
              Served nightly until 00:00 in Granollers.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  copy: { type: Object, required: true },
});
defineEmits(['open-reserve']);
</script>
