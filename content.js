// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to put your own details on the site.
//  Everything (3D frames, panels, nav) is generated from here.
// ─────────────────────────────────────────────────────────────
window.SITE = {
  name: "Abdul Nafih",
  role: "Flutter Developer",
  tagline: "I design and build cross-platform mobile and web experiences with clean architecture.",

  about: {
    heading: "Hi, I'm Nafih.",
    paragraphs: [
      "I'm a developer and designer building cross-platform mobile and web apps. With Flutter, Dart, and modern web tech, I turn ideas into fast, offline-capable products built to scale.",
      "I enjoy both the design and engineering sides. Whether I'm designing an intuitive interface or integrating REST APIs, real-time streaming, and backends, I focus on clean architecture, performance, and everyday usability.",
    ],
    focusLabel: "Currently focused on",
    focus: ["Mobile App Dev", "Web Development", "Exploring New Tech"],
    stats: [
      { value: "1.8", label: "Years experience" },
      { value: "5", label: "Projects shipped" },
      { value: "∞", label: "Cups of chai" },
    ],
    location: "Ernakulam, Kerala",
    status: "Open to new work",
  },

  // Add / remove projects freely. Each one gets its own frame on the path.
  // Optional: logo: "images/project1-logo.png" | image: "images/project1.jpg" (works when served over http)
  projects: [
    {
      id: "septaspeak",
      year: "2026",
      title: "SeptaSpeak",
      tagline: "An offline-first assistive speech and AAC app built for inclusive everyday communication across Malayalam, Manglish, and English.",
      tags: ["Product", "Mobile App", "UI/UX"],
      stack: ["Flutter", "Dart", "GetX", "Firebase", "RevenueCat", "On-Device TTS/STT"],
      links: {
        website: "https://www.septaspeak.com",
        android: "https://play.google.com/store/apps/details?id=com.svasti.pentaspeak&hl=en_IN",
      },
      accent: "#107def",
      logo: "images/project1-logo.png",
    },
    {
      id: "sis-monitoring",
      year: "2026",
      title: "SIS Monitoring",
      tagline: "Cross-platform real-time monitoring and video management app for device status, live MediaKit streaming, analytics, and reporting.",
      tags: ["Android", "iOS", "Live VMS"],
      stack: ["Flutter", "BLoC", "Dio", "JWT Auth", "MediaKit", "REST APIs"],
      links: {
        android: "https://play.google.com/store/apps/details?id=com.sisvprotect.sis&hl=en_IN",
        ios: "https://apps.apple.com/in/app/vprotect-vms/id6774564018",
      },
      accent: "#e14955",
      logo: "images/sis-logo.png",
    },
    {
      id: "jezt-platform",
      year: "2026",
      title: "Jezt Platform",
      tagline: "Production-ready cross-platform service and operations workflow app with modular clean architecture, token auth, and local persistence.",
      tags: ["Android", "iOS", "Business"],
      stack: ["Flutter", "BLoC", "GetX", "REST APIs", "Firebase", "Hive"],
      links: {
        android: "https://play.google.com/store/apps/details?id=tech.cloud.jezt&hl=en_IN",
        ios: "https://apps.apple.com/in/app/jezt/id6755030847",
      },
      accent: "#504ecd",
      logo: "images/jezt-logo.png",
    },
    {
      id: "spatial-portfolio",
      year: "2026",
      title: "Spatial Portfolio",
      tagline: "This website: a scroll-driven 3D architectural journey through a white space, built with Three.js.",
      tags: ["Three.js", "WebGL", "Motion"],
      stack: ["HTML", "CSS", "JavaScript", "Three.js"],
      accent: "#3b5bff",
    },
  ],

  skills: [
    { group: "Flutter & State", items: ["Flutter", "Dart", "BLoC", "GetX", "Provider", "Lottie"] },
    { group: "APIs & Storage", items: ["REST APIs", "Dio", "HTTP", "JWT Auth", "Firebase", "Hive", "Shared Preferences"] },
    { group: "Architecture & Web", items: ["Clean Architecture", "Modular Design", "Responsive UI/UX", "HTML", "CSS"] },
    { group: "Libraries & Tools", items: ["MediaKit Video", "TTS / STT", "Git & GitHub", "Android Studio", "VS Code", "Xcode"] },
  ],

  experience: [
    {
      period: "02/2026 — Present",
      role: "Flutter Developer",
      company: "Jezt Technologies Private Limited · Kochi, Kerala",
      description: "Building cross-platform monitoring, MediaKit video streaming, and service management apps with Flutter, BLoC/GetX, Dio, and JWT auth.",
    },
    {
      period: "07/2025 — Present",
      role: "Flutter Developer (Independent)",
      company: "Self / Independent Development · Ernakulam, Kerala",
      description: "Built SeptaSpeak (Pentaspeak), an offline-first assistive communication app with Flutter, GetX, Hive, and Malayalam/Manglish/English TTS & STT.",
    },
  ],

  contact: {
    heading: "Let's build something.",
    text: "Have a mobile app, web product, or idea in mind? Feel free to reach out anytime.",
    email: "abdulnafihvc@gmail.com",
    phone: "+91 80753 06640",
    socials: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/nafihdm/" },
      { label: "GitHub", url: "https://github.com/abdulnafihvc" },
    ],
  },
};
