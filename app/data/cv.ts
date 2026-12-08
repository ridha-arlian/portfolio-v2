// Source of truth for the CV page. Edit the copy here, not in the i18n JSON.
//
// Each locale is the same shape: TypeScript fails if a field is missing or has
// the wrong type. Project links are optional (omit or leave empty for none).

export interface CvUi {
  paperLabel: string
  download: string
  zoomIn: string
  zoomOut: string
  fit: string
  footer: string
}

export interface CvEducationItem {
  degree: string
  date: string
  school: string
  gpa: string
  thesis: string
}

export interface CvExperienceItem {
  role: string
  date: string
  company: string
  bullets: string[]
}

export interface CvProjectItem {
  name: string
  link?: string
  date: string
  stack: string
  bullets: string[]
}

export interface CvSkillGroup {
  label: string
  items: string
}

export interface CvOrganizationItem {
  role: string
  date: string
  org: string
  bullets: string[]
}

export interface CvCertificateItem {
  name: string
  date: string
  issuer: string
}

export interface CvContent {
  ui: CvUi
  contact: { location: string; hiddenPhone: string }
  summary: { title: string; body: string }
  education: { title: string; items: CvEducationItem[] }
  experience: { title: string; items: CvExperienceItem[] }
  projects: { title: string; items: CvProjectItem[] }
  skills: { title: string; groups: CvSkillGroup[] }
  organizations: { title: string; items: CvOrganizationItem[] }
  certificates: { title: string; items: CvCertificateItem[] }
}

