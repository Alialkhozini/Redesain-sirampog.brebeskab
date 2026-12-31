<template>
  <div>
    <!-- Pimpinan Kecamatan -->
    <div id="pimpinan" class="row g-4 mb-5 align-items-stretch">
      <div class="col-lg-8">
        <div class="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
          <div class="row g-0 align-items-stretch flex-grow-1">
            <div class="col-md-4 text-center p-4 bg-light d-flex flex-column justify-content-center align-items-center">
              <div class="camat-photo-frame mb-3 shadow-sm">
                <img
                  v-if="!photoError"
                  :src="camat.foto"
                  :alt="camat.nama"
                  class="w-100 h-100 object-fit-cover"
                  @error="photoError = true"
                />
                <div
                  v-else
                  class="w-100 h-100 d-flex flex-column align-items-center justify-content-center text-white"
                  style="background: linear-gradient(135deg, var(--gov-primary-dark), var(--gov-secondary));"
                >
                  <i class="fa-solid fa-user-tie fa-3x mb-2 opacity-75"></i>
                  <span class="small fw-semibold px-2 text-center">Camat Sirampog</span>
                </div>
              </div>
              <span class="badge bg-warning text-dark rounded-pill px-3 py-1 fw-semibold">
                {{ camat.jabatan }}
              </span>
            </div>
            <div class="col-md-8 p-4 d-flex flex-column justify-content-center">
              <span class="text-uppercase small fw-bold text-success">Profil Pimpinan Kecamatan</span>
              <h4 class="fw-bold mt-1 mb-1">{{ camat.nama }}</h4>
              <p class="small text-muted mb-3">
                <i class="fa-solid fa-briefcase me-1 text-primary"></i>
                {{ camat.riwayatSingkat }}
              </p>
              <blockquote class="blockquote mb-0 p-3 rounded-3 bg-light border-start border-4 border-warning">
                <p class="small text-dark mb-0 fst-italic">"{{ camat.sambutan }}"</p>
              </blockquote>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="card border-0 shadow-sm rounded-4 h-100">
          <div class="card-body p-4 d-flex flex-column justify-content-between">
            <div>
              <span class="text-uppercase small fw-bold text-success">Sekretariat Kecamatan</span>
              <h5 class="fw-bold mt-1 mb-3">Sekretaris Camat</h5>
              <div class="d-flex align-items-center gap-3 p-3 rounded-3 bg-light border mb-3">
                <div class="service-icon-box flex-shrink-0">
                  <i class="fa-solid fa-user-shield"></i>
                </div>
                <div>
                  <div class="fw-bold">{{ sekcam.nama }}</div>
                  <div class="small text-muted">{{ sekcam.jabatan }}</div>
                </div>
              </div>
              <p class="small text-muted mb-0">
                Membantu Camat dalam koordinasi teknis administratif Subbagian Program &amp; Keuangan, Subbagian Umum &amp; Kepegawaian, serta seluruh Seksi di Kecamatan Sirampog.
              </p>
            </div>
            <div class="mt-3 pt-3 border-top d-flex justify-content-between small">
              <span class="text-muted">Transparansi Pejabat</span>
              <a href="#ppid" class="fw-semibold text-decoration-none" style="color: var(--gov-primary);">
                LHKPN Camat &amp; Sekcam <i class="fa-solid fa-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Struktur Seksi & Subbagian beserta Anggota -->
    <div id="struktur">
      <div class="d-flex flex-wrap justify-content-between align-items-end mb-4 gap-2">
        <div>
          <span class="text-uppercase fw-bold small text-success">Susunan Organisasi &amp; Pegawai</span>
          <h3 class="fw-bold mt-1 mb-2">Subbagian, Seksi &amp; Staf Kecamatan Sirampog</h3>
          <div class="section-title-bar"></div>
        </div>
        <span class="badge bg-light text-dark border px-3 py-2">
          <i class="fa-solid fa-sitemap me-1 text-primary"></i> 2 Subbagian &amp; 4 Seksi
        </span>
      </div>

      <div class="row g-4">
        <div v-for="bagian in struktur" :key="bagian.unit" class="col-md-6 col-lg-4">
          <div class="card border-0 shadow-sm rounded-4 h-100">
            <div class="card-body p-4 d-flex flex-column">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="service-icon-box flex-shrink-0">
                  <i :class="bagian.ikon"></i>
                </div>
                <h6 class="fw-bold mb-0">{{ bagian.unit }}</h6>
              </div>

              <div class="p-3 rounded-3 mb-3" style="background-color: rgba(15, 76, 92, 0.06);">
                <div class="small text-uppercase fw-bold" style="color: var(--gov-primary); font-size: 0.7rem;">
                  {{ bagian.kepala.jabatan }}
                </div>
                <div class="fw-bold text-dark">{{ bagian.kepala.nama }}</div>
              </div>

              <div class="small fw-semibold text-muted mb-2">Anggota / Staf:</div>
              <ul class="list-unstyled small mb-0 d-grid gap-2">
                <li
                  v-for="staf in bagian.anggota"
                  :key="staf.nama"
                  class="d-flex align-items-start gap-2 pb-2 border-bottom border-light-subtle"
                >
                  <i class="fa-solid fa-circle-user text-secondary mt-1"></i>
                  <div>
                    <div class="fw-semibold text-dark">{{ staf.nama }}</div>
                    <div class="text-muted" style="font-size: 0.78rem;">{{ staf.jabatan }}</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  camat: {
    nama: string
    jabatan: string
    riwayatSingkat: string
    foto: string
    sambutan: string
  }
  sekcam: {
    nama: string
    jabatan: string
  }
  struktur: Array<{
    unit: string
    ikon: string
    kepala: { nama: string; jabatan: string }
    anggota: Array<{ nama: string; jabatan: string }>
  }>
}>()

const photoError = ref(false)
</script>

<style scoped>
.camat-photo-frame {
  width: 150px;
  height: 185px;
  border-radius: 1rem;
  overflow: hidden;
  border: 4px solid #ffffff;
}
</style>
