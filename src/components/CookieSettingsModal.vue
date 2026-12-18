<template>
  <Transition name="fade">
    <div
      v-if="open"
      class="fixed inset-0 z-[70] bg-[#12110F]/75 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
      @click.self="$emit('close')"
    >
      <div class="bg-[#F6F4EF] border border-[#161412]/15 rounded-none text-[#161412] w-full max-w-xl max-h-[88vh] flex flex-col">
        <!-- Header -->
        <div class="px-7 sm:px-9 py-6 border-b border-[#161412]/12 flex items-start justify-between gap-6 shrink-0">
          <div>
            <p class="text-[10px] uppercase tracking-[0.22em] text-[#6B645C] mb-1.5">{{ t.kicker }}</p>
            <h3 class="font-serif text-2xl sm:text-[30px] font-light text-[#161412] leading-tight">
              {{ t.title }}
            </h3>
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

        <!-- Body -->
        <div class="px-7 sm:px-9 py-6 overflow-y-auto space-y-6 text-[13px] font-light leading-[1.7] text-[#6B645C]">
          <p>{{ t.intro }}</p>

          <div class="divide-y divide-[#161412]/12 border-y border-[#161412]/12">
            <!-- Necessary -->
            <div class="py-5 space-y-2">
              <div class="flex items-center justify-between gap-4">
                <span class="font-serif text-lg font-normal text-[#161412]">{{ t.necessary.title }}</span>
                <span class="text-[10px] uppercase tracking-[0.2em] text-[#6B645C]">{{ t.alwaysActive }}</span>
              </div>
              <p>{{ t.necessary.desc }}</p>
            </div>

            <!-- Statistics -->
            <div class="py-5 space-y-2">
              <div class="flex items-center justify-between gap-4">
                <label for="cookie-stats" class="font-serif text-lg font-normal text-[#161412] cursor-pointer">
                  {{ t.statistics.title }}
                </label>
                <button
                  id="cookie-stats"
                  type="button"
                  role="switch"
                  :aria-checked="statistics"
                  @click="statistics = !statistics"
                  class="relative w-10 h-5 transition-colors cursor-pointer shrink-0 border"
                  :class="statistics ? 'bg-[#161412] border-[#161412]' : 'bg-transparent border-[#161412]/35'"
                >
                  <span
                    class="block w-3.5 h-3.5 transition-transform duration-200"
                    :class="statistics ? 'translate-x-5 bg-[#F6F4EF]' : 'translate-x-0.5 bg-[#161412]'"
                  ></span>
                </button>
              </div>
              <p>{{ t.statistics.desc }}</p>
            </div>

            <!-- Marketing -->
            <div class="py-5 space-y-2">
              <div class="flex items-center justify-between gap-4">
                <label for="cookie-mkt" class="font-serif text-lg font-normal text-[#161412] cursor-pointer">
                  {{ t.marketing.title }}
                </label>
                <button
                  id="cookie-mkt"
                  type="button"
                  role="switch"
                  :aria-checked="marketing"
                  @click="marketing = !marketing"
                  class="relative w-10 h-5 transition-colors cursor-pointer shrink-0 border"
                  :class="marketing ? 'bg-[#161412] border-[#161412]' : 'bg-transparent border-[#161412]/35'"
                >
                  <span
                    class="block w-3.5 h-3.5 transition-transform duration-200"
                    :class="marketing ? 'translate-x-5 bg-[#F6F4EF]' : 'translate-x-0.5 bg-[#161412]'"
                  ></span>
                </button>
              </div>
              <p>{{ t.marketing.desc }}</p>
            </div>
          </div>

          <p class="text-xs">
            {{ t.moreInfo }}
            <button
              type="button"
              @click="$emit('open-privacy')"
              class="text-[#161412] underline underline-offset-4 hover:text-[#7C4A33] transition-colors cursor-pointer ml-1"
            >
              {{ t.privacyLink }}
            </button>.
          </p>
        </div>

        <!-- Footer actions -->
        <div class="px-7 sm:px-9 py-5 border-t border-[#161412]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            @click="save(false)"
            class="text-[11px] uppercase tracking-[0.2em] text-[#161412] border border-[#161412]/30 hover:border-[#161412] px-5 py-3 transition-colors cursor-pointer"
          >
            {{ t.saveBtn }}
          </button>
          <button
            type="button"
            @click="save(true)"
            class="text-[11px] uppercase tracking-[0.22em] bg-[#161412] text-[#F6F4EF] hover:bg-[#7C4A33] px-6 py-3 transition-colors cursor-pointer"
          >
            {{ t.acceptAllBtn }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue';

const props = defineProps({
  open: { type: Boolean, default: false },
  lang: { type: String, default: 'es' },
});
const emit = defineEmits(['close', 'open-privacy', 'saved']);

const KEY = 'laseda_cookie_consent';
const statistics = ref(false);
const marketing = ref(false);

const loadSaved = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed.value === 'all') {
      statistics.value = true;
      marketing.value = true;
    } else if (typeof parsed.statistics === 'boolean' || typeof parsed.marketing === 'boolean') {
      statistics.value = !!parsed.statistics;
      marketing.value = !!parsed.marketing;
    } else {
      statistics.value = false;
      marketing.value = false;
    }
  } catch {
    /* ignore */
  }
};

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) loadSaved();
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }
);

