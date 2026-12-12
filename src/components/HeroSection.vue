<template>
  <section
    id="top"
    class="relative min-h-[92vh] sm:min-h-screen w-full flex flex-col justify-end bg-[#12110F] text-[#F6F4EF] overflow-hidden"
  >
    <img
      src="/images/hero-dining.jpg"
      alt="La Seda Granollers dining room"
      class="absolute inset-0 w-full h-full object-cover object-center"
    />
    <div
      class="absolute inset-0 bg-gradient-to-b from-[#12110F]/45 via-[#12110F]/25 to-[#12110F]/80 pointer-events-none"
    ></div>

    <div class="relative z-10 max-w-[1320px] w-full mx-auto px-6 sm:px-12 pb-14 sm:pb-20 pt-36 fade-in">
      <p
        data-tc-editable="hero_eyebrow"
        class="text-[11px] uppercase tracking-[0.26em] text-[#F6F4EF]/75 mb-5 font-normal"
      >
        {{ copy.hero.eyebrow }}
      </p>

      <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <div class="lg:col-span-7">
          <h1
            data-tc-editable="hero_title"
            class="font-serif font-light text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.03] tracking-[-0.015em] text-[#F6F4EF]"
          >
            {{ copy.hero.title }}
          </h1>
        </div>

        <div class="lg:col-span-5 lg:pb-2 space-y-7">
          <p
            data-tc-editable="hero_subtitle"
            class="text-sm sm:text-[15px] font-light text-[#F6F4EF]/80 leading-relaxed max-w-md"
          >
            {{ copy.hero.subtitle }}
          </p>

          <div class="flex flex-wrap items-center gap-7">
            <button
              type="button"
              data-tc-editable="hero_cta"
              @click="$emit('open-reserve')"
              class="bg-[#F6F4EF] text-[#161412] hover:bg-white px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] rounded-none transition-colors cursor-pointer"
            >
              {{ copy.hero.ctaPrimary }}
            </button>
            <a
              href="#menu"
              class="text-[11px] uppercase tracking-[0.22em] text-[#F6F4EF] border-b border-[#F6F4EF]/45 hover:border-[#F6F4EF] pb-1.5 transition-colors"
            >
              {{ copy.hero.ctaSecondary }}
            </a>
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
