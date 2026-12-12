import { createApp } from 'vue';
import './style.css';
import App from './App.vue';

const app = createApp(App);

// Subtle fade-up on scroll
const observer =
  typeof window !== 'undefined' && 'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      )
    : null;

app.directive('reveal', {
  mounted(el, binding) {
    el.classList.add('reveal');
    if (binding.value) el.style.transitionDelay = `${binding.value}ms`;
    if (observer) observer.observe(el);
    else el.classList.add('is-visible');
  },
  unmounted(el) {
    if (observer) observer.unobserve(el);
  },
});

app.mount('#app');
