<template>
  <section id="rooftop" class="py-24 sm:py-36 px-6 sm:px-12 bg-[#12110F] text-[#F6F4EF]">
    <div class="max-w-[1320px] mx-auto">
      <div class="grid lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
        <div class="lg:col-span-7">
          <p class="text-[11px] uppercase tracking-[0.24em] text-[#F6F4EF]/55">
            03 — {{ copy.rooftop.kicker }}
          </p>
          <h2
            data-tc-editable="rooftop_title"
            class="font-serif font-light text-4xl sm:text-5xl leading-[1.06] text-[#F6F4EF] mt-3"
          >
            {{ copy.rooftop.title }}
          </h2>
        </div>

        <div class="lg:col-span-5">
          <p
            data-tc-editable="rooftop_text"
            class="text-[14.5px] font-light text-[#F6F4EF]/75 leading-[1.8]"
          >
            {{ copy.rooftop.desc }}
          </p>
        </div>
      </div>

      <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div class="lg:col-span-8">
          <img
            src="/images/rooftop-bar.jpg"
            alt="La Seda Granollers rooftop terrace at dusk"
            class="w-full aspect-[16/10] object-cover bg-[#1B1917] rounded-none"
          />
        </div>

        <div class="lg:col-span-4 space-y-10">
          <img
            src="/images/dish-burrata-boniato.jpg"
            alt="Moniato al forn amb burrata i avellanes en La Seda Granollers"
            class="w-full aspect-[4/3] object-cover object-center bg-[#1B1917] rounded-none"
          />

          <div class="divide-y divide-[#F6F4EF]/12 border-t border-b border-[#F6F4EF]/12">
            <div v-for="card in copy.rooftop.cards" :key="card.title" class="py-4">
              <h3 class="font-serif text-xl font-normal text-[#F6F4EF]">
                {{ card.title }}
              </h3>
              <p class="text-[13px] font-light text-[#F6F4EF]/65 mt-1 leading-relaxed">
                {{ card.desc }}
              </p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-6 pt-2">
            <button
              type="button"
              @click="$emit('open-reserve')"
              class="border border-[#F6F4EF]/70 hover:bg-[#F6F4EF] hover:text-[#12110F] px-6 py-3 text-[11px] uppercase tracking-[0.22em] rounded-none transition-colors cursor-pointer"
            >
              {{ copy.rooftop.reserveBtn }}
            </button>
            <a
              href="#visit"
              class="text-[11px] uppercase tracking-[0.22em] text-[#F6F4EF]/80 border-b border-[#F6F4EF]/35 hover:border-[#F6F4EF] pb-1 transition-colors"
            >
              {{ copy.rooftop.inquireBtn }}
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
