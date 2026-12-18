<template>
  <Transition name="cookie">
    <div
      v-if="visible"
      role="dialog"
      aria-live="polite"
      :aria-label="t.title"
      class="fixed z-[60] bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-[380px] bg-[#F6F4EF] text-[#161412] border border-[#161412]/15 rounded-none"
    >
      <div class="p-6 sm:p-7">
        <p class="text-[10px] uppercase tracking-[0.22em] text-[#6B645C] mb-3">{{ t.title }}</p>
        <p class="text-[13px] font-light leading-relaxed text-[#161412]/80">
          {{ t.text }}
          <button
            type="button"
            @click="$emit('open-privacy')"
            class="underline underline-offset-4 hover:text-[#7C4A33] transition-colors cursor-pointer ml-1"
          >
            {{ t.policy }}
          </button>
        </p>
        <div class="mt-6 flex items-center justify-between gap-4">
          <button
            type="button"
            class="text-[11px] uppercase tracking-[0.2em] text-[#6B645C] hover:text-[#161412] border-b border-transparent hover:border-[#161412]/40 pb-0.5 transition-colors cursor-pointer"
            @click="$emit('open-cookies')"
          >
            {{ t.configure }}
          </button>
          <button
            type="button"
            class="text-[11px] uppercase tracking-[0.22em] bg-[#161412] text-[#F6F4EF] px-6 py-3 hover:bg-[#7C4A33] rounded-none transition-colors cursor-pointer"
            @click="decide('all')"
          >
            {{ t.accept }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  lang: { type: String, default: 'es' },
});
defineEmits(['open-privacy', 'open-cookies']);

const KEY = 'laseda_cookie_consent';

const COPY = {
  es: {
    title: 'Cookies',
    text: 'Usamos cookies esenciales para las reservas y para recordar tu idioma. Con tu permiso, también algunas analíticas para mejorar la web.',
    policy: 'Política de privacidad',
    configure: 'Configurar',
    accept: 'Aceptar',
  },
  ca: {
    title: 'Galetes',
    text: 'Fem servir galetes essencials per a les reserves i per recordar el teu idioma. Amb el teu permís, també algunes d’analítiques per millorar el web.',
    policy: 'Política de privacitat',
    configure: 'Configurar',
    accept: 'Acceptar',
  },
  en: {
    title: 'Cookies',
    text: 'We use essential cookies for reservations and to remember your language. With your permission, also a few analytics cookies to improve the site.',
    policy: 'Data Privacy',
    configure: 'Settings',
    accept: 'Accept',
  },
};

const t = computed(() => COPY[props.lang] || COPY.es);
const visible = ref(false);

const onConsent = () => {
  visible.value = false;
};

onMounted(() => {
  window.addEventListener('laseda:cookie-consent', onConsent);
  try {
    if (!localStorage.getItem(KEY)) setTimeout(() => (visible.value = true), 1200);
  } catch {
    visible.value = true;
  }
});

onUnmounted(() => {
  window.removeEventListener('laseda:cookie-consent', onConsent);
});

const decide = (value) => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ value, at: new Date().toISOString() }));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent('laseda:cookie-consent', { detail: value }));
  visible.value = false;
};
</script>

<style scoped>
.cookie-enter-active,
.cookie-leave-active {
  transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.cookie-enter-from,
.cookie-leave-to {
  opacity: 0;
  transform: translateY(16px);
}
</style>
