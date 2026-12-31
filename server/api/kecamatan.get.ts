export default defineEventHandler(() => {
  return {
    profil: {
      nama: 'Kecamatan Sirampog',
      kabupaten: 'Kabupaten Brebes',
      provinsi: 'Jawa Tengah',
      tagline: 'Sirampog Hebat — Melayani dengan Transparan & Profesional',
      logo: '/images/logo-brebes.png',
      camat: {
        nama: 'Eko Purwanto, S.P., M.Si.',
        jabatan: 'Camat Sirampog',
        riwayatSingkat: 'Camat Sirampog',
        foto: '/images/camat-eko-purwanto.jpg',
        sambutan:
          'Selamat datang di Portal Resmi Pemerintah Kecamatan Sirampog, Kabupaten Brebes. Kami berkomitmen menghadirkan pelayanan publik yang cepat, mudah, transparan, serta mendorong sinergi 13 desa dalam pembangunan dan mitigasi bencana wilayah pegunungan Sirampog.'
      },
      sekcam: {
        nama: 'Imam Baehaqi, S.H.',
        jabatan: 'Sekretaris Camat (Sekcam)'
      },
      alamat: 'Jl. Sidamulya, Desa Buniwah, Kec. Sirampog, Kab. Brebes, Jawa Tengah 52272',
      email: 'kec.sirampog.brebes@gmail.com',
      websiteResmi: 'https://sirampog.brebeskab.go.id/',
      kodeWilayah: '33.29.05',
      jamOperasional: [
        { hari: 'Senin – Kamis', jam: '07.30 – 16.00 WIB' },
        { hari: 'Jumat', jam: '07.30 – 11.00 WIB' }
      ],
      dasarJamKerja: 'Peraturan Bupati Brebes Nomor 28 Tahun 2025',
      luasWilayahHa: 7418.51,
      ketinggianMdpl: 445,
      jumlahDesa: 13,
      jumlahPenduduk: 72480,
      batasWilayah: {
        utara: 'Kecamatan Tonjong',
        selatan: 'Kecamatan Paguyangan',
        timur: 'Kabupaten Tegal & Kabupaten Pemalang',
        barat: 'Kecamatan Bumiayu'
      },
      visiMisi: {
        visi: 'Menuju Tata Kelola Pemerintahan Kecamatan yang Profesional, Transparan, Responsif, dan Berorientasi pada Pelayanan Prima Masyarakat Kabupaten Brebes.',
        misi: [
          'Meningkatkan kualitas pelayanan administrasi kependudukan dan pelayanan umum yang cepat, transparan, dan bebas pungutan.',
          'Memperkuat koordinasi pembinaan penyelenggaraan pemerintahan dan pemberdayaan 13 desa di Kecamatan Sirampog.',
          'Mewujudkan keterbukaan informasi publik melalui optimalisasi layanan PPID Pembantu dan kanal pengaduan terpadu.',
          'Meningkatkan ketenteraman, ketertiban umum, serta kesiapsiagaan mitigasi bencana di wilayah pegunungan Sirampog.'
        ]
      },
      tupoksi: [
        'Menyelenggarakan urusan pemerintahan umum di tingkat Kecamatan Sirampog.',
        'Mengkoordinasikan kegiatan pemberdayaan masyarakat dan pembangunan 13 desa.',
        'Mengkoordinasikan upaya penyelenggaraan ketenteraman dan ketertiban umum (Trantibum).',
        'Mengkoordinasikan penerapan, penegakan Peraturan Daerah dan Peraturan Bupati Brebes.',
        'Mengkoordinasikan pemeliharaan prasarana dan sarana pelayanan umum.',
        'Membina dan mengawasi penyelenggaraan kegiatan pemerintahan desa sesuai kewenangan.'
      ]
    },
    strukturOrganisasi: [
      {
        unit: 'Subbagian Program & Keuangan',
        ikon: 'fa-solid fa-coins',
        kepala: { nama: 'M. Abdul Kholik, S.E.', jabatan: 'Kasubbag Program & Keuangan' },
        anggota: [
          { nama: 'M. Widya Saputra, A.Md.', jabatan: 'Bendahara' },
          { nama: 'Muhammad Fitriant Poernomo, A.Md.', jabatan: 'Pengelola Keuangan' },
          { nama: "Ni'matul Khoeriyah, S.Ak.", jabatan: 'Staf Program & Keuangan' }
        ]
      },
      {
        unit: 'Subbagian Umum & Kepegawaian',
        ikon: 'fa-solid fa-folder-open',
        kepala: { nama: 'Yunita Rusmawati, S.E., M.M.', jabatan: 'Kasubbag Umum & Kepegawaian' },
        anggota: [
          { nama: 'Erna Sofiyana, S.Ak.', jabatan: 'Pengelola Barang Milik Negara' },
          { nama: 'Tegar Yudha Prawira, A.Md.', jabatan: 'Arsiparis Terampil' }
        ]
      },
      {
        unit: 'Seksi Pemerintahan & Pelayanan Umum',
        ikon: 'fa-solid fa-building-columns',
        kepala: { nama: 'Hilman Furmayyusa, S.I.P.', jabatan: 'Kasi Pemerintahan & Pelayanan Umum' },
        anggota: [
          { nama: 'Roy Handoko', jabatan: 'Pengelola Administrasi Pemerintahan' },
          { nama: 'Vera Mawarni Puspa Nenda, S.I.P.', jabatan: 'Staf Pemerintahan' }
        ]
      },
      {
        unit: 'Seksi Kesejahteraan Sosial',
        ikon: 'fa-solid fa-hands-holding-child',
        kepala: { nama: 'Slamet Prayitno, S.IP.', jabatan: 'Kasi Kesejahteraan Sosial' },
        anggota: [
          { nama: 'Landung Juremi, A.Md.', jabatan: 'Pengelola Kesejahteraan Sosial' },
          { nama: 'Imam Siswoyo, S.T.', jabatan: 'Staf Kesejahteraan Sosial' }
        ]
      },
      {
        unit: 'Seksi Pemberdayaan Masyarakat & Desa',
        ikon: 'fa-solid fa-people-group',
        kepala: { nama: 'Ahmad Kusnendar, S.Si.', jabatan: 'Kasi Pemberdayaan Masyarakat & Desa' },
        anggota: [
          { nama: 'Heri Kurniawan', jabatan: 'Pengelola Pemberdayaan Masyarakat & Desa' },
          { nama: 'Fiftia Nikmah', jabatan: 'Staf Pemberdayaan Masyarakat & Desa' }
        ]
      },
      {
        unit: 'Seksi Ketenteraman & Ketertiban Umum (Trantibum)',
        ikon: 'fa-solid fa-shield-halved',
        kepala: { nama: 'Mudhoffar Ismail, S.Fil., M.M.', jabatan: 'Kasi Trantibum' },
        anggota: [
          { nama: 'Sirod', jabatan: 'Staf Trantibum' },
          { nama: 'Alex Farhani', jabatan: 'Staf Trantibum' },
          { nama: 'Farid Noor Iman', jabatan: 'Staf Trantibum' }
        ]
      }
    ],
    ppid: {
      kategori: [
        {
          judul: 'Informasi Berkala',
          ikon: 'fa-solid fa-calendar-check',
          items: [
            'Profil Badan Publik Kecamatan Sirampog',
            'Program dan Kegiatan Kecamatan',
            'Kinerja Badan Publik (LAKIP)',
            'Laporan Keuangan & Realisasi Anggaran',
            'Pengadaan Barang dan Jasa',
            'Peraturan Daerah / Peraturan Bupati Brebes'
          ]
        },
        {
          judul: 'Informasi Setiap Saat',
          ikon: 'fa-solid fa-folder-tree',
          items: [
            'Daftar Informasi Publik (DIP)',
            'Daftar Informasi yang Dikecualikan',
            'SK & Struktur PPID Pembantu',
            'LHKPN Camat & Sekretaris Camat',
            'Alur Permohonan Informasi & SOP Pelayanan'
          ]
        },
        {
          judul: 'Informasi Serta Merta',
          ikon: 'fa-solid fa-triangle-exclamation',
          items: [
            'Peringatan Dini Bencana Longsor & Pergerakan Tanah',
            'Perubahan Jam Kerja & Jadwal Pelayanan Publik',
            'Pengumuman Seleksi Perangkat Desa & Pilkades PAW',
            'Maklumat Pelayanan Kecamatan Sirampog'
          ]
        }
      ]
    },
    layananPublik: [
      {
        id: 'ktp-kk',
        judul: 'Pengantar KTP-el & Kartu Keluarga',
        kategori: 'Adminduk',
        estimasi: '1 Hari Kerja',
        biaya: 'Gratis (Rp 0)',
        ikon: 'fa-solid fa-id-card',
        deskripsi: 'Pelayanan surat pengantar perekaman KTP-el, pembaruan Kartu Keluarga, dan surat pindah datang.'
      },
      {
        id: 'sktm',
        judul: 'Legalisasi SKTM & Surat Keterangan',
        kategori: 'Pelayanan Umum',
        estimasi: '30 Menit',
        biaya: 'Gratis (Rp 0)',
        ikon: 'fa-solid fa-file-signature',
        deskripsi: 'Pengesahan Surat Keterangan Tidak Mampu untuk keperluan pendidikan, kesehatan, dan bantuan sosial.'
      },
      {
        id: 'umkm',
        judul: 'Rekomendasi IUMK & UMKM',
        kategori: 'Ekonomi',
        estimasi: '1-2 Hari Kerja',
        biaya: 'Gratis (Rp 0)',
        ikon: 'fa-solid fa-store',
        deskripsi: 'Pendampingan izin usaha mikro kecil bagi pelaku usaha dan petani hortikultura Kecamatan Sirampog.'
      },
      {
        id: 'ppid',
        judul: 'Permohonan Informasi (PPID Pembantu)',
        kategori: 'Keterbukaan Info',
        estimasi: 'Maks. 10 Hari Kerja',
        biaya: 'Gratis',
        ikon: 'fa-solid fa-circle-info',
        deskripsi: 'Layanan permintaan data publik, dokumen berkala, LHKPN, dan laporan kinerja kecamatan secara transparan.'
      },
      {
        id: 'pengaduan',
        judul: 'SP4N-LAPOR!, LaporGub & SAMBU',
        kategori: 'Pengaduan',
        estimasi: 'Respon < 24 Jam',
        biaya: 'Gratis',
        ikon: 'fa-solid fa-bullhorn',
        deskripsi: 'Kanal aspirasi dan aduan warga terintegrasi dengan SP4N-LAPOR!, Lapor Gubernur, dan Sambat Marang Bupati.'
      },
      {
        id: 'nikah',
        judul: 'Dispensasi & Pengantar Nikah',
        kategori: 'Kesra',
        estimasi: '1 Hari Kerja',
        biaya: 'Gratis (Rp 0)',
        ikon: 'fa-solid fa-ring',
        deskripsi: 'Pelayanan administrasi pengantar nikah dan legalisasi dokumen untuk keperluan KUA Kecamatan Sirampog.'
      }
    ],
    desa: [
      { no: 1, nama: 'Buniwah', status: 'Pusat Kecamatan', penduduk: 6840, luasHa: 512.4, potensi: 'Pusat Pemerintahan, Perdagangan & Jasa', lat: -7.1932, lng: 109.0485, kodePos: '52272' },
      { no: 2, nama: 'Mendala', status: 'Desa', penduduk: 7420, luasHa: 645.2, potensi: 'Hortikultura, Pasar Tradisional & Kuliner', lat: -7.1855, lng: 109.0412, kodePos: '52272' },
      { no: 3, nama: 'Mlayang', status: 'Desa', penduduk: 5190, luasHa: 498.1, potensi: 'Pertanian Sayur & Kopi Pegunungan', lat: -7.2041, lng: 109.0620, kodePos: '52272' },
      { no: 4, nama: 'Manggis', status: 'Desa', penduduk: 5610, luasHa: 530.0, potensi: 'Pertanian Padi, Jagung & UMKM', lat: -7.1760, lng: 109.0350, kodePos: '52272' },
      { no: 5, nama: 'Kaliloka', status: 'Desa', penduduk: 5340, luasHa: 560.8, potensi: 'Sayuran Dataran Tinggi & Peternakan', lat: -7.2110, lng: 109.0785, kodePos: '52272' },
      { no: 6, nama: 'Benda', status: 'Desa', penduduk: 7980, luasHa: 615.5, potensi: 'Pendidikan Pondok Pesantren & UMKM', lat: -7.1725, lng: 109.0195, kodePos: '52272' },
      { no: 7, nama: 'Plompong', status: 'Desa', penduduk: 6120, luasHa: 590.3, potensi: 'Pertanian, Perkebunan & Perikanan', lat: -7.1890, lng: 109.0265, kodePos: '52272' },
      { no: 8, nama: 'Sridadi', status: 'Desa', penduduk: 6450, luasHa: 720.4, potensi: 'Wisata Alam, Kentang & Bawang Daun', lat: -7.2180, lng: 109.0920, kodePos: '52272' },
      { no: 9, nama: 'Kaligiri', status: 'Desa', penduduk: 4890, luasHa: 540.0, potensi: 'Agrowisata & Sayuran Organik', lat: -7.2240, lng: 109.0710, kodePos: '52272' },
      { no: 10, nama: 'Batursari', status: 'Desa', penduduk: 4320, luasHa: 610.6, potensi: 'Hortikultura Kentang & Kubis', lat: -7.2310, lng: 109.0840, kodePos: '52272' },
      { no: 11, nama: 'Dawuhan', status: 'Desa', penduduk: 4180, luasHa: 585.2, potensi: 'Wisata Bukit & Pertanian Sayur', lat: -7.2395, lng: 109.1030, kodePos: '52272' },
      { no: 12, nama: 'Igirklanceng', status: 'Desa', penduduk: 3940, luasHa: 530.0, potensi: 'Sayur Dataran Tinggi & Kesenian Tradisional', lat: -7.2290, lng: 109.1150, kodePos: '52272' },
      { no: 13, nama: 'Wanareja', status: 'Desa', penduduk: 4200, luasHa: 480.01, potensi: 'Pertanian Palawija & Kerajinan Bambu', lat: -7.1995, lng: 109.0890, kodePos: '52272' }
    ],
    berita: [
      {
        id: 1,
        judul: 'Rakor Akhir Tahun: Camat Sirampog Eko Purwanto Dorong Desa Siaga Mitigasi Longsor',
        tanggal: 'Desember 2026',
        kategori: 'Pemerintahan',
        ringkasan: 'Camat Sirampog Eko Purwanto, S.P., M.Si. memimpin rapat koordinasi akhir tahun guna memperkuat kesiapsiagaan dan alokasi mitigasi bencana tanah longsor di 13 desa.',
        ikon: 'fa-solid fa-mountain-sun',
        url: 'https://sirampog.brebeskab.go.id/'
      },
      {
        id: 2,
        judul: 'Pelantikan & Pengambilan Sumpah Perangkat Desa Plompong Berjalan Khidmat',
        tanggal: 'Desember 2026',
        kategori: 'Pemerintahan',
        ringkasan: 'Camat Sirampog Eko Purwanto, S.P., M.Si. menghadiri pelantikan sekaligus penandatanganan pakta integritas perangkat desa baru di Desa Plompong.',
        ikon: 'fa-solid fa-user-check',
        url: 'https://sirampog.brebeskab.go.id/'
      },
      {
        id: 3,
        judul: 'Raih Suara Terbanyak, Muhaimin Menang Pilkades PAW Desa Batursari',
        tanggal: '6 April 2026',
        kategori: 'Pemerintahan',
        ringkasan: 'Pelaksanaan Pemilihan Kepala Desa Pergantian Antar Waktu (PAW) Desa Batursari berlangsung lancar dan kondusif dengan tiga kandidat yang berkompetisi.',
        ikon: 'fa-solid fa-check-to-slot',
        url: 'https://sirampog.brebeskab.go.id/'
      },
      {
        id: 4,
        judul: 'Musrenbang Kecamatan Sirampog Tahun 2026 Resmi Digelar untuk RKPD 2027',
        tanggal: '9 Februari 2026',
        kategori: 'Perencanaan',
        ringkasan: 'Musyawarah Perencanaan Pembangunan tingkat kecamatan di Aula Kecamatan Sirampog merumuskan usulan prioritas RKPD Kabupaten Brebes Tahun 2027.',
        ikon: 'fa-solid fa-landmark',
        url: 'https://sirampog.brebeskab.go.id/'
      },
      {
        id: 5,
        judul: 'Pembentukan Paguyuban Donor Darah Sukarela Kecamatan Sirampog',
        tanggal: '23 Oktober 2025',
        kategori: 'Kesehatan & Sosial',
        ringkasan: 'Kolaborasi Kecamatan Sirampog bersama Forkopimcam dan PMI di Aula Kecamatan untuk memperkuat kepedulian sosial dan ketersediaan stok darah.',
        ikon: 'fa-solid fa-droplet',
        url: 'https://sirampog.brebeskab.go.id/'
      },
      {
        id: 6,
        judul: 'Penyesuaian Jam Kerja & Jadwal Pelayanan Sesuai Perbup Brebes No. 28 Tahun 2025',
        tanggal: '1 Agustus 2025',
        kategori: 'Pelayanan Publik',
        ringkasan: 'Kantor Kecamatan Sirampog memberlakukan jam pelayanan resmi Senin–Kamis pukul 07.30–16.00 WIB dan Jumat pukul 07.30–11.00 WIB.',
        ikon: 'fa-solid fa-clock',
        url: 'https://sirampog.brebeskab.go.id/'
      },
      {
        id: 7,
        judul: 'Peningkatan Kapasitas Perangkat Desa Igirklanceng Optimalkan Layanan Warga',
        tanggal: '23 Juli 2025',
        kategori: 'Pemberdayaan Desa',
        ringkasan: 'Kegiatan pembinaan tata kelola pemerintahan dan pelayanan publik dilaksanakan di Balai Desa Igirklanceng bersama jajaran Kecamatan Sirampog.',
        ikon: 'fa-solid fa-chalkboard-user',
        url: 'https://sirampog.brebeskab.go.id/'
      }
    ],
    statistik: {
      kategoriPenduduk: ['0-14 Tahun', '15-29 Tahun', '30-44 Tahun', '45-59 Tahun', '60+ Tahun'],
      jumlahPerUsia: [16820, 18450, 17910, 12180, 7120],
      sektorEkonomi: ['Pertanian & Hortikultura', 'Perdagangan & UMKM', 'Jasa & Pendidikan', 'Peternakan & Lainnya'],
      persentaseEkonomi: [56, 22, 13, 9]
    },
    linkTerkaitKecamatan: [
      [
        { nama: 'Kecamatan Brebes', url: 'https://brebes.brebeskab.go.id/' },
        { nama: 'Kecamatan Songgom', url: 'https://songgom.brebeskab.go.id/' },
        { nama: 'Kecamatan Larangan', url: 'https://larangan.brebeskab.go.id/' },
        { nama: 'Kecamatan Kersana', url: 'https://kersana.brebeskab.go.id/' },
        { nama: 'Kecamatan Jatibarang', url: 'https://jatibarang.brebeskab.go.id/' }
      ],
      [
        { nama: 'Kecamatan Ketanggungan', url: 'https://ketanggungan.brebeskab.go.id/' },
        { nama: 'Kecamatan Tanjung', url: 'https://tanjung.brebeskab.go.id/' },
        { nama: 'Kecamatan Losari', url: 'https://losari.brebeskab.go.id/' },
        { nama: 'Kecamatan Banjarharjo', url: 'https://banjarharjo.brebeskab.go.id/' }
      ],
      [
        { nama: 'Kecamatan Tonjong', url: 'https://tonjong.brebeskab.go.id/' },
        { nama: 'Kecamatan Bumiayu', url: 'https://bumiayu.brebeskab.go.id/' },
        { nama: 'Kecamatan Sirampog', url: 'https://sirampog.brebeskab.go.id/', aktif: true },
        { nama: 'Kecamatan Bantarkawung', url: 'https://bantarkawung.brebeskab.go.id/' }
      ],
      [
        { nama: 'Kecamatan Salem', url: 'https://salem.brebeskab.go.id/' },
        { nama: 'Kecamatan Bulakamba', url: 'https://bulakamba.brebeskab.go.id/' },
        { nama: 'Kecamatan Wanasari', url: 'https://wanasari.brebeskab.go.id/' },
        { nama: 'Kecamatan Paguyangan', url: 'https://paguyangan.brebeskab.go.id/' }
      ]
    ]
  }
})
