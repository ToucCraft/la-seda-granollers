<template>
  <section id="story" class="py-20 sm:py-28 bg-white border-y border-[#E2D5C5]">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
      <!-- Two Overlapping Editorial Food Frames -->
      <div class="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
        <div class="col-span-7 rounded-3xl overflow-hidden shadow-xl border border-[#E2D5C5] aspect-[4/4.6]">
          <img
            src="/images/dish-tuna-ceviche.jpg"
            alt="Red tuna tartare and corvina ceviche plating"
            class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div class="col-span-5 space-y-4">
          <div class="rounded-3xl overflow-hidden shadow-lg border border-[#E2D5C5] aspect-square">
            <img
              src="/images/dish-fusion-table.jpg"
              alt="Spanish and Asian sharing plates at La Seda"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div class="rounded-2xl bg-[#F8F4EE] border border-[#E2D5C5] p-4">
            <p class="font-display text-2xl font-bold text-[#B85D3B]">5.0 ★</p>
            <p class="text-xs text-[#564B43] mt-0.5 leading-snug">
              Organic harvests, wild fish, and attentive service in Granollers.
            </p>
          </div>
        </div>
      </div>

      <!-- Philosophy Narrative & Service Pillars -->
      <div class="lg:col-span-6 space-y-6">
        <p class="text-xs font-bold uppercase tracking-[0.22em] text-[#B85D3B]">
          {{ copy.story.kicker }}
        </p>
        <h2
          data-tc-editable="about_title"
          class="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#171412] leading-tight"
        >
          {{ copy.story.title }}
        </h2>
        <div data-tc-editable="about_text" class="space-y-4 text-base text-[#564B43] leading-relaxed">
          <p>{{ copy.story.p1 }}</p>
          <p>{{ copy.story.p2 }}</p>
        </div>

        <div class="grid sm:grid-cols-3 gap-4 pt-4">
          <div
            v-for="pillar in copy.story.pillars"
            :key="pillar.title"
            class="p-4 rounded-2xl bg-[#F8F4EE] border border-[#E2D5C5]"
          >
            <div class="w-9 h-9 rounded-xl bg-[#B85D3B]/12 text-[#B85D3B] flex items-center justify-center mb-3">
              <i class="fas text-sm" :class="pillar.icon"></i>
            </div>
            <h3 class="font-sans font-bold text-sm text-[#171412]">{{ pillar.title }}</h3>
            <p class="text-xs text-[#6B5E53] mt-1 leading-relaxed">{{ pillar.desc }}</p>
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
</script>
