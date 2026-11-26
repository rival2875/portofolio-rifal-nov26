// ============================================================================
// DATA PORTOFOLIO RIFALDI VALOZA (VERSI BAHASA INDONESIA & INGGRIS — BERDASARKAN CV)
// ============================================================================

export const portfolioDataByLang = {
  id: {
    // 1. BRAND & NAVBAR
    brand: {
      name: "Rifaldi Valoza",
      dot: ".",
      navLinks: [
        { id: "home", label: "Beranda", href: "#home" },
        { id: "services", label: "Layanan", href: "#services" },
        { id: "projects", label: "Proyek", href: "#projects" },
        { id: "achievement", label: "Prestasi", href: "#achievement" },
        { id: "about", label: "Tentang Saya", href: "#about" },
      ],
      ui: {
        darkMode: "Mode Gelap",
        lightMode: "Mode Terang",
        switchToDark: "Ganti ke Mode Gelap",
        switchToLight: "Ganti ke Mode Terang",
        langToggleLabel: "EN",
        langToggleMobile: "Switch to English (EN)",
        openMenuAria: "Buka Menu",
      },
    },

    // 2. HERO SECTION
    hero: {
      greeting: "Saya",
      fullName: "Rifaldi Valoza",
      role: "Front End Developer",
      portraitImage: "/potogue.png",
      followLabel: "Ikuti Saya",
      quote:
        "Mahasiswa Teknologi Rekayasa Perangkat Lunak di IPB University — Punya passion besar di Front End Development & UI/UX!",
      socials: [
        {
          name: "Facebook",
          icon: "facebook",
          url: "https://www.facebook.com/share/19zQaMds51/",
        },
        {
          name: "TikTok",
          icon: "tiktok",
          url: "https://www.tiktok.com/@valozza_?_r=1&_t=ZS-9B7EbtXQja9",
        },
        {
          name: "Github",
          icon: "github",
          url: "https://github.com/rival2875",
        },
        {
          name: "Instagram",
          icon: "instagram",
          url: "https://www.instagram.com/valozza_?obrf=eTlrYmZ1ZGYzM2R3",
        },
      ],
      floatingSkills: [
        { label: "React.js", variant: "dark" },
        { label: "Next.js", variant: "orange" },
        { label: "Laravel", variant: "dark" },
        { label: "Tailwind CSS", variant: "dark" },
        { label: "Figma", variant: "orange" },
        { label: "CorelDraw", variant: "dark" },
      ],
    },

    // 3. MARQUEE BANNER
    marqueeItems: [
      "React.js",
      "Next.js",
      "Laravel",
      "Tailwind CSS",
      "Figma",
      "CorelDraw",
      "Front End Development",
      "UI/UX Design",
    ],

    // 4. SERVICES SECTION
    servicesSection: {
      subtitle: "Layanan Saya",
      titlePrefix: "Cara Saya Mewujudkan",
      titleHighlight: "Ide Menjadi Nyata",
      defaultOpenIndex: 0,
      items: [
        {
          number: "01.",
          title: "Pengembangan Web (React.js & Laravel)",
          tags: [
            "Frontend React.js",
            "Next.js",
            "Full-Stack Laravel",
            "Tailwind CSS",
            "Web App Responsif",
          ],
          description:
            "Membangun website dan aplikasi web modern yang cepat dan responsif dengan React.js, Laravel, dan Tailwind CSS.",
          href: "#contact",
        },
        {
          number: "02.",
          title: "Desain UI/UX & Website",
          tags: [
            "Prototyping Figma",
            "Wireframing",
            "UI Landing Page",
            "Desain Interaktif",
          ],
          description:
            "Merancang antarmuka web dan mobile yang intuitif, ramah pengguna, dan menarik secara visual — tersusun rapi di Figma.",
          href: "#contact",
        },
        {
          number: "03.",
          title: "Desain Grafis & Media Sosial",
          tags: [
            "Desain Media Sosial",
            "Infografis",
            "CorelDraw",
            "Branding Visual",
          ],
          description:
            "Membuat branding visual, infografis, dan kampanye media sosial yang berdampak untuk institusi dan brand, termasuk IPB University dan Makpanen Indonesia.",
          href: "#contact",
        },
        {
          number: "04.",
          title: "Animasi & Konten Kreatif",
          tags: [
            "Animasi 2D",
            "Motion Graphics",
            "Kampanye Digital",
            "Motion Design",
          ],
          description:
            "Memproduksi visual animasi dan aset kreatif yang menarik, didukung pengalaman langsung sebagai Animator di Kementerian Pariwisata dan Ekonomi Kreatif RI.",
          href: "#contact",
        },
        {
          number: "05.",
          title: "IT Support & Jaringan Komputer",
          tags: [
            "Tersertifikasi BNSP Level II",
            "Troubleshooting IT",
            "Perawatan Sistem",
          ],
          description:
            "Tersertifikasi BNSP Level II bidang Teknik Komputer dan Jaringan dengan pengalaman praktis sebagai IT Support Specialist di DPRD Provinsi Jawa Barat.",
          href: "#contact",
        },
      ],
    },

    // 5. ABOUT ME SECTION
    about: {
      subtitle: "Tentang Saya",
      titlePrefix: "Siapa itu",
      titleHighlight: "Rifaldi Valoza?",
      description:
        "Halo, saya Rifaldi Valoza — mahasiswa semester 5 Teknologi Rekayasa Perangkat Lunak di IPB University dengan passion besar di pengembangan software dan desain visual.",
      secondaryDescription:
        "Didukung pengalaman kepemimpinan dan freelance sejak 2021 di IPB University, Kementerian Pariwisata & Ekonomi Kreatif RI, serta berbagai agensi kreatif, saya membawa kemampuan problem-solving yang efektif, kolaborasi tim yang kuat, dan dedikasi tinggi untuk menghadirkan solusi digital yang berdampak.",
      image: "/foto-about.jpeg",
      floatingTags: [
        { label: "React.js & Laravel", variant: "dark" },
        { label: "UI/UX & Figma", variant: "dark" },
        { label: "Next.js", variant: "orange" },
      ],
      stats: [
        { value: 5, suffix: "+", label: "Tahun Pengalaman" },
        { value: 6, suffix: "+", label: "Peran Industri & Freelance" },
        { value: 3, suffix: "x", label: "Juara Kompetisi Nasional" },
      ],
      cvButtonText: "Unduh CV",
      cvUrl: "/CV-Rifaldi-Valoza.pdf",
    },

    // 6. PROJECTS / PORTFOLIO SECTION
    projectsSection: {
      subtitle: "Portofolio Saya",
      titlePrefix: "Proyek",
      titleHighlight: "Terbaru Unggulan",
      viewCaseStudyText: "Lihat Studi Kasus",
      categories: ["Semua", "Pengembangan Web", "UI/UX & AR", "E-Commerce"],
      items: [
        {
          id: 1,
          title:
            "Sistem Informasi Manajemen Keuangan Berbasis Web — CV. Muda Kita Indonesia",
          year: "2026",
          category: "Pengembangan Web",
          filterCategories: ["Pengembangan Web"],
          tags: [
            "Sistem Informasi Web",
            "Manajemen Proyek",
            "Rekayasa Kebutuhan",
            "2026",
          ],
          image: "/project-mudain.jpg",
          description:
            "Memimpin manajemen proyek dari inisiasi hingga selesai untuk memastikan sistem informasi manajemen keuangan berbasis web terselesaikan tepat waktu dan sesuai proses bisnis klien, menjadi jembatan utama antara developer dan stakeholder dalam rekayasa kebutuhan software.",
          liveUrl: "https://github.com/daffaarrasyid/mudain-project",
        },
        {
          id: 2,
          title:
            "BUDAYA.ID — Aplikasi Pembelajaran Budaya Berbasis Augmented Reality (AR)",
          year: "2026",
          category: "UI/UX & AR",
          filterCategories: ["Pengembangan Web", "UI/UX & AR"],
          tags: ["UI/UX Figma", "Unity 3D & AR", "Marker Tracking", "2026"],
          image: "/project-budayaid.jpg",
          description:
            "Merancang antarmuka pengguna secara menyeluruh di Figma — mulai dari user flow, wireframe, hingga prototype high-fidelity — serta mengembangkan fitur Augmented Reality (AR) terintegrasi di Unity dengan pemodelan aset 3D dan marker tracking untuk mendigitalkan budaya Indonesia bagi Gen Z.",
          liveUrl: "https://github.com/rival2875/budaya-id",
        },
        {
          id: 3,
          title:
            "Website Promosi Pemuliaan Tanaman & Teknologi Benih (PTB) — SV IPB University",
          year: "2025",
          category: "Pengembangan Web",
          filterCategories: ["Pengembangan Web", "UI/UX & AR"],
          tags: [
            "Front-End & Back-End",
            "UI/UX Responsif",
            "SV IPB University",
            "2025",
          ],
          image: "/project-ptb.png",
          description:
            "Merancang dan membangun arsitektur web front-end dan back-end untuk program studi Pemuliaan Tanaman dan Teknologi Benih (PTB) Sekolah Vokasi IPB University, menghadirkan UI/UX yang responsif dan interaktif di perangkat desktop maupun mobile.",
          liveUrl: "https://github.com/rival2875",
        },
        {
          id: 4,
          title:
            "Valoza Store — E-Commerce Web & Infrastruktur Rantai Pasok Operasional",
          year: "2024",
          category: "Pengembangan Web",
          filterCategories: ["Pengembangan Web", "E-Commerce"],
          tags: [
            "E-Commerce Web",
            "Manajemen Rantai Pasok",
            "Alur Bisnis",
            "2024",
          ],
          image: "/project-valozastore.png",
          description:
            "Membangun, mengoperasikan, dan mengelola platform e-commerce web mandiri untuk produksi digital printing dan merchandise, merekayasa alur bisnis digital end-to-end mulai dari pengumpulan spesifikasi klien, manajemen inventori, hingga distribusi produk.",
          liveUrl: "https://github.com/rival2875",
        },
      ],
    },

    // 7. PRESTASI / PENGHARGAAN
    blogsSection: {
      subtitle: "Prestasi & Pencapaian",
      titlePrefix: "Penghargaan &",
      titleHighlight: "Prestasi",
      items: [
        {
          id: 1,
          date: "Oktober 2026",
          readTime: "SV IPB University",
          category: "Juara 1",
          title:
            "Juara 1 Lomba Infografis — Agridation 2026 di SV IPB University",
          image: "/prestasi-infografis.jpeg",
        },
        {
          id: 2,
          date: "Maret 2026",
          readTime: "ITB Bandung",
          category: "Juara 3 Hackathon",
          title:
            "Juara 3 IYREF SRE Hackathon 2026 — Institut Teknologi Bandung (ITB)",
          image: "/prestasi-hackathon.jpeg",
        },
        {
          id: 3,
          date: "September 2026",
          readTime: "Universitas Sebelas Maret",
          category: "Juara 3 Business Plan",
          title:
            "Juara 3 Lomba Business Plan — Dekan Cup 2026 di Universitas Sebelas Maret",
          image: "/prestasi-businessplan.jpeg",
        },
      ],
    },

    // 8. CONTACT & FOOTER
    contact: {
      subtitle: "Hubungi Saya",
      titlePrefix: "Ayo Kerja",
      titleHighlight: "Bareng!",
      description:
        "Punya ide proyek atau lagi cari Front End Developer & Desainer untuk tim kamu? Kirim pesan dan mari wujudkan visi kamu bersama-sama.",
      email: "rifaldi2875@gmail.com",
      phone: "+62 858-8966-2159",
      location: "Cianjur, Jawa Barat, Indonesia",
      linkedin: "https://www.linkedin.com/in/valoza-rifaldi-812b8a221/",
      copyright: "© 2026 Rifaldi Valoza. Hak cipta dilindungi.",
      labels: {
        emailLabel: "Alamat Email",
        phoneLabel: "Telepon / WhatsApp",
        locationLabel: "Lokasi",
        nameLabel: "Nama Kamu",
        namePlaceholder: "Budi Santoso",
        userEmailLabel: "Email Kamu",
        userEmailPlaceholder: "budi@contoh.com",
        serviceLabel: "Layanan yang Dibutuhkan",
        serviceOptions: [
          "Pengembangan Web (React.js / Laravel)",
          "Desain UI/UX & Website (Figma)",
          "Desain Grafis & Media Sosial",
          "Animasi & Konten Kreatif",
          "Lainnya / Kolaborasi",
        ],
        detailsLabel: "Detail Proyek",
        detailsPlaceholder:
          "Ceritakan tujuan proyek, timeline, dan budget kamu...",
        submitButton: "Kirim Pesan",
        submittedText: "Pesan terkirim!",
      },
    },
  },

  en: {
    // 1. BRAND & NAVBAR
    brand: {
      name: "Rifaldi Valoza",
      dot: ".",
      navLinks: [
        { id: "home", label: "Home", href: "#home" },
        { id: "services", label: "Services", href: "#services" },
        { id: "projects", label: "Projects", href: "#projects" },
        { id: "achievement", label: "Achievements", href: "#achievement" },
        { id: "about", label: "About Me", href: "#about" },
      ],
      ui: {
        darkMode: "Dark Mode",
        lightMode: "Light Mode",
        switchToDark: "Switch to Dark Mode",
        switchToLight: "Switch to Light Mode",
        langToggleLabel: "ID",
        langToggleMobile: "Ganti ke Bahasa Indonesia (ID)",
        openMenuAria: "Open Menu",
      },
    },

    // 2. HERO SECTION
    hero: {
      greeting: "I'm",
      fullName: "Rifaldi Valoza",
      role: "Front End Developer",
      portraitImage: "/potogue.png",
      followLabel: "Follow Me",
      quote:
        "Software Engineering Technology Student at IPB University — Passionate about Front End Development & UI/UX!",
      socials: [
        {
          name: "Facebook",
          icon: "facebook",
          url: "https://www.facebook.com/share/19zQaMds51/",
        },
        {
          name: "TikTok",
          icon: "tiktok",
          url: "https://www.tiktok.com/@valozza_?_r=1&_t=ZS-9B7EbtXQja9",
        },
        {
          name: "Github",
          icon: "github",
          url: "https://github.com/rival2875",
        },
        {
          name: "Instagram",
          icon: "instagram",
          url: "https://www.instagram.com/valozza_?obrf=eTlrYmZ1ZGYzM2R3",
        },
      ],
      floatingSkills: [
        { label: "React.js", variant: "dark" },
        { label: "Next.js", variant: "orange" },
        { label: "Laravel", variant: "dark" },
        { label: "Tailwind CSS", variant: "dark" },
        { label: "Figma", variant: "orange" },
        { label: "CorelDraw", variant: "dark" },
      ],
    },

    // 3. MARQUEE BANNER
    marqueeItems: [
      "React.js",
      "Next.js",
      "Laravel",
      "Tailwind CSS",
      "Figma",
      "CorelDraw",
      "Front End Development",
      "UI/UX Design",
    ],

    // 4. SERVICES SECTION
    servicesSection: {
      subtitle: "My Services",
      titlePrefix: "How I Turn",
      titleHighlight: "Ideas Into Reality",
      defaultOpenIndex: 0,
      items: [
        {
          number: "01.",
          title: "Web Development (React.js & Laravel)",
          tags: [
            "React.js Frontend",
            "Next.js",
            "Full-Stack Laravel",
            "Tailwind CSS",
            "Responsive Web App",
          ],
          description:
            "Building fast, responsive, and modern websites and web applications using React.js, Laravel, and Tailwind CSS.",
          href: "#contact",
        },
        {
          number: "02.",
          title: "UI/UX & Website Design",
          tags: [
            "Figma Prototyping",
            "Wireframing",
            "Landing Page UI",
            "Interactive Design",
          ],
          description:
            "Crafting intuitive, user-friendly, and visually appealing web and mobile interfaces — neatly structured in Figma.",
          href: "#contact",
        },
        {
          number: "03.",
          title: "Graphic Design & Social Media",
          tags: [
            "Social Media Design",
            "Infographics",
            "CorelDraw",
            "Visual Branding",
          ],
          description:
            "Creating impactful visual branding, infographics, and social media campaigns for institutions and brands, including IPB University and Makpanen Indonesia.",
          href: "#contact",
        },
        {
          number: "04.",
          title: "Animation & Creative Content",
          tags: [
            "2D Animation",
            "Motion Graphics",
            "Digital Campaigns",
            "Motion Design",
          ],
          description:
            "Producing engaging animated visuals and creative assets, backed by hands-on experience as an Animator at the Ministry of Tourism and Creative Economy of Indonesia.",
          href: "#contact",
        },
        {
          number: "05.",
          title: "IT Support & Computer Networking",
          tags: [
            "BNSP Level II Certified",
            "IT Troubleshooting",
            "System Maintenance",
          ],
          description:
            "BNSP Level II certified in Computer and Network Engineering with practical experience as an IT Support Specialist at the West Java Provincial Parliament (DPRD).",
          href: "#contact",
        },
      ],
    },

    // 5. ABOUT ME SECTION
    about: {
      subtitle: "About Me",
      titlePrefix: "Who is",
      titleHighlight: "Rifaldi Valoza?",
      description:
        "Hello, I'm Rifaldi Valoza — a 5th-semester Software Engineering Technology student at IPB University with a strong passion for software development and visual design.",
      secondaryDescription:
        "Backed by leadership and freelance experience since 2021 at IPB University, the Ministry of Tourism & Creative Economy of Indonesia, and various creative agencies, I bring effective problem-solving skills, strong team collaboration, and high dedication to delivering impactful digital solutions.",
      image: "/foto-about.jpeg",
      floatingTags: [
        { label: "React.js & Laravel", variant: "dark" },
        { label: "UI/UX & Figma", variant: "dark" },
        { label: "Next.js", variant: "orange" },
      ],
      stats: [
        { value: 5, suffix: "+", label: "Years of Experience" },
        { value: 6, suffix: "+", label: "Industry & Freelance Roles" },
        { value: 3, suffix: "x", label: "National Competition Winner" },
      ],
      cvButtonText: "Download CV",
      cvUrl: "/CV-Rifaldi-Valoza.pdf",
    },

    // 6. PROJECTS / PORTFOLIO SECTION
    projectsSection: {
      subtitle: "My Portfolio",
      titlePrefix: "Featured",
      titleHighlight: "Recent Projects",
      viewCaseStudyText: "View Case Study",
      categories: ["All", "Web Development", "UI/UX & AR", "E-Commerce"],
      items: [
        {
          id: 1,
          title:
            "Web-Based Financial Management Information System — CV. Muda Kita Indonesia",
          year: "2026",
          category: "Web Development",
          filterCategories: ["Web Development"],
          tags: [
            "Web Information System",
            "Project Management",
            "Requirements Engineering",
            "2026",
          ],
          image: "/project-mudain.jpg",
          description:
            "Led project management from initiation to completion to ensure the web-based financial management information system was delivered on time and aligned with client business processes, serving as the primary bridge between developers and stakeholders in software requirements engineering.",
          liveUrl: "https://github.com/daffaarrasyid/mudain-project",
        },
        {
          id: 2,
          title:
            "BUDAYA.ID — Augmented Reality (AR) Cultural Learning Application",
          year: "2026",
          category: "UI/UX & AR",
          filterCategories: ["Web Development", "UI/UX & AR"],
          tags: ["Figma UI/UX", "Unity 3D & AR", "Marker Tracking", "2026"],
          image: "/project-budayaid.jpg",
          description:
            "Designed comprehensive user interfaces in Figma — from user flows and wireframes to high-fidelity prototypes — and developed integrated Augmented Reality (AR) features in Unity with 3D asset modeling and marker tracking to digitize Indonesian culture for Gen Z.",
          liveUrl: "https://github.com/rival2875/budaya-id",
        },
        {
          id: 3,
          title:
            "Plant Breeding & Seed Technology (PTB) Promotional Website — SV IPB University",
          year: "2025",
          category: "Web Development",
          filterCategories: ["Web Development", "UI/UX & AR"],
          tags: [
            "Front-End & Back-End",
            "Responsive UI/UX",
            "SV IPB University",
            "2025",
          ],
          image: "/project-ptb.png",
          description:
            "Designed and built front-end and back-end web architecture for the Plant Breeding and Seed Technology (PTB) study program at IPB University Vocational School, delivering responsive and interactive UI/UX across desktop and mobile devices.",
          liveUrl: "https://github.com/rival2875",
        },
        {
          id: 4,
          title:
            "Valoza Store — Web E-Commerce & Operational Supply Chain Infrastructure",
          year: "2024",
          category: "Web Development",
          filterCategories: ["Web Development", "E-Commerce"],
          tags: [
            "Web E-Commerce",
            "Supply Chain Management",
            "Business Workflow",
            "2024",
          ],
          image: "/project-valozastore.png",
          description:
            "Built, operated, and managed an independent web e-commerce platform for digital printing and merchandise production, engineering end-to-end digital business workflows from client specification gathering and inventory management to product distribution.",
          liveUrl: "https://github.com/rival2875",
        },
      ],
    },

    // 7. ACHIEVEMENTS / AWARDS
    blogsSection: {
      subtitle: "Achievements & Awards",
      titlePrefix: "Awards &",
      titleHighlight: "Achievements",
      items: [
        {
          id: 1,
          date: "October 2026",
          readTime: "SV IPB University",
          category: "1st Place",
          title:
            "1st Place Infographic Competition — Agridation 2026 at SV IPB University",
          image: "/prestasi-infografis.jpeg",
        },
        {
          id: 2,
          date: "March 2026",
          readTime: "ITB Bandung",
          category: "3rd Place Hackathon",
          title:
            "3rd Place IYREF SRE Hackathon 2026 — Bandung Institute of Technology (ITB)",
          image: "/prestasi-hackathon.jpeg",
        },
        {
          id: 3,
          date: "September 2026",
          readTime: "Sebelas Maret University",
          category: "3rd Place Business Plan",
          title:
            "3rd Place Business Plan Competition — Dean's Cup 2026 at Sebelas Maret University",
          image: "/prestasi-businessplan.jpeg",
        },
      ],
    },

    // 8. CONTACT & FOOTER
    contact: {
      subtitle: "Contact Me",
      titlePrefix: "Let's Work",
      titleHighlight: "Together!",
      description:
        "Have a project idea or looking for a Front End Developer & Designer for your team? Send a message and let's bring your vision to life together.",
      email: "rifaldi2875@gmail.com",
      phone: "+62 858-8966-2159",
      location: "Cianjur, West Java, Indonesia",
      linkedin: "https://www.linkedin.com/in/valoza-rifaldi-812b8a221/",
      copyright: "© 2026 Rifaldi Valoza. All rights reserved.",
      labels: {
        emailLabel: "Email Address",
        phoneLabel: "Phone / WhatsApp",
        locationLabel: "Location",
        nameLabel: "Your Name",
        namePlaceholder: "John Doe",
        userEmailLabel: "Your Email",
        userEmailPlaceholder: "john@example.com",
        serviceLabel: "Service Needed",
        serviceOptions: [
          "Web Development (React.js / Laravel)",
          "UI/UX & Website Design (Figma)",
          "Graphic Design & Social Media",
          "Animation & Creative Content",
          "Other / Collaboration",
        ],
        detailsLabel: "Project Details",
        detailsPlaceholder:
          "Tell me about your project goals, timeline, and budget...",
        submitButton: "Send Message",
        submittedText: "Message sent!",
      },
    },
  },
};

export const portfolioData = portfolioDataByLang.id;