onUnmounted(() => {
  document.body.style.overflow = '';
});

const save = (acceptAll) => {
  const payload = {
    value: acceptAll ? 'all' : 'custom',
    necessary: true,
    statistics: acceptAll ? true : statistics.value,
    marketing: acceptAll ? true : marketing.value,
    at: new Date().toISOString(),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(payload));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent('laseda:cookie-consent', { detail: payload }));
  emit('saved', payload);
  emit('close');
};

const COPY = {
  es: {
    kicker: 'Configuración de Cookies',
    title: 'Opciones de Privacidad',
    intro:
      'Utilizamos cookies para hacer nuestros servicios lo más atractivos posible y ofrecer funciones específicas. Son pequeños archivos de texto almacenados en tu dispositivo. Puedes elegir qué tipos de cookies deseas aceptar.',
    alwaysActive: 'Siempre activas',
    necessary: {
      title: 'Necesarias',
      desc: 'Son imprescindibles para las funciones básicas del sitio web, como la seguridad o el soporte técnico. Algunas se eliminan al cerrar el navegador (cookies de sesión) y otras permanecen almacenadas para reconocer tu navegador en futuras visitas (cookies persistentes).',
    },
    statistics: {
      title: 'Estadísticas',
      desc: 'Para comprender mejor a nuestros clientes, almacenamos datos con fines analíticos. Por ejemplo, para entender patrones de navegación y optimizar nuestros servicios y contenidos.',
    },
    marketing: {
      title: 'Marketing',
      desc: 'También permitimos que terceros coloquen cookies en nuestras páginas para ofrecer publicidad personalizada en redes sociales u otros fines de marketing. No son necesarias para el funcionamiento básico del sitio.',
    },
    moreInfo: 'Encontrarás más información en',
    privacyLink: 'nuestra declaración de privacidad',
    saveBtn: 'Guardar selección',
    acceptAllBtn: 'Aceptar todas',
  },
  ca: {
    kicker: 'Configuració de Galetes',
    title: 'Opcions de Privacitat',
    intro:
      'Utilitzem galetes per fer els nostres serveis tan atractius com sigui possible i oferir funcionalitats específiques. Són petits arxius de text emmagatzemats al teu dispositiu. Pots escollir quins tipus de galetes vols acceptar.',
    alwaysActive: 'Sempre actives',
    necessary: {
      title: 'Necessàries',
      desc: 'Són indispensables per al funcionament bàsic del web, com la seguretat o el suport. Algunes s’eliminen en tancar el navegador (galetes de sessió) i altres romanen al dispositiu per reconèixer el navegador en visites futures (galetes persistents).',
    },
    statistics: {
      title: 'Estadístiques',
      desc: 'Per entendre millor els nostres clients, emmagatzemem dades amb finalitats analítiques i optimitzar els nostres serveis i continguts.',
    },
    marketing: {
      title: 'Màrqueting',
      desc: 'Permetem que tercers col·loquin galetes per mostrar publicitat personalitzada a xarxes socials o altres finalitats de màrqueting. No són necessàries per al funcionament del servei.',
    },
    moreInfo: 'Trobaràs més informació a',
    privacyLink: 'la nostra declaració de privacitat',
    saveBtn: 'Desar selecció',
    acceptAllBtn: 'Acceptar totes',
  },
  en: {
    kicker: 'Cookie Settings',
    title: 'Privacy Options',
    intro:
      'We use cookies to make our services as attractive as possible and offer specific features. These are small text files stored on your computer or device. You can choose the types of cookies you want to accept.',
    alwaysActive: 'Always active',
    necessary: {
      title: 'Necessary',
      desc: 'These cookies are necessary for core features on our website to work, e.g. security-related or support functions. Some are deleted when your browser session ends (session cookies), while others remain stored so we can recognise your browser next time (persistent cookies).',
    },
    statistics: {
      title: 'Statistics',
      desc: 'To understand our customers better, we store data for analytical purposes — for example, to understand click patterns and optimise our services and content accordingly.',
    },
    marketing: {
      title: 'Marketing',
      desc: 'We also allow third-party companies to place cookies on our pages for personalised advertising on social media or other marketing purposes. These cookies are not necessary for the actual operation of our services.',
    },
    moreInfo: 'You find more related information in',
    privacyLink: 'our data privacy note',
    saveBtn: 'Save preferences',
    acceptAllBtn: 'Accept all',
  },
};

const t = computed(() => COPY[props.lang] || COPY.es);
</script>
