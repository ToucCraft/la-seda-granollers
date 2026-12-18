<template>
  <section id="story" class="py-24 sm:py-36 px-6 sm:px-12 bg-[#F6F4EF]">
    <div class="max-w-[1320px] mx-auto">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div class="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <p class="text-[11px] uppercase tracking-[0.24em] text-[#6B645C]">
            01 — {{ copy.story.kicker }}
          </p>

          <h2
            data-tc-editable="about_title"
            class="font-serif font-light text-3xl sm:text-5xl leading-[1.08] text-[#161412]"
          >
            {{ copy.story.title }}
          </h2>

          <p
            data-tc-editable="about_text"
            class="text-[15px] font-light leading-[1.8] text-[#161412]/85 pt-2"
          >
            {{ copy.story.p1 }}
          </p>

          <p class="text-[14.5px] font-light leading-[1.8] text-[#6B645C]">
            {{ copy.story.p2 }}
          </p>
        </div>

        <div class="lg:col-span-7 space-y-12">
          <figure>
            <img
              src="/images/dish-pulpo.jpg"
              alt="Pop a la brasa amb parmentier de patata en La Seda Granollers"
              class="w-full aspect-[4/3] object-cover object-center bg-[#EDEAE2] rounded-none"
            />
            <figcaption class="mt-3 flex justify-between text-[11px] uppercase tracking-[0.18em] text-[#6B645C]">
              <span>01 — Pop a la Brasa</span>
              <span>Granollers</span>
            </figcaption>
          </figure>

          <figure class="sm:w-4/5 sm:ml-auto">
            <img
              src="/images/dish-burrata-salad.jpg"
              alt="Tomàquets i burrata cremosa en La Seda Granollers"
              class="w-full aspect-[4/3] object-cover object-center bg-[#EDEAE2] rounded-none"
            />
            <figcaption class="mt-3 flex justify-between text-[11px] uppercase tracking-[0.18em] text-[#6B645C]">
              <span>02 — Burrata &amp; Temporada</span>
              <span>Seasonal Harvest</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div class="mt-20 sm:mt-28 pt-12 border-t border-[#161412]/12 grid md:grid-cols-3 gap-10 lg:gap-14">
        <div
          v-for="(pillar, idx) in copy.story.pillars"
          :key="pillar.title"
          class="space-y-3"
        >
          <span class="text-[11px] uppercase tracking-[0.22em] text-[#6B645C] block">
            {{ ['I.', 'II.', 'III.'][idx] || '' }}
          </span>
          <h3 class="font-serif text-2xl font-normal text-[#161412]">
            {{ pillar.title }}
          </h3>
          <p class="text-sm font-light text-[#6B645C] leading-relaxed">
            {{ pillar.desc }}
          </p>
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
