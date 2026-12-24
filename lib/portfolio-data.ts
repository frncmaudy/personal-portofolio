export type AccentColor = "sky" | "green" | "yellow" | "pink" | "lilac" | "orange";

export interface ProjectItem {
  slug: string;
  title: string;
  category: "Academic & Tech" | "Research" | "Creative";
  accent: AccentColor;
  bentoSize: "wide" | "tall" | "standard";
  year: string;
  thumbnailLabel: string;
  summary: string;
  role: string;
  tools: string[];
  problem: string;
  process: string[];
  outcome: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceFolder {
  id: string;
  tabLabel: string;
  category: "Education" | "Organization" | "Committee & Volunteer" | "Work";
  period: string;
  organization: string;
  role: string;
  accent: AccentColor;
  responsibilities: string[];
  learnings: string;
  photoLabel: string;
}

export interface PolaroidItem {
  id: string;
  caption: string;
  note: string;
  rotation: string;
  accent: AccentColor;
  photoPlaceholder: string;
  imageUrl?: string;
}

export interface CornerItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  accent: AccentColor;
  kind: "hobby" | "inspiration" | "experiment" | "favorite";
}

export const ACCENT_HEX: Record<AccentColor, string> = {
  sky: "#A9D8F0",
  green: "#25C76A",
  yellow: "#F2C94C",
  pink: "#F29BB8",
  lilac: "#C9B9ED",
  orange: "#F2A16F",
};

export const PROFILE = {
  brandMark: "M.",
  fullName: "Fiorencia Maudy",
  nickname: "Maudy",
  headlineTop: "THE ART OF",
  headlineAccent: "Being Both",
  tagline: "A Mind Full of Ideas. A Life Full of Stories.",
  statusLabel: "Information Systems Undergraduate • Open to Collaborate",
  heroIntro:
    "I'm Maudy, an Information Systems student with an interdisciplinary interest in digital product development, technology, human-centered design, strategic thinking, and meaningful impact.",
  profilePhotoLabel: "[Foto Profil Anda: letakkan di public/images/profile.jpg]",
  location: "Jakarta, Indonesia",
  university: "Universitas Mercu Buana Jakarta",
  major: "Undergraduate Studies in Information Systems",
  email: "frncmaudy@gmail.com",
  linkedin: "https://www.linkedin.com/in/fiorencia-maudy",
  github: "https://github.com/frncmaudy",
  instagram: "https://www.instagram.com/frncmaudy",
};

export const ABOUT_CONTENT = {
  profileTitle: "PROFESSIONAL PROFILE",
  storyParagraphs: [
    "I am an Information Systems undergraduate at Universitas Mercu Buana Jakarta, with a strong academic interest in technology, business processes, and digital innovation.",
    "My interests focus on UI/UX Design, Business Analysis, and Product Management, where I explore how user needs, business objectives, and technology can come together to create effective digital solutions. I am continuously developing my analytical, creative, and problem-solving abilities through academic learning and practical exploration.",
  ],
  education: {
    title: "EDUCATION",
    institution: "Universitas Mercu Buana Jakarta",
    degree: "Undergraduate Studies in Information Systems",
    period: "2024 – Present",
    gpa: "3.98 / 4.00",
    coursework: [
      "Business Process Management",
      "Process Mining",
      "Management Information Systems",
      "Database Systems",
      "Enterprise Web Programming",
      "Data Analytics",
      "Business Intelligence",
      "Entrepreneurship",
      "Human–Computer Interaction",
    ],
  },
  areasOfInterest: [
    {
      number: "01.",
      title: "Product Management",
      description:
        "Digital product development, product strategy, user needs, and prioritization.",
      accent: "green" as AccentColor,
    },
    {
      number: "02.",
      title: "Business Analysis",
      description:
        "Business requirements, process analysis, and identifying opportunities for improvement.",
      accent: "pink" as AccentColor,
    },
    {
      number: "03.",
      title: "UI/UX Design",
      description:
        "User-centered design, interface design, wireframing, and prototyping.",
      accent: "sky" as AccentColor,
    },
  ],
  tools: [
    {
      id: "figma",
      name: "Figma",
      role: "UI/UX Design & Prototyping",
      accent: "lilac" as AccentColor,
    },
    {
      id: "canva",
      name: "Canva",
      role: "Visual Design & Presentation",
      accent: "sky" as AccentColor,
    },
    {
      id: "powerbi",
      name: "Power BI",
      role: "Data Visualization & Reporting",
      accent: "yellow" as AccentColor,
    },
    {
      id: "excel",
      name: "Microsoft Excel",
      role: "Data Organization, Filtering, and Basic Formulas",
      accent: "green" as AccentColor,
    },
  ],
  futureExperiences: [
    {
      category: "Academic Projects",
      placeholder: "[Space prepared for future academic project entries]",
    },
    {
      category: "Organizational Experience",
      placeholder: "[Space prepared for future organizational roles]",
    },
    {
      category: "Committee & Volunteer Experience",
      placeholder: "[Space prepared for committee or volunteer involvement]",
    },
    {
      category: "Professional Development",
      placeholder: "[Space prepared for certifications, workshops, or internships]",
    },
  ],
};

