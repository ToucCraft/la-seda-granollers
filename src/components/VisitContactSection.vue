<template>
  <section id="contact" class="py-24 sm:py-32 lg:py-40 border-t border-line">
    <div class="container-x">
      <SectionHeader
        index="04"
        :kicker="copy.visit.kicker"
        :title="copy.visit.title"
      />

      <div class="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <!-- Info -->
        <div class="lg:col-span-6 space-y-14 min-w-0">
          <div v-reveal>
            <p class="label text-muted mb-6">{{ copy.visit.hoursTitle }}</p>
            <dl class="border-t border-line">
              <div
                v-for="row in copy.visit.hours"
                :key="row.days"
                class="py-5 border-b border-line flex flex-col sm:flex-row sm:justify-between gap-1.5 sm:gap-6 text-[15px]"
              >
                <dt>{{ row.days }}</dt>
                <dd class="text-muted sm:text-right">
                  <div v-for="slot in row.slots" :key="slot">{{ slot }}</div>
                </dd>
              </div>
            </dl>
          </div>

          <div v-reveal class="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div>
              <p class="label text-muted mb-4">{{ copy.visit.addressLabel }}</p>
              <p class="text-[15px] leading-relaxed">{{ info.address }}<br />{{ info.city }}</p>
              <a :href="info.mapsUrl" target="_blank" rel="noopener noreferrer" class="mt-4 inline-block label link-line">
                {{ copy.visit.openMap }} ↗
              </a>
            </div>
            <div class="space-y-6">
              <div>
                <p class="label text-muted mb-3">{{ copy.visit.phoneLabel }}</p>
                <a :href="info.phoneHref" class="text-[15px] link-line">{{ info.phoneDisplay }}</a>
              </div>
              <div>
                <p class="label text-muted mb-3">{{ copy.visit.emailLabel }}</p>
                <a :href="info.emailHref" class="text-[15px] link-line break-all">{{ info.email }}</a>
              </div>
              <div>
                <p class="label text-muted mb-3">Instagram</p>
                <a :href="info.instagramUrl" target="_blank" rel="noopener noreferrer" class="text-[15px] link-line">
                  {{ info.instagramHandle }} ↗
                </a>
              </div>
            </div>
          </div>

          <div v-reveal class="space-y-6 pt-6 border-t border-line">
            <div>
              <p class="label text-muted mb-3.5">{{ copy.visit.amenitiesTitle }}</p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="am in copy.visit.amenities"
                  :key="am.label"
                  class="px-3 py-1.5 text-[12px] text-ink/80 bg-white/55 border border-line rounded-[2px]"
                >
                  {{ am.label }}
                </span>
              </div>
            </div>

            <div>
              <p class="label text-muted mb-3.5">{{ copy.visit.paymentsTitle }}</p>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="pm in copy.visit.payments"
                  :key="pm"
                  class="px-2.5 py-1 text-[11px] tracking-wide text-muted bg-bone/70 rounded-[2px]"
                >
                  {{ pm }}
                </span>
              </div>
            </div>
          </div>

          <div v-reveal class="overflow-hidden aspect-[4/3] sm:aspect-[16/10] bg-bone border border-line rounded-[2px] shadow-[0_12px_36px_-20px_rgba(22,21,19,0.2)]">
            <iframe
              :src="info.mapsEmbedUrl"
              class="w-full h-full border-0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="La Seda Granollers"
            ></iframe>
          </div>
        </div>

        <!-- Form -->
        <div class="lg:col-span-5 lg:col-start-8 min-w-0">
          <div class="lg:sticky lg:top-28 bg-white/60 border border-line rounded-[2px] p-7 sm:p-10">
            <h3 v-reveal class="font-display text-[32px] sm:text-[36px] leading-tight">{{ copy.visit.formTitle }}</h3>
            <p v-reveal class="mt-4 text-[14px] text-muted leading-relaxed">{{ copy.visit.formSubtitle }}</p>

            <form data-tc-form @submit="onLocalSubmitCheck" class="mt-10 space-y-6">
              <input type="text" name="name" required :placeholder="copy.visit.namePlaceholder + ' *'" class="field" />
              <input type="email" name="email" required :placeholder="copy.visit.emailPlaceholder + ' *'" class="field" />
              <input type="tel" name="phone" :placeholder="copy.visit.phonePlaceholder" class="field" />
              <select name="subject" class="field cursor-pointer" :aria-label="copy.visit.subjectLabel">
                <option v-for="subj in copy.visit.subjects" :key="subj" :value="subj">{{ subj }}</option>
              </select>
              <textarea
                name="message"
                rows="4"
                required
                :placeholder="copy.visit.messagePlaceholder"
                class="field resize-none"
              ></textarea>

              <button type="submit" class="btn-dark w-full mt-4">
                {{ copy.visit.sendBtn }}
              </button>

              <p v-if="localNotice" class="text-[13px] text-muted text-center">{{ localNotice }}</p>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { RESTAURANT_INFO } from '../data/translations';
import SectionHeader from './SectionHeader.vue';

defineProps({
  copy: { type: Object, required: true },
});

const info = RESTAURANT_INFO;
const localNotice = ref('');

const onLocalSubmitCheck = (e) => {
  // In TouchCraft deployed containers, touchcraft-bridge.js intercepts [data-tc-form].
  // When previewing standalone without the bridge, prevent a page reload.
  if (!window.TouchCraft) {
    e.preventDefault();
    localNotice.value = '✓';
  }
};
</script>
