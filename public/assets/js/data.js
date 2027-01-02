window.PORTFOLIO = {
  profile: {
    name: "Ayush Nair",
    initials: "AN",
    role: "Unity Gameplay Programmer · C# & C++",
    bio:
      "I'm a Unity and C++ game programmer with 2+ years of experience building mobile and VR games, including releases on Android, iOS, tvOS and WebGL. My work spans gameplay systems, multiplayer features, backend integration and custom editor tools. I hold an MSc in Computer Game Engineering (Distinction) from Newcastle University, and I'm looking for Unity or C++ gameplay roles.",
    eligibility: "Able to work in the UK",
    photo: "assets/img/pp.jpg",
    email: "ayushnair.dev@gmail.com",
    linkedin: "https://www.linkedin.com/in/ayushnairdev",
    github: "https://github.com/ayushnair07",
    itch: "https://ayushn.itch.io",
  },

  skills: [
    { id: "cpp", label: "C++", icon: "assets/img/skills/cplusplus.svg" },
    { id: "unity", label: "Unity", icon: "assets/img/skills/unity.svg" },
    { id: "csharp", label: "C#", icon: "assets/img/skills/csharp.svg" },
    { id: "jenkins", label: "Jenkins / CI", icon: "assets/img/skills/jenkins.svg" },
    { id: "git", label: "Git", icon: "assets/img/skills/git.svg" },
    { id: "xr", label: "XR (VR/AR)", icon: "assets/img/skills/xr.svg" },
    { id: "android", label: "Android", icon: "assets/img/skills/android.svg" },
    { id: "ios", label: "iOS / tvOS", icon: "assets/img/skills/apple.svg" },
    { id: "webgl", label: "WebGL", icon: "assets/img/skills/webgl.svg" },
    { id: "multiplayer", label: "Multiplayer", icon: "assets/img/skills/multiplayer.svg" },
  ],

  unityProjects: [
    {
      id: "newcastle-odyssey",
      title: "Newcastle Odyssey",
      category: "MSc · Android AR",
      stack: "Unity · C# · ARCore · Mapbox · Firebase",
      summary:
        "Solo Newcastle MSc dissertation. Campus explorer with Newcastle login, GPS quests, AR photos, and badge progress on Android.",
      image: "assets/img/project/odyssey.jpg",
      links: {
        details: "odyssey-details.html",
        video: "https://www.youtube.com/shorts/cj3_HjuiwzI",
        code: "https://github.com/ayushnair07/CSC8599-GameProject",
      },
      featured: true,
    },
    {
      id: "feed-mr-murph",
      title: "Feed Mr. Murph",
      category: "Shipped · Mobile",
      stack: "Unity · C# · AR · Browser / iOS / Android / tvOS",
      summary:
        "Built for American Waste Control. Gameplay systems including object pooling, input for each platform, and shipping builds for browser, Android, iOS, and tvOS. Store credit: American Waste Control.",
      image: "assets/img/project/murphy.png",
      links: {
        browser: "https://ayushn.itch.io/feed-mr-murph",
        store: "https://play.google.com/store/apps/details?id=com.awc.feedmurphy&pcampaignid=web_share",
        play: "https://apps.apple.com/us/app/feed-mr-murph-recycling/id1642460586",
      },
      featured: true,
    },
    {
      id: "bitcoin-wars",
      title: "Bitcoin Wars",
      category: "Mobile",
      stack: "Unity · C# · iOS / Android",
      summary:
        "Co-developer with a senior engineer. Owned bug fixes, Google auth, database management, VFX, card logic, and performance optimization.",
      image: "assets/img/project/btc.png",
      links: {
        video:
          "https://drive.google.com/file/d/1rBIvoIKF45m1Z6CqIBES1kf2M0qGQedA/view?usp=sharing",
      },
      featured: true,
    },
    {
      id: "vr-beach",
      title: "VR Beach",
      category: "VR",
      stack: "Unity · C# · VR UI · Simulation",
      summary:
        "End-to-end VR beach experience. Built in-game gallery, controller photo capture, and UI to control day/night cycle and lighting.",
      image: "assets/img/project/beach.jpg",
      links: {
        video:
          "https://drive.google.com/file/d/17ogSWvfEusfkXqsnLarFsGJS7wodKNSx/view?usp=sharing",
      },
      featured: true,
    },
  ],

  cppProjects: [
    {
      id: "csc8507-group",
      title: "CSC8507_08 — Group Project",
      category: "MSc · C++ Group Project",
      stack: "C++20 · OpenGL · Jolt · ImGui · ENet · Jenkins",
      summary:
        "Newcastle MSc group project. I built the ImGui menus and in-game HUD, the 2-player sync and leaderboard, level progress saves, two levels, and the Jenkins Windows/PS5 build pipeline.",
      image: "assets/img/project/guga.jpg",
      links: {
        details: "csc8507-details.html",
        video: "https://youtu.be/cLN0JycUTwQ",
        videoMultiplayer: "https://youtu.be/r1norN66Yl8",
      },
      featured: true,
    },
    {
      id: "timejump",
      title: "TimeJump — Terrain Demo",
      category: "MSc · C++ Graphics",
      stack: "C++ · OpenGL 3.3 · GLFW · GLM",
      summary:
        "Solo OpenGL terrain demo. A keypress swaps the entire world from a lush landscape to a post-apocalyptic wasteland, with a full post-processing FX pipeline on the transition.",
      image: "assets/img/project/timejump.jpg",
      links: {
        details: "timejump-details.html",
        video: "https://youtu.be/M0FrIo1Q33k",
        code: "https://github.com/ayushnair07/TimeJumpProject",
      },
      featured: true,
    },
    {
      id: "courier-game",
      title: "Courier Game",
      category: "MSc · C++ Gameplay",
      stack: "C++20 · OpenGL · A* · ENet · Physics",
      summary:
        "Solo Newcastle MSc project. Top-down delivery game with goose AI, custom A* navigation, and a local 2-player race over ENet.",
      image: "assets/img/project/courier.jpg",
      links: {
        details: "courier-details.html",
        video: "https://youtu.be/j98on5IJmoI",
      },
      featured: true,
    },
  ],

  experience: [
    {
      company: "Robot Sea Monster",
      url: "https://robotseamonster.com",
      location: "California, USA (Remote)",
      dates: "January 2025 – May 2025",
      role: "Unity Game Developer (Contract)",
      bullets: [
        "Built gameplay and interactive VR features for a multiplayer Unity project.",
        "Designed VR-optimized UI and fixed stability issues across networked sessions.",
        "Collaborated with a cross-functional team on synchronized multiplayer delivery.",
      ],
    },
    {
      company: "Virtualize Technologies",
      url: "https://virtualizetechnologies.com/",
      location: "Mohali, Punjab (On-site)",
      dates: "August 2022 – December 2024",
      role: "Unity Game Developer",
      bullets: [
        "Shipped games for Android, iOS, tvOS, and WebGL.",
        "Built Hong Kong Metro, a VR metro simulation: train systems, player-reactive AI, NavMesh navigation, and scene lighting.",
        "Built AI behaviors (NavMesh, waypoints), IAPs, daily rewards, and mobile notifications.",
        "Integrated Firebase / PlayFab auth and Photon PUN2 multiplayer features.",
        "Created custom Unity Editor tools and foundational gameplay architecture.",
        "Awarded Employee of the Month twice.",
      ],
    },
  ],

  education: [
    {
      school: "Newcastle University",
      url: "https://www.ncl.ac.uk/",
      degree: "MSc in Computer Game Engineering",
      result: "Distinction",
      location: "Newcastle upon Tyne, UK",
      dates: "2025 – 2026",
      coursework: [
        "Advanced Programming for Games",
        "Advanced Graphics for Games",
        "Advanced Game Technologies",
      ],
    },
    {
      school: "Backstage Pass IGT",
      url: "https://www.backstagepass.co.in/",
      degree: "BS (Hons) in Computer Science and Game Development",
      result: "8.2 CGPA",
      location: "Hyderabad, India",
      dates: "2019 – 2023",
      coursework: [
        "C / C++",
        "Java",
        "Python",
        "Game Development (Unity / Unreal)",
        "Game Design",
      ],
    },
  ],

  otherWork: {
    text: "Also published smaller WebGL jam games on",
    label: "itch.io",
    url: "https://ayushn.itch.io",
  },
};
