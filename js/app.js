  var PROFILE = { whatsapp: '087821250956', email: 'mingkhems00@gmail.com', linkedin: 'mizan-nurrohman-7899a634b', gitlab: 'mizannurrohman70', instagram: '___mingkhems', cv: 'cv/Marlay_Mizan_Nurrohman_CV.pdf' };
  var PROJECTS = [
  {
    t: 'CBM',
    p: 'web',
    c: '#ff6b3d',
    img: 'cbm',
    d: 'Platform pemantauan kondisi mesin real time untuk mendeteksi kesehatan di berbagai zona operasional, mendukung predictive maintenance, dan mengoptimalkan umur alat industri.',
    e: 'Real-time machine condition monitoring platform that monitors health across operational zones, supports predictive maintenance, and extends the lifespan of industrial equipment.',
    s: ['CodeIgniter', 'MySQL', 'jQuery'],
  },
  {
    t: 'OVH',
    p: 'web',
    c: '#38d0c0',
    img: 'ovh',
    d: 'Sistem manajemen siklus kerja dan evaluasi performa karyawan berbasis Laravel dan Vue.js, dilengkapi notifikasi real time untuk efisiensi operasional.',
    e: 'Work cycle management and employee performance evaluation system built with Laravel and Vue.js, with real-time notifications for operational efficiency.',
    s: ['Laravel', 'Vue.js', 'FCM', 'MySQL'],
  },
  {
    t: 'BMS',
    p: 'web',
    c: '#f5b83d',
    img: 'bms',
    d: 'Sistem manajemen untuk melacak dan menyelesaikan gangguan teknis mesin, dilengkapi analitik untuk mempercepat perbaikan dan menjaga stabilitas produksi.',
    e: 'Management system for tracking and resolving machine technical issues, with analytics to speed up repairs and keep production stable.',
    s: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
  {
    t: 'Attendance Pincuran',
    p: 'android',
    c: '#7aa2ff',
    img: 'attendance-pincuran',
    d: 'Aplikasi absensi berbasis Android dengan validasi radius lokasi (geofencing) dan integrasi notifikasi real time.',
    e: 'Android attendance app with location radius validation (geofencing) and real-time notification integration.',
    s: ['Kotlin', 'FCM', 'Spring Boot'],
  },
  {
    t: 'Comrel',
    p: 'web',
    c: '#5ad19a',
    img: 'comrel',
    d: 'Sistem manajemen dan pemantauan program Corporate Social Responsibility (CSR) untuk mengelola bantuan kepada masyarakat secara transparan.',
    e: 'Management and monitoring system for Corporate Social Responsibility (CSR) programs, handling aid to the community transparently.',
    s: ['CodeIgniter', 'Vue.js', 'MySQL'],
  },
  {
    t: 'Gatra Finance',
    p: 'web',
    c: '#d09f1e',
    img: 'gatra-finance',
    d: 'Sistem pengelolaan keuangan internal perusahaan yang terintegrasi untuk memantau transaksi, anggaran, dan pelaporan finansial.',
    e: 'Integrated internal finance management system for monitoring transactions, budgets, and financial reporting.',
    s: ['Laravel', 'Vue.js', 'SQL Server'],
  },
  {
    t: 'Hippam Tirto Wening',
    p: 'web',
    c: '#4dc2ff',
    img: 'hippam-tirto-wening',
    d: 'Sistem manajemen pembayaran penggunaan air berbasis web yang dirancang untuk mengelola tagihan, pencatatan meteran, dan rekapitulasi transaksi secara akurat.',
    e: 'Web-based water usage payment management system designed to handle billing, meter readings, and transaction recaps accurately.',
    s: ['Laravel', 'jQuery', 'MySQL'],
  },
  {
    t: 'Ikatan Alumni',
    p: 'web',
    c: '#16562b',
    img: 'ikatan-alumni',
    d: 'Platform jejaring alumni yang memfasilitasi pelacakan data anggota, pengelolaan program donasi, informasi lowongan kerja, serta notifikasi real time.',
    e: 'Alumni networking platform that supports member data tracking, donation program management, job opening information, and real-time notifications.',
    s: ['Express.js', 'Supabase', 'FCM'],
  },
  {
    t: 'M3S',
    p: 'web',
    c: '#ff8f5a',
    img: 'm3s',
    d: 'Sistem enterprise untuk memantau ketersediaan suku cadang dan manajemen manufaktur guna mendukung kelancaran operasional lini produksi.',
    e: 'Enterprise system for monitoring spare parts availability and manufacturing management to keep production line operations running smoothly.',
    s: ['SQL Server', 'Spring Boot', 'Vue.js'],
  },
  {
    t: 'POS Toko Alam',
    p: 'android',
    c: '#6649dd',
    img: 'pos-atk-toko-alam',
    d: 'Aplikasi Point of Sale berbasis Android untuk toko alat tulis kantor yang dirancang untuk mengelola transaksi penjualan dan pencatatan inventaris secara efisien.',
    e: 'Android-based Point of Sale app for a stationery store, designed to manage sales transactions and inventory records efficiently.',
    s: ['Java Android', 'Supabase'],
  },
  {
    t: 'PPDB SMA Unggulan',
    p: 'web',
    c: '#6ee0a0',
    img: 'ppdb-sma-unggulan',
    d: 'Sistem penerimaan peserta didik baru secara online yang dilengkapi fitur pelacakan rekam jejak alumni hingga perguruan tinggi dan jalur masuk.',
    e: 'Online new student admission system with features to track alumni records through to universities and admission pathways.',
    s: ['Laravel', 'Vue.js', 'MySQL'],
  },
  {
    t: 'FMEA',
    p: 'web',
    c: '#0f766e',
    img: 'fmea',
    d: 'Sistem analisis mode dan efek kegagalan untuk mengidentifikasi potensi risiko proses atau mesin, menilai tingkat keparahan, dan menyusun tindakan pencegahan.',
    e: 'Failure mode and effect analysis system for identifying potential process or machine risks, assessing severity levels, and planning preventive actions.',
    s: ['Laravel', 'MySQL', 'jQuery'],
  },
  {
    t: 'RCA',
    p: 'web',
    c: '#2563eb',
    img: 'rca',
    d: 'Sistem analisis akar masalah untuk menelusuri penyebab utama gangguan mesin atau proses, mendokumentasikan temuan, dan mencegah masalah berulang.',
    e: 'Root cause analysis system for tracing the underlying causes of machine or process issues, documenting findings, and preventing recurrence.',
    s: ['Express.js', 'PostgreSQL', 'Vue.js'],
  },
  {
    t: 'TPM',
    p: 'web',
    c: '#3c8fbe',
    img: 'tpm',
    d: 'Sistem manajemen Total Productive Maintenance untuk mendukung perawatan mandiri dan terencana, meningkatkan keandalan mesin, serta menekan downtime produksi.',
    e: 'Total Productive Maintenance management system to support autonomous and planned maintenance, improve machine reliability, and reduce production downtime.',
    s: ['Spring Boot', 'SQL Server', 'Vue.js'],
  },
  {
    t: 'AYRIZ OIL',
    p: 'web',
    c: '#f4a261',
    img: 'ayriz-oil',
    d: 'Aplikasi web untuk brand skincare AYRIZ OIL yang menyajikan katalog produk, informasi manfaat perawatan kulit, serta pengelolaan pesanan dan pelanggan.',
    e: 'Web application for the skincare brand AYRIZ OIL showcasing product catalogs, skin care benefit details, and order as well as customer management.',
    s: ['CodeIgniter', 'Bootstrap', 'MySQL'],
  },
];

  var FEATURED_ORDER = ['Attendance Pincuran', 'TPM', 'CBM', 'Comrel'];
  /* repo: isi dengan link repo GitLab (mis. 'https://gitlab.com/mizannurrohman70/nama-repo'). Kosong = tombol disembunyikan. result: isi hasil/dampak nyata jika ada. */
  var CASES = {
    'Attendance Pincuran': {
      repo: '',
      en: {
        problem: 'Companies need a dependable way to confirm that employees really check in from the work location, without paper sheets or manual checks.',
        solution: 'An Android app that validates the employee\'s position against an allowed radius (geofencing) before accepting a check-in, backed by a Spring Boot API and real-time notifications through Firebase Cloud Messaging.',
        role: 'Fullstack Developer: Android app (Kotlin), backend REST API (Spring Boot) and push-notification integration.',
        features: ['Geofencing: check-in is accepted only inside the allowed radius', 'Real-time push notifications via FCM', 'REST API connecting the mobile app and the server']
      },
      id: {
        problem: 'Perusahaan membutuhkan cara yang andal untuk memastikan karyawan benar-benar absen dari lokasi kerja, tanpa lembar kertas atau pengecekan manual.',
        solution: 'Aplikasi Android yang memvalidasi posisi karyawan terhadap radius yang diizinkan (geofencing) sebelum absen diterima, didukung API Spring Boot dan notifikasi real time lewat Firebase Cloud Messaging.',
        role: 'Fullstack Developer: aplikasi Android (Kotlin), REST API backend (Spring Boot), dan integrasi push notification.',
        features: ['Geofencing: absen hanya diterima di dalam radius yang diizinkan', 'Notifikasi push real time via FCM', 'REST API yang menghubungkan aplikasi mobile dan server']
      }
    },
    'TPM': {
      repo: '',
      en: {
        problem: 'Production lines lose output to unplanned machine downtime when maintenance is not tracked in a consistent, structured way.',
        solution: 'A Total Productive Maintenance management system that supports autonomous and planned maintenance to improve machine reliability and cut production downtime, built with a Vue.js frontend, a Spring Boot API and SQL Server.',
        role: 'Fullstack Developer: Vue.js interface, Spring Boot API and SQL Server database design.',
        features: ['Autonomous and planned maintenance management', 'Focus on machine reliability and lower production downtime', 'Vue.js interface on top of a Spring Boot REST API']
      },
      id: {
        problem: 'Lini produksi kehilangan output akibat downtime mesin yang tidak terencana ketika perawatan tidak dicatat secara konsisten dan terstruktur.',
        solution: 'Sistem manajemen Total Productive Maintenance yang mendukung perawatan mandiri dan terencana untuk meningkatkan keandalan mesin dan menekan downtime produksi, dibangun dengan frontend Vue.js, API Spring Boot, dan SQL Server.',
        role: 'Fullstack Developer: antarmuka Vue.js, API Spring Boot, dan desain database SQL Server.',
        features: ['Manajemen perawatan mandiri dan terencana', 'Fokus pada keandalan mesin dan downtime produksi yang lebih rendah', 'Antarmuka Vue.js di atas REST API Spring Boot']
      }
    },
    'CBM': {
      repo: '',
      en: {
        problem: 'Industrial equipment is costly to repair when machine health is only checked after something breaks.',
        solution: 'A real-time condition monitoring platform that tracks machine health across operational zones, supporting predictive maintenance and extending equipment lifespan.',
        role: 'Fullstack Developer: CodeIgniter backend, MySQL database and jQuery dashboard interface.',
        features: ['Real-time machine health monitoring', 'Zone-based view of operational areas', 'Supports predictive maintenance decisions']
      },
      id: {
        problem: 'Perbaikan alat industri menjadi mahal ketika kondisi mesin baru dicek setelah terjadi kerusakan.',
        solution: 'Platform pemantauan kondisi mesin real time yang melacak kesehatan mesin di berbagai zona operasional, mendukung predictive maintenance dan memperpanjang umur alat.',
        role: 'Fullstack Developer: backend CodeIgniter, database MySQL, dan antarmuka dashboard jQuery.',
        features: ['Pemantauan kesehatan mesin real time', 'Tampilan per zona operasional', 'Mendukung keputusan predictive maintenance']
      }
    },
    'Comrel': {
      repo: '',
      en: {
        problem: 'Corporate Social Responsibility (CSR) aid programs are hard to follow and report on transparently when they are managed by hand.',
        solution: 'A management and monitoring system for CSR programs, so aid given to the community can be recorded and followed transparently, built with CodeIgniter, Vue.js and MySQL.',
        role: 'Fullstack Developer: CodeIgniter backend, MySQL database and Vue.js interface.',
        features: ['Management of CSR programs and community aid', 'Monitoring of aid for transparency', 'Vue.js interface backed by a CodeIgniter API and MySQL']
      },
      id: {
        problem: 'Program bantuan Corporate Social Responsibility (CSR) sulit ditelusuri dan dilaporkan secara transparan jika dikelola manual.',
        solution: 'Sistem manajemen dan pemantauan program CSR agar bantuan kepada masyarakat dapat dicatat dan ditelusuri secara transparan, dibangun dengan CodeIgniter, Vue.js, dan MySQL.',
        role: 'Fullstack Developer: backend CodeIgniter, database MySQL, dan antarmuka Vue.js.',
        features: ['Pengelolaan program CSR dan bantuan masyarakat', 'Pemantauan bantuan demi transparansi', 'Antarmuka Vue.js dengan API CodeIgniter dan MySQL']
      }
    }
  };
  var YEARS = 5;

  (function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce;
    var LANG = 'en', ID = {}, filt = 'all';
    var FEATURED = FEATURED_ORDER.map(function (n) { return PROJECTS.filter(function (x) { return x.t === n; })[0]; }).filter(Boolean);
    var OTHERS = PROJECTS.filter(function (x) { return FEATURED_ORDER.indexOf(x.t) === -1; });
    var lbList = OTHERS;
    function demoUrl(t) { return 'https://wa.me/' + waNumber() + '?text=' + encodeURIComponent(s('waDemo')(t)); }
    function waNumber() { var n = String(PROFILE.whatsapp).replace(/\D/g, ''); if (n.charAt(0) === '0') n = '62' + n.slice(1); return n; }
    var LABEL = { android: 'Android', web: 'Website' };

    var EN = {
      a_nav: 'Main navigation', a_mnav: 'Mobile navigation', a_theme: 'Switch between light and dark theme', a_menu: 'Open menu', a_lang: 'Language',
      a_stage: '3D illustration of a processor chip on a circuit board with orbiting technology icons',
      a_filters: 'Filter projects', a_lbclose: 'Close', a_lbprev: 'Previous project', a_lbnext: 'Next project',
      nav_projects: 'Projects', nav_skills: 'Skills', nav_about: 'About', nav_contact: 'Contact',
      hero_eyebrow: 'Fullstack Developer · open to work opportunities',
      hero_title: 'A Full-Stack Developer for <span class="mark">web</span> and <span class="mark">Android</span>.',
      hero_text: "I'm Marlay Mizan Nurrohman, known as Mizan. With 4+ years of experience, I design and build end-to-end systems, from database architecture and API management to the user interface, for monitoring, finance, attendance, and Point of Sale (POS) applications, among others.",
      hero_cta1: 'View projects', hero_cta2: 'Contact me', hero_cta3: 'Download CV ↓',
      feat_eyebrow: 'Featured Case Studies', feat_title: 'Fullstack systems I built',
      feat_text: 'The four projects that best represent my work, from database and API to user interface. Demos are private, so message me on WhatsApp to request access.',
      proj_eyebrow: 'Projects & Work', proj_title: 'More Projects',
      proj_text: 'Other web and Android solutions I have built. Click an image to enlarge the preview.',
      f_all: 'All',
      skill_eyebrow: 'Skills', skill_title: 'Technologies I use',
      sk_back: 'Server logic and APIs for web and mobile systems.',
      sk_front: 'Web interfaces for dashboards and internal systems.',
      sk_db: 'Data storage and processing for systems.',
      sk_and: 'Mobile apps connected to the server.',
      about_eyebrow: 'About me', about_title: 'Full-Stack Developer. End-to-End Solutions from Interface to Backend',
      about_text: "I'm Marlay Mizan Nurrohman, known as Mizan. I have experience designing and developing enterprise-scale systems, covering server architecture, databases, and user interfaces, especially for machine monitoring platforms, employee performance management, financial systems, location-based attendance, and Point of Sale (POS), among others.",
      ab_name: 'Full name', ab_nick: 'Known as', ab_role: 'Role', ab_exp: 'Experience', ab_exp_v: '4+ years',
      ab_focus: 'Focus', ab_focus_v: 'Web and Android', ab_status: 'Status', ab_status_v: 'Open to work',
      contact_eyebrow: 'Contact', contact_title: 'Have a project or a job opening for me?',
      contact_note: "Pick whichever way suits you best, I'll reply as soon as I can.",
      contact_cv: 'Download CV ↓',
      foot_rights: '© 2026 Marlay Mizan Nurrohman. All rights reserved.', foot_top: 'Back to top ↑'
    };
    var DESC_EN = 'Marlay Mizan Nurrohman (Mizan), a fullstack developer with 4+ years of experience building web systems and Android apps. Open to remote work.';
    var DESC_ID = 'Marlay Mizan Nurrohman (Mizan), fullstack developer dengan pengalaman 4+ tahun membangun sistem web dan aplikasi Android. Terbuka untuk kerja remote.';

    var S = {
      id: {
        enlarge: 'Perbesar', projects: 'Proyek', copy: 'Salin', copyAria: 'Salin alamat email', copied: 'Email disalin',
        manual: 'Salin manual: ', soon: 'Info kontak akan segera ditambahkan.', dark: 'mode gelap', light: 'mode terang',
        wa: 'Halo Mizan, saya melihat portofolio Anda dan ingin berdiskusi.',
        waDemo: function (t) { return 'Halo Mizan, saya melihat portofolio Anda dan ingin meminta akses demo untuk proyek ' + t + '.'; },
        lProblem: 'Masalah', lSolution: 'Solusi', lRole: 'Peran saya', lFeat: 'Fitur utama', lResult: 'Hasil', reqDemo: 'Minta akses demo', repo: 'Lihat kode',
        alt: function (t, m) { return 'Tampilan ' + t + ', ' + m; },
        zoomAria: function (t) { return 'Perbesar tampilan ' + t; }
      },
      en: {
        enlarge: 'Enlarge', projects: 'Projects', copy: 'Copy', copyAria: 'Copy email address', copied: 'Email copied',
        manual: 'Copy manually: ', soon: 'Contact info coming soon.', dark: 'dark mode', light: 'light mode',
        wa: 'Hello Mizan, I saw your portfolio and would like to talk.',
        waDemo: function (t) { return 'Hello Mizan, I saw your portfolio and would like to request demo access for the ' + t + ' project.'; },
        lProblem: 'Problem', lSolution: 'Solution', lRole: 'My role', lFeat: 'Key features', lResult: 'Result', reqDemo: 'Request demo access', repo: 'View code',
        alt: function (t, m) { return t + ' preview, ' + m; },
        zoomAria: function (t) { return 'Enlarge preview of ' + t; }
      }
    };
    function s(k) { return S[LANG][k]; }
    function esc(v) { return String(v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

    function imgs(pr) {
      var b = 'img/' + pr.img;
      return '<img class="shot-dark" src="' + b + '-dark.webp" alt="' + esc(s('alt')(pr.t, s('dark'))) + '" loading="lazy" decoding="async">' +
             '<img class="shot-light" src="' + b + '-light.webp" alt="' + esc(s('alt')(pr.t, s('light'))) + '" loading="lazy" decoding="async">';
    }
    function tagsOf(pr) { return pr.s.map(function (x) { return '<span class="tag">' + esc(x) + '</span>'; }).join(''); }
    function descOf(pr) { return LANG === 'en' && pr.e ? pr.e : pr.d; }

    function card(pr, i) {
      return '<div class="tiltwrap"><article class="proj" style="--c:' + pr.c + ';animation-delay:' + (Math.min(i, 8) * 60) + 'ms">' +
        '<button type="button" class="shot lift" data-i="' + i + '" aria-label="' + esc(s('zoomAria')(pr.t)) + '">' + imgs(pr) + '<span class="zoom" aria-hidden="true">' + s('enlarge') + '</span></button>' +
        '<div class="lift2 flex flex-1 flex-col gap-3 p-3 pt-4">' +
        '<div class="flex items-center justify-between"><span class="plat"><i></i>' + LABEL[pr.p] + '</span></div>' +
        '<h3 class="font-display text-2xl font-bold leading-tight">' + esc(pr.t) + '</h3>' +
        '<p class="text-sm text-muted">' + esc(descOf(pr)) + '</p>' +
        '<div class="mt-auto flex flex-wrap gap-1.5 pt-1">' + tagsOf(pr) + '</div>' +
        '<a class="btn btn-ghost btn-sm mt-2 self-start" href="' + esc(demoUrl(pr.t)) + '" target="_blank" rel="noopener">' + s('reqDemo') + ' ↗</a></div></article></div>';
    }

    function bindTilt(el) {
      if (!fine) return;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--ry', ((px - .5) * 12).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((.5 - py) * 10).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', function () {
        el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
      });
    }

    function featCard(pr, i) {
      var cs = CASES[pr.t], c = cs[LANG] || cs.en;
      var wa = demoUrl(pr.t);
      function row(l, v) { return '<div><dt>' + l + '</dt><dd>' + esc(v) + '</dd></div>'; }
      return '<article class="case reveal" style="--c:' + pr.c + '">' +
        '<button type="button" class="shot" data-fi="' + i + '" aria-label="' + esc(s('zoomAria')(pr.t)) + '">' + imgs(pr) + '<span class="zoom" aria-hidden="true">' + s('enlarge') + '</span></button>' +
        '<div class="flex min-w-0 flex-col gap-4">' +
        '<div><span class="plat"><i></i>' + LABEL[pr.p] + '</span>' +
        '<h3 class="font-display mt-1 text-3xl font-bold leading-tight">' + esc(pr.t) + '</h3></div>' +
        '<dl class="grid gap-3">' + row(s('lProblem'), c.problem) + row(s('lSolution'), c.solution) + row(s('lRole'), c.role) +
        (c.result ? row(s('lResult'), c.result) : '') + '</dl>' +
        '<div><p class="eyebrow mb-2" style="color:var(--c)">' + s('lFeat') + '</p><ul class="feat grid gap-1.5">' +
        c.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="flex flex-wrap gap-1.5">' + tagsOf(pr) + '</div>' +
        '<div class="mt-1 flex flex-wrap gap-3">' +
        '<a class="btn btn-primary btn-sm" href="' + esc(wa) + '" target="_blank" rel="noopener">' + s('reqDemo') + ' ↗</a>' +
        (cs.repo ? '<a class="btn btn-ghost btn-sm" href="' + esc(cs.repo) + '" target="_blank" rel="noopener">' + s('repo') + ' ↗</a>' : '') +
        '</div></div></article>';
    }
    function renderFeatured() {
      document.getElementById('featured').innerHTML = FEATURED.map(featCard).join('');
    }

    var grid = document.getElementById('grid'), cur = OTHERS.slice();
    function render(f) {
      filt = f;
      cur = OTHERS.filter(function (x) { return f === 'all' || x.p === f; });
      grid.innerHTML = cur.map(card).join('');
      Array.prototype.forEach.call(grid.querySelectorAll('.proj'), bindTilt);
    }

    var filters = document.getElementById('filters');
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]');
      if (!b) return;
      Array.prototype.forEach.call(filters.children, function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      render(b.getAttribute('data-f'));
    });

    var lb = document.getElementById('lb'), idx = 0, opener = null;
    function fillLb() {
      var pr = lbList[idx];
      if (!pr) return;
      document.getElementById('lbTitle').textContent = pr.t;
      var pl = document.getElementById('lbPlat'); pl.style.setProperty('--c', pr.c); pl.innerHTML = '<i></i>' + LABEL[pr.p];
      document.getElementById('lbDesc').textContent = descOf(pr);
      var ld = document.getElementById('lbDemo'); ld.href = demoUrl(pr.t); ld.textContent = s('reqDemo') + ' ↗';
      document.getElementById('lbTags').innerHTML = tagsOf(pr);
      document.getElementById('lbImg').innerHTML = imgs(pr);
      var multi = lbList.length > 1;
      document.getElementById('lbPrev').hidden = !multi; document.getElementById('lbNext').hidden = !multi;
    }
    function openLb(i, from, list) {
      lbList = list; idx = i; opener = from; fillLb(); lb.hidden = false;
      document.body.style.overflow = 'hidden';
      document.getElementById('lbClose').focus();
    }
    function closeLb() {
      lb.hidden = true; document.body.style.overflow = '';
      if (opener && opener.focus) opener.focus();
    }
    function step(d) { idx = (idx + d + lbList.length) % lbList.length; fillLb(); }
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('.shot'); if (!b) return;
      openLb(parseInt(b.getAttribute('data-i'), 10), b, cur);
    });
    document.getElementById('featured').addEventListener('click', function (e) {
      var b = e.target.closest('.shot'); if (!b) return;
      openLb(parseInt(b.getAttribute('data-fi'), 10), b, FEATURED);
    });
    document.getElementById('lbClose').addEventListener('click', closeLb);
    document.getElementById('lbPrev').addEventListener('click', function () { step(-1); });
    document.getElementById('lbNext').addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') { closeLb(); }
      else if (e.key === 'ArrowLeft' && lbList.length > 1) { step(-1); }
      else if (e.key === 'ArrowRight' && lbList.length > 1) { step(1); }
      else if (e.key === 'Tab') {
        var f = Array.prototype.filter.call(lb.querySelectorAll('button'), function (x) { return !x.hidden; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    function count(p) { return PROJECTS.filter(function (x) { return x.p === p; }).length; }
    function renderStats() {
      var stats = [[s('projects'), PROJECTS.length], ['Web', count('web')], ['Android', count('android')]];
      document.getElementById('stats').innerHTML = stats.map(function (x) {
        return '<div><dd class="font-display text-3xl font-extrabold">' + x[1] + '</dd><dt class="eyebrow mt-1">' + x[0] + '</dt></div>';
      }).join('');
    }

    function svg(p) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
    var ICON = {
      wa: svg('<path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5z"/><path d="M9.3 8.8c.2 2.4 2.5 4.7 5 5.1l1.1-1.2-1.8-1-.8.7c-.9-.3-1.7-1.1-2-2l.7-.8-1-1.8z"/>'),
      mail: svg('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7.5l8.5 6 8.5-6"/>'),
      li: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 7.8v.2M11.5 16v-5.5M11.5 13c0-1.5 1.1-2.5 2.5-2.5s2 1 2 2.5V16"/>'),
      gl: svg('<path d="M12 20.5L3 14l2.2-7 2.4 5.6h8.8L18.8 7 21 14l-9 6.5z"/>'),
      ig: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".7" fill="currentColor" stroke="none"/>')
    };
    function fullUrl(v, base) {
      v = String(v || '').trim();
      if (!v) return '';
      if (/^https?:\/\//i.test(v)) return v;
      if (/^(www\.)?[a-z0-9-]+\.[a-z]{2,}\//i.test(v)) return 'https://' + v;
      return base + v.replace(/^@/, '').replace(/^\/+/, '');
    }
    function shown(u) { return u.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, ''); }
    function renderContact() {
      var P = PROFILE, items = [];
      if (P.whatsapp) {
        var n = String(P.whatsapp).replace(/\D/g, '');
        if (n.charAt(0) === '0') n = '62' + n.slice(1);
        if (n) items.push({ k: 'WhatsApp', v: '+' + n, href: 'https://wa.me/' + n + '?text=' + encodeURIComponent(s('wa')), c: '#25d366', i: 'wa', ext: true });
      }
      if (P.email) items.push({ k: 'Email', v: P.email, href: 'mailto:' + P.email, c: 'var(--accent)', i: 'mail', copy: P.email });
      if (P.linkedin) { var li = fullUrl(P.linkedin, 'https://www.linkedin.com/in/'); items.push({ k: 'LinkedIn', v: shown(li), href: li, c: '#0a66c2', i: 'li', ext: true }); }
      if (P.gitlab) { var gl = fullUrl(P.gitlab, 'https://gitlab.com/'); items.push({ k: 'GitLab', v: shown(gl), href: gl, c: '#fc6d26', i: 'gl', ext: true }); }
      if (P.instagram) {
        var ig = String(P.instagram).trim().replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, '').replace(/[\/?#].*$/, '').replace(/^@/, '');
        if (ig) items.push({ k: 'Instagram', v: '@' + ig, href: 'https://instagram.com/' + ig, c: '#e1306c', i: 'ig', ext: true });
      }
      document.getElementById('contactList').innerHTML = items.map(function (x) {
        return '<li class="cbox" style="--c:' + x.c + '">' +
          '<a class="main" href="' + esc(x.href) + '"' + (x.ext ? ' target="_blank" rel="noopener"' : '') + '>' +
          '<span class="cico">' + ICON[x.i] + '</span>' +
          '<span class="txt"><span class="eyebrow">' + x.k + '</span><span class="val">' + (x.copy ? esc(x.v).replace('@', '@<wbr>') : esc(x.v)) + '</span></span></a>' +
          (x.copy ? '<button type="button" class="copy" data-copy="' + esc(x.copy) + '" aria-label="' + esc(s('copyAria')) + '">' + s('copy') + '</button>' : '') +
          '</li>';
      }).join('');
      if (!items.length) document.getElementById('contactNote').textContent = s('soon');
      var cvr = document.getElementById('cvRow');
      cvr.hidden = !P.cv;
      var hc = document.getElementById('heroCv'); hc.hidden = !P.cv;
      if (P.cv) { document.getElementById('cvLink').href = P.cv; document.getElementById('cvLink').setAttribute('download', ''); hc.href = P.cv; }
    }

    var menuBtn = document.getElementById('menuBtn'), mnav = document.getElementById('mobileNav');
    function setMenu(open) {
      mnav.hidden = !open; mnav.style.display = open ? 'flex' : '';
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    menuBtn.addEventListener('click', function () { setMenu(mnav.hidden); });
    mnav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

    var root = document.documentElement;
    document.getElementById('themeBtn').addEventListener('click', function () {
      var cur = root.getAttribute('data-theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
      var next = cur === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('pf-theme', next); } catch (e) {}
    });
    try { var saved = localStorage.getItem('pf-theme'); if (saved) root.setAttribute('data-theme', saved); } catch (e) {}

    var toast = document.getElementById('toast'), tmr;
    function say(msg) { toast.textContent = msg; toast.classList.add('show'); clearTimeout(tmr); tmr = setTimeout(function () { toast.classList.remove('show'); }, 2200); }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-copy]'); if (!b) return;
      var txt = b.getAttribute('data-copy');
      function manual() { say(s('manual') + txt); }
      try { navigator.clipboard.writeText(txt).then(function () { say(s('copied')); }, manual); } catch (err) { manual(); }
    });

    var hero = document.getElementById('hero'), glow = document.getElementById('heroGlow');
    if (fine) hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      glow.style.setProperty('--gx', (e.clientX - r.left) + 'px');
      glow.style.setProperty('--gy', (e.clientY - r.top) + 'px');
    });

    function capture() {
      Array.prototype.forEach.call(document.querySelectorAll('[data-i]'), function (el) { ID[el.getAttribute('data-i')] = el.innerHTML; });
      Array.prototype.forEach.call(document.querySelectorAll('[data-ia]'), function (el) { ID[el.getAttribute('data-ia')] = el.getAttribute('aria-label'); });
      ID.meta = document.querySelector('meta[name="description"]').getAttribute('content');
    }
    function applyLang(l) {
      LANG = l;
      var d = l === 'en' ? EN : ID;
      document.documentElement.lang = l;
      Array.prototype.forEach.call(document.querySelectorAll('[data-i]'), function (el) {
        var k = el.getAttribute('data-i');
        if (d[k] !== undefined) el.innerHTML = d[k];
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-ia]'), function (el) {
        var k = el.getAttribute('data-ia');
        if (d[k] !== undefined) el.setAttribute('aria-label', d[k]);
      });
      Array.prototype.forEach.call(document.querySelectorAll('meta[name="description"], meta[property="og:description"]'), function (m) {
        m.setAttribute('content', l === 'en' ? DESC_EN : DESC_ID);
      });
      Array.prototype.forEach.call(document.querySelectorAll('.lang button'), function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false');
      });
      render(filt); renderFeatured(); renderStats(); renderContact();
      if (!lb.hidden) fillLb();
      try { localStorage.setItem('pf-lang', l); } catch (e) {}
    }
    document.querySelector('.lang').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-lang]');
      if (b) applyLang(b.getAttribute('data-lang'));
    });

    var startLang = 'en';
    try { var sl = localStorage.getItem('pf-lang'); if (sl === 'en' || sl === 'id') startLang = sl; } catch (e) {}
    capture();
    applyLang(startLang);
  })();

  (function () {
    var host = document.getElementById('stage');
    var fb = document.getElementById('stageFb');
    if (!host) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var live = false, raf = 0, visible = true, failed = false;
    var mx = 0, my = 0, cx = 0, cy = 0, hasPtr = false, t0 = performance.now();
    var renderer = null, draw = function () {}, theme = function () {};

    function fail(err) {
      failed = true; live = false;
      if (raf) cancelAnimationFrame(raf);
      try { if (renderer && renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement); } catch (e) {}
      if (fb) fb.hidden = false;
      if (window.console) console.warn('Scene 3D diganti tampilan cadangan:', err);
    }
    if (!window.THREE) { fail('three.js tidak termuat'); return; }
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { fail(e); return; }

    try {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      host.appendChild(renderer.domElement);

      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 10.4);
      var rig = new THREE.Group(); rig.position.y = -0.15; scene.add(rig);

      var bodyMat = new THREE.MeshStandardMaterial({ color: 0x1b2433, metalness: .55, roughness: .38 });
      var plateMat = new THREE.MeshStandardMaterial({ color: 0xcfd9e8, metalness: .75, roughness: .28 });
      var pinMat = new THREE.MeshStandardMaterial({ color: 0xcfd9e8, metalness: .85, roughness: .3 });
      var dieMat = new THREE.MeshStandardMaterial({ color: 0x0e1420, metalness: .3, roughness: .5, emissive: 0xff6b3d, emissiveIntensity: .25 });
      var gridMat = new THREE.LineBasicMaterial({ color: 0x38d0c0, transparent: true, opacity: .26 });
      var traceMat = new THREE.LineBasicMaterial({ color: 0x38d0c0, transparent: true, opacity: .7 });
      var nodeMat = new THREE.MeshBasicMaterial({ color: 0x38d0c0 });
      var packetMat = new THREE.MeshBasicMaterial({ color: 0xff6b3d });
      var ringMat = new THREE.LineBasicMaterial({ color: 0x38d0c0, transparent: true, opacity: .38 });
      var edgeA = new THREE.LineBasicMaterial({ color: 0xff6b3d });
      var edgeB = new THREE.LineBasicMaterial({ color: 0x38d0c0 });
      var fillA = new THREE.MeshBasicMaterial({ color: 0xff6b3d, transparent: true, opacity: .14, depthWrite: false });
      var fillB = new THREE.MeshBasicMaterial({ color: 0x38d0c0, transparent: true, opacity: .14, depthWrite: false });
      var spriteA = [], spriteB = [];
      var starMat = new THREE.PointsMaterial({ color: 0x8d9bb0, size: .045, transparent: true, opacity: .8 });

      var labels = [];
      function paintLabel(l) {
        var c = l.cv.getContext('2d'), s = l.cv.width;
        c.clearRect(0, 0, s, s);
        c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle';
        if (l.chip) {
          c.font = '700 120px "JetBrains Mono", ui-monospace, monospace'; c.fillText('</>', s / 2, s * .44);
          c.font = '600 26px "JetBrains Mono", ui-monospace, monospace'; c.fillText('NAMA.DEV', s / 2, s * .8);
          c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.strokeRect(14, 14, s - 28, s - 28);
        } else {
          c.font = '700 ' + (l.text.length > 3 ? 34 : 44) + 'px "JetBrains Mono", ui-monospace, monospace';
          c.fillText(l.text, s / 2, s / 2 + 2);
        }
        if (l.tex) l.tex.needsUpdate = true;
      }
      function makeLabel(text, size, chip) {
        var cv = document.createElement('canvas'); cv.width = cv.height = size;
        var l = { cv: cv, text: text, chip: chip, tex: null };
        paintLabel(l); l.tex = new THREE.CanvasTexture(cv); labels.push(l);
        return l.tex;
      }

      var GY = -1.05, gp = [], S = 3.6;
      for (var gi = -6; gi <= 6; gi++) { var gv = gi * .6; gp.push(-S, GY, gv, S, GY, gv, gv, GY, -S, gv, GY, S); }
      var gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
      rig.add(new THREE.LineSegments(gg, gridMat));

      var hc = document.createElement('canvas'); hc.width = hc.height = 128;
      var hx = hc.getContext('2d'), hg = hx.createRadialGradient(64, 64, 0, 64, 64, 64);
      hg.addColorStop(0, 'rgba(255,255,255,1)'); hg.addColorStop(1, 'rgba(255,255,255,0)');
      hx.fillStyle = hg; hx.fillRect(0, 0, 128, 128);
      var haloMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(hc), color: 0xff6b3d, transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending });
      var halo = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 5.2), haloMat);
      halo.rotation.x = -Math.PI / 2; halo.position.y = GY + .01; rig.add(halo);

      var TY = GY + .012;
      var paths = [
        [[1.6, -.5], [2.3, -.5], [2.3, -1.5], [3.3, -1.5]],
        [[1.6, .25], [2.7, .25], [2.7, 1.3], [3.3, 1.3]],
        [[1.6, .95], [2.1, .95], [2.1, 2.4], [2.8, 2.4], [2.8, 3.3]],
        [[-1.6, -.9], [-2.4, -.9], [-2.4, -2.1], [-3.3, -2.1]],
        [[-1.6, .5], [-2.7, .5], [-2.7, 1.8], [-3.3, 1.8]],
        [[-.6, 1.6], [-.6, 2.5], [-1.7, 2.5], [-1.7, 3.3]],
        [[.5, -1.6], [.5, -2.6], [1.6, -2.6], [1.6, -3.3]],
        [[-.4, -1.6], [-.4, -2.3], [-1.3, -2.3], [-1.3, -3.3]]
      ];
      var packets = [], nodeGeo = new THREE.SphereGeometry(.06, 10, 10), packGeo = new THREE.SphereGeometry(.09, 10, 10);
      paths.forEach(function (p, pi) {
        var pts = p.map(function (q) { return new THREE.Vector3(q[0], TY, q[1]); });
        rig.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), traceMat));
        var node = new THREE.Mesh(nodeGeo, nodeMat); node.position.copy(pts[pts.length - 1]); rig.add(node);
        var segs = [], total = 0;
        for (var i = 1; i < pts.length; i++) { var l = pts[i].distanceTo(pts[i - 1]); segs.push(l); total += l; }
        var m = new THREE.Mesh(packGeo, packetMat); rig.add(m);
        packets.push({ m: m, pts: pts, segs: segs, total: total, sp: .6 + (pi % 3) * .2, off: pi * 1.1 });
      });

      var chip = new THREE.Group(); chip.scale.setScalar(1.25); rig.add(chip);
      var base = new THREE.Mesh(new THREE.BoxGeometry(2.2, .28, 2.2), bodyMat); chip.add(base);
      var plate = new THREE.Mesh(new THREE.BoxGeometry(1.78, .07, 1.78), plateMat); plate.position.y = .175; chip.add(plate);
      var die = new THREE.Mesh(new THREE.BoxGeometry(1.1, .06, 1.1), dieMat); die.position.y = .24; chip.add(die);
      var labelMat = new THREE.MeshBasicMaterial({ map: makeLabel('', 256, true), color: 0xff6b3d, transparent: true, depthWrite: false });
      var lab = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), labelMat);
      lab.rotation.x = -Math.PI / 2; lab.position.y = .275; chip.add(lab);
      var pinG1 = new THREE.BoxGeometry(.075, .05, .2), pinG2 = new THREE.BoxGeometry(.2, .05, .075);
      for (var pn = 0; pn < 9; pn++) {
        var o = -.88 + pn * .22;
        [[o, 1.19], [o, -1.19]].forEach(function (q) { var m = new THREE.Mesh(pinG1, pinMat); m.position.set(q[0], -.02, q[1]); chip.add(m); });
        [[1.19, o], [-1.19, o]].forEach(function (q) { var m = new THREE.Mesh(pinG2, pinMat); m.position.set(q[0], -.02, q[1]); chip.add(m); });
      }

      function layer(w, fill, edge) {
        var g = new THREE.Group();
        g.add(new THREE.Mesh(new THREE.BoxGeometry(w, .05, w), fill));
        g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, .05, w)), edge));
        return g;
      }
      var L1 = layer(2.3, fillB, edgeB), L2 = layer(1.7, fillA, edgeA);
      rig.add(L1); rig.add(L2);
      rig.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -.1, 0), new THREE.Vector3(0, 1.8, 0)]), traceMat));

      var rings = [];
      function makeRing(R, rotX, rotZ, y, sp, items) {
        var grp = new THREE.Group(); grp.rotation.set(rotX, 0, rotZ); grp.position.y = y; rig.add(grp);
        var pts = [];
        for (var k = 0; k < 140; k++) { var q = k / 140 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(q) * R, 0, Math.sin(q) * R)); }
        grp.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringMat));
        var list = items.map(function (d, idx) {
          var g = new THREE.Group(), cube = new THREE.Group();
          var isA = d[1] === 'a';
          cube.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.74, .74, .74)), isA ? edgeA : edgeB));
          cube.add(new THREE.Mesh(new THREE.BoxGeometry(.72, .72, .72), isA ? fillA : fillB));
          var sm = new THREE.SpriteMaterial({ map: makeLabel(d[0], 128, false), color: isA ? 0xff6b3d : 0x38d0c0, transparent: true, depthWrite: false });
          (isA ? spriteA : spriteB).push(sm);
          var sp2 = new THREE.Sprite(sm); sp2.scale.set(.72, .72, 1);
          g.add(cube); g.add(sp2); grp.add(g);
          return { g: g, cube: cube, ph: idx * Math.PI * 2 / items.length };
        });
        rings.push({ R: R, sp: sp, items: list });
      }
      makeRing(3.0, .12, -.16, .55, .42, [['</>', 'a'], ['APK', 'b'], ['VUE', 'a']]);
      makeRing(3.5, -.14, .3, -.1, -.3, [['{ }', 'b'], ['SQL', 'a'], ['API', 'b']]);

      var N = 300, sp3 = new Float32Array(N * 3);
      for (var i = 0; i < N; i++) {
        var r2 = 5 + Math.random() * 3, th = Math.random() * Math.PI * 2, ph2 = Math.acos(2 * Math.random() - 1);
        sp3[i * 3] = r2 * Math.sin(ph2) * Math.cos(th); sp3[i * 3 + 1] = r2 * Math.sin(ph2) * Math.sin(th) * .8; sp3[i * 3 + 2] = r2 * Math.cos(ph2) - 3;
      }
      var sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp3, 3));
      var stars = new THREE.Points(sg, starMat); scene.add(stars);

      scene.add(new THREE.AmbientLight(0xffffff, .75));
      var dl = new THREE.DirectionalLight(0xffffff, .55); dl.position.set(0, 5, 4); scene.add(dl);
      var l1 = new THREE.PointLight(0xff6b3d, 2.2, 30); l1.position.set(4, 4, 5); scene.add(l1);
      var l2 = new THREE.PointLight(0x38d0c0, 2.0, 30); l2.position.set(-5, 2, 4); scene.add(l2);

      var css = function (n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); };
      theme = function () {
        var a = css('--accent'), t = css('--teal'), o = css('--obj'), m = css('--muted');
        try {
          [edgeA, fillA, packetMat, labelMat, haloMat].forEach(function (x) { x.color.set(a); });
          [edgeB, fillB, gridMat, traceMat, nodeMat, ringMat].forEach(function (x) { x.color.set(t); });
          spriteA.forEach(function (x) { x.color.set(a); }); spriteB.forEach(function (x) { x.color.set(t); });
          dieMat.emissive.set(a); l1.color.set(a); l2.color.set(t);
          plateMat.color.set(o); pinMat.color.set(o); starMat.color.set(m);
        } catch (e) {}
        if (!live) draw(1.2);
      };
      new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      var mq = window.matchMedia('(prefers-color-scheme: light)');
      if (mq.addEventListener) mq.addEventListener('change', theme);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { labels.forEach(paintLabel); if (!live && !failed) draw(1.2); });

      var resize = function () {
        var w = host.clientWidth, h = host.clientHeight;
        if (!w || !h || failed) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = Math.max(9, 8.8 / (0.8284 * camera.aspect));
        camera.updateProjectionMatrix();
        if (!live) draw(1.2);
      };
      if (window.ResizeObserver) new ResizeObserver(resize).observe(host); else window.addEventListener('resize', resize);

      window.addEventListener('pointermove', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        hasPtr = true;
        mx = (e.clientX / window.innerWidth - .5) * 2; my = (e.clientY / window.innerHeight - .5) * 2;
      });

      draw = function (t) {
        if (failed) return;
        t = t || 0;
        var tx = hasPtr ? mx : Math.sin(t * .35) * .5, ty = hasPtr ? my : Math.cos(t * .3) * .25;
        cx += (tx - cx) * .06; cy += (ty - cy) * .06;
        rig.rotation.y = t * .2 + cx * .7;
        rig.rotation.x = .52 + cy * .18;
        chip.position.y = -.5 + Math.sin(t * 1.3) * .05;
        L1.position.y = .95 + Math.sin(t * 1.1 + 1) * .07; L1.rotation.y = t * .3;
        L2.position.y = 1.5 + Math.sin(t * 1.3 + 2) * .07; L2.rotation.y = -t * .25;
        labelMat.opacity = .82 + .18 * Math.sin(t * 2.4);
        dieMat.emissiveIntensity = .28 + .14 * Math.sin(t * 2.4);
        halo.material.opacity = .45 + .1 * Math.sin(t * 1.6);
        packets.forEach(function (k) {
          var d = (t * k.sp + k.off) % (k.total + .9);
          if (d > k.total) { k.m.visible = false; return; }
          k.m.visible = true;
          var i = 0; while (i < k.segs.length - 1 && d > k.segs[i]) { d -= k.segs[i]; i++; }
          k.m.position.lerpVectors(k.pts[i], k.pts[i + 1], Math.min(d / k.segs[i], 1));
        });
        rings.forEach(function (rg) {
          rg.items.forEach(function (it, idx) {
            var a = it.ph + t * rg.sp;
            it.g.position.set(Math.cos(a) * rg.R, Math.sin(a * 2 + idx) * .1, Math.sin(a) * rg.R);
            it.cube.rotation.y = t * .6 + idx; it.cube.rotation.x = t * .35;
          });
        });
        stars.rotation.y = t * .015;
        renderer.render(scene, camera);
      };
      var frame = function (now) {
        raf = 0;
        try { draw((now - t0) / 1000); } catch (e) { fail(e); return; }
        if (live && visible && !failed) raf = requestAnimationFrame(frame);
      };

      theme(); resize();
      if (reduce) { draw(1.2); } else {
        live = true; raf = requestAnimationFrame(frame);
        if (window.IntersectionObserver) new IntersectionObserver(function (e) {
          visible = e[0].isIntersecting;
          if (visible && !raf && live && !failed) raf = requestAnimationFrame(frame);
        }).observe(host);
      }
    } catch (err) { fail(err); }
  })();
