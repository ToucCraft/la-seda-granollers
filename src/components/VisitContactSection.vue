<template>
  <section id="contact" class="py-20 sm:py-28 bg-[#F8F4EE]">
    <div class="max-w-7xl mx-auto px-5 sm:px-8">
      <div class="max-w-2xl mb-12 space-y-2">
        <p class="text-xs font-bold uppercase tracking-[0.22em] text-[#B85D3B]">
          {{ copy.visit.kicker }}
        </p>
        <h2 class="font-display text-3xl sm:text-5xl font-bold text-[#171412]">
          {{ copy.visit.title }}
        </h2>
      </div>

      <div class="grid lg:grid-cols-12 gap-8 items-start">
        <!-- Left Info Column: Hours, Amenities, Payments, Map -->
        <div class="lg:col-span-6 space-y-6">
          <!-- Opening Hours -->
          <div class="p-6 sm:p-7 rounded-3xl bg-white border border-[#E2D5C5] space-y-4">
            <h3 class="font-display text-xl font-bold text-[#171412] flex items-center gap-2.5">
              <i class="far fa-clock text-[#B85D3B] text-base"></i>
              <span>{{ copy.visit.hoursTitle }}</span>
            </h3>
            <div class="divide-y divide-[#EFE7DC]">
              <div
                v-for="row in copy.visit.hours"
                :key="row.days"
                class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
              >
                <span class="font-semibold text-[#171412]">{{ row.days }}</span>
                <div class="text-[#564B43] font-medium sm:text-right">
                  <div v-for="slot in row.slots" :key="slot">{{ slot }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Links + Amenities + Payments -->
          <div class="p-6 sm:p-7 rounded-3xl bg-white border border-[#E2D5C5] space-y-6">
            <div class="grid sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p class="text-[10px] font-bold uppercase tracking-wider text-[#8C7B6E]">{{ copy.visit.addressLabel }}</p>
                <p class="font-semibold text-[#171412] mt-1">{{ info.address }}</p>
                <p class="text-xs text-[#6B5E53]">{{ info.city }}</p>
              </div>
              <div>
                <p class="text-[10px] font-bold uppercase tracking-wider text-[#8C7B6E]">{{ copy.visit.phoneLabel }}</p>
                <a :href="info.phoneHref" class="font-semibold text-[#B85D3B] hover:underline block mt-1">
                  {{ info.phoneDisplay }}
                </a>
              </div>
              <div>
                <p class="text-[10px] font-bold uppercase tracking-wider text-[#8C7B6E]">{{ copy.visit.emailLabel }}</p>
                <a :href="info.emailHref" class="font-semibold text-[#171412] hover:text-[#B85D3B] break-all block mt-1 text-xs">
                  {{ info.email }}
                </a>
              </div>
            </div>

            <div class="silk-rule"></div>

            <div>
              <p class="text-[11px] font-bold uppercase tracking-wider text-[#8C7B6E] mb-3">
                {{ copy.visit.amenitiesTitle }}
              </p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="am in copy.visit.amenities"
                  :key="am.label"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8F4EE] border border-[#E2D5C5] text-xs font-medium text-[#2A2521]"
                >
                  <i class="fas text-[11px] text-[#B85D3B]" :class="am.icon"></i>
                  <span>{{ am.label }}</span>
                </span>
              </div>
            </div>

            <div>
              <p class="text-[11px] font-bold uppercase tracking-wider text-[#8C7B6E] mb-2.5">
                {{ copy.visit.paymentsTitle }}
              </p>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="pm in copy.visit.payments"
                  :key="pm"
                  class="px-2.5 py-1 rounded-md bg-[#EFE7DC] text-[11px] font-semibold text-[#564B43]"
                >
                  {{ pm }}
                </span>
              </div>
            </div>
          </div>

          <!-- Embedded Map -->
          <div class="rounded-3xl overflow-hidden border border-[#E2D5C5] bg-white shadow-sm">
            <iframe
              :src="info.mapsEmbedUrl"
              class="w-full h-56 border-0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="La Seda Granollers Map"
            ></iframe>
            <div class="px-5 py-3 flex items-center justify-between text-xs bg-white border-t border-[#EFE7DC]">
              <span class="font-medium text-[#564B43]">{{ info.address }}, {{ info.city }}</span>
              <a
                :href="info.mapsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="font-bold text-[#B85D3B] hover:underline inline-flex items-center gap-1"
              >
                <span>{{ copy.visit.openMap }}</span>
                <i class="fas fa-arrow-up-right-from-square text-[10px]"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- Right Column: TouchCraft CRM Form -->
        <div class="lg:col-span-6 p-7 sm:p-9 rounded-3xl bg-white border border-[#E2D5C5] shadow-sm">
          <div class="space-y-2 mb-6">
            <h3 class="font-display text-2xl sm:text-3xl font-bold text-[#171412]">
              {{ copy.visit.formTitle }}
            </h3>
            <p class="text-sm text-[#564B43]">
              {{ copy.visit.formSubtitle }}
            </p>
          </div>

          <form data-tc-form @submit="onLocalSubmitCheck" class="space-y-4">
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-[11px] font-bold uppercase tracking-wider text-[#6B5E53] mb-1.5">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  :placeholder="copy.visit.namePlaceholder"
                  class="w-full px-4 py-3 rounded-xl bg-[#F8F4EE] border border-[#E2D5C5] text-sm text-[#171412] focus:outline-none focus:border-[#B85D3B]"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold uppercase tracking-wider text-[#6B5E53] mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  :placeholder="copy.visit.emailPlaceholder"
                  class="w-full px-4 py-3 rounded-xl bg-[#F8F4EE] border border-[#E2D5C5] text-sm text-[#171412] focus:outline-none focus:border-[#B85D3B]"
                />
              </div>
            </div>

            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-[11px] font-bold uppercase tracking-wider text-[#6B5E53] mb-1.5">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  :placeholder="copy.visit.phonePlaceholder"
                  class="w-full px-4 py-3 rounded-xl bg-[#F8F4EE] border border-[#E2D5C5] text-sm text-[#171412] focus:outline-none focus:border-[#B85D3B]"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold uppercase tracking-wider text-[#6B5E53] mb-1.5">
                  {{ copy.visit.subjectLabel }}
                </label>
                <select
                  name="subject"
                  class="w-full px-4 py-3 rounded-xl bg-[#F8F4EE] border border-[#E2D5C5] text-sm text-[#171412] focus:outline-none focus:border-[#B85D3B]"
                >
                  <option v-for="subj in copy.visit.subjects" :key="subj" :value="subj">
                    {{ subj }}
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-bold uppercase tracking-wider text-[#6B5E53] mb-1.5">
                Message *
              </label>
              <textarea
                name="message"
                rows="4"
                required
                :placeholder="copy.visit.messagePlaceholder"
                class="w-full px-4 py-3 rounded-xl bg-[#F8F4EE] border border-[#E2D5C5] text-sm text-[#171412] focus:outline-none focus:border-[#B85D3B]"
              ></textarea>
            </div>

            <button
              type="submit"
              class="w-full py-4 rounded-full bg-[#B85D3B] hover:bg-[#9A482A] text-white text-sm font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <i class="fas fa-paper-plane text-xs"></i>
              <span>{{ copy.visit.sendBtn }}</span>
            </button>

            <p v-if="localNotice" class="text-xs text-emerald-700 font-medium text-center pt-1">
              {{ localNotice }}
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { RESTAURANT_INFO } from '../data/translations';

defineProps({
  copy: { type: Object, required: true },
});

const info = RESTAURANT_INFO;
const localNotice = ref('');

const onLocalSubmitCheck = (e) => {
  // In TouchCraft deployed containers, touchcraft-bridge.js intercepts [data-tc-form].
  // When previewing purely standalone without the bridge, prevent a page reload.
  if (!window.TouchCraft) {
    e.preventDefault();
    localNotice.value = 'Inquiry prepared — live TouchCraft CRM delivery activates upon deploy.';
  }
};
</script>
