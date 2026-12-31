<template>
  <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
    <div class="card-body p-3 p-md-4">
      <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <div>
          <h5 class="fw-bold mb-1">
            <i class="fa-solid fa-map-location-dot text-success me-2"></i>
            Peta Wilayah &amp; Sebaran 13 Desa
          </h5>
          <p class="text-muted small mb-0">
            Klik penanda untuk melihat profil singkat desa dan pusat pemerintahan Kecamatan Sirampog.
          </p>
        </div>
        <span class="badge bg-light text-dark border px-3 py-2">
          <i class="fa-solid fa-layer-group me-1 text-primary"></i> Leaflet 1.9.4 + AwesomeMarkers
        </span>
      </div>
      <div ref="mapContainer" class="sirampog-map border"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

interface DesaItem {
  no: number
  nama: string
  status: string
  penduduk: number
  luasHa: number
  potensi: string
  lat: number
  lng: number
  kodePos: string
}

const props = defineProps<{
  desaList: DesaItem[]
}>()

const mapContainer = ref<HTMLElement | null>(null)
let mapInstance: any = null

onMounted(async () => {
  if (!mapContainer.value) return

  const L = (await import('leaflet')).default
  ;(window as any).L = L
  await import('leaflet.awesome-markers/dist/leaflet.awesome-markers.js')

  mapInstance = L.map(mapContainer.value, {
    center: [-7.202, 109.062],
    zoom: 12,
    scrollWheelZoom: false
  })

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors | Kec. Sirampog'
  }).addTo(mapInstance)

  const kantorIcon = (L as any).AwesomeMarkers.icon({
    icon: 'landmark',
    prefix: 'fa',
    markerColor: 'red',
    iconColor: 'white'
  })

  const desaIcon = (L as any).AwesomeMarkers.icon({
    icon: 'house-chimney',
    prefix: 'fa',
    markerColor: 'cadetblue',
    iconColor: 'white'
  })

  props.desaList.forEach((d) => {
    const isPusat = d.status === 'Pusat Kecamatan'
    const marker = L.marker([d.lat, d.lng], {
      icon: isPusat ? kantorIcon : desaIcon
    }).addTo(mapInstance)

    marker.bindPopup(`
      <div style="min-width: 200px;">
        <div class="fw-bold text-dark mb-1">
          ${isPusat ? '🏛️ Kantor Kecamatan &amp; ' : ''}Desa ${d.nama}
        </div>
        <div class="small text-muted mb-1">Status: <strong>${d.status}</strong></div>
        <div class="small">Penduduk: <strong>${d.penduduk.toLocaleString('id-ID')} jiwa</strong></div>
        <div class="small">Luas: <strong>${d.luasHa} Ha</strong></div>
        <div class="small mt-1 text-success">Potensi: ${d.potensi}</div>
      </div>
    `)
  })
})

onBeforeUnmount(() => {
  if (mapInstance) {
    mapInstance.remove()
    mapInstance = null
  }
})
</script>
