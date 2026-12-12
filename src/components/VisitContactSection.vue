<template>
  <section id="visit" class="py-24 sm:py-36 px-6 sm:px-12 bg-[#F6F4EF]">
    <div class="max-w-[1320px] mx-auto">
      <div class="mb-14">
        <p class="text-[11px] uppercase tracking-[0.24em] text-[#6B645C]">
          05 — {{ copy.visit.kicker }}
        </p>
        <h2 class="font-serif font-light text-4xl sm:text-5xl text-[#161412] mt-3">
          {{ copy.visit.title }}
        </h2>
      </div>

      <!-- Row 1: Hours, Contact, Amenities & Map -->
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-[#161412]/12">
        <div class="lg:col-span-5 space-y-10">
          <div>
            <p class="text-[10px] uppercase tracking-[0.22em] text-[#6B645C] mb-4">
              {{ copy.visit.hoursTitle }}
            </p>
            <div class="border-t border-[#161412]/12 divide-y divide-[#161412]/12">
              <div
                v-for="row in copy.visit.hours"
                :key="row.days"
                class="py-3.5 flex justify-between gap-4 text-sm"
              >
                <span class="font-light text-[#161412]">{{ row.days }}</span>
                <span class="font-light text-[#6B645C] tabular-nums text-right">
                  {{ row.slots.join(' · ') }}
                </span>
              </div>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-6 pt-2 text-sm font-light">
            <div class="sm:col-span-2">
              <p class="text-[10px] uppercase tracking-[0.22em] text-[#6B645C] mb-1.5">
                {{ copy.visit.addressLabel }}
              </p>
              <p class="text-[#161412]">
                {{ RESTAURANT_INFO.address }}, {{ RESTAURANT_INFO.city }}
              </p>
            </div>

            <div>
              <p class="text-[10px] uppercase tracking-[0.22em] text-[#6B645C] mb-1.5">
                {{ copy.visit.phoneLabel }}
              </p>
              <a
                :href="RESTAURANT_INFO.phoneHref"
                class="text-[#161412] hover:border-b hover:border-[#161412] transition-colors"
              >
                {{ RESTAURANT_INFO.phoneDisplay }}
              </a>
            </div>

            <div>
              <p class="text-[10px] uppercase tracking-[0.22em] text-[#6B645C] mb-1.5">
                {{ copy.visit.emailLabel }}
              </p>
              <a
                :href="RESTAURANT_INFO.emailHref"
                class="text-[#161412] hover:border-b hover:border-[#161412] transition-colors break-all"
              >
                {{ RESTAURANT_INFO.email }}
              </a>
            </div>
          </div>

          <div class="space-y-4 pt-2 border-t border-[#161412]/12">
            <div>
              <p class="text-[10px] uppercase tracking-[0.22em] text-[#6B645C] mb-1.5">
                {{ copy.visit.amenitiesTitle }}
              </p>
              <p class="text-[13px] font-light text-[#6B645C] leading-relaxed">
                {{ copy.visit.amenities.map((a) => a.label).join(' · ') }}
              </p>
            </div>

            <div>
              <p class="text-[10px] uppercase tracking-[0.22em] text-[#6B645C] mb-1.5">
                {{ copy.visit.paymentsTitle }}
              </p>
              <p class="text-[13px] font-light text-[#6B645C] leading-relaxed">
                {{ copy.visit.payments.join(' · ') }}
              </p>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 flex flex-col">
          <iframe
            :src="RESTAURANT_INFO.mapsEmbedUrl"
            title="La Seda Granollers location map"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            class="w-full h-[380px] sm:h-[440px] border border-[#161412]/12 grayscale contrast-[1.04] hover:grayscale-0 transition-all duration-700 bg-[#EDEAE2] rounded-none"
          ></iframe>
          <a
            :href="RESTAURANT_INFO.mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-3 self-end text-[11px] uppercase tracking-[0.2em] text-[#161412] border-b border-[#161412]/35 hover:border-[#161412] pb-0.5 transition-colors"
          >
            {{ copy.visit.openMap }} →
          </a>
        </div>
      </div>

      <!-- Row 2: Minimalist CRM Contact Form -->
      <div class="pt-20 grid lg:grid-cols-12 gap-12 items-start">
        <div class="lg:col-span-5 space-y-4">
          <h3 class="font-serif font-light text-3xl sm:text-4xl text-[#161412] leading-tight">
            {{ copy.visit.formTitle }}
          </h3>
          <p class="text-sm font-light text-[#6B645C] leading-relaxed max-w-md">
            {{ copy.visit.formSubtitle }}
          </p>
        </div>

        <div class="lg:col-span-7">
          <form data-tc-form class="space-y-7">
            <div class="grid sm:grid-cols-2 gap-7">
              <div>
                <input
                  type="text"
                  name="name"
                  required
                  :placeholder="copy.visit.namePlaceholder"
                  class="w-full bg-transparent border-0 border-b border-[#161412]/25 focus:border-[#161412] focus:outline-none rounded-none px-0 py-3 text-sm font-light text-[#161412] placeholder:text-[#6B645C]/60 transition-colors"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  required
                  :placeholder="copy.visit.emailPlaceholder"
                  class="w-full bg-transparent border-0 border-b border-[#161412]/25 focus:border-[#161412] focus:outline-none rounded-none px-0 py-3 text-sm font-light text-[#161412] placeholder:text-[#6B645C]/60 transition-colors"
                />
              </div>
            </div>

            <div class="grid sm:grid-cols-2 gap-7">
              <div>
                <input
                  type="tel"
                  name="phone"
                  :placeholder="copy.visit.phonePlaceholder"
                  class="w-full bg-transparent border-0 border-b border-[#161412]/25 focus:border-[#161412] focus:outline-none rounded-none px-0 py-3 text-sm font-light text-[#161412] placeholder:text-[#6B645C]/60 transition-colors"
                />
              </div>

              <div>
                <select
                  name="subject"
                  aria-label="Subject"
                  class="w-full bg-transparent border-0 border-b border-[#161412]/25 focus:border-[#161412] focus:outline-none rounded-none px-0 py-3 text-sm font-light text-[#161412] transition-colors cursor-pointer"
                >
                  <option
                    v-for="subj in copy.visit.subjects"
                    :key="subj"
                    :value="subj"
                    class="bg-[#F6F4EF] text-[#161412]"
                  >
                    {{ subj }}
                  </option>
                </select>
              </div>
            </div>

            <div>
              <textarea
                name="message"
                rows="3"
                required
                :placeholder="copy.visit.messagePlaceholder"
                class="w-full bg-transparent border-0 border-b border-[#161412]/25 focus:border-[#161412] focus:outline-none rounded-none px-0 py-3 text-sm font-light text-[#161412] placeholder:text-[#6B645C]/60 transition-colors resize-none"
              ></textarea>
            </div>

            <div class="pt-2">
              <button
                type="submit"
                class="bg-[#161412] hover:bg-[#7C4A33] text-[#F6F4EF] px-9 py-4 text-[11px] uppercase tracking-[0.22em] rounded-none transition-colors cursor-pointer"
              >
                {{ copy.visit.sendBtn }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { RESTAURANT_INFO } from '../data/translations';

defineProps({
  copy: { type: Object, required: true },
});
</script>
