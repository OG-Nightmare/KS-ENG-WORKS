import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://ksengineeringwork.com',
  output: 'static',
  adapter: vercel(),
  security: {
    checkOrigin: false,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin') && !page.includes('/api/'),
    }),
  ],
  redirects: {
    '/projects-by-us': '/projects',
    '/about-us': '/about',
    '/contact-us': '/contact',
    '/vehicles/ob-dsng-vans': '/solutions/ob-dsng-vans',
    '/vehicles/mobile-medical-vans': '/solutions/mobile-medical-vehicles',
    '/vehicles/expandable-exhibition-vans': '/solutions/expandable-vehicles',
    '/vehicles/custom-utility-armored-vans': '/solutions/custom-special-purpose-vehicles',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
