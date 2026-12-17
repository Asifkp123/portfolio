export const portfolioData = {
  name: "ASIF KP",
  profession: "Flutter Developer",
  tagline: "Building seamless cross-platform applications with a passion for pixel-perfect design.",
  location: "Malappuram, Kerala, India",
  email: "asifmuhammed195@gmail.com",
  phone: "+918590022047",
  linkedin: "linkedin.com/in/asif-kp-745376231",
  github: "github.com/Asifkp123",
  
  skills: {
    professional: [
      "Dart",
      "Flutter",
      "Firebase",
      "REST API Integration",
      "Provider",
      "Bloc",
      "State Management",
      "Git",
      "Figma",
      "UI/UX Design"
    ],
    soft: [
      "Problem Solving",
      "Team Collaboration",
      "Communication",
      "Time Management",
      "Leadership",
      "Critical Thinking",
      "Project Management"
    ],
    languages: [
      "English (Native/Bilingual)",
      "Malayalam (Native/Bilingual)",
      "Tamil (Basic)",
      "Hindi (Basic)"
    ]
  },

  projects: [
    {
      title: "Fintriz - Property Finance & Operations App",
      description: "Daily finance and operations app for rest houses and residences in the UAE, with separate manager and reception roles.",
      highlights: [
        "Managers assign receptionists to properties; each sees only their own",
        "Room-wise collections and categorised expenses (cash, card, bank/UPI, cheque)",
        "Required receipt photos, with partner approval on every expense",
        "Daily opening and closing cash counts with a live dashboard"
      ],
      technologies: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "Firebase Storage", "Cloud Functions", "FCM"],
      category: "studio",
      image: "projects/fintriz.webp",
      demoUrl: "#",
      sourceUrl: "#"
    },
    {
      title: "LeadCapp - Studio Website",
      description: "Company website for LeadCapp Software Solutions, a Kerala-based app and web development studio.",
      highlights: [
        "Bold hero, services and \"How we build\" process sections",
        "Work section with case study pages for each project",
        "SEO-ready, fast-loading pages with optimised images",
        "Analytics and lead tracking for strategy-call bookings"
      ],
      technologies: ["Next.js", "React", "Tailwind CSS", "SEO", "Responsive Design"],
      category: "studio",
      image: "projects/leadcapp.webp",
      demoUrl: "https://www.leadcapp.com/",
      sourceUrl: "#"
    },
    {
      title: "AOCIK - Website & Web App",
      description: "Official website and member web app for the Association of Orphanages and Charitable Institutions, Kerala, which unites 500+ charitable homes.",
      highlights: [
        "Directory of institutions, State and District Committees and OCB members",
        "Events, gallery, downloads and member profiles",
        "Mobile-first web app with push notifications"
      ],
      technologies: ["Flutter Web", "Dart", "Firebase", "Firebase Hosting", "Push Notifications"],
      category: "studio",
      image: "projects/aocik.webp",
      demoUrl: "#",
      sourceUrl: "#"
    },
    {
      title: "PURVAJ - Ancestral Rituals Booking App",
      description: "Booking app where families find verified pandits at sacred tirths such as Gaya, pick a ritual and time slot, and pay online.",
      highlights: [
        "Verified pandit profiles with experience, languages and locations",
        "Three-step booking flow with ritual-wise date and time slots",
        "UPI and card payments with success, failure and retry states",
        "Booking history"
      ],
      technologies: ["Flutter", "Dart", "Firebase", "Payment Gateway", "UPI"],
      category: "studio",
      image: "projects/purvaj.webp",
      demoUrl: "https://www.leadcapp.com/work/purvaj",
      sourceUrl: "#"
    },
    {
      title: "Cravitty - Restaurant Deals Marketplace",
      description: "Food deals app for Kerala where restaurants post time-limited offers and customers claim them and earn reward coins.",
      highlights: [
        "Separate customer and restaurant roles",
        "QR code deal claiming and verification, with daily recurring deals",
        "Map-based deal discovery with Google Maps",
        "Push notifications on mobile and web"
      ],
      technologies: ["Flutter", "Dart", "Firebase", "Google Maps API", "Provider", "QR Code", "FCM"],
      category: "studio",
      image: "projects/cravitty.webp",
      demoUrl: "https://cravitty.com/",
      sourceUrl: "#"
    },
    {
      title: "Quick - Supermarket & E-Commerce App",
      description: "Grocery delivery app for Malappuram with customer, shop admin and super admin roles across Android, iOS and web.",
      highlights: [
        "Catalog, voice search, QR scan, cart, checkout and order tracking",
        "Wallet, card, net banking and cash on delivery",
        "Map-based delivery addresses and tracking",
        "Admin panels for stores, products, inventory and orders"
      ],
      technologies: ["Flutter", "Dart", "Firebase", "Provider", "Google Maps API", "Speech-to-Text", "Google Sign-In"],
      category: "studio",
      image: "projects/quick.webp",
      demoUrl: "#",
      sourceUrl: "#"
    },
    {
      title: "MAFM Orphanage - Food Donation Calendar",
      description: "Calendar for M.A.F.M Orphanage, Malappuram, where donors can see which meals on which days are still open to sponsor.",
      highlights: [
        "Monthly calendar with booked and available status for each meal slot",
        "Blocked days marked as closed",
        "History and report views"
      ],
      technologies: ["Flutter", "Flutter Web", "Dart", "UI/UX Design"],
      category: "studio",
      image: "projects/mafm-food-calendar.webp",
      demoUrl: "#",
      sourceUrl: "#"
    },
    {
      title: "MAFM Orphanage - Digital Receipt App",
      description: "Generates a branded digital receipt the moment a donor pays, ready to share on WhatsApp.",
      highlights: [
        "Donor name, amount and cash or bank payment mode",
        "Auto receipt number, date and amount in Malayalam words",
        "Secretary's signature, shared instantly as an image"
      ],
      technologies: ["Flutter", "Dart", "Firebase", "Image Generation", "Share Plus"],
      category: "studio",
      image: "projects/mafm-receipt.webp",
      demoUrl: "#",
      sourceUrl: "#"
    },
    {
      title: "Maalagha - Proactive Intelligent Care App",
      description: "Health tracking app with a native Wear OS companion, built with Flutter, Clean Architecture and Firebase. Live on the App Store.",
      highlights: [
        "Vitals tracking: heart rate, SpO2, steps and sleep",
        "Medicine reminders and Health Connect sync",
        "Wear OS app in Kotlin and Jetpack Compose with QR sign-in",
        "Spotify integration for music logging"
      ],
      technologies: ["Flutter", "Dart", "Kotlin", "Jetpack Compose", "Wear OS", "Health Connect", "Firebase", "Dio"],
      category: "personal",
      image: "projects/maalagha.webp",
      demoUrl: "https://apps.apple.com/in/app/maalagha/id6758064986",
      sourceUrl: "#"
    },
    {
      title: "Goodsway - Transportation Management Platform",
      description: "Logistics platform connecting drivers and vehicle owners, with load and passenger bookings.",
      highlights: [
        "Real-time live vehicle tracking",
        "Load booking and passenger bus booking",
        "Instant accident alerts",
        "Access to fuel and 30+ vehicle services"
      ],
      technologies: ["Flutter", "Dart", "Firebase", "Google Maps API", "Provider", "REST API"],
      category: "company",
      image: "projects/goodsway.webp",
      demoUrl: "https://goodsway.co/features.html",
      sourceUrl: "#"
    },
    {
      title: "Baan Bakery App",
      description: "Wholesale and retail ordering app with three modules: User, Admin and Cashier. Live on the App Store.",
      highlights: [
        "Pick-up date and time ordering",
        "Real-time order tracking",
        "Inventory management"
      ],
      technologies: ["Flutter", "Dart", "Firebase", "Provider"],
      category: "company",
      image: "projects/baan-bakery.webp",
      demoUrl: "https://apps.apple.com/sk/app/baan-bakery/id6504285927",
      sourceUrl: "#"
    },
    {
      title: "Takatuf Qurthuba App",
      description: "Donation app for Qurtuba Welfare Foundation, live on Google Play.",
      highlights: [
        "Sponsor-a-student and running-expense contributions",
        "Multiple payment options",
        "Admin verification of payments"
      ],
      technologies: ["Flutter", "Dart", "Firebase"],
      category: "company",
      image: "projects/takatuf.webp",
      demoUrl: "https://play.google.com/store/apps/details?id=com.spine.qurthuba",
      sourceUrl: "#"
    },
    {
      title: "RBS - E-Commerce App",
      description: "Cross-platform e-commerce app with product listings, orders and user profiles.",
      highlights: [
        "Firebase Authentication",
        "Firestore for products, orders and profiles",
        "Dynamic, reusable UI components"
      ],
      technologies: ["Flutter", "Dart", "Firebase", "Provider", "REST API"],
      category: "company",
      image: "",
      demoUrl: "#",
      sourceUrl: "#"
    }
  ],

  experience: [
    {
      title: "Flutter Developer",
      company: "Spine Codes",
      location: "Malappuram, India",
      period: "November 2022 - Present",
      responsibilities: [
        "Shipped client apps to the App Store and Google Play, including Baan Bakery and Takatuf Qurthuba",
        "Built Goodsway, a logistics platform with live vehicle tracking, load booking and accident alerts",
        "Designed responsive UI/UX in Figma and guided team members through implementation",
        "Set up Firebase backends (Auth, Firestore, FCM) for real-time data across projects"
      ]
    },
    {
      title: "Flutter Intern",
      company: "Luminar Technolab",
      location: "Kochi, India",
      period: "May 2022 - October 2022",
      responsibilities: [
        "Built mobile applications using Flutter framework and Dart programming language",
        "Integrated third-party REST APIs to enhance application functionality",
        "Collaborated with developers to ensure high-quality code and performance"
      ]
    }
  ]
}

