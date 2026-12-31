<template>
  <div class="card border-0 shadow-sm rounded-4">
    <div class="card-body p-3 p-md-4">
      <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <div>
          <h5 class="fw-bold mb-1">
            <i class="fa-solid fa-table-list text-primary me-2"></i>
            Direktori 13 Desa Kecamatan Sirampog
          </h5>
          <p class="text-muted small mb-0">
            Cari, urutkan, dan telusuri data wilayah administratif 13 desa (DataTables 2.3.2).
          </p>
        </div>
        <span class="badge bg-light text-dark border px-3 py-2">
          Total: {{ desaList.length }} Desa
        </span>
      </div>

      <div class="table-responsive">
        <table ref="tableRef" class="table table-hover align-middle w-100">
          <thead class="table-light">
            <tr>
              <th>No</th>
              <th>Nama Desa</th>
              <th>Status</th>
              <th>Penduduk (Jiwa)</th>
              <th>Luas (Ha)</th>
              <th>Potensi Unggulan</th>
              <th>Kode Pos</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="d in desaList" :key="d.no">
              <td>{{ d.no }}</td>
              <td class="fw-semibold">Desa {{ d.nama }}</td>
              <td>
                <span
                  class="badge rounded-pill"
                  :class="d.status === 'Pusat Kecamatan' ? 'text-bg-warning' : 'text-bg-light border text-dark'"
                >
                  {{ d.status }}
                </span>
              </td>
              <td>{{ d.penduduk.toLocaleString('id-ID') }}</td>
              <td>{{ d.luasHa.toLocaleString('id-ID') }}</td>
              <td class="small text-muted">{{ d.potensi }}</td>
              <td><code>{{ d.kodePos }}</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, nextTick } from 'vue'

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

defineProps<{
  desaList: DesaItem[]
}>()

const tableRef = ref<HTMLTableElement | null>(null)
let dtInstance: any = null

onMounted(async () => {
  await nextTick()
  const $ = (window as any).jQuery
  if ($ && tableRef.value && typeof $.fn.DataTable === 'function') {
    dtInstance = $(tableRef.value).DataTable({
      pageLength: 5,
      lengthMenu: [5, 10, 13],
      language: {
        search: 'Cari Desa:',
        lengthMenu: 'Tampilkan _MENU_ desa',
        info: 'Menampilkan _START_ - _END_ dari _TOTAL_ desa',
        paginate: {
          previous: 'Sebelumnya',
          next: 'Berikutnya'
        },
        zeroRecords: 'Data desa tidak ditemukan'
      }
    })
  }
})

onBeforeUnmount(() => {
  if (dtInstance) {
    dtInstance.destroy()
    dtInstance = null
  }
})
</script>
