<template>
  <section id="rooftop" class="bg-night text-paper">
    <div class="relative h-[68vh] min-h-[460px] overflow-hidden">
      <img
        src="/images/granollers-porxada.jpg"
        alt="La Porxada en el centro de Granollers"
        class="absolute inset-0 w-full h-full object-cover object-center"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-night/45"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-night/30 via-night/20 to-night"></div>

      <div class="relative h-full container-x flex flex-col items-center justify-end text-center pb-14 sm:pb-16">
        <p v-reveal class="label text-white/65 mb-5">03 — {{ copy.rooftop.kicker }}</p>
        <h2
          data-tc-editable="rooftop_title"
          v-reveal="80"
          class="font-display font-light text-[40px] leading-[1.02] sm:text-[64px] lg:text-[80px] max-w-4xl text-balance"
        >
          {{ copy.rooftop.title }}
        </h2>
      </div>
    </div>

    <div class="container-x py-20 sm:py-28">
      <div class="max-w-2xl mx-auto text-center">
        <p data-tc-editable="rooftop_text" v-reveal class="text-[15px] sm:text-[16px] leading-[1.85] text-paper/70 text-balance">
          {{ copy.rooftop.desc }}
        </p>
        <div v-reveal="100" class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
          <button type="button" @click="$emit('open-reserve')" class="btn-light min-w-[220px]">
            {{ copy.rooftop.reserveBtn }}
          </button>
          <a href="#contact" class="label link-line text-paper/85">{{ copy.rooftop.inquireBtn }}</a>
        </div>
      </div>

      <div class="mt-20 sm:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8 lg:gap-12 text-center">
        <div
          v-for="(card, i) in copy.rooftop.cards"
          :key="card.title"
          v-reveal="i * 120"
          class="pt-8 border-t border-white/15"
        >
          <p class="label text-paper/45 mb-4">0{{ i + 1 }}</p>
          <h3 class="font-display text-[26px] lg:text-[28px] leading-tight">{{ card.title }}</h3>
          <p class="mt-3 text-[14px] leading-relaxed text-paper/60 max-w-xs mx-auto">{{ card.desc }}</p>
        </div>
      </div>

      <div v-reveal class="mt-20 sm:mt-24 overflow-hidden aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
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
