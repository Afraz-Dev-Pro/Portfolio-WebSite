export const PROFILE = {
  name: "Afraz Ahamed",
  monogram: "AFRAZ.SYS",
  headline: "Founder & CEO of CampusOS · App & Systems Developer",
  tagline: "Engineering calm, offline-first systems from C++ to mobile UI.",
  bio: "Computer Science student at Heritage Institute of Technology, Kolkata, building Android-first products and security-conscious tools. I ship complete systems — from Kotlin & Jetpack Compose architectures and automated GitHub Actions APK pipelines to sandboxed math engines and C/C++ problem solving.",
  location: "Kolkata, West Bengal, India",
  university: "Heritage Institute of Technology",
  github: "https://github.com/Afraz-Dev-Pro",
  linkedin: "https://www.linkedin.com/in/afraz-ahamed-94601442b/",
  email: "afrazahamed067@gmail.com",
  alternateEmail: "afrazvonlifa@gmail.com",
  status: "Open to Work · Kolkata / Remote",
  metrics: { contributions: "402+", repositories: "6 Public", stars: "17+", releases: "Automated APKs" },
};

export type Project = {
  slug: string; title: string; version: string; tagline: string; description: string;
  tech: string[]; stars: number; language: string; languageColor: string; github: string;
  apkUrl?: string; screenshot?: string; gallery?: string[]; highlights: string[]; featured: boolean;
};

export const PROJECTS: Project[] = [
  { slug: "campusos", title: "CampusOS", version: "v1.8A", tagline: "Your campus life, in one calm command center.", description: "Production Android command center built with Kotlin 2.0 & Jetpack Compose. Combines academics, Bunk Meter attendance margin tracking, PYQ Vault, Pomodoro focus service, ML Kit document scanner, Custom Hex Theme Studio (including Espresso Parchment!), and group expense splitting with UPI settlement.", tech: ["Kotlin 2.0", "Jetpack Compose", "Material 3", "Room DB", "Hilt", "Firebase", "ML Kit", "Glance Widget"], stars: 4, language: "Kotlin", languageColor: "#A97BFF", github: "https://github.com/Afraz-Dev-Pro/Afraz-CampusOS", apkUrl: "https://github.com/Afraz-Dev-Pro/Afraz-CampusOS/releases/download/V1.8A/CampusOS.V1.8A.apk", screenshot: "https://raw.githubusercontent.com/Afraz-Dev-Pro/Afraz-CampusOS/main/assets/screenshots/dashboard-today.jpg", gallery: ["https://raw.githubusercontent.com/Afraz-Dev-Pro/Afraz-CampusOS/main/assets/screenshots/dashboard-today.jpg", "https://raw.githubusercontent.com/Afraz-Dev-Pro/Afraz-CampusOS/main/assets/screenshots/classes-attendance.jpg", "https://raw.githubusercontent.com/Afraz-Dev-Pro/Afraz-CampusOS/main/assets/screenshots/theme-presets.jpg", "https://raw.githubusercontent.com/Afraz-Dev-Pro/Afraz-CampusOS/main/assets/screenshots/finance-group-splits.jpg"], highlights: ["Bunk Meter Margin Engine", "Custom Hex Theme Studio", "Offline-First Privacy", "26 MB Universal APK"], featured: true },
  { slug: "afraz-kolkata", title: "Afraz Kolkata", version: "v1.2.6", tagline: "Source-verified heritage guide & offline multi-stop day planner for Kolkata.", description: "React Native & Expo SDK 58 mobile guide featuring 20 verified heritage landmarks, 20 iconic culinary trails, 10 bazaars, metro transit lines, and an offline itinerary planner — shipped via automated GitHub Actions & EAS builds.", tech: ["React Native 0.88", "Expo SDK 58", "TypeScript 5.9", "Supabase", "Zod", "GitHub Actions"], stars: 3, language: "TypeScript", languageColor: "#3178C6", github: "https://github.com/Afraz-Dev-Pro/Afraz-Kolkata", apkUrl: "https://github.com/Afraz-Dev-Pro/Afraz-Kolkata/releases", screenshot: "https://raw.githubusercontent.com/Afraz-Dev-Pro/Afraz-Kolkata/main/assets/screenshots/home.png", gallery: ["https://raw.githubusercontent.com/Afraz-Dev-Pro/Afraz-Kolkata/main/assets/screenshots/home.png", "https://raw.githubusercontent.com/Afraz-Dev-Pro/Afraz-Kolkata/main/assets/screenshots/places.png", "https://raw.githubusercontent.com/Afraz-Dev-Pro/Afraz-Kolkata/main/assets/screenshots/planner.png"], highlights: ["20 Verified Heritage Sites", "Offline Day Planner", "Automated Release Pipeline"], featured: true },
  { slug: "afrazgraphzzz", title: "AfrazGraphzzz", version: "v1.2", tagline: "Phone-first, security-hardened 8-equation graphing calculator & PWA.", description: "High-precision graphing calculator packaged as both an offline PWA and an Android APK. Features a custom sandboxed AST math parser (zero eval, strict CSP + Trusted Types, max 127 tokens), slope/integral estimation, and pinch-zoom canvas.", tech: ["JavaScript", "HTML5 Canvas", "PWA", "Trusted Types CSP", "Android SDK"], stars: 3, language: "JavaScript", languageColor: "#F7DF1E", github: "https://github.com/Afraz-Dev-Pro/AfrazGraphzzz", highlights: ["Zero-Eval Math Parser", "8 Simultaneous Curves", "PWA + Android APK"], featured: false },
  { slug: "sih-farmer-project", title: "SIH Farmer Project", version: "SIH", tagline: "Smart India Hackathon — Dual-role agricultural web platform.", description: "Web interface built for Smart India Hackathon featuring dedicated farmer and agricultural officer workflows for crop visibility and field reporting.", tech: ["HTML5", "CSS3", "JavaScript"], stars: 3, language: "HTML", languageColor: "#E34C26", github: "https://github.com/Afraz-Dev-Pro/SIH-Farmer-Project", highlights: ["Smart India Hackathon", "Farmer Portal", "Officer Portal"], featured: false },
  { slug: "afraga", title: "Afraga", version: "Fork + CI", tagline: "Customized open-source Android manga reader with automated APK builds.", description: "Fork of mihonapp/mihon extending the Kotlin Android reader codebase with a custom GitHub Actions continuous APK build pipeline.", tech: ["Kotlin", "Gradle", "GitHub Actions", "Android"], stars: 3, language: "Kotlin", languageColor: "#A97BFF", github: "https://github.com/Afraz-Dev-Pro/Afraga", highlights: ["Mihon Fork", "Automated CI APK Build", "Apache 2.0"], featured: false },
  { slug: "leetcode-solutions", title: "Leetcode Solutions", version: "C++", tagline: "Algorithmic problem-solving & data structures archive in C++.", description: "LeetHub-synced collection of algorithmic and mathematical solutions written in modern C++, backing competitive programming and core DSA fundamentals.", tech: ["C++", "Data Structures", "Algorithms"], stars: 1, language: "C++", languageColor: "#00599C", github: "https://github.com/Afraz-Dev-Pro/Leetcode-Solutions", highlights: ["C++ DSA Practice", "Automated LeetHub Sync"], featured: false },
];