export const ABOUT_POLAROIDS: PolaroidItem[] = [
  {
    id: "pol-1",
    caption: "A Moment with Sahabat Pipi Merah",
    note: "campus & project moments",
    rotation: "-rotate-2",
    accent: "sky",
    photoPlaceholder: "[Foto Kegiatan 01]",
    imageUrl: "/images/activity-top-left.jpg",
  },
  {
    id: "pol-2",
    caption: "The Team Behind NUSARA",
    note: "memorable moments",
    rotation: "rotate-1",
    accent: "pink",
    photoPlaceholder: "[Foto Kegiatan 04]",
    imageUrl: "/images/activity-bottom-left.jpg",
  },
  {
    id: "pol-3",
    caption: "Pekan Inovasi Nasional Vol. 3",
    note: "national innovation event",
    rotation: "rotate-2",
    accent: "yellow",
    photoPlaceholder: "[Foto Kegiatan 02]",
    imageUrl: "/images/activity-top-right.jpg",
  },
  {
    id: "pol-4",
    caption: "A Little Piece of Campus Life",
    note: "together in action",
    rotation: "-rotate-1",
    accent: "lilac",
    photoPlaceholder: "[Foto Kegiatan 03]",
    imageUrl: "/images/activity-bottom-right.jpg",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "sipena",
    title: "SIPENA: Integrated CSR Management Platform",
    category: "Academic & Tech",
    accent: "lilac",
    bentoSize: "wide",
    year: "2026",
    thumbnailLabel: "SIPENA: Sistem Informasi Pengelolaan dan Evaluasi Nilai Aksi CSR",
    summary:
      "A web-based platform designed to integrate Corporate Social Responsibility (CSR) management, connecting companies, implementing partners, and beneficiary communities through a centralized digital ecosystem.",
    role: "UI/UX Designer & System Analyst",
    tools: ["Figma", "System Analysis", "User Flow", "Information Architecture"],
    problem:
      "CSR initiatives often face uneven distribution across regions, fragmented proposal and partnership management, limited transparency in fund disbursement and expenditure verification, and difficulty monitoring long-term social impact.",
    process: [
      "Stakeholder, user role, and system requirements analysis across 5 distinct user roles.",
      "Workflow and information architecture mapping from geospatial planning to ESG evaluation.",
      "Interface and dashboard design tailored to each role's operational and strategic needs.",
    ],
    outcome:
      "An integrated digital ecosystem connecting CSR planning, partnerships, implementation monitoring, financial accountability, and community impact evaluation.",
    liveUrl: "https://sipenacsr.com",
  },
  {
    slug: "nusara",
    title: "NUSARA: Smart Customer Service & Business Intelligence Platform",
    category: "Academic & Tech",
    accent: "sky",
    bentoSize: "tall",
    year: "2026",
    thumbnailLabel: "NUSARA: Nusantara Smart Assistant for Responsive Advancement",
    summary:
      "NUSARA is an AI-powered Smart Customer Service and Business Intelligence platform designed to help Indonesian MSMEs manage customer interactions more efficiently while transforming conversation data into meaningful business insights.",
    role: "Project Documentation & Functional Testing",
    tools: ["Proposal Documentation", "Functional AI Testing", "Service Flow Review", "WhatsApp QR Flow"],
    problem:
      "Indonesian MSMEs often struggle with inefficient customer service handling and underutilized conversation data stored only as chat history without structured insights.",
    process: [
      "Prepared, revised, and aligned the NUSARA innovation proposal and administrative documentation.",
      "Conducted functional AI testing from the user's perspective across service workflows.",
      "Evaluated service flow clarity and MSME usability to support continuous refinement.",
    ],
    outcome:
      "A functional local prototype integrating contextual AI customer service, Human Fallback, and Business Insight, with Computer Program copyright registration.",
  },
  {
    slug: "crop-yield-prediction",
    title: "A Comparative Study of Linear Regression Models",
    category: "Academic & Tech",
    accent: "yellow",
    bentoSize: "standard",
    year: "2026",
    thumbnailLabel: "A Comparative Study of Simple Linear Regression and Multiple Linear Regression",
    summary:
      "A comparative Machine Learning study applying Simple Linear Regression and Multiple Linear Regression to predict agricultural crop yield across farming-related variables.",
    role: "Project Lead",
    tools: ["Linear Regression", "Exploratory Data Analysis", "Model Evaluation"],
    problem:
      "Understanding how different agricultural factors relate to crop yield and evaluating whether incorporating multiple variables improves regression prediction performance.",
    process: [
      "Coordinated dataset inspection, exploratory analysis, and correlation-based feature selection.",
      "Oversaw Simple Linear Regression and Multiple Linear Regression modeling on an 80:20 split.",
      "Consolidated MAE, MSE, RMSE, and R² Score comparisons into a structured research report.",
    ],
    outcome:
      "Multiple Linear Regression achieved lower prediction errors and a higher R² Score than Simple Linear Regression on the synthetic dataset used in this experiment.",
  },
  {
    slug: "beexploration",
    title: "BeeXploration: Creative Hobby Exploration Kit",
    category: "Creative",
    accent: "orange",
    bentoSize: "standard",
    year: "2026",
    thumbnailLabel: "BeeXploration: Creative Hobby Exploration Kit",
    summary:
      "An academic entrepreneurship concept for a curated creative hobby exploration kit combining tools, materials, and beginner-friendly instructions into one practical package.",
    role: "Product & Operations Lead",
    tools: ["Product Concept", "Business Model Canvas", "Market Analysis", "Operations Planning"],
    problem:
      "Beginners, parents, Gen Z, and young professionals often struggle with fragmented craft supplies, uncertainty on where to start, and high upfront costs when exploring new creative hobbies.",
    process: [
      "Analyzed consumer pain points across three target segments and mapped competitive differentiation.",
      "Structured a three-tier product portfolio (Mini Discovery Kit, Specialized Hobby Kit, Refill Kit).",
      "Planned supplier sourcing, packaging, inventory requirements, and quality control as Product & Operations Lead.",
    ],
    outcome:
      "A cohesive product and business concept connecting consumer problems, Business Model Canvas structure, and proposed brand positioning.",
  },
  {
    slug: "jaklingo",
    title: "JakLingko: Usability & User Needs Analysis",
    category: "Academic & Tech",
    year: "2024",
    accent: "pink",
    bentoSize: "standard",
    thumbnailLabel: "JakLingko HCI Case Study",
    summary:
      "An academic case study exploring JakLingko's usability, user needs, and potential improvements through Human–Computer Interaction principles.",
    role: "Human–Computer Interaction",
    tools: [
      "HCI Evaluation",
      "Usability Analysis",
      "User Personas",
      "Wireframing",
    ],
    problem:
      "Public transportation users in Jakarta encounter usability, accessibility, and interface clarity challenges when navigating digital transit services.",
    process: [
      "Explored the JakLingko application and evaluated its interface against 12 Human–Computer Interaction criteria.",
      "Identified usability issues, accessibility limitations, and unfamiliar terminology such as BaBe and KaTe.",
      "Contributed evaluation findings to group persona mapping (3 user groups), improvement recommendations, and wireframe concepts.",
    ],
    outcome:
      "Four academic improvement concepts covering accessibility options, an integrated complaint flow, contextual terminology explanations, and clearer service layouts.",
  },
];

