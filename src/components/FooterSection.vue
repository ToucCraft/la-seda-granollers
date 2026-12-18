<template>
  <footer class="border-t border-[#161412]/12 bg-[#F6F4EF] py-16 px-6 sm:px-12">
    <div class="max-w-[1320px] mx-auto grid md:grid-cols-3 gap-10 items-start">
      <div class="space-y-3">
        <p class="font-serif text-lg tracking-[0.28em] uppercase font-normal text-[#161412]">
          La Seda
        </p>
        <p class="text-[13px] font-light text-[#6B645C] leading-relaxed max-w-xs">
          {{ copy.footer.tagline }}
        </p>
      </div>

      <div class="space-y-1.5 text-[13px] font-light text-[#6B645C]">
        <p class="text-[#161412]">{{ RESTAURANT_INFO.address }}, {{ RESTAURANT_INFO.city }}</p>
        <p>
          <a :href="RESTAURANT_INFO.phoneHref" class="hover:text-[#161412] transition-colors">
            {{ RESTAURANT_INFO.phoneDisplay }}
          </a>
        </p>
        <p>
          <a :href="RESTAURANT_INFO.emailHref" class="hover:text-[#161412] transition-colors">
            {{ RESTAURANT_INFO.email }}
          </a>
        </p>
      </div>

      <div class="md:text-right space-y-3">
        <div class="flex flex-wrap md:justify-end items-center gap-x-6 gap-y-2">
          <button
            type="button"
            @click="$emit('open-cookies')"
            class="text-[11px] uppercase tracking-[0.2em] text-[#161412] border-b border-[#161412]/35 hover:border-[#161412] pb-0.5 cursor-pointer transition-colors"
          >
            {{ copy.footer.cookies }}
          </button>
          <button
            type="button"
            @click="$emit('open-privacy')"
            class="text-[11px] uppercase tracking-[0.2em] text-[#161412] border-b border-[#161412]/35 hover:border-[#161412] pb-0.5 cursor-pointer transition-colors"
          >
            {{ copy.footer.privacy }}
          </button>
          <button
            type="button"
            @click="imprintOpen = true"
            class="text-[11px] uppercase tracking-[0.2em] text-[#161412] border-b border-[#161412]/35 hover:border-[#161412] pb-0.5 cursor-pointer transition-colors"
          >
            {{ copy.footer.imprint }}
          </button>
        </div>
        <p class="text-xs font-light text-[#6B645C]">
          © {{ new Date().getFullYear() }} {{ copy.footer.rights }}
        </p>
      </div>
    </div>

    <div
      v-if="imprintOpen"
      @click.self="imprintOpen = false"
      class="fixed inset-0 z-50 bg-[#12110F]/75 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div class="bg-[#F6F4EF] border border-[#161412]/15 rounded-none p-8 max-w-lg w-full space-y-6">
        <div class="flex items-start justify-between gap-4 border-b border-[#161412]/12 pb-4">
          <h3 class="font-serif text-2xl font-light text-[#161412]">
            {{ copy.footer.imprintTitle }}
          </h3>
          <button
            type="button"
            @click="imprintOpen = false"
            class="text-2xl font-light text-[#161412] hover:opacity-60 leading-none cursor-pointer"
            :aria-label="copy.modal.close"
          >
            ×
          </button>
        </div>

        <dl class="divide-y divide-[#161412]/10 border-y border-[#161412]/10 text-sm font-light">
          <div class="py-2.5 flex justify-between gap-6">
            <dt class="text-[#6B645C]">First name</dt>
            <dd class="text-[#161412] text-right">{{ RESTAURANT_INFO.imprint.firstName }}</dd>
          </div>
          <div class="py-2.5 flex justify-between gap-6">
            <dt class="text-[#6B645C]">Last name</dt>
            <dd class="text-[#161412] text-right">{{ RESTAURANT_INFO.imprint.lastName }}</dd>
          </div>
          <div class="py-2.5 flex justify-between gap-6">
            <dt class="text-[#6B645C]">Street address</dt>
            <dd class="text-[#161412] text-right">{{ RESTAURANT_INFO.imprint.streetAddress }}</dd>
          </div>
          <div class="py-2.5 flex justify-between gap-6">
            <dt class="text-[#6B645C]">Postcode</dt>
            <dd class="text-[#161412] text-right">{{ RESTAURANT_INFO.imprint.postcode }}</dd>
          </div>
          <div class="py-2.5 flex justify-between gap-6">
            <dt class="text-[#6B645C]">City</dt>
            <dd class="text-[#161412] text-right">{{ RESTAURANT_INFO.imprint.city }}</dd>
          </div>
          <div class="py-2.5 flex justify-between gap-6">
            <dt class="text-[#6B645C]">Phone</dt>
            <dd class="text-[#161412] text-right">{{ RESTAURANT_INFO.imprint.phone }}</dd>
          </div>
          <div class="py-2.5 flex justify-between gap-6">
            <dt class="text-[#6B645C]">Email</dt>
            <dd class="text-[#161412] text-right break-all">{{ RESTAURANT_INFO.imprint.email }}</dd>
          </div>
          <div class="py-2.5 flex justify-between gap-6">
            <dt class="text-[#6B645C]">NIF / Tax ID</dt>
            <dd class="text-[#161412] text-right">{{ RESTAURANT_INFO.imprint.taxId }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue';
import { RESTAURANT_INFO } from '../data/translations';

defineProps({
  copy: { type: Object, required: true },
});
defineEmits(['open-privacy', 'open-cookies']);

const imprintOpen = ref(false);
</script>
