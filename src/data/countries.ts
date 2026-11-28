import { CountryProfile } from "@/types";

export const COUNTRIES_DATA: CountryProfile[] = [
  {
    id: "saudi-arabia",
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    arabicName: "المملكة العربية السعودية",
    flagCode: "SA",
    capital: "Riyadh",
    heroTagline: "Pioneering Sovereign Compute and Trillion-Dollar 4IR Infrastructure",
    overview: "Under Vision 2030, the Kingdom of Saudi Arabia is executing the Middle East's most ambitious sovereign compute buildout. Guided by the Saudi Data and Artificial Intelligence Authority (SDAIA) and backed by the Public Investment Fund (PIF), Saudi Arabia is rapidly establishing itself as a planetary crossroads for high-performance computing, semiconductor manufacturing, and localized Arabic frontier models.",
    coordinates: { x: 58, y: 56 },
    nationalStrategy: {
      title: "National Strategy for Data & AI (NSDAI)",
      yearLaunched: "2020 (Updated 2024)",
      leadAgency: "Saudi Data and Artificial Intelligence Authority (SDAIA)",
      primaryGoals: [
        "Position Saudi Arabia among the top 15 nations globally in AI and data by 2030.",
        "Attract $20B+ in foreign direct investment in data and AI technologies.",
        "Train and upskill over 20,000 data and AI specialists through the SDAIA Academy.",
        "Localize 100% of sovereign government data processing within domestic high-security clouds.",
      ],
    },
    keyInitiatives: [
      {
        title: "SDAIA ALLaM Foundation Model",
        organization: "SDAIA",
        description: "National Arabic foundation model pre-trained on expansive cultural, historical, and scientific Arabic corpora for public sector deployment.",
      },
      {
        title: "$40 Billion AI Investment Vehicle",
        organization: "Public Investment Fund (PIF)",
        description: "Dedicated sovereign capital pool funding global semiconductor chip fabrication, hyperscale data centers, and AI hardware.",
      },
      {
        title: "Alat Industrial Electronics & AI",
        organization: "PIF & Alat",
        description: "A $100B global technology manufacturing conglomerate producing smart devices, industrial robotics, and semiconductor equipment in Riyadh.",
      },
      {
        title: "NEOM Cognitive Technology Architecture",
        organization: "NEOM & Tonomous",
        description: "World-first 100% cognitive urban infrastructure integrating predictive AI across The Line, Oxagon port, and Trojena.",
      },
    ],
    topInstitutions: [
      {
        name: "King Abdullah University of Science and Technology (KAUST)",
        type: "Academic",
        focus: "Applied AI, deep learning theory, visual computing, and supercomputing (Shaheen III).",
      },
      {
        name: "Saudi Data and Artificial Intelligence Authority (SDAIA)",
        type: "Government Hub",
        focus: "National data policy, AI ethics, sovereign LLMs, and regulatory sandboxes.",
      },
      {
        name: "King Fahd University of Petroleum and Minerals (KFUPM)",
        type: "Academic",
        focus: "Industrial AI, subsurface geosciences, robotics, and energy systems optimization.",
      },
      {
        name: "The Garage Tech Incubator",
        type: "Accelerator",
        focus: "Early-stage AI startups, deep tech incubation, and venture scaling in Riyadh.",
      },
    ],
    featuredSectors: ["Energy & Oil", "Government & Public Services", "Smart Cities", "Manufacturing"],
    stats: [
      { label: "Sovereign AI Commitment", value: "$40B+", subtext: "Earmarked through PIF & state funds" },
      { label: "National AI Global Rank", value: "#14", subtext: "Government Strategy sub-pillar (Tortoise Global AI Index)" },
      { label: "Active AI Startups", value: "320+", subtext: "Registered across Riyadh & Eastern Province" },
      { label: "Data Center Capacity", value: "1.4 GW", subtext: "Target operational capacity by 2030" },
    ],
  },
  {
    id: "united-arab-emirates",
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    arabicName: "الإمارات العربية المتحدة",
    flagCode: "AE",
    capital: "Abu Dhabi",
    heroTagline: "The World’s Pioneer in Ministerial AI Governance and Open Weights",
    overview: "The United Arab Emirates was the first nation globally to appoint a dedicated Minister of State for Artificial Intelligence in 2017. Today, through Abu Dhabi's Technology Innovation Institute (TII), G42, and Dubai’s Hub71 ecosystem, the UAE is an international powerhouse in open-source foundation models (Falcon), advanced biotechnology AI, and hyperscale clean-energy computing corridors.",
    coordinates: { x: 74, y: 58 },
    nationalStrategy: {
      title: "UAE National Strategy for Artificial Intelligence 2031",
      yearLaunched: "2017 (Expanded 2021)",
      leadAgency: "Artificial Intelligence and Advanced Technology Council (AIATC)",
      primaryGoals: [
        "Achieve complete AI integration across vital priority sectors: transport, healthcare, space, and renewable energy.",
        "Establish the UAE as an open-source AI contributor of planetary renown through Falcon and ATRC projects.",
        "Host and power over 1 Gigawatt of ultra-high-efficiency data center infrastructure.",
        "Position Dubai and Abu Dhabi as premier international destinations for frontier AI researchers.",
      ],
    },
    keyInitiatives: [
      {
        title: "Falcon Foundation Model Family",
        organization: "Technology Innovation Institute (TII)",
        description: "Permissively licensed open-weights large language and multimodal models with over 45M international downloads.",
      },
      {
        title: "G42 Stargate Gigawatt Compute Corridor",
        organization: "G42 & International Partners",
        description: "Zero-carbon high-density computing clusters powered by Barakah nuclear power and solar arrays.",
      },
      {
        title: "Dubai Universal Blueprint for AI (DUB.AI)",
        organization: "Dubai Future Foundation",
        description: "Strategic plan to accelerate AI adoption across Dubai's economic sectors, adding AED 100B to the local economy.",
      },
      {
        title: "MGX Technology Investment Vehicle",
        organization: "Mubadala & G42",
        description: "Multi-billion dollar fund targeting artificial intelligence infrastructure, semiconductors, and core algorithms globally.",
      },
    ],
    topInstitutions: [
      {
        name: "Mohamed bin Zayed University of Artificial Intelligence (MBZUAI)",
        type: "Academic",
        focus: "Graduate-level research in machine learning, computer vision, and natural language processing.",
      },
      {
        name: "Technology Innovation Institute (TII)",
        type: "Research Lab",
        focus: "Applied quantum computing, cryptographic AI, and open-source foundation model engineering.",
      },
      {
        name: "Dubai Future Foundation & AREA 2071",
        type: "Accelerator",
        focus: "Civic regulatory sandboxes, government prototyping, and global AI venture scaling.",
      },
      {
        name: "Hub71 Abu Dhabi",
        type: "Accelerator",
        focus: "Global tech startup ecosystem offering funding, incentives, and commercial market access.",
      },
    ],
    featuredSectors: ["Technology", "Healthcare AI", "Financial Technology", "Transportation"],
    stats: [
      { label: "Global Open-Source Downloads", value: "45M+", subtext: "Falcon foundation model series" },
      { label: "Clean Compute Target", value: "1.0 GW", subtext: "Nuclear & solar-backed compute capacity" },
      { label: "AI Startups in Ecosystem", value: "450+", subtext: "Active across Abu Dhabi & Dubai" },
      { label: "First Dedicated AI Minister", value: "2017", subtext: "World-first ministerial appointment" },
    ],
  },
  {
    id: "qatar",
    slug: "qatar",
    name: "Qatar",
    arabicName: "دولة قطر",
    flagCode: "QA",
    capital: "Doha",
    heroTagline: "Leading in Sovereign Arabic NLP, Heritage AI, and Public Administration",
    overview: "Qatar's artificial intelligence ecosystem is anchored in world-class research institutes at Hamad Bin Khalifa University and Qatar Foundation. Through the Qatar National AI Strategy and the Qatar Computing Research Institute (QCRI), the state focuses on sovereign institutional AI, linguistic preservation through Fanar LLM, smart sports technology, and precision healthcare.",
    coordinates: { x: 67, y: 55 },
    nationalStrategy: {
      title: "Qatar National Artificial Intelligence Strategy",
      yearLaunched: "2019 (Refreshed 2024)",
      leadAgency: "Ministry of Communications and Information Technology (MCIT)",
      primaryGoals: [
        "Deploy AI across all government services to establish seamless digital public interactions.",
        "Cultivate indigenous research capabilities in Arabic NLP, dialectal analysis, and cybersecurity.",
        "Protect national data sovereignty through domestic secure cloud enclaves and legal frameworks.",
        "Establish Doha as an international research center for ethical and culturally grounded AI.",
      ],
    },
    keyInitiatives: [
      {
        title: "Fanar Sovereign Arabic LLM",
        organization: "QCRI & HBKU",
        description: "Culturally aligned Arabic foundation model powering public administration and legal document synthesis.",
      },
      {
        title: "Tasmu Smart Qatar Program",
        organization: "MCIT Qatar",
        description: "National initiative integrating IoT, AI, and big data across transportation, healthcare, and logistics.",
      },
      {
        title: "Qatar Precision Health Institute (QPHI)",
        organization: "Qatar Foundation",
        description: "Leverages deep learning algorithms on the Qatar Genome Project to pioneer Arab-specific precision medicine.",
      },
    ],
    topInstitutions: [
      {
        name: "Qatar Computing Research Institute (QCRI)",
        type: "Research Lab",
        focus: "Arabic natural language processing, data analytics, social computing, and cyber safety.",
      },
      {
        name: "Hamad Bin Khalifa University (HBKU)",
        type: "Academic",
        focus: "Interdisciplinary artificial intelligence, computer engineering, and genomic informatics.",
      },
      {
        name: "Qatar Science & Technology Park (QSTP)",
        type: "Accelerator",
        focus: "Deep tech venture funding, commercialization incubation, and IP development.",
      },
    ],
    featuredSectors: ["Government & Public Services", "Healthcare AI", "Smart Cities"],
    stats: [
      { label: "Sovereign Model", value: "Fanar", subtext: "Culturally aligned Arabic LLM" },
      { label: "Public Services Digitalized", value: "92%", subtext: "Government citizen workflows" },
      { label: "Research Citations", value: "18,000+", subtext: "QCRI international scientific publications" },
      { label: "National Cloud Coverage", value: "100%", subtext: "In-country sovereign cloud zones" },
    ],
  },
  {
    id: "bahrain",
    slug: "bahrain",
    name: "Bahrain",
    arabicName: "مملكة البحرين",
    flagCode: "BH",
    capital: "Manama",
    heroTagline: "The GCC’s Agile Sandbox for Autonomous Fintech and Regulatory Innovation",
    overview: "Bahrain has distinguished itself as the region’s agile regulatory sandbox, creating optimal conditions for financial technology, algorithmic trading, and cloud-first enterprise software. With the Central Bank of Bahrain's pioneering sandboxes and AWS's Middle East infrastructure presence in Manama, Bahrain is a crucial testing ground for autonomous financial agents.",
    coordinates: { x: 65, y: 52 },
    nationalStrategy: {
      title: "Bahrain Economic Vision 2030 (Digital Transformation Pillar)",
      yearLaunched: "2019 (Accelerated 2023)",
      leadAgency: "Information & eGovernment Authority (iGA) & CBB",
      primaryGoals: [
        "Pioneer algorithmic financial regulations and Sharia-compliant fintech innovation across the GCC.",
        "Foster cloud-first government architectures across all 40+ public entities.",
        "Facilitate seamless cross-border regulatory passporting for regional AI ventures.",
      ],
    },
    keyInitiatives: [
      {
        title: "CBB Autonomous Financial Agents Sandbox",
        organization: "Central Bank of Bahrain & Bahrain FinTech Bay",
        description: "Specialized regulatory sandbox for algorithmic credit underwriting, robo-advisors, and agentic banking.",
      },
      {
        title: "Cloud-First Sovereign Policy",
        organization: "Information & eGovernment Authority",
        description: "Mandate migrating 85%+ of civil service digital workloads to sovereign cloud environments.",
      },
    ],
    topInstitutions: [
      {
        name: "Bahrain FinTech Bay",
        type: "Accelerator",
        focus: "Fintech incubation, regulatory sandboxes, and autonomous financial agent testing.",
      },
      {
        name: "University of Bahrain (College of IT)",
        type: "Academic",
        focus: "Cloud computing, cybersecurity, and applied machine learning curricula.",
      },
    ],
    featuredSectors: ["Financial Technology", "Government & Public Services"],
    stats: [
      { label: "Fintech Sandboxes Tested", value: "140+", subtext: "Startups licensed under CBB framework" },
      { label: "Cloud-First Migration", value: "85%", subtext: "Civil service workloads in cloud" },
      { label: "Regional Fintech Rank", value: "#1", subtext: "Regulatory agility in GCC" },
    ],
  },
  {
    id: "kuwait",
    slug: "kuwait",
    name: "Kuwait",
    arabicName: "دولة الكويت",
    flagCode: "KW",
    capital: "Kuwait City",
    heroTagline: "Deploying Sovereign Capital into Enterprise Transformation and Cloud Hubs",
    overview: "Kuwait is deploying substantial sovereign capital through the Kuwait Investment Authority (KIA) to modernize its domestic banking sector, upstream energy logistics, and civic public services. Partnerships with global cloud leaders are establishing local enterprise data availability zones to meet stringent privacy and data sovereignty requirements.",
    coordinates: { x: 57, y: 44 },
    nationalStrategy: {
      title: "New Kuwait Vision 2035 (Smart Government & Digital Pillar)",
      yearLaunched: "2020",
      leadAgency: "Central Agency for Information Technology (CAIT)",
      primaryGoals: [
        "Transform Kuwait City into a regional financial and commercial hub driven by digital automation.",
        "Modernize upstream and downstream oil operations through IoT and cognitive maintenance.",
        "Upskill national youth workforce in applied data science and algorithmic software.",
      ],
    },
    keyInitiatives: [
      {
        title: "National Digital Cloud Zones",
        organization: "CAIT & Global Hyperscalers",
        description: "Establishing localized tier-3 enterprise data centers in Kuwait to ensure statutory data residency.",
      },
      {
        title: "Kuwait Petroleum Corporation (KPC) AI Initiative",
        organization: "KPC & Subsidiaries",
        description: "Deploying predictive reservoir modeling and automated refining safety across domestic installations.",
      },
    ],
    topInstitutions: [
      {
        name: "Kuwait University (Computing Sciences)",
        type: "Academic",
        focus: "Data analytics, artificial intelligence ethics, and telecommunications engineering.",
      },
      {
        name: "Kuwait Foundation for the Advancement of Sciences (KFAS)",
        type: "Research Lab",
        focus: "Scientific grants for applied AI research and sustainable technology.",
      },
    ],
    featuredSectors: ["Financial Technology", "Energy & Oil", "Government & Public Services"],
    stats: [
      { label: "Sovereign Enterprise Allocation", value: "$2.5B", subtext: "Deployed by KIA into tech funds" },
      { label: "Government Cloud Transition", value: "65%", subtext: "Underway across Kuwaiti ministries" },
      { label: "Banking AI Adoption", value: "88%", subtext: "Of commercial banks deploying predictive risk" },
    ],
  },
  {
    id: "oman",
    slug: "oman",
    name: "Oman",
    arabicName: "سلطنة عُمان",
    flagCode: "OM",
    capital: "Muscat",
    heroTagline: "Bridging the Indian Ocean with Green Compute and Maritime AI Logistics",
    overview: "The Sultanate of Oman leverages its strategic coastal geography at the mouth of the Persian Gulf and Indian Ocean to pioneer green-powered subsea computing nodes, automated transshipment hubs (Salalah, Duqm), and smart energy grids as part of Oman Vision 2040.",
    coordinates: { x: 79, y: 69 },
    nationalStrategy: {
      title: "National Executive Program for AI & Advanced Technologies",
      yearLaunched: "2021 (Expanded 2024)",
      leadAgency: "Ministry of Transport, Communications and Information Technology (MTCIT)",
      primaryGoals: [
        "Embed AI across key economic sectors: logistics, fisheries, energy, and smart ports.",
        "Promote green hydrogen and clean renewable energy as the baseload for low-emission computing centers.",
        "Empower Omani developers through national AI bootcamps and research chairs.",
      ],
    },
    keyInitiatives: [
      {
        title: "Port of Salalah Autonomous Orchestration",
        organization: "MTCIT & Port of Salalah",
        description: "Predictive maritime tracking and automated container yard routing along Indian Ocean shipping routes.",
      },
      {
        title: "Green Compute Infrastructure Program",
        organization: "Oman Vision 2040 Implementation Follow-up Unit",
        description: "Pairing coastal wind and solar installations in Duqm with high-density AI data center facilities.",
      },
    ],
    topInstitutions: [
      {
        name: "Sultan Qaboos University (SQU)",
        type: "Academic",
        focus: "Autonomous maritime systems, computer engineering, and ecological environmental modeling.",
      },
      {
        name: "Oman Technology Fund (OTF)",
        type: "Accelerator",
        focus: "Seed funding for early-stage logistics and technology startups across the Sultanate.",
      },
    ],
    featuredSectors: ["Transportation", "Energy & Oil", "Smart Cities"],
    stats: [
      { label: "Subsea Cable Landings", value: "16+", subtext: "Connecting Oman directly to 3 continents" },
      { label: "Smart Port Efficiency Gain", value: "+32%", subtext: "Reported turnaround improvement at Salalah" },
      { label: "Omani AI Talent Certified", value: "3,500+", subtext: "Through MTCIT national academies" },
    ],
  },
  {
    id: "egypt",
    slug: "egypt",
    name: "Egypt",
    arabicName: "جمهورية مصر العربية",
    flagCode: "EG",
    capital: "Cairo",
    heroTagline: "The Demographic Engine and Software Engineering Hub of North Africa",
    overview: "With a population exceeding 110 million and a rich heritage of scientific engineering, Egypt serves as North Africa's preeminent software powerhouse. Supported by the National Council for AI and the Applied Innovation Center (AIC), Egypt is scaling clinical diagnostic AI, agrarian predictive irrigation along the Nile, and localized Arabic voice technologies.",
    coordinates: { x: 34, y: 53 },
    nationalStrategy: {
      title: "Egypt National Strategy for Artificial Intelligence",
      yearLaunched: "2019 (Phase II Launched 2024)",
      leadAgency: "National Council for Artificial Intelligence & MCIT",
      primaryGoals: [
        "Incorporate AI into public healthcare, agriculture, and judicial administration.",
        "Position Egypt as a premier regional talent and export hub for multilingual AI engineering.",
        "Foster local IP creation and protect cultural Arabic digital assets.",
      ],
    },
    keyInitiatives: [
      {
        title: "Applied Innovation Center (AIC) Healthcare Diagnostics",
        organization: "MCIT Egypt",
        description: "Computer-vision diagnostic triage software deployed across 40+ public university hospitals.",
      },
      {
        title: "Egypt National Council for AI Agritech Monitoring",
        organization: "Ministry of Agriculture & NCAI",
        description: "Satellite imagery deep learning analyzing crop water consumption and yield optimization across the Delta.",
      },
      {
        title: "Creativa Innovation Hubs Network",
        organization: "Information Technology Industry Development Agency (ITIDA)",
        description: "Nationwide network across 26 governorates nurturing tech startups and developer talent.",
      },
    ],
    topInstitutions: [
      {
        name: "Cairo University (Faculty of AI & Computers)",
        type: "Academic",
        focus: "Computer vision, Arabic NLP, medical diagnostics, and algorithmic mathematics.",
      },
      {
        name: "Applied Innovation Center (AIC)",
        type: "Research Lab",
        focus: "Applied AI solutions for healthcare, digital economy, and agricultural productivity.",
      },
      {
        name: "Information Technology Institute (ITI)",
        type: "Academic",
        focus: "Professional post-graduate intensive tracks in AI, deep learning, and cloud architecture.",
      },
    ],
    featuredSectors: ["Healthcare AI", "Education", "Government & Public Services"],
    stats: [
      { label: "Software Engineering Graduates", value: "50,000+", subtext: "Annually from Egyptian universities" },
      { label: "Hospital AI Triage Clinics", value: "40+", subtext: "Actively deploying AIC diagnostic models" },
      { label: "Creativa Tech Hubs", value: "26", subtext: "Across all major governorates" },
    ],
  },
  {
    id: "jordan",
    slug: "jordan",
    name: "Jordan",
    arabicName: "المملكة الأردنية الهاشمية",
    flagCode: "JO",
    capital: "Amman",
    heroTagline: "The Levant’s Intellectual Foundry and Cross-Border Tech Engine",
    overview: "Jordan stands out as the Levant’s intellectual incubator, possessing an extraordinarily dense concentration of software developers, machine learning researchers, and tech entrepreneurs. Startups headquartered in Amman frequently operate as the primary R&D engine powering high-growth scale-ups across Saudi Arabia and the UAE.",
    coordinates: { x: 42, y: 47 },
    nationalStrategy: {
      title: "Jordan AI & Advanced Technologies Policy 2027",
      yearLaunched: "2022 (Updated 2025)",
      leadAgency: "Ministry of Digital Economy and Entrepreneurship (MoDEE)",
      primaryGoals: [
        "Integrate AI curricula into all Jordanian secondary schools and university degrees.",
        "Facilitate seamless cross-border technology export agreements with GCC markets.",
        "Foster entrepreneurial incubation in legaltech, Arabic transcription, and health analytics.",
      ],
    },
    keyInitiatives: [
      {
        title: "Amman-Riyadh Tech Bridge",
        organization: "MoDEE & Saudi MOCIT",
        description: "Cross-border regulatory fast-track allowing Jordanian tech ventures to deploy solutions in Saudi Arabia.",
      },
      {
        title: "Jordanian National AI Talent Sandbox",
        organization: "Princess Sumaya University for Technology (PSUT)",
        description: "Incubator connecting top student ML engineering projects directly with venture capital backers.",
      },
    ],
    topInstitutions: [
      {
        name: "Princess Sumaya University for Technology (PSUT)",
        type: "Academic",
        focus: "Data science, artificial intelligence, cybersecurity, and algorithmic engineering.",
      },
      {
        name: "Oasis500 Incubator",
        type: "Accelerator",
        focus: "Early-stage venture capital fund and tech accelerator founded in Amman.",
      },
      {
        name: "University of Jordan (King Abdullah II School of IT)",
        type: "Academic",
        focus: "Natural language processing, educational AI, and intelligent software systems.",
      },
    ],
    featuredSectors: ["Education", "Financial Technology", "Healthcare AI"],
    stats: [
      { label: "STEM Talent Concentration", value: "#1 in Levant", subtext: "Percentage of graduates in engineering & IT" },
      { label: "Cross-Border VC Deals", value: "+62%", subtext: "Surge in GCC-funded Jordanian startups" },
      { label: "Tech Startups in Amman", value: "240+", subtext: "Focused on Arabic AI & digital tools" },
    ],
  },
];