export const CERTIFICATIONS = [
  { title: "Advanced Software Engineering", issuer: "Walmart Global Tech", issued: "Nov 2026", credentialId: "6af8bcf3291935b560ebe1a2", skills: ["Data Structures", "Git & Version Control", "Enterprise Software Engineering"], color: "#0071CE" },
  { title: "Cybersecurity Certificate", issuer: "Mastercard", issued: "Nov 2026", credentialId: "6af8a1994ccf1a11810e99de", skills: ["Threat Analysis", "Social Engineering", "Anti-phishing", "Incident Response", "Information Security", "Data Analysis"], color: "#EB001B" },
  { title: "CyberSecurity Job Simulation", issuer: "Deloitte", issued: "Nov 2026", credentialId: "6af845b44ccf1a1181fe4161", skills: ["Log Analysis", "Cybersecurity", "Incident Response", "Threat Analysis"], color: "#86BC25" },
];

export const SKILLS = {
  "Core Languages": ["Kotlin", "C++", "C", "TypeScript", "JavaScript", "SQL / PLpgSQL"],
  "Mobile Engineering": ["Android Development", "Jetpack Compose", "Material 3", "React Native", "Expo SDK", "Custom App Development"],
  "Architecture & Local Data": ["Room DB", "Hilt DI", "DataStore", "Retrofit & OkHttp", "ML Kit", "Data Structures"],
  "Cloud & Databases": ["Firebase Auth", "Cloud Firestore", "Supabase", "PostgreSQL RLS"],
  Cybersecurity: ["Threat Analysis", "Incident Response", "Log Analysis", "Anti-phishing", "Social Engineering", "Information Security"],
  "DevOps & Tooling": ["Git & Version Control", "GitHub Actions CI/CD", "Trivy Security Scan", "Gradle", "EAS Build"],
};
