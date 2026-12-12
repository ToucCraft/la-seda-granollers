<template>
  <section id="story" class="py-24 sm:py-32 lg:py-40">
    <div class="container-x">
      <SectionHeader
        index="01"
        :kicker="copy.story.kicker"
        :title="copy.story.title"
        editable="about_title"
      />

      <div class="mt-16 sm:mt-24 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center">
        <div v-reveal class="md:col-span-7 overflow-hidden aspect-[4/5] sm:aspect-[5/4] bg-bone">
          <img
            src="/images/dish-tuna-ceviche.jpg"
            alt="Tartar de atún rojo y ceviche de corvina"
            class="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        <div class="md:col-span-5 space-y-10">
          <div v-reveal class="overflow-hidden aspect-[4/3] bg-bone hidden md:block">
            <img
              src="/images/dish-fusion-table.jpg"
              alt="Platos para compartir en La Seda Granollers"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div data-tc-editable="about_text" v-reveal class="space-y-5 text-[15px] leading-[1.8] text-muted">
            <p>{{ copy.story.p1 }}</p>
            <p>{{ copy.story.p2 }}</p>
          </div>
        </div>
      </div>

      <div class="mt-20 sm:mt-28 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8 lg:gap-12 text-center">
        <div
          v-for="(pillar, i) in copy.story.pillars"
          :key="pillar.title"
          v-reveal="i * 120"
          class="pt-8 border-t border-line"
        >
          <p class="label text-muted mb-4">0{{ i + 1 }}</p>
          <h3 class="font-display text-[26px] lg:text-[28px] leading-tight mb-3">{{ pillar.title }}</h3>
          <p class="text-[14px] leading-relaxed text-muted max-w-xs mx-auto">{{ pillar.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeader from './SectionHeader.vue';

defineProps({
  copy: { type: Object, required: true },
});
</script>