export const EXPERIENCE_FOLDERS: ExperienceFolder[] = [
  {
    id: "edu-01",
    tabLabel: "01. Education",
    category: "Education",
    period: "[2023 – Sekarang]",
    organization: "[Nama Universitas Anda]",
    role: "Mahasiswa S1 Sistem Informasi",
    accent: "sky",
    responsibilities: [
      "[Mata kuliah / fokus utama: Analisis & Perancangan Sistem, Manajemen Proyek TI, Interaksi Manusia & Komputer.]",
      "[Aktif dalam proyek kelompok berbasis studi kasus nyata dan presentasi riset.]",
    ],
    learnings:
      "Belajar menjembatani kebutuhan pengguna, proses bisnis, dan implementasi teknologi secara terstruktur.",
    photoLabel: "[Dokumentasi Foto Kampus / Kelas]",
  },
  {
    id: "org-01",
    tabLabel: "02. Organization",
    category: "Organization",
    period: "[Periode Jabatan]",
    organization: "[Nama Himpunan / Organisasi Mahasiswa]",
    role: "[Posisi / Divisi Anda]",
    accent: "green",
    responsibilities: [
      "[Tanggung jawab utama 1: misal merancang program kerja, koordinasi lintas divisi, atau pengelolaan media informasi.]",
      "[Tanggung jawab utama 2: misal mendampingi anggota tim dan mengevaluasi jalannya kegiatan.]",
    ],
    learnings:
      "Mengasah kepemimpinan kolaboratif, komunikasi yang empatik, serta manajemen waktu di tengah jadwal akademik.",
    photoLabel: "[Dokumentasi Foto Organisasi]",
  },
  {
    id: "com-01",
    tabLabel: "03. Committee",
    category: "Committee & Volunteer",
    period: "[Bulan / Tahun Kegiatan]",
    organization: "[Nama Kepanitiaan / Acara Kampus]",
    role: "[Peran Anda: misal Koordinator Acara / Desain / Publikasi]",
    accent: "pink",
    responsibilities: [
      "[Menyusun konsep kegiatan atau materi visual publikasi dari tahap ide hingga hari pelaksanaan.]",
      "[Bekerja sama dengan panitia lintas divisi untuk memastikan alur acara berjalan lancar.]",
    ],
    learnings:
      "Terbiasa mengambil keputusan cepat di lapangan sekaligus menjaga detail pengalaman peserta.",
    photoLabel: "[Dokumentasi Foto Kepanitiaan]",
  },
  {
    id: "soc-01",
    tabLabel: "04. Social Impact",
    category: "Committee & Volunteer",
    period: "[Bulan / Tahun Kegiatan]",
    organization: "[Nama Kegiatan Sosial / Pengabdian Masyarakat]",
    role: "[Peran Anda: misal Relawan / Fasilitator Literasi Digital]",
    accent: "yellow",
    responsibilities: [
      "[Berinteraksi langsung dengan masyarakat atau peserta untuk berbagi pengetahuan praktis.]",
      "[Mendokumentasikan kegiatan dan menyusun materi pendampingan yang mudah dipahami.]",
    ],
    learnings:
      "Menyadari bahwa teknologi dan kreativitas paling bermakna ketika bisa dirasakan manfaatnya oleh banyak orang.",
    photoLabel: "[Dokumentasi Kegiatan Sosial]",
  },
  {
    id: "wrk-01",
    tabLabel: "05. Professional",
    category: "Work",
    period: "[Periode Magang / Freelance]",
    organization: "[Nama Instansi / Tim / Klien]",
    role: "[Posisi: misal UI/UX Intern / Web Assistant / Freelance Designer]",
    accent: "orange",
    responsibilities: [
      "[Membantu perancangan antarmuka, riset kecil, atau pengembangan halaman web sesuai kebutuhan tim.]",
      "[Mengikuti alur review berkala dan merapikan dokumentasi kerja.]",
    ],
    learnings:
      "Memahami standar kerja profesional, menerima umpan balik secara konstruktif, dan menjaga kualitas eksekusi.",
    photoLabel: "[Dokumentasi Pengalaman Profesional]",
  },
];

