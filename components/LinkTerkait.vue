<template>
  <section id="link-terkait" class="py-5 bg-white">
    <div class="container py-2">
      <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div
          class="py-3 px-4 text-center text-white"
          style="background: linear-gradient(90deg, var(--gov-primary) 0%, var(--gov-secondary) 100%);"
        >
          <h4 class="fw-bold mb-0">Link Terkait</h4>
          <small class="opacity-75">17 Kecamatan di Lingkungan Pemerintah Kabupaten Brebes</small>
        </div>

        <div class="card-body p-4 p-lg-5">
          <div class="row g-4">
            <div
              v-for="(kolom, colIdx) in kolomKecamatan"
              :key="colIdx"
              class="col-12 col-sm-6 col-lg-3"
              :class="{ 'kecamatan-col-divider': colIdx < kolomKecamatan.length - 1 }"
            >
              <ul class="list-unstyled d-grid gap-3 mb-0">
                <li v-for="kec in kolom" :key="kec.nama">
                  <a
                    :href="kec.url"
                    target="_blank"
                    rel="noopener"
                    class="kecamatan-link d-inline-flex align-items-center gap-2 text-decoration-none"
                    :class="{ 'fw-bold text-primary-gov': kec.aktif }"
                  >
                    <i class="fa-solid fa-handshake kecamatan-link-icon"></i>
                    <span>{{ kec.nama }}</span>
                    <span v-if="kec.aktif" class="badge bg-warning text-dark ms-1" style="font-size: 0.65rem;">
                      Aktif
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface KecamatanLink {
  nama: string
  url: string
  aktif?: boolean
}

defineProps<{
  kolomKecamatan: KecamatanLink[][]
}>()
</script>

<style scoped>
.kecamatan-link {
  color: var(--gov-text);
  font-size: 0.95rem;
  transition: color 0.18s ease, transform 0.18s ease;
}

.kecamatan-link:hover {
  color: var(--gov-secondary);
  transform: translateX(3px);
}

.kecamatan-link-icon {
  color: var(--gov-secondary);
  font-size: 1.05rem;
  width: 22px;
  text-align: center;
}

.text-primary-gov {
  color: var(--gov-primary) !important;
}

@media (min-width: 992px) {
  .kecamatan-col-divider {
    border-right: 1px solid #cbd5e1;
  }
}
</style>
