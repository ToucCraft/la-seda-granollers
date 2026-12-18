<template>
  <Transition name="fade">
    <div
      v-if="open"
      class="fixed inset-0 z-[70] bg-[#12110F]/75 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
      @click.self="$emit('close')"
    >
      <div class="bg-[#F6F4EF] border border-[#161412]/15 rounded-none text-[#161412] w-full max-w-2xl max-h-[85vh] flex flex-col">
        <div class="px-7 sm:px-9 py-6 border-b border-[#161412]/12 flex items-start justify-between gap-6 shrink-0">
          <div>
            <h3 class="font-serif text-2xl sm:text-[30px] font-light text-[#161412] leading-tight">
              {{ content.title }}
            </h3>
            <p class="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-[#6B645C]">
              {{ content.updated }}
            </p>
          </div>
          <button
            type="button"
            @click="$emit('close')"
            class="text-2xl font-light text-[#161412] hover:opacity-60 leading-none cursor-pointer"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div class="px-7 sm:px-9 py-7 overflow-y-auto space-y-7 text-[14px] font-light leading-[1.75] text-[#6B645C]">
          <section v-for="sec in content.sections" :key="sec.heading" class="space-y-3">
            <h4 class="font-serif text-xl font-normal text-[#161412] leading-snug">{{ sec.heading }}</h4>
            <p v-for="(p, idx) in sec.paragraphs" :key="idx" class="break-words">{{ p }}</p>
            <ul v-if="sec.bullets" class="list-disc pl-5 space-y-1.5">
              <li v-for="(b, idx) in sec.bullets" :key="idx">{{ b }}</li>
            </ul>
            <p v-for="(p, idx) in sec.afterBullets || []" :key="'a' + idx">{{ p }}</p>
          </section>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed, watch, onUnmounted } from 'vue';
import { PRIVACY_CONTENT } from '../data/privacy';

const props = defineProps({
  open: { type: Boolean, default: false },
  lang: { type: String, default: 'es' },
});
defineEmits(['close']);

const content = computed(() => PRIVACY_CONTENT[props.lang] || PRIVACY_CONTENT.es);

watch(
  () => props.open,
  (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }
);

onUnmounted(() => {
  document.body.style.overflow = '';
});
</script>
