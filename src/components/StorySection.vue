<template>
  <section id="story" class="py-28 sm:py-40">
    <div class="container-x">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <p v-reveal class="lg:col-span-3 label text-muted">01 — {{ copy.story.kicker }}</p>
        <div class="lg:col-span-9">
          <h2
            data-tc-editable="about_title"
            v-reveal
            class="font-display text-[40px] sm:text-[60px] lg:text-[72px] leading-[1.02] max-w-4xl"
          >
            {{ copy.story.title }}
          </h2>
        </div>
      </div>

      <div class="mt-20 sm:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
        <div v-reveal class="lg:col-span-7 overflow-hidden aspect-[4/5] sm:aspect-[5/4] bg-bone">
          <img
            src="/images/dish-tuna-ceviche.jpg"
            alt="Tartar de atún rojo y ceviche de corvina"
            class="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        <div class="lg:col-span-5 space-y-12">
          <div v-reveal class="w-2/3 ml-auto overflow-hidden aspect-square bg-bone hidden lg:block">
            <img
              src="/images/dish-fusion-table.jpg"
              alt="Platos para compartir en La Seda"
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

      <div class="mt-24 sm:mt-32 grid sm:grid-cols-3 gap-12 sm:gap-10">
        <div
          v-for="(pillar, i) in copy.story.pillars"
          :key="pillar.title"
          v-reveal="i * 120"
          class="pt-6 border-t border-line"
        >
          <p class="label text-muted mb-5">0{{ i + 1 }}</p>
          <h3 class="font-display text-[28px] leading-tight mb-3">{{ pillar.title }}</h3>
          <p class="text-[14px] leading-relaxed text-muted">{{ pillar.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  copy: { type: Object, required: true },
});
</script>
