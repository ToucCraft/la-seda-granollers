<template>
  <section id="rooftop" class="bg-night text-paper">
    <div class="relative h-[70vh] min-h-[460px] overflow-hidden">
      <img
        src="/images/rooftop-bar.jpg"
        alt="Rooftop bar de La Seda al atardecer"
        class="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-night/20 via-night/10 to-night"></div>
      <div class="relative h-full container-x flex flex-col justify-end pb-12">
        <p v-reveal class="label text-white/60 mb-6">03 — {{ copy.rooftop.kicker }}</p>
        <h2
          data-tc-editable="rooftop_title"
          v-reveal
          class="font-display font-light text-[44px] sm:text-[72px] lg:text-[88px] leading-[0.98] max-w-4xl"
        >
          {{ copy.rooftop.title }}
        </h2>
      </div>
    </div>

    <div class="container-x py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
      <div class="lg:col-span-5 space-y-10">
        <p data-tc-editable="rooftop_text" v-reveal class="text-[15px] leading-[1.8] text-paper/65">
          {{ copy.rooftop.desc }}
        </p>
        <div v-reveal class="flex flex-wrap items-center gap-6">
          <button type="button" @click="$emit('open-reserve')" class="btn-light">
            {{ copy.rooftop.reserveBtn }}
          </button>
          <a href="#contact" class="label link-line text-paper/80">{{ copy.rooftop.inquireBtn }}</a>
        </div>
      </div>

      <div class="lg:col-span-6 lg:col-start-7">
        <div
          v-for="(card, i) in copy.rooftop.cards"
          :key="card.title"
          v-reveal="i * 120"
          class="py-7 border-t border-white/15 last:border-b grid grid-cols-12 gap-4"
        >
          <span class="col-span-2 label text-paper/40 pt-2">0{{ i + 1 }}</span>
          <div class="col-span-10">
            <h3 class="font-display text-[28px] leading-tight">{{ card.title }}</h3>
            <p class="mt-2 text-[14px] leading-relaxed text-paper/55">{{ card.desc }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="container-x pb-20 sm:pb-28">
      <div v-reveal class="overflow-hidden aspect-[16/9] sm:aspect-[21/9]">
        <img
          src="/images/dessert-craft.jpg"
          alt="Postre artesanal y cóctel"
          class="w-full h-full object-cover"
          loading="lazy"
        />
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