export const LITTLE_CORNER_ITEMS: CornerItem[] = [
  {
    id: "corner-1",
    title: "[Hobi Kreatif Anda]",
    tag: "Hobby",
    description:
      "[Ceritakan hobi di luar kuliah: misal journaling, fotografi jalanan, membuat sketsa, atau merangkai playlist.]",
    accent: "yellow",
    kind: "hobby",
  },
  {
    id: "corner-2",
    title: "[Eksperimen Desain & Pixel]",
    tag: "Experiment",
    description:
      "[Ruang mencoba tipografi eksperimental, layout majalah, atau ikon retro bergaya pixel art.]",
    accent: "sky",
    kind: "experiment",
  },
  {
    id: "corner-3",
    title: "[Bacaan & Inspirasi]",
    tag: "Inspiration",
    description:
      "[Buku, artikel, film, atau kreator yang membentuk cara pandang Anda tentang teknologi dan seni.]",
    accent: "pink",
    kind: "inspiration",
  },
  {
    id: "corner-4",
    title: "[Hal-Hal Kecil yang Disukai]",
    tag: "Little Joys",
    description:
      "[Kopi sore, catatan tempel warna-warni, jalan kaki tanpa terburu-buru, dan percakapan bermakna.]",
    accent: "lilac",
    kind: "favorite",
  },
];
