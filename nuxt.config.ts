export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  experimental: {
    appManifest: false
  },

  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Portal Resmi Kecamatan Sirampog — Kabupaten Brebes',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Website Resmi Pemerintah Kecamatan Sirampog, Kabupaten Brebes, Jawa Tengah. Informasi pelayanan publik, PPID Pembantu, struktur organisasi, berita kegiatan, statistik, dan profil 13 desa.'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/logo-brebes.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap'
        }
      ]
    }
  },

  css: [
    'bootstrap/dist/css/bootstrap.min.css',
    '@fortawesome/fontawesome-free/css/all.min.css',
    'leaflet/dist/leaflet.css',
    'leaflet.awesome-markers/dist/leaflet.awesome-markers.css',
    'slick-carousel/slick/slick.css',
    'slick-carousel/slick/slick-theme.css',
    'datatables.net-bs5/css/dataTables.bootstrap5.min.css',
    '~/assets/css/main.css'
  ]
})
