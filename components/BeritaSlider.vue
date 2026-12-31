<template>
  <div>
    <div ref="sliderRef" class="berita-slick">
      <div v-for="item in beritaList" :key="item.id">
        <div class="card border-0 shadow-sm rounded-4 h-100 my-2">
          <div class="card-body p-4 d-flex flex-column">
            <div class="d-flex align-items-center justify-content-between mb-3 gap-2">
              <span class="badge rounded-pill text-bg-light border text-primary px-3 py-2">
                <i :class="item.ikon" class="me-1"></i> {{ item.kategori }}
              </span>
              <small class="text-muted text-nowrap">
                <i class="fa-regular fa-calendar me-1"></i>{{ item.tanggal }}
              </small>
            </div>
            <h6 class="fw-bold lh-base mb-2">{{ item.judul }}</h6>
            <p class="text-muted small mb-3 flex-grow-1">{{ item.ringkasan }}</p>
            <a
              :href="item.url || 'https://sirampog.brebeskab.go.id/'"
              target="_blank"
              rel="noopener"
              class="text-decoration-none fw-semibold small"
              style="color: var(--gov-primary);"
            >
              Baca selengkapnya <i class="fa-solid fa-arrow-up-right-from-square ms-1"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, nextTick } from 'vue'

interface BeritaItem {
  id: number
  judul: string
  tanggal: string
  kategori: string
  ringkasan: string
  ikon: string
  url?: string
}

defineProps<{
  beritaList: BeritaItem[]
}>()

const sliderRef = ref<HTMLElement | null>(null)

onMounted(async () => {
  await nextTick()
  const $ = (window as any).jQuery
  if ($ && sliderRef.value && typeof $(sliderRef.value).slick === 'function') {
    $(sliderRef.value).slick({
      dots: true,
      arrows: true,
      infinite: true,
      speed: 450,
      slidesToShow: 3,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 4500,
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1, arrows: false } }
      ]
    })
  }
})

onBeforeUnmount(() => {
  const $ = (window as any).jQuery
  if ($ && sliderRef.value && $(sliderRef.value).hasClass('slick-initialized')) {
    $(sliderRef.value).slick('unslick')
  }
})
</script>