export const cvContent: Record<'en' | 'id', CvContent> = {
  en: {
    ui: {
      paperLabel: `LEGAL · 8.5 × 14 IN`,
      download: `DOWNLOAD PDF`,
      zoomIn: `Zoom in`,
      zoomOut: `Zoom out`,
      fit: `Fit to width`,
      footer: `CV`,
    },
    contact: {
      location: `Banda Aceh, Indonesia`,
      hiddenPhone: `Phone number hidden`,
    },
    summary: {
      title: `Summary`,
      body: `Full-stack developer (Laravel, Django, Nuxt, React) who builds and tests internal systems with third-party API integrations (SIMPEG, Google Calendar) at Universitas Syiah Kuala. Comfortable with relational databases, automated testing, and iterating on feedback from real users. Author of an undergraduate thesis on a real-time WebRTC proctoring system.`,
    },
    education: {
      title: `Education`,
      items: [
        {
          degree: `Bachelor of Computer Science`,
          date: `August 2019 – December 2025`,
          school: `Universitas Syiah Kuala`,
          gpa: `GPA 3.51/4.00`,
          thesis: `Thesis: Development of a Computer-based Test (CBT) Application with a WebRTC-Based Monitoring Feature`,
        },
      ],
    },
    experience: {
      title: `Work Experience`,
      items: [
        {
          role: `Junior System Information Developer Intern`,
          date: `August 2026 – Present`,
          company: `UPT DTI Universitas Syiah Kuala`,
          bullets: [
            `Developed MoM USK DTI, a Laravel 13 + Livewire application that digitalizes meeting minutes, attendance, and task tracking for the DTI unit (30 staff); wrote automated feature tests alongside each new feature and verified integrations manually end to end.`,
            `Integrated the SIMPEG API (NIP login, automatic account provisioning, work-unit sync) and the Google Calendar API with OAuth (event push, RSVP sync, queued retries on failure).`,
            `Designed the MoM relational database schema (20 tables covering meetings, participants, minutes, tasks, attachments, work units, and notification/job queues) with role and policy-based access control.`,
            `Designed the database schema (6 tables) and a seven-status workflow for the DTI helpdesk system, which the team adopted and has since built.`,
          ],
        },
        {
          role: `UI/UX Designer Intern`,
          date: `October 2022 – December 2022`,
          company: `PT Telkom Indonesia WITEL Aceh`,
          bullets: [
            `Redesigned the UI/UX of an internal web application for managing partner companies and agencies, using Figma.`,
            `Created user flows, wireframes, and high-fidelity mockups; presented them to the supervisor at WITEL and revised them based on feedback.`,
          ],
        },
      ],
    },
    projects: {
      title: `Projects`,
      items: [
        {
          name: `Semestria`,
          link: `https://semestria.my.id`,
          date: `August 2026 – Present`,
          stack: `Nuxt 4, Vue 3, TypeScript, Cloudflare Workers, Prisma, PostgreSQL`,
          bullets: [
            `Built a workspace manager with Google OAuth, a workspace dashboard, tasks and materials data tables (TanStack Table), file uploads to Cloudflare R2, and a guest demo mode.`,
            `Built a theme system with light, dark, and system modes, six presets, and a custom accent color that applies instantly across the interface.`,
          ],
        },
        {
          name: `Computer-based Test (CBT) Application with Proctoring Feature`,
          link: ``,
          date: `August 2024 – April 2025`,
          stack: `Undergraduate thesis · Python, Django, JavaScript, React, MediaSoup SFU, WebRTC, MySQL`,
          bullets: [
            `Extended an existing Computer-based Test (CBT) platform (Django exam backend, React admin/participant/proctor apps) with real-time video proctoring: built a separate Django proctoring backend and a MediaSoup SFU media server in JavaScript.`,
            `Modified the existing React apps to integrate proctoring: added a participant self-view preview on the exam page, a proctoring on/off toggle, and the proctor's monitoring layout.`,
            `Designed the WebRTC signaling flow from scratch to carry live camera streams within the existing REST API architecture; proctors can watch live feeds with pause/play control.`,
            `Validated with 10 users; designed for up to 200 concurrent users.`,
          ],
        },
        {
          name: `Catardot`,
          link: `https://catardot.ridhaarlian.my.id`,
          date: `June 2025 – September 2025`,
          stack: `Next.js, Chakra UI, Google Sheets API, OAuth 2.0`,
          bullets: [
            `Built a full-stack personal journaling app with Google OAuth 2.0 login and the Google Sheets API as the data layer, including daily entry reminders, entry history, and editing.`,
            `Designed a daily-reflection flow based on the "Homework for Life" methodology; user data stays in each user's own Google Sheets.`,
          ],
        },
        {
          name: `Kongsi`,
          link: `https://kongsi.ridhaarlian.my.id`,
          date: `July 2026`,
          stack: `Nuxt, shadcn/ui, Tailwind CSS`,
          bullets: [
            `Built a single-page split-bill web application with a retro thermal-receipt design, including tax and service-fee calculation, bill image export, and local storage for session persistence.`,
            `Implemented a "send via WhatsApp" feature to let users share itemized bill summaries directly with group members.`,
          ],
        },
        {
          name: `Sakoe`,
          link: `https://sakoe.ridhaarlian.my.id`,
          date: `June 2026 – July 2026`,
          stack: `Nuxt, shadcn/ui, Tailwind CSS, Cloudflare Pages, Cloudflare D1`,
          bullets: [
            `Built a personal tip page that creates tips through the Tako API, redirects supporters to the Tako payment page, and tracks payment status.`,
            `Implemented the interface and backend, deployed on Cloudflare Pages with Cloudflare D1 (SQLite) for storage.`,
          ],
        },
      ],
    },
    skills: {
      title: `Skills`,
      groups: [
        {
          label: `Languages`,
          items: `JavaScript, TypeScript, Python, PHP, SQL, HTML5, CSS3`,
        },
        {
          label: `Frontend`,
          items: `Vue, Nuxt, React, Next.js, Tailwind CSS, shadcn/ui, Chakra UI, TanStack Table, Livewire`,
        },
        {
          label: `Backend`,
          items: `Node.js, Django, Laravel, REST API, OAuth 2.0`,
        },
        {
          label: `Real-time`,
          items: `WebRTC, MediaSoup SFU`,
        },
        {
          label: `Databases`,
          items: `PostgreSQL, MySQL, SQLite (Cloudflare D1), Prisma`,
        },
        {
          label: `Cloud and APIs`,
          items: `Cloudflare Workers, Cloudflare Pages, Cloudflare R2, Google Sheets API, Google Calendar API, Tako API, SIMPEG API`,
        },
        {
          label: `Tools`,
          items: `Git, Postman, Figma, Docker, PHPUnit`,
        },
      ],
    },
    organizations: {
      title: `Organizations`,
      items: [
        {
          role: `Head of Security, Informatics Festival (INFEST 8.0)`,
          date: `September 2022`,
          org: `HMIF event`,
          bullets: [
            `Planned and coordinated security for a faculty-level event attended by about 400 visitors.`,
            `Managed team workflows, task allocation, and risk mitigation during the event.`,
          ],
        },
        {
          role: `Staff, Research and Student Development Department`,
          date: `January 2022 – September 2022`,
          org: `Informatics Student Association (HMIF)`,
          bullets: [
            `Co-led, with one teammate, the educational event "Tech Talk 4: Kick Start Your Journey and Career in Computer Networking" by inviting industry professionals.`,
            `Designed and implemented the department's workflow to improve team efficiency and task management.`,
          ],
        },
        {
          role: `Staff, Communication and Information Department`,
          date: `January 2021 – July 2021`,
          org: `Informatics Student Association (HMIF)`,
          bullets: [
            `Managed and prepared digital information content for internal organizational needs, coordinating with cross-department teams.`,
          ],
        },
      ],
    },
    certificates: {
      title: `Certificates`,
      items: [
        {
          name: `Project Management Essentials Certified`,
          date: `2025`,
          issuer: `Management and Strategy Institute`,
        },
        {
          name: `Security for Software Development Managers (LFD125)`,
          date: `2025`,
          issuer: `The Linux Foundation`,
        },
        {
          name: `OpenAPI Fundamentals (LFEL1011)`,
          date: `2025`,
          issuer: `The Linux Foundation`,
        },
        {
          name: `Postman API Fundamentals Student Expert`,
          date: `2025`,
          issuer: `Postman`,
        },
        {
          name: `Introduction to Node.js (LFW111)`,
          date: `2025`,
          issuer: `The Linux Foundation`,
        },
        {
          name: `Introduction to JavaScript Security (LFS184)`,
          date: `2025`,
          issuer: `The Linux Foundation`,
        },
      ],
    },
  },

  id: {
    ui: {
      paperLabel: `LEGAL · 8,5 × 14 IN`,
      download: `UNDUH PDF`,
      zoomIn: `Perbesar`,
      zoomOut: `Perkecil`,
      fit: `Sesuaikan lebar`,
      footer: `CV`,
    },
    contact: {
      location: `Banda Aceh, Indonesia`,
      hiddenPhone: `Nomor telepon disembunyikan`,
    },
    summary: {
      title: `Ringkasan`,
      body: `Full-stack developer (Laravel, Django, Nuxt, React) yang membangun dan menguji sistem internal dengan integrasi API pihak ketiga (SIMPEG, Google Calendar) di Universitas Syiah Kuala. Terbiasa dengan basis data relasional, pengujian otomatis, dan iterasi berdasarkan umpan balik pengguna nyata. Penulis skripsi tentang sistem pengawasan ujian real-time berbasis WebRTC.`,
    },
    education: {
      title: `Pendidikan`,
      items: [
        {
          degree: `Sarjana Komputer`,
          date: `Agustus 2019 – Desember 2025`,
          school: `Universitas Syiah Kuala`,
          gpa: `IPK 3,51/4,00`,
          thesis: `Skripsi: Pengembangan Aplikasi Computer-based Test (CBT) dengan Penambahan Fitur Pengawasan Menggunakan Teknologi WebRTC`,
        },
      ],
    },
    experience: {
      title: `Pengalaman Kerja`,
      items: [
        {
          role: `Magang Junior System Information Developer`,
          date: `Agustus 2026 – Sekarang`,
          company: `UPT DTI Universitas Syiah Kuala`,
          bullets: [
            `Mengembangkan MoM USK DTI, aplikasi berbasis Laravel 13 dan Livewire yang mendigitalkan notulen rapat, kehadiran, dan pelacakan tugas untuk unit DTI (30 staf); menulis feature test otomatis untuk setiap fitur baru dan memverifikasi integrasi secara manual dari ujung ke ujung.`,
            `Mengintegrasikan API SIMPEG (login NIP, pembuatan akun otomatis, sinkronisasi unit kerja) dan Google Calendar API dengan OAuth (push event, sinkronisasi RSVP, retry otomatis lewat antrean saat gagal).`,
            `Merancang skema basis data relasional MoM (20 tabel mencakup rapat, peserta, notulen, tugas, lampiran, unit kerja, serta antrean notifikasi dan job) dengan kontrol akses berbasis peran dan policy.`,
            `Merancang skema basis data (6 tabel) dan alur kerja tujuh status untuk situs helpdesk DTI; desain diterima tim dan sudah dibangun.`,
          ],
        },
        {
          role: `Magang UI/UX Designer`,
          date: `Oktober 2022 – Desember 2022`,
          company: `PT Telkom Indonesia WITEL Aceh`,
          bullets: [
            `Mendesain ulang UI/UX aplikasi web internal untuk pengelolaan perusahaan dan instansi mitra menggunakan Figma.`,
            `Membuat alur pengguna, wireframe, dan mockup beresolusi tinggi; mempresentasikannya kepada pembimbing di WITEL dan merevisinya berdasarkan masukan.`,
          ],
        },
      ],
    },
    projects: {
      title: `Proyek`,
      items: [
        {
          name: `Semestria`,
          link: `https://semestria.my.id`,
          date: `Agustus 2026 – Sekarang`,
          stack: `Nuxt 4, Vue 3, TypeScript, Cloudflare Workers, Prisma, PostgreSQL`,
          bullets: [
            `Membangun aplikasi pengelola workspace dengan Google OAuth, dashboard workspace, tabel data tugas dan materi (TanStack Table), unggah file ke Cloudflare R2, dan mode demo untuk tamu.`,
            `Membangun sistem tema dengan mode terang, gelap, dan sistem, enam preset, serta warna aksen kustom yang langsung berlaku di seluruh antarmuka.`,
          ],
        },
        {
          name: `Aplikasi Computer-based Test (CBT) dengan Fitur Proctoring`,
          link: ``,
          date: `Agustus 2024 – April 2025`,
          stack: `Skripsi Sarjana · Python, Django, JavaScript, React, MediaSoup SFU, WebRTC, MySQL`,
          bullets: [
            `Memperluas platform Computer-based Test (CBT) yang sudah ada (backend ujian Django; aplikasi React untuk admin, peserta, dan pengawas) dengan pengawasan video real-time: membangun backend proctoring Django terpisah dan server media MediaSoup SFU dengan JavaScript.`,
            `Memodifikasi aplikasi React yang sudah ada untuk integrasi proctoring: menambahkan preview video diri peserta di halaman ujian, tombol aktif/nonaktif pengawasan, dan tata letak tampilan pemantauan pengawas.`,
            `Merancang alur signaling WebRTC dari nol untuk mengalirkan video kamera langsung di dalam arsitektur REST API yang sudah ada; pengawas dapat memantau siaran langsung dengan kontrol jeda/lanjut.`,
            `Divalidasi dengan 10 pengguna; dirancang untuk hingga 200 pengguna bersamaan.`,
          ],
        },
        {
          name: `Catardot`,
          link: `https://catardot.ridhaarlian.my.id`,
          date: `Juni 2025 – September 2025`,
          stack: `Next.js, Chakra UI, Google Sheets API, OAuth 2.0`,
          bullets: [
            `Membangun aplikasi jurnal pribadi full-stack dengan login Google OAuth 2.0 dan Google Sheets API sebagai lapisan data, termasuk pengingat entri harian, riwayat entri, dan pengeditan.`,
            `Merancang alur refleksi harian berdasarkan metodologi "Homework for Life"; data pengguna tersimpan di Google Sheets milik masing-masing pengguna.`,
          ],
        },
        {
          name: `Kongsi`,
          link: `https://kongsi.ridhaarlian.my.id`,
          date: `Juli 2026`,
          stack: `Nuxt, shadcn/ui, Tailwind CSS`,
          bullets: [
            `Membangun aplikasi web patungan tagihan satu halaman dengan tampilan struk termal retro, termasuk perhitungan pajak dan biaya layanan, ekspor gambar tagihan, dan penyimpanan lokal agar sesi tetap tersimpan.`,
            `Mengimplementasikan fitur "kirim via WhatsApp" agar pengguna dapat membagikan rincian tagihan langsung ke anggota grup.`,
          ],
        },
        {
          name: `Sakoe`,
          link: `https://sakoe.ridhaarlian.my.id`,
          date: `Juni 2026 – Juli 2026`,
          stack: `Nuxt, shadcn/ui, Tailwind CSS, Cloudflare Pages, Cloudflare D1`,
          bullets: [
            `Membangun halaman tip personal yang membuat tip melalui Tako API, mengarahkan pendukung ke halaman pembayaran Tako, dan memantau status pembayaran.`,
            `Mengimplementasikan antarmuka dan backend, di-deploy di Cloudflare Pages dengan Cloudflare D1 (SQLite) sebagai penyimpanan.`,
          ],
        },
      ],
    },
    skills: {
      title: `Keahlian`,
      groups: [
        {
          label: `Bahasa`,
          items: `JavaScript, TypeScript, Python, PHP, SQL, HTML5, CSS3`,
        },
        {
          label: `Frontend`,
          items: `Vue, Nuxt, React, Next.js, Tailwind CSS, shadcn/ui, Chakra UI, TanStack Table, Livewire`,
        },
        {
          label: `Backend`,
          items: `Node.js, Django, Laravel, REST API, OAuth 2.0`,
        },
        {
          label: `Real-time`,
          items: `WebRTC, MediaSoup SFU`,
        },
        {
          label: `Basis data`,
          items: `PostgreSQL, MySQL, SQLite (Cloudflare D1), Prisma`,
        },
        {
          label: `Cloud dan API`,
          items: `Cloudflare Workers, Cloudflare Pages, Cloudflare R2, Google Sheets API, Google Calendar API, Tako API, SIMPEG API`,
        },
        {
          label: `Tools`,
          items: `Git, Postman, Figma, Docker, PHPUnit`,
        },
      ],
    },
    organizations: {
      title: `Organisasi`,
      items: [
        {
          role: `Kepala Keamanan, Informatics Festival (INFEST 8.0)`,
          date: `September 2022`,
          org: `HMIF festival`,
          bullets: [
            `Merencanakan dan mengoordinasikan sistem keamanan acara tingkat fakultas yang dihadiri sekitar 400 pengunjung.`,
            `Mengelola alur kerja tim, pembagian tugas, dan mitigasi risiko selama acara.`,
          ],
        },
        {
          role: `Staf, Departemen Riset dan Pengembangan Mahasiswa`,
          date: `Januari 2022 – September 2022`,
          org: `Himpunan Mahasiswa Informatika (HMIF)`,
          bullets: [
            `Bersama satu rekan, memimpin pelaksanaan acara edukasi "Tech Talk 4: Kick Start Your Journey and Career in Computer Networking" dengan mengundang praktisi industri.`,
            `Merancang dan menerapkan alur kerja departemen untuk meningkatkan efisiensi tim dan pengelolaan tugas.`,
          ],
        },
        {
          role: `Staf, Departemen Komunikasi dan Informasi`,
          date: `Januari 2021 – Juli 2021`,
          org: `Himpunan Mahasiswa Informatika (HMIF)`,
          bullets: [
            `Mengelola dan menyiapkan konten informasi digital untuk kebutuhan internal organisasi, berkoordinasi dengan tim lintas departemen.`,
          ],
        },
      ],
    },
    certificates: {
      title: `Sertifikasi`,
      items: [
        {
          name: `Project Management Essentials Certified`,
          date: `2025`,
          issuer: `Management and Strategy Institute`,
        },
        {
          name: `Security for Software Development Managers (LFD125)`,
          date: `2025`,
          issuer: `The Linux Foundation`,
        },
        {
          name: `OpenAPI Fundamentals (LFEL1011)`,
          date: `2025`,
          issuer: `The Linux Foundation`,
        },
        {
          name: `Postman API Fundamentals Student Expert`,
          date: `2025`,
          issuer: `Postman`,
        },
        {
          name: `Introduction to Node.js (LFW111)`,
          date: `2025`,
          issuer: `The Linux Foundation`,
        },
        {
          name: `Introduction to JavaScript Security (LFS184)`,
          date: `2025`,
          issuer: `The Linux Foundation`,
        },
      ],
    },
  },
}
