<template>
  <div class="min-h-screen flex flex-col bg-[#F6F4EF] text-[#161412]">
    <Navbar
      :lang="lang"
      :copy="copy"
      @set-lang="setLang"
      @open-reserve="reserveOpen = true"
    />

    <main class="flex-1">
      <HeroSection :copy="copy" @open-reserve="reserveOpen = true" />
      <StorySection :copy="copy" />
      <MenuSection :copy="copy" :lang="lang" />
      <RooftopEventsSection :copy="copy" @open-reserve="reserveOpen = true" />
      <ReviewsSection :copy="copy" />
      <VisitContactSection :copy="copy" />
    </main>

    <FooterSection
      :copy="copy"
      @open-privacy="privacyOpen = true"
      @open-cookies="cookieSettingsOpen = true"
    />

    <ReservationModal
      :open="reserveOpen"
      :copy="copy"
      @close="reserveOpen = false"
    />

    <PrivacyModal
      :open="privacyOpen"
      :lang="lang"
      @close="privacyOpen = false"
    />

    <CookieSettingsModal
      :open="cookieSettingsOpen"
      :lang="lang"
      @close="cookieSettingsOpen = false"
      @open-privacy="cookieSettingsOpen = false; privacyOpen = true"
    />

    <CookieBanner
      :lang="lang"
      @open-privacy="privacyOpen = true"
      @open-cookies="cookieSettingsOpen = true"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { TRANSLATIONS } from './data/translations';
import Navbar from './components/Navbar.vue';
import HeroSection from './components/HeroSection.vue';
import StorySection from './components/StorySection.vue';
import MenuSection from './components/MenuSection.vue';
import RooftopEventsSection from './components/RooftopEventsSection.vue';
import ReviewsSection from './components/ReviewsSection.vue';
import VisitContactSection from './components/VisitContactSection.vue';
import FooterSection from './components/FooterSection.vue';
import ReservationModal from './components/ReservationModal.vue';
import PrivacyModal from './components/PrivacyModal.vue';
import CookieSettingsModal from './components/CookieSettingsModal.vue';
import CookieBanner from './components/CookieBanner.vue';

const VALID_LANGS = ['es', 'ca', 'en'];

const resolveInitialLang = () => {
  try {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get('lang') || '').toLowerCase();
    if (VALID_LANGS.includes(qLang)) return qLang;
    const saved = (localStorage.getItem('laseda_lang') || '').toLowerCase();
    if (VALID_LANGS.includes(saved)) return saved;
  } catch {
    /* ignore */
  }
  return 'es';
};

const lang = ref(resolveInitialLang());
const reserveOpen = ref(false);
const privacyOpen = ref(false);
const cookieSettingsOpen = ref(false);

const copy = computed(() => TRANSLATIONS[lang.value] || TRANSLATIONS.es);

const setLang = (code) => {
  if (!VALID_LANGS.includes(code)) return;
  lang.value = code;
  try {
    localStorage.setItem('laseda_lang', code);
    document.documentElement.lang = code;
  } catch {
    /* ignore */
  }
};
</script>
