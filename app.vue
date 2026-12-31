<template>
  <div>
    <!-- Top Utility Bar -->
    <div class="top-utility-bar py-2 d-none d-md-block">
      <div class="container d-flex justify-content-between align-items-center">
        <div class="d-flex gap-4">
          <span>
            <i class="fa-regular fa-clock me-1 text-warning"></i>
            Senin–Kamis 07.30–16.00 WIB | Jumat 07.30–11.00 WIB
          </span>
          <span>
            <i class="fa-regular fa-envelope me-1 text-warning"></i>
            {{ data?.profil.email }}
          </span>
        </div>
        <div class="d-flex gap-3">
          <a href="https://www.lapor.go.id/" target="_blank" rel="noopener" class="text-white text-decoration-none">
            <i class="fa-solid fa-bullhorn me-1"></i> SP4N-LAPOR!
          </a>
          <a href="https://laporgub.jatengprov.go.id/" target="_blank" rel="noopener" class="text-white text-decoration-none">
            <i class="fa-solid fa-comments me-1"></i> LaporGub
          </a>
          <a href="#ppid" class="text-white text-decoration-none">
            <i class="fa-solid fa-file-shield me-1"></i> PPID Pembantu
          </a>
        </div>
      </div>
    </div>

    <!-- Sticky Navbar with Official Brebes Logo & Full Submenus -->
    <nav class="navbar navbar-expand-lg sticky-top gov-navbar shadow-sm">
      <div class="container py-1">
        <a class="navbar-brand d-flex align-items-center gap-2" href="#beranda">
          <img
            src="/images/logo-brebes.png"
            alt="Logo Kabupaten Brebes"
            class="brand-logo-img"
          />
          <div class="lh-sm">
            <div class="fw-bold fs-6 text-dark">Kecamatan Sirampog</div>
            <div class="text-muted" style="font-size: 0.72rem;">Pemerintah Kabupaten Brebes</div>
          </div>
        </a>

        <button
          class="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div id="mainNavbar" class="collapse navbar-collapse">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0 gap-1">
            <li class="nav-item">
              <a class="nav-link active" href="#beranda">Beranda</a>
            </li>

            <!-- Submenu Profil -->
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#profil-kecamatan"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Profil
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#profil-kecamatan"><i class="fa-solid fa-building me-2 text-primary"></i>Profil Kecamatan</a></li>
                <li><a class="dropdown-item" href="#visi-misi"><i class="fa-solid fa-bullseye me-2 text-primary"></i>Visi dan Misi</a></li>
                <li><a class="dropdown-item" href="#tupoksi"><i class="fa-solid fa-list-check me-2 text-primary"></i>Tugas Pokok &amp; Fungsi</a></li>
                <li><hr class="dropdown-divider" /></li>
                <li><a class="dropdown-item" href="#pimpinan"><i class="fa-solid fa-user-tie me-2 text-primary"></i>Profil Pimpinan (Camat)</a></li>
                <li><a class="dropdown-item" href="#struktur"><i class="fa-solid fa-sitemap me-2 text-primary"></i>Struktur Organisasi &amp; Pegawai</a></li>
                <li><a class="dropdown-item" href="#ppid"><i class="fa-solid fa-file-invoice-dollar me-2 text-primary"></i>LHKPN Camat &amp; Sekcam</a></li>
              </ul>
            </li>

            <!-- Submenu PPID Pembantu -->
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#ppid"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                PPID Pembantu
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#ppid"><i class="fa-solid fa-file-contract me-2 text-success"></i>SK &amp; Struktur PPID Pembantu</a></li>
                <li><a class="dropdown-item" href="#layanan"><i class="fa-solid fa-book-open me-2 text-success"></i>Maklumat &amp; SOP Pelayanan</a></li>
                <li><hr class="dropdown-divider" /></li>
                <li><a class="dropdown-item" href="#ppid"><i class="fa-solid fa-calendar-check me-2 text-success"></i>Informasi Berkala</a></li>
                <li><a class="dropdown-item" href="#ppid"><i class="fa-solid fa-folder-tree me-2 text-success"></i>Informasi Setiap Saat</a></li>
                <li><a class="dropdown-item" href="#ppid"><i class="fa-solid fa-triangle-exclamation me-2 text-success"></i>Informasi Serta Merta</a></li>
              </ul>
            </li>

            <!-- Submenu Wilayah & Data -->
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#peta"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Wilayah &amp; Data
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#peta"><i class="fa-solid fa-map-location-dot me-2 text-info"></i>Peta Interaktif 13 Desa</a></li>
                <li><a class="dropdown-item" href="#statistik"><i class="fa-solid fa-chart-pie me-2 text-info"></i>Statistik Kecamatan</a></li>
                <li><a class="dropdown-item" href="#desa"><i class="fa-solid fa-table-list me-2 text-info"></i>Direktori &amp; Potensi 13 Desa</a></li>
                <li><hr class="dropdown-divider" /></li>
                <li><a class="dropdown-item" href="#link-terkait"><i class="fa-solid fa-handshake me-2 text-info"></i>Link Terkait 17 Kecamatan</a></li>
              </ul>
            </li>

            <!-- Submenu Publikasi & Berita -->
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#berita"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Publikasi
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#berita"><i class="fa-solid fa-newspaper me-2 text-warning"></i>Berita Pemerintahan</a></li>
                <li><a class="dropdown-item" href="#berita"><i class="fa-solid fa-people-roof me-2 text-warning"></i>Berita Sosial &amp; Ekonomi</a></li>
                <li><a class="dropdown-item" href="#layanan"><i class="fa-solid fa-concierge-bell me-2 text-warning"></i>Layanan Publik</a></li>
              </ul>
            </li>

            <!-- Submenu Pengaduan -->
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#kontak"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Pengaduan
              </a>
              <ul class="dropdown-menu dropdown-menu-end">
                <li>
                  <a class="dropdown-item" href="https://www.lapor.go.id/" target="_blank" rel="noopener">
                    <i class="fa-solid fa-bullhorn me-2 text-danger"></i>SP4N-LAPOR! Nasional
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="https://laporgub.jatengprov.go.id/" target="_blank" rel="noopener">
                    <i class="fa-solid fa-headset me-2 text-danger"></i>Lapor Gubernur Jateng
                  </a>
                </li>
                <li><a class="dropdown-item" href="#kontak"><i class="fa-solid fa-comment-dots me-2 text-danger"></i>SAMBU (Sambat Marang Bupati)</a></li>
                <li><hr class="dropdown-divider" /></li>
                <li><a class="dropdown-item" href="#kontak"><i class="fa-solid fa-phone me-2 text-primary"></i>Kontak &amp; Jam Pelayanan</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Loading State -->
    <div v-if="pending" class="container py-5 text-center">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="mt-3 text-muted">Memuat data portal Kecamatan Sirampog...</p>
    </div>

    <main v-else-if="data">
      <!-- Hero Section -->
      <section id="beranda" class="hero-section py-5">
        <div class="container py-lg-4 position-relative" style="z-index: 2;">
          <div class="row align-items-center g-4">
            <div class="col-lg-7">
              <div class="hero-badge d-inline-flex align-items-center gap-2 rounded-4 px-3 py-2 mb-3">
                <i class="fa-solid fa-mountain-sun text-warning flex-shrink-0"></i>
                <span>{{ data.profil.tagline }}</span>
              </div>
              <h1 class="display-5 fw-bold mb-3">
                Portal Resmi Pemerintah Kecamatan Sirampog, Kabupaten Brebes
              </h1>
              <p class="lead opacity-90 mb-4" style="font-size: 1.05rem;">
                Pusat pelayanan publik, keterbukaan informasi (PPID Pembantu), profil pimpinan dan aparatur,
                serta etalase potensi 13 desa di kawasan pegunungan selatan Kabupaten Brebes.
              </p>
              <div class="d-flex flex-wrap gap-3">
                <a href="#layanan" class="btn btn-warning fw-semibold px-4 py-2 rounded-3">
                  <i class="fa-solid fa-bolt me-2"></i>Layanan Publik
                </a>
                <a href="#struktur" class="btn btn-outline-light fw-semibold px-4 py-2 rounded-3">
                  <i class="fa-solid fa-sitemap me-2"></i>Struktur &amp; Pimpinan
                </a>
              </div>
            </div>

            <div class="col-lg-5">
              <div class="row g-3">
                <div class="col-6">
                  <div class="stat-pill p-3 text-center">
                    <i class="fa-solid fa-house-chimney-user fs-3 text-warning mb-2"></i>
                    <div class="fs-3 fw-bold">{{ data.profil.jumlahDesa }}</div>
                    <div class="small opacity-75">Desa Administratif</div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="stat-pill p-3 text-center">
                    <i class="fa-solid fa-users fs-3 text-warning mb-2"></i>
                    <div class="fs-3 fw-bold">{{ data.profil.jumlahPenduduk.toLocaleString('id-ID') }}</div>
                    <div class="small opacity-75">Jiwa Penduduk</div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="stat-pill p-3 text-center">
                    <i class="fa-solid fa-ruler-combined fs-3 text-warning mb-2"></i>
                    <div class="fs-3 fw-bold">{{ data.profil.luasWilayahHa.toLocaleString('id-ID') }}</div>
                    <div class="small opacity-75">Luas Wilayah (Ha)</div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="stat-pill p-3 text-center">
                    <i class="fa-solid fa-mountain fs-3 text-warning mb-2"></i>
                    <div class="fs-3 fw-bold">±{{ data.profil.ketinggianMdpl }} m</div>
                    <div class="small opacity-75">Ketinggian (mdpl)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Profil, Visi Misi & Tupoksi -->
      <section id="profil-kecamatan" class="py-5">
        <div class="container py-2">
          <div class="mb-4">
            <span class="text-uppercase fw-bold small text-success">Profil Instansi</span>
            <h2 class="fw-bold mt-1 mb-2">Visi, Misi &amp; Tugas Pokok Fungsi</h2>
            <div class="section-title-bar"></div>
          </div>

          <div class="row g-4">
            <div id="visi-misi" class="col-lg-6">
              <div class="card border-0 shadow-sm rounded-4 h-100">
                <div class="card-body p-4">
                  <h5 class="fw-bold mb-3">
                    <i class="fa-solid fa-bullseye text-warning me-2"></i>Visi &amp; Misi Kecamatan Sirampog
                  </h5>
                  <div class="p-3 rounded-3 bg-light border-start border-4 border-primary mb-3">
                    <div class="small fw-bold text-primary mb-1">VISI</div>
                    <p class="small mb-0 text-dark">{{ data.profil.visiMisi.visi }}</p>
                  </div>
                  <div class="small fw-bold text-success mb-2">MISI</div>
                  <ul class="small text-muted d-grid gap-2 ps-3 mb-0">
                    <li v-for="(m, idx) in data.profil.visiMisi.misi" :key="idx">{{ m }}</li>
                  </ul>
                </div>
              </div>
            </div>

            <div id="tupoksi" class="col-lg-6">
              <div class="card border-0 shadow-sm rounded-4 h-100">
                <div class="card-body p-4">
                  <h5 class="fw-bold mb-3">
                    <i class="fa-solid fa-list-check text-success me-2"></i>Tugas Pokok &amp; Fungsi (Tupoksi)
                  </h5>
                  <ul class="list-group list-group-flush small">
                    <li
                      v-for="(t, idx) in data.profil.tupoksi"
                      :key="idx"
                      class="list-group-item px-0 d-flex gap-2 align-items-start"
                    >
                      <i class="fa-solid fa-circle-check text-success mt-1"></i>
                      <span>{{ t }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Pimpinan & Struktur Organisasi (Real Data) -->
      <section class="section-surface py-5">
        <div class="container py-2">
          <StrukturOrganisasi
            :camat="data.profil.camat"
            :sekcam="data.profil.sekcam"
            :struktur="data.strukturOrganisasi"
          />
        </div>
      </section>

      <!-- Layanan Publik Section -->
      <section id="layanan" class="py-5">
        <div class="container py-2">
          <div class="d-flex flex-wrap justify-content-between align-items-end mb-4 gap-3">
            <div>
              <span class="text-uppercase fw-bold small text-success">Standar Pelayanan Publik</span>
              <h2 class="fw-bold mt-1 mb-2">Layanan Cepat Kecamatan Sirampog</h2>
              <div class="section-title-bar"></div>
            </div>
            <div class="text-muted small">
              <i class="fa-regular fa-clock me-1 text-primary"></i>
              Dasar Jam Kerja: <strong>{{ data.profil.dasarJamKerja }}</strong>
            </div>
          </div>

          <div class="row g-4">
            <div v-for="srv in data.layananPublik" :key="srv.id" class="col-md-6 col-lg-4">
              <div class="card quick-service-card h-100 p-4">
                <div class="d-flex justify-content-between align-items-start mb-3">
                  <div class="service-icon-box">
                    <i :class="srv.ikon"></i>
                  </div>
                  <span class="badge bg-light text-dark border">{{ srv.kategori }}</span>
                </div>
                <h5 class="fw-bold mb-2">{{ srv.judul }}</h5>
                <p class="text-muted small mb-4">{{ srv.deskripsi }}</p>
                <div class="mt-auto pt-3 border-top d-flex justify-content-between align-items-center small">
                  <span class="text-success fw-semibold">
                    <i class="fa-regular fa-clock me-1"></i>{{ srv.estimasi }}
                  </span>
                  <span class="badge bg-success-subtle text-success">{{ srv.biaya }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Peta Wilayah & Batas Geografis -->
      <section id="peta" class="section-surface py-5">
        <div class="container py-2">
          <div class="mb-4">
            <span class="text-uppercase fw-bold small text-success">Geografis &amp; Kewilayahan (Kode {{ data.profil.kodeWilayah }})</span>
            <h2 class="fw-bold mt-1 mb-2">Peta Interaktif Kecamatan Sirampog</h2>
            <div class="section-title-bar"></div>
          </div>

          <div class="row g-4 align-items-stretch">
            <div class="col-lg-8">
              <ClientOnly>
                <PetaSirampog :desa-list="data.desa" />
                <template #fallback>
                  <div class="card border-0 shadow-sm rounded-4 p-5 text-center">
                    <p class="text-muted mb-0">Memuat peta interaktif Leaflet...</p>
                  </div>
                </template>
              </ClientOnly>
            </div>

            <div class="col-lg-4">
              <div class="card border-0 shadow-sm rounded-4 h-100">
                <div class="card-body p-4 d-flex flex-column">
                  <h5 class="fw-bold mb-3">
                    <i class="fa-solid fa-compass text-warning me-2"></i>
                    Batas Wilayah Administratif
                  </h5>
                  <ul class="list-group list-group-flush mb-4">
                    <li class="list-group-item px-0 d-flex justify-content-between">
                      <span class="text-muted">Utara</span>
                      <span class="fw-semibold">{{ data.profil.batasWilayah.utara }}</span>
                    </li>
                    <li class="list-group-item px-0 d-flex justify-content-between">
                      <span class="text-muted">Selatan</span>
                      <span class="fw-semibold">{{ data.profil.batasWilayah.selatan }}</span>
                    </li>
                    <li class="list-group-item px-0 d-flex justify-content-between">
                      <span class="text-muted">Timur</span>
                      <span class="fw-semibold text-end">{{ data.profil.batasWilayah.timur }}</span>
                    </li>
                    <li class="list-group-item px-0 d-flex justify-content-between">
                      <span class="text-muted">Barat</span>
                      <span class="fw-semibold">{{ data.profil.batasWilayah.barat }}</span>
                    </li>
                  </ul>

                  <div class="mt-auto p-3 rounded-3 bg-light border">
                    <div class="fw-bold small mb-1">
                      <i class="fa-solid fa-location-dot text-danger me-1"></i> Pusat Pemerintahan
                    </div>
                    <p class="small text-muted mb-0">{{ data.profil.alamat }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Statistik & Infografis (Chart.js) -->
      <section id="statistik" class="py-5">
        <div class="container py-2">
          <div class="mb-4">
            <span class="text-uppercase fw-bold small text-success">Satu Data Kecamatan</span>
            <h2 class="fw-bold mt-1 mb-2">Infografis &amp; Statistik Wilayah</h2>
            <div class="section-title-bar"></div>
          </div>

          <ClientOnly>
            <StatistikChart :statistik="data.statistik" />
          </ClientOnly>
        </div>
      </section>

      <!-- Direktori 13 Desa (DataTables 2.3.2) -->
      <section id="desa" class="section-surface py-5">
        <div class="container py-2">
          <div class="mb-4">
            <span class="text-uppercase fw-bold small text-success">Profil Pemerintahan Desa</span>
            <h2 class="fw-bold mt-1 mb-2">Data 13 Desa di Kecamatan Sirampog</h2>
            <div class="section-title-bar"></div>
          </div>

          <ClientOnly>
            <TabelDesa :desa-list="data.desa" />
          </ClientOnly>
        </div>
      </section>

      <!-- Berita & Agenda Kegiatan (Slick Carousel — Real News) -->
      <section id="berita" class="py-5">
        <div class="container py-2">
          <div class="mb-4">
            <span class="text-uppercase fw-bold small text-success">Kabar Sirampog</span>
            <h2 class="fw-bold mt-1 mb-2">Berita &amp; Agenda Kegiatan Terbaru</h2>
            <div class="section-title-bar"></div>
          </div>

          <ClientOnly>
            <BeritaSlider :berita-list="data.berita" />
          </ClientOnly>
        </div>
      </section>

      <!-- PPID Pembantu & Kanal Pengaduan -->
      <section id="ppid" class="section-surface py-5">
        <div class="container py-2">
          <div class="mb-4">
            <span class="text-uppercase fw-bold small text-success">Keterbukaan Informasi Publik</span>
            <h2 class="fw-bold mt-1 mb-2">PPID Pembantu Kecamatan Sirampog</h2>
            <div class="section-title-bar"></div>
          </div>

          <div class="row g-4 mb-5">
            <div v-for="kat in data.ppid.kategori" :key="kat.judul" class="col-md-4">
              <div class="card border-0 shadow-sm rounded-4 h-100">
                <div class="card-body p-4">
                  <div class="service-icon-box mb-3">
                    <i :class="kat.ikon"></i>
                  </div>
                  <h5 class="fw-bold mb-3">{{ kat.judul }}</h5>
                  <ul class="list-unstyled small text-muted d-grid gap-2 mb-0">
                    <li v-for="(item, idx) in kat.items" :key="idx" class="d-flex gap-2 align-items-start">
                      <i class="fa-solid fa-angle-right text-success mt-1"></i>
                      <span>{{ item }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div id="kontak" class="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div class="row g-0 align-items-stretch">
              <div class="col-lg-8 p-4 p-lg-5 d-flex flex-column justify-content-center">
                <span class="badge bg-warning text-dark fw-semibold mb-2">
                  <i class="fa-solid fa-bullhorn me-1"></i> Layanan Aspirasi &amp; Aduan
                </span>
                <h3 class="fw-bold mb-2">Kanal Pengaduan Terpadu Warga Sirampog</h3>
                <p class="text-muted mb-4">
                  Sampaikan aduan, aspirasi, atau permohonan informasi publik terkait layanan Kecamatan Sirampog
                  melalui kanal resmi SP4N-LAPOR!, Lapor Gubernur Jawa Tengah, maupun Sambat Marang Bupati (SAMBU).
                </p>
                <div class="d-flex flex-wrap gap-2">
                  <a href="https://www.lapor.go.id/" target="_blank" rel="noopener" class="btn btn-danger rounded-3 px-4">
                    <i class="fa-solid fa-bullhorn me-2"></i>SP4N-LAPOR!
                  </a>
                  <a href="https://laporgub.jatengprov.go.id/" target="_blank" rel="noopener" class="btn btn-primary rounded-3 px-4">
                    <i class="fa-solid fa-headset me-2"></i>LaporGub Jateng
                  </a>
                  <a :href="data.profil.websiteResmi" target="_blank" rel="noopener" class="btn btn-outline-secondary rounded-3 px-4">
                    <i class="fa-solid fa-globe me-2"></i>Portal Lama Sirampog
                  </a>
                </div>
              </div>
              <div class="col-lg-4 p-4 p-lg-5 text-white d-flex flex-column justify-content-center" style="background-color: var(--gov-primary);">
                <h5 class="fw-bold mb-3">Kontak Resmi</h5>
                <ul class="list-unstyled small d-grid gap-2 mb-0">
                  <li><i class="fa-solid fa-location-dot me-2 text-warning"></i>{{ data.profil.alamat }}</li>
                  <li><i class="fa-regular fa-envelope me-2 text-warning"></i>{{ data.profil.email }}</li>
                  <li v-for="j in data.profil.jamOperasional" :key="j.hari">
                    <i class="fa-solid fa-clock me-2 text-warning"></i>{{ j.hari }}: {{ j.jam }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Link Terkait 17 Kecamatan Kab. Brebes -->
      <LinkTerkait :kolom-kecamatan="data.linkTerkaitKecamatan" />
    </main>

    <!-- Footer -->
    <footer class="gov-footer py-5">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-5">
            <div class="d-flex align-items-center gap-3 mb-3">
              <img
                src="/images/logo-brebes.png"
                alt="Logo Kabupaten Brebes"
                style="height: 48px; width: auto;"
              />
              <div>
                <h5 class="fw-bold text-white mb-0">Pemerintah Kecamatan Sirampog</h5>
                <small class="opacity-75">Kabupaten Brebes, Provinsi Jawa Tengah</small>
              </div>
            </div>
            <p class="small opacity-75 mb-0">
              Portal resmi pelayanan publik, keterbukaan informasi (PPID Pembantu), dan pusat informasi
              pemerintahan bagi masyarakat di 13 desa Kecamatan Sirampog, Kabupaten Brebes.
            </p>
          </div>
          <div class="col-6 col-lg-3">
            <h6 class="fw-bold text-white mb-3">Menu Utama</h6>
            <ul class="list-unstyled small d-grid gap-2">
              <li><a href="#profil-kecamatan">Profil &amp; Visi Misi</a></li>
              <li><a href="#pimpinan">Pimpinan &amp; Pegawai</a></li>
              <li><a href="#layanan">Layanan Publik</a></li>
              <li><a href="#ppid">PPID Pembantu</a></li>
              <li><a href="#desa">Direktori 13 Desa</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-4">
            <h6 class="fw-bold text-white mb-3">Ekosistem Pemerintahan</h6>
            <ul class="list-unstyled small d-grid gap-2">
              <li><a href="https://brebeskab.go.id/" target="_blank" rel="noopener">Portal Pemerintah Kab. Brebes</a></li>
              <li><a href="https://www.lapor.go.id/" target="_blank" rel="noopener">SP4N-LAPOR! Nasional</a></li>
              <li><a href="https://laporgub.jatengprov.go.id/" target="_blank" rel="noopener">Lapor Gubernur Jawa Tengah</a></li>
              <li><a href="https://sirampog.brebeskab.go.id/" target="_blank" rel="noopener">Website Kecamatan Sirampog</a></li>
            </ul>
          </div>
        </div>
        <hr class="border-secondary my-4" />
        <div class="text-center small opacity-75">
          <span>&copy; 2026 Pemerintah Kecamatan Sirampog, Kabupaten Brebes.</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import axios from 'axios'

const { data, pending } = await useAsyncData('kecamatan-sirampog', async () => {
  if (import.meta.server) {
    return await $fetch('/api/kecamatan')
  }
  const res = await axios.get('/api/kecamatan')
  return res.data
})
</script>
