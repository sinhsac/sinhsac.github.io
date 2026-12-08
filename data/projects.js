(function () {
  "use strict";

  const OWNER = "sinhsac";
  const HUB_ORIGIN = "https://sinhsac.github.io";

  const categories = [
    {
      id: "flagship",
      label: "Featured Guides",
      shortLabel: "Featured",
      description: "Flagship desktop, mobile, and self-hosted applications with dedicated documentation sites."
    },
    {
      id: "desktop-media",
      label: "Mobile, Media & Web",
      shortLabel: "Media & Web",
      description: "Companion Android apps, IP camera automation, AI prompt galleries, and web utilities."
    },
    {
      id: "backend-net",
      label: "Backend & Automation",
      shortLabel: "Backend",
      description: "OCR-to-Markdown pipelines, async TCP/HTTP socket gateways, crawlers, and browser templates."
    },
    {
      id: "java-devops",
      label: "Java, Spring & DevOps",
      shortLabel: "Java & DevOps",
      description: "Spring Boot reference projects, multi-datasource setups, Liquibase migrations, and Docker templates."
    }
  ];

  const projects = [
    // === Flagship Repositories (Dedicated Documentation / Cloud Portals) ===
    {
      repo: "php-mongo-jwt-api",
      title: "Dynamic API Platform",
      tagline: "Production-hardened Dynamic REST API Platform & BaaS in PHP 8 + MongoDB (Free Cloud at hotrogiaiphapso.info).",
      description:
        "Spin up dynamic CRUD collections, strict JSON Schemas, Auto-TTL, domain-whitelisted Public API Keys, Headless CMS reads, anti-spam Hosted Forms, Telegram/HMAC Webhooks, SMTP/DKIM email, and a 5-layer Pre-DB Anti-DDoS shield — paired with 4 official SDKs (TS/JS, PHP, Python, Java).",
      category: "flagship",
      language: "PHP 8 / MongoDB",
      langColor: "#4f46e5",
      branch: "main",
      hasDedicatedDocs: true,
      customGuideUrl: "https://hotrogiaiphapso.info",
      hasReleases: false,
      badge: "Live Cloud · OpenAPI 3.1 · 4 SDKs",
      tags: ["api", "rest-api", "baas", "php", "mongodb", "jwt", "headless-cms", "analytics", "webhooks", "telegram", "anti-ddos", "smtp", "dkim", "openapi", "sdk"]
    },
    {
      repo: "vieneu-studio",
      title: "VieNeu Studio",
      tagline: "Self-hosted Vietnamese AI Voice Studio, Pro LoRA Audio Slicer & OpenAI TTS API.",
      description:
        "Modern FastAPI + React 19 voice studio powered by VieNeu-TTS v3 (48 kHz) with 7 workspaces: TTS Studio, Multi-Speaker Podcast, Audiobook MP3 + playlist.json exporter, SRT Video Dubbing, Voice Lab cloning, DAW-style Pro Fine-tune Audio Slicer with live sea-g2p checks, and built-in OpenAI /v1/audio/speech API over Docker CPU/ONNX or CUDA GPU.",
      category: "flagship",
      language: "Python / React",
      langColor: "#4f46e5",
      branch: "main",
      hasDedicatedDocs: true,
      hasReleases: true,
      badge: "v1.0.0 · Docker CPU/GPU · OpenAI API",
      tags: ["tts", "vietnamese-tts", "vieneu-tts", "voice-cloning", "audio-slicer", "lora", "finetune", "openai-api", "audiobook", "video-dubbing", "fastapi", "react", "docker", "onnx", "cuda", "self-hosted"]
    },
    {
      repo: "android-camera-mcp",
      title: "Android Camera MCP",
      tagline: "Turn any Android phone into a LAN-first remote camera for AI agents via MCP.",
      description:
        "Pairs a Kotlin / CameraX foreground service agent (with offline ML Kit OCR, barcode scanning, and phone-side ROI crop) with a decoupled Python asyncio TCP gateway daemon and 15 MCP tools for Antigravity, Claude, Cursor, and Kiro with zero cloud dependency.",
      category: "flagship",
      language: "Kotlin / Python",
      langColor: "#7f52ff",
      branch: "main",
      hasDedicatedDocs: true,
      hasReleases: true,
      badge: "MCP · CameraX · v0.5.0",
      tags: ["mcp", "mcp-server", "android", "camera", "camerax", "mlkit", "ocr", "kotlin", "python", "ai-agents", "antigravity", "claude", "cursor", "kiro", "lan", "apk"]
    },
    {
      repo: "where-is-my-pdf",
      title: "Where Is My PDF",
      tagline: "Instant, 100% offline full-text PDF search engine for Windows.",
      description:
        "Indexes thousands of local PDFs page-by-page into SQLite FTS5 for sub-10ms BM25 search with diacritic-insensitive matching, exact page snippets, yellow highlight previews, scanned PDF detection, and a single portable .exe.",
      category: "flagship",
      language: "C# / .NET 8",
      langColor: "#512bd4",
      branch: "main",
      hasDedicatedDocs: true,
      hasReleases: true,
      badge: "Windows .exe · v1.0.1",
      tags: ["pdf", "search", "sqlite", "fts5", "windows", "offline", "dotnet", "desktop"]
    },
    {
      repo: "auto-payment",
      title: "Auto Payment",
      tagline: "Self-hosted, zero-fee automated bank transfer checkout in Nuxt 4.",
      description:
        "Generates offline EMVCo/NAPAS 247 bank transfer QR codes locally, receives bank credit alerts from auto-payment-android via webhook, and confirms orders in real time over Server-Sent Events (SSE).",
      category: "flagship",
      language: "TypeScript / Nuxt 4",
      langColor: "#00dc82",
      branch: "main",
      hasDedicatedDocs: true,
      hasReleases: true,
      badge: "Nuxt 4 · SSE · Zero Fee",
      tags: ["payment", "bank", "qr", "emvco", "napas", "nuxt", "vue", "sse", "webhook", "vietnam"]
    },
    {
      repo: "immich-life-timeline",
      title: "Immich Life Timeline",
      tagline: "Turn an Immich photo library into a face-anchored life-journey video.",
      description:
        "Reuses Immich's facial recognition, adds 3D head pose and YOLOv8 body pose indexing plus video clip extraction, and renders chaptered storytelling timelapses on modest CPU-only hardware.",
      category: "flagship",
      language: "Python / Docker",
      langColor: "#3776ab",
      branch: "main",
      hasDedicatedDocs: true,
      hasReleases: true,
      badge: "CPU-Only · Docker · Immich",
      tags: ["immich", "timelapse", "video", "face", "python", "docker", "ffmpeg", "self-hosted"]
    },
    {
      repo: "photosync",
      title: "PhotoSync",
      tagline: "Offline-first P2P LAN & hotspot photo library sync engine in Rust.",
      description:
        "Direct peer-to-peer photo and video sync with mutual TLS 1.3, 6-digit HMAC-bound pairing, two-tier quick_hash + SHA-256 deduplication, 4 MB resumable chunks, and native Android MediaStore JNI integration.",
      category: "flagship",
      language: "Rust / Kotlin",
      langColor: "#dea584",
      branch: "main",
      hasDedicatedDocs: true,
      hasReleases: false,
      badge: "Rust · mTLS 1.3 · Android JNI",
      tags: ["rust", "p2p", "sync", "photos", "tls", "android", "jni", "lan", "offline"]
    },
    {
      repo: "canon-selphy-cp720",
      title: "Canon SELPHY CP720",
      tagline: "Exact 300 DPI batch photo resizer & print-prep studio for CP720.",
      description:
        "Resizes photos with Lanczos + UnsharpMask, adds overscan-safe & Polaroid borders, preserves legacy EXIF IFD1 thumbnails via piexif, stamps retro film dates, and ships as a GUI, CLI, and portable Windows .exe.",
      category: "flagship",
      language: "Python",
      langColor: "#3572a5",
      branch: "main",
      hasDedicatedDocs: true,
      hasReleases: true,
      badge: "GUI + CLI · 300 DPI",
      tags: ["canon", "selphy", "cp720", "print", "photo", "exif", "python", "windows"]
    },
    {
      repo: "android-cleaner",
      title: "Android Folder Cleaner",
      tagline: "Rootless SAF cleaner for Android/data & MD5-verified SD card mover.",
      description:
        "Accesses restricted Android/data media folders (e.g. Kabe View / KBVISION) without root via Storage Access Framework, previews files in a live thumbnail grid, and safely streams camera media to SD cards with MD5 checks.",
      category: "flagship",
      language: "Kotlin / Android",
      langColor: "#7f52ff",
      branch: "main",
      hasDedicatedDocs: true,
      hasReleases: true,
      badge: "Rootless SAF · APK CI",
      tags: ["android", "kotlin", "saf", "cleaner", "sdcard", "md5", "kbvision", "kabe-view"]
    },

    // === Mobile, Media & Web (5) ===
    {
      repo: "auto-payment-android",
      title: "Auto Payment Android",
      tagline: "Android notification listener companion for Auto Payment.",
      description:
        "Material 3 Jetpack Compose companion app that reads incoming bank credit notifications on-device, persists them to SQLite, and posts webhooks to auto-payment with automatic retry sync.",
      category: "desktop-media",
      language: "Kotlin",
      langColor: "#7f52ff",
      branch: "main",
      hasDedicatedDocs: true,
      hasReleases: true,
      badge: "Material 3 · v1.1.0 · APK",
      tags: ["android", "kotlin", "payment", "notification", "webhook", "auto-payment", "compose"]
    },
    {
      repo: "my-cam-control",
      title: "My Cam Control",
      tagline: "RTSP IP camera control, EZVIZ LAN discovery & FFmpeg timelapse worker.",
      description:
        "Python automation worker with concurrent LAN RTSP discovery, MySQL action queue, multi-strategy frame capture & sharpness validation, and H.264/H.265 FFmpeg timelapse encoding.",
      category: "desktop-media",
      language: "Python",
      langColor: "#3572a5",
      branch: "master",
      hasDedicatedDocs: true,
      hasReleases: false,
      badge: "RTSP · FFmpeg · MySQL",
      tags: ["rtsp", "ezviz", "camera", "ffmpeg", "timelapse", "python", "iot", "mysql"]
    },
    {
      repo: "AI_Model",
      title: "AI Model Studio",
      tagline: "Lightweight web app for AI character profiles & scene prompt galleries.",
      description:
        "Organize consistent AI character sheets, scene definitions, reusable image-generation prompts, and per-scene visual galleries in a zero-dependency web interface.",
      category: "desktop-media",
      language: "JavaScript",
      langColor: "#f1e05a",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["ai", "prompts", "gallery", "characters", "javascript", "web"]
    },
    {
      repo: "zalo-icons",
      title: "Zalo Icons Gallery",
      tagline: "1,616 Zalo sticker & animated icon PNG sprite sheets + gallery.",
      description:
        "Structured archive of 1,616 Zalo sticker and animated icon sprite sheets with JSON metadata, an interactive HTML/CSS sprite preview gallery, and a PHP index generator.",
      category: "desktop-media",
      language: "HTML / JS",
      langColor: "#e34c26",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["zalo", "icons", "stickers", "sprites", "gallery", "html"]
    },
    {
      repo: "docs",
      title: "Web Novel Markdown Archive",
      tagline: "Offline-ready Markdown archive of Vietnamese web novels.",
      description:
        "Structured collection of Vietnamese web novels in clean Markdown with per-book tables of contents and chapter-by-chapter navigation links for distraction-free offline reading.",
      category: "desktop-media",
      language: "Markdown",
      langColor: "#083fa1",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["markdown", "novels", "reading", "archive", "offline"]
    },

    // === Backend, Networking & Automation ===
    {
      repo: "dynamic-api-sdk",
      title: "Dynamic API SDK (TS / JS)",
      tagline: "Official zero-dependency TypeScript/JavaScript SDK for Dynamic API Platform (Browser, Node 18+, CDN).",
      description:
        "Ships ESM, CJS, full TypeScript declarations, and a <14 KB minified Browser CDN bundle with sendBeacon tracking, buffered EventQueue, SPA auto-pageviews, Headless CMS read, fluent CRUD collections, and automatic retries.",
      category: "backend-net",
      language: "TypeScript",
      langColor: "#3178c6",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: true,
      badge: "v1.0.0 · npm / CDN · 0 deps",
      tags: ["sdk", "typescript", "javascript", "dynamic-api", "rest-api", "analytics", "headless-cms", "browser", "nodejs", "zero-dependencies"]
    },
    {
      repo: "dynamic-api-php",
      title: "Dynamic API PHP SDK",
      tagline: "Official zero-dependency PHP 8.1+ SDK for Dynamic API Platform (Laravel, WordPress, Symfony).",
      description:
        "PSR-4 Composer library built on native ext-curl & ext-json with fluent collection CRUD, auto-chunked batch ingest, Headless CMS reads, multi-project workspaces, and typed DynamicApiException.",
      category: "backend-net",
      language: "PHP",
      langColor: "#4f5d95",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: true,
      badge: "v1.0.0 · Composer · 0 deps",
      tags: ["sdk", "php", "composer", "laravel", "wordpress", "dynamic-api", "rest-api", "zero-dependencies"]
    },
    {
      repo: "dynamic-api-python",
      title: "Dynamic API Python SDK",
      tagline: "Official zero-dependency Python 3.9+ SDK for Dynamic API Platform (FastAPI, Django, Flask).",
      description:
        "PEP 561 typed Python client built on standard-library urllib with fluent collections, auto-chunked batch ingest, Headless CMS reads, exponential-backoff retries, and GitHub Release wheels.",
      category: "backend-net",
      language: "Python",
      langColor: "#3572a5",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: true,
      badge: "v1.0.0 · pip / wheel · 0 deps",
      tags: ["sdk", "python", "pypi", "fastapi", "django", "dynamic-api", "rest-api", "zero-dependencies"]
    },
    {
      repo: "dynamic-api-java",
      title: "Dynamic API Java SDK",
      tagline: "Official Java 11+ SDK for Dynamic API Platform (Spring Boot, Maven, Gradle, JitPack).",
      description:
        "Builder-based JVM client powered by JDK 11 HttpClient and Gson with fluent QueryOptions & CollectionClient, batch chunking, automatic retries, and Maven/JitPack JAR releases.",
      category: "backend-net",
      language: "Java",
      langColor: "#b07219",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: true,
      badge: "v1.0.0 · Maven / JitPack",
      tags: ["sdk", "java", "spring-boot", "maven", "gradle", "jitpack", "dynamic-api", "rest-api"]
    },
    {
      repo: "document-to-markdown",
      title: "Document to Markdown",
      tagline: "Local zero-config PDF, image & Excel to AI/RAG-ready Markdown CLI.",
      description:
        "Converts PDFs, scanned images, and Excel (.xlsx) spreadsheets into clean Markdown locally using PyMuPDF, PaddleOCR, PP-StructureV3, and Tesseract — designed for LLM and RAG pipelines.",
      category: "backend-net",
      language: "Python",
      langColor: "#3572a5",
      branch: "main",
      hasDedicatedDocs: true,
      hasReleases: true,
      badge: "PaddleOCR · CLI + API",
      tags: ["ocr", "pdf", "markdown", "rag", "llm", "paddleocr", "excel", "python"]
    },
    {
      repo: "reactphp",
      title: "ReactPHP Device Bridge",
      tagline: "Async event-driven TCP socket & HTTP bridge server in ReactPHP.",
      description:
        "Event-driven PHP server bridging persistent TCP IoT/device connections with an HTTP control API for real-time message forwarding (also published as hotroso/reactphp-device-bridge).",
      category: "backend-net",
      language: "PHP",
      langColor: "#4f5d95",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["php", "reactphp", "tcp", "socket", "http", "iot", "bridge"]
    },
    {
      repo: "tcp-socket-server-using-php",
      title: "PHP TCP Socket Gateway",
      tagline: "Asynchronous TCP/IP socket server & HTTP device gateway.",
      description:
        "PHP + ReactPHP gateway for real-time IoT device registration, bi-directional socket messaging, connection state tracking, and HTTP monitoring.",
      category: "backend-net",
      language: "PHP",
      langColor: "#4f5d95",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["php", "tcp", "socket", "gateway", "reactphp", "iot"]
    },
    {
      repo: "auto-download-from-flickr",
      title: "Auto Download from Flickr",
      tagline: "Selenium tool to crawl Flickr photostreams for max-resolution URLs.",
      description:
        "Java Selenium automation crawler that traverses Flickr photostreams, extracts original maximum-resolution image URLs, and supports proxy filtering and cookie persistence.",
      category: "backend-net",
      language: "Java",
      langColor: "#b07219",
      branch: "master",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["java", "selenium", "flickr", "crawler", "automation"]
    },
    {
      repo: "brute-force-attack",
      title: "Concurrent URL Enumerator",
      tagline: "Spring Boot concurrent HTTP HEAD image URL enumeration service.",
      description:
        "Java Spring Boot service demonstrating concurrent HTTP HEAD probing of predictable URL patterns with HikariCP, MySQL, Spring Data JPA, and REST management endpoints.",
      category: "backend-net",
      language: "Java",
      langColor: "#b07219",
      branch: "master",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["java", "spring-boot", "http", "concurrency", "mysql", "jpa"]
    },
    {
      repo: "chrome-extension-basic",
      title: "Chrome Extension MV3 Starter",
      tagline: "Minimal Manifest V3 Chrome Extension template with popup & service worker.",
      description:
        "Clean Manifest V3 starter template demonstrating content script JS/CSS injection, background service worker setup, popup UI, and DevTools integration.",
      category: "backend-net",
      language: "JavaScript",
      langColor: "#f1e05a",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["chrome", "extension", "mv3", "manifest-v3", "javascript", "template"]
    },

    // === Java, Spring Boot & DevOps (7) ===
    {
      repo: "spring-boot-unit-test",
      title: "Spring Boot Unit Test",
      tagline: "REST API unit & MockMvc testing demo with Gradle and JUnit.",
      description:
        "Reference Java Spring Boot project illustrating controller slice tests, AutoConfigureMockMvc, service mocking, and clean Gradle test workflows.",
      category: "java-devops",
      language: "Java",
      langColor: "#b07219",
      branch: "master",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["java", "spring-boot", "junit", "mockmvc", "testing", "gradle"]
    },
    {
      repo: "springboot-flickr",
      title: "Spring Boot Flickr OAuth",
      tagline: "Flickr API integration with Flickr4Java and OAuth 1.0a via ScribeJava.",
      description:
        "Java Spring Boot demo showing interactive OAuth 1.0a token negotiation with ScribeJava, Flickr4Java client configuration, and sample REST API endpoints.",
      category: "java-devops",
      language: "Java",
      langColor: "#b07219",
      branch: "master",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["java", "spring-boot", "flickr", "oauth", "rest"]
    },
    {
      repo: "spring-multi-datasource-embedded-database",
      title: "Spring Multi-Datasource",
      tagline: "Multi-datasource JPA with embedded Derby, H2, HSQLDB, and SQLite.",
      description:
        "Spring Boot reference architecture configuring multiple simultaneous DataSources, EntityManagers, and TransactionManagers using Spring Data JPA, Hibernate, and HikariCP.",
      category: "java-devops",
      language: "Java",
      langColor: "#b07219",
      branch: "master",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["java", "spring-boot", "jpa", "hibernate", "h2", "sqlite", "datasource"]
    },
    {
      repo: "foo-groovy-solr",
      title: "Spring Boot Groovy + Solr",
      tagline: "Spring Boot & Groovy starter with embedded Apache Solr 8.",
      description:
        "Starter project combining Spring Boot, Groovy, Spring Data Solr repositories, and an embedded Apache Solr 8 instance with REST search endpoints.",
      category: "java-devops",
      language: "Groovy",
      langColor: "#4298b8",
      branch: "master",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["groovy", "spring-boot", "solr", "search", "java"]
    },
    {
      repo: "foo-support-sql",
      title: "Liquibase SQL Migrations",
      tagline: "Lightweight Gradle + Liquibase project for MySQL schema migrations.",
      description:
        "Structured Gradle and Liquibase setup for managing versioned MySQL database changelogs, multi-environment deployments, and repeatable rollbacks.",
      category: "java-devops",
      language: "SQL / Gradle",
      langColor: "#e38c00",
      branch: "master",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["sql", "mysql", "liquibase", "gradle", "migrations", "devops"]
    },
    {
      repo: "simple-libraries",
      title: "Simple Libraries Fat JAR",
      tagline: "Gradle fat JAR bundling Apache Commons, Jackson, Jsoup, PDFBox & Selenium.",
      description:
        "Utility Gradle build that packages commonly used Java libraries into a single self-contained fat JAR for quick scripting and offline environments.",
      category: "java-devops",
      language: "Java",
      langColor: "#b07219",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["java", "gradle", "fat-jar", "pdfbox", "jsoup", "jackson", "selenium"]
    },
    {
      repo: "docker-compose",
      title: "Docker Compose Templates",
      tagline: "Ready-to-use Docker Compose stacks for local development.",
      description:
        "Curated local development Compose templates including PostgreSQL 14 and pgAdmin 4 pre-configured with persistent volumes and isolated bridge networking.",
      category: "java-devops",
      language: "Docker",
      langColor: "#384d54",
      branch: "main",
      hasDedicatedDocs: false,
      hasReleases: false,
      tags: ["docker", "docker-compose", "postgres", "pgadmin", "devops"]
    }
  ];

  const ecosystem = {
    apps: [
      {
        name: "Dynamic API Cloud",
        url: "https://hotrogiaiphapso.info/",
        description: "Free managed Dynamic REST API, Headless CMS, Public Analytics, Hosted Forms & Anti-DDoS Cloud Platform.",
        badge: "API Cloud"
      },
      {
        name: "MD Helper",
        url: "https://mdhelper.github.io/",
        description: "Browser-based Markdown editor with Pro WYSIWYG mode, nested folders, Mermaid diagrams, and offline export.",
        badge: "Web App"
      },
      {
        name: "Hotroso DevTools",
        url: "https://hotroso.github.io/",
        description: "Client-side developer utilities — JSON, JWT, Base64, regex, encoders, and converters running 100% in your browser.",
        badge: "DevTools"
      },
      {
        name: "Âm Lịch Việt Nam",
        url: "https://amlichvietnam.github.io/",
        description: "Vietnamese lunar-solar calendar, auspicious dates, and solar terms lookup.",
        badge: "Web App"
      },
      {
        name: "Hỗ Trợ Bản Đồ",
        url: "https://hotrobando.github.io/",
        description: "Interactive Vietnamese administrative boundary & map lookup toolkit.",
        badge: "Maps"
      },
      {
        name: "Yêu Lịch Sử",
        url: "https://yeulichsu.github.io/",
        description: "Interactive Vietnamese historical timelines and reference portal.",
        badge: "Education"
      },
      {
        name: "Coplay Game",
        url: "https://coplay-game.github.io/",
        description: "Instant browser mini-games built for casual solo and multiplayer play.",
        badge: "Games"
      },
      {
        name: "Truyện Đọc",
        url: "https://truyendoc.github.io/",
        description: "Clean, distraction-free Vietnamese web novel reading experience.",
        badge: "Reader"
      }
    ],
    packages: [
      {
        name: "@sinhsac/dynamic-api-sdk",
        url: "https://github.com/sinhsac/dynamic-api-sdk",
        description: "Zero-dependency TypeScript/JavaScript SDK for Dynamic API Platform (ESM, CJS, Browser CDN & GitHub Packages).",
        badge: "TS/JS · npm / CDN"
      },
      {
        name: "sinhsac/dynamic-api-php",
        url: "https://github.com/sinhsac/dynamic-api-php",
        description: "Zero-dependency PHP 8.1+ Composer SDK for Dynamic API Platform (Laravel, WordPress, Symfony).",
        badge: "PHP · Composer"
      },
      {
        name: "sinhsac/dynamic-api-python",
        url: "https://github.com/sinhsac/dynamic-api-python",
        description: "Zero-dependency Python 3.9+ typed SDK & wheel for Dynamic API Platform (FastAPI, Django, automation).",
        badge: "Python · pip / whl"
      },
      {
        name: "sinhsac/dynamic-api-java",
        url: "https://github.com/sinhsac/dynamic-api-java",
        description: "Java 11+ SDK for Dynamic API Platform via JitPack, Maven & GitHub Packages (Spring Boot ready).",
        badge: "Java · Maven / JAR"
      },
      {
        name: "hotroso/photovault",
        url: "https://pkg.go.dev/github.com/hotroso/photovault",
        repoUrl: "https://github.com/hotroso/photovault",
        description: "Go library & CLI for encrypted, deduplicated photo archiving and integrity verification.",
        badge: "Go · pkg.go.dev"
      },
      {
        name: "hotroso/reactphp-device-bridge",
        url: "https://github.com/hotroso/reactphp-device-bridge",
        description: "PSR-4 Composer library bridging persistent TCP IoT devices and HTTP APIs on ReactPHP.",
        badge: "PHP · Composer"
      },
      {
        name: "hotroso/captcha-onnx",
        url: "https://github.com/hotroso/captcha-onnx",
        description: "Lightweight ONNX-based CAPTCHA recognition package published on PyPI.",
        badge: "Python · PyPI"
      },
      {
        name: "hotroso/document-to-markdown",
        url: "https://github.com/hotroso/document-to-markdown",
        description: "Packaged Python CLI & library converting PDFs, images, and spreadsheets into AI-ready Markdown.",
        badge: "Python · OCR"
      }
    ]
  };

  function getHubBase() {
    const custom = document.documentElement.getAttribute("data-hub-base");
    if (custom !== null) return custom.replace(/\/$/, "");
    if (window.location.hostname === "sinhsac.github.io") {
      return HUB_ORIGIN;
    }
    // Local dev heuristic: when served from root (hub), keep relative links working
    const page = document.body ? document.body.getAttribute("data-page") : "";
    if ((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") && (page === "hub" || page === "viewer")) {
      return "";
    }
    return HUB_ORIGIN;
  }

  function getGuideUrl(project) {
    if (project.customGuideUrl) {
      return project.customGuideUrl;
    }
    const base = getHubBase();
    if (project.hasDedicatedDocs) {
      // Dedicated per-repo GitHub Pages site at https://sinhsac.github.io/<repo>/
      return (base || HUB_ORIGIN) + "/" + project.repo + "/";
    }
    return (base ? base + "/" : "") + "guide.html?repo=" + encodeURIComponent(project.repo);
  }

  function getHubHomeUrl() {
    const base = getHubBase();
    return base ? base + "/" : "./index.html";
  }

  function getRepoUrl(repoName) {
    return "https://github.com/" + OWNER + "/" + repoName;
  }

  function getReleasesUrl(repoName) {
    return "https://github.com/" + OWNER + "/" + repoName + "/releases";
  }

  function findProject(repoName) {
    if (!repoName) return null;
    const lower = repoName.toLowerCase();
    return projects.find((p) => p.repo.toLowerCase() === lower) || null;
  }

  window.SINHSAC_CATALOG = {
    owner: OWNER,
    hubOrigin: HUB_ORIGIN,
    categories,
    projects,
    ecosystem,
    getHubBase,
    getHubHomeUrl,
    getGuideUrl,
    getRepoUrl,
    getReleasesUrl,
    findProject
  };
})();
