<template>
  <Transition name="cookie">
    <div
      v-if="visible"
      role="dialog"
      aria-live="polite"
      :aria-label="t.title"
      class="fixed z-[60] bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-[380px] bg-paper text-ink border border-line shadow-[0_20px_60px_-20px_rgba(22,21,19,0.35)]"
    >
      <div class="p-6 sm:p-7">
        <p class="label text-muted mb-3">{{ t.title }}</p>
        <p class="text-[13px] leading-relaxed text-ink/80">
          {{ t.text }}
        </p>
        <div class="mt-6 flex items-center justify-between gap-4">
          <button type="button" class="label link-line text-muted hover:text-ink transition-colors cursor-pointer" @click="decide('essential')">
            {{ t.essential }}
          </button>
          <button type="button" class="label bg-ink text-paper px-6 py-3 hover:bg-rust transition-colors cursor-pointer" @click="decide('all')">
            {{ t.accept }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';

const props = defineProps({
  lang: { type: String, default: 'es' },
});

const KEY = 'laseda_cookie_consent';

const COPY = {
  es: {
    title: 'Cookies',
    text: 'Usamos cookies esenciales para las reservas y para recordar tu idioma. Con tu permiso, también algunas analíticas para mejorar la web.',
    essential: 'Solo esenciales',
    accept: 'Aceptar',
  },
  ca: {
    title: 'Galetes',
    text: 'Fem servir galetes essencials per a les reserves i per recordar el teu idioma. Amb el teu permís, també algunes d’analítiques per millorar el web.',
    essential: 'Només essencials',
    accept: 'Acceptar',
  },
  en: {
    title: 'Cookies',
    text: 'We use essential cookies for reservations and to remember your language. With your permission, also a few analytics cookies to improve the site.',
    essential: 'Essential only',
    accept: 'Accept',
  },
};

const t = computed(() => COPY[props.lang] || COPY.es);
const visible = ref(false);

onMounted(() => {
  try {
    if (!localStorage.getItem(KEY)) setTimeout(() => (visible.value = true), 1200);
  } catch {
    visible.value = true;
  }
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
