<template>
  <div class="row g-4">
    <div class="col-lg-7">
      <div class="card border-0 shadow-sm rounded-4 h-100">
        <div class="card-body p-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h5 class="fw-bold mb-1">Distribusi Penduduk per Kelompok Usia</h5>
              <p class="text-muted small mb-0">Data Agregat Kecamatan Sirampog (Chart.js)</p>
            </div>
            <span class="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">
              <i class="fa-solid fa-chart-column me-1"></i> Demografi
            </span>
          </div>
          <div style="height: 280px;">
            <canvas ref="barCanvas"></canvas>
          </div>
        </div>
      </div>
    </div>

    <div class="col-lg-5">
      <div class="card border-0 shadow-sm rounded-4 h-100">
        <div class="card-body p-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h5 class="fw-bold mb-1">Sektor Ekonomi Warga</h5>
              <p class="text-muted small mb-0">Dominasi Hortikultura &amp; UMKM (%)</p>
            </div>
            <span class="badge bg-success-subtle text-success rounded-pill px-3 py-2">
              <i class="fa-solid fa-chart-pie me-1"></i> Ekonomi
            </span>
          </div>
          <div style="height: 280px;">
            <canvas ref="doughnutCanvas"></canvas>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const props = defineProps<{
  statistik: {
    kategoriPenduduk: string[]
    jumlahPerUsia: number[]
    sektorEkonomi: string[]
    persentaseEkonomi: number[]
  }
}>()

const barCanvas = ref<HTMLCanvasElement | null>(null)
const doughnutCanvas = ref<HTMLCanvasElement | null>(null)
let barChart: any = null
let doughnutChart: any = null

onMounted(async () => {
  const { default: Chart } = await import('chart.js/auto')

  if (barCanvas.value) {
    barChart = new Chart(barCanvas.value, {
      type: 'bar',
      data: {
        labels: props.statistik.kategoriPenduduk,
        datasets: [
          {
            label: 'Jumlah Penduduk (Jiwa)',
            data: props.statistik.jumlahPerUsia,
            backgroundColor: '#0f4c5c',
            borderRadius: 8,
            maxBarThickness: 44
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(0,0,0,0.05)' }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    })
  }

  if (doughnutCanvas.value) {
    doughnutChart = new Chart(doughnutCanvas.value, {
      type: 'doughnut',
      data: {
        labels: props.statistik.sektorEkonomi,
        datasets: [
          {
            data: props.statistik.persentaseEkonomi,
            backgroundColor: ['#1b7f79', '#0f4c5c', '#e09f3e', '#94a3b8'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 12, padding: 14 }
          }
        }
      }
    })
  }
})

onBeforeUnmount(() => {
  barChart?.destroy()
  doughnutChart?.destroy()
})
</script>
