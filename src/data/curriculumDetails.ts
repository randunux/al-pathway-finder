export interface YearRoadmapItem {
  year: string;
  focus: string;
}

export interface DegreeCurriculum {
  coreSubjects: string[];
  yearRoadmap: YearRoadmapItem[];
  studyMix: string[];
  bestFitFor: string[];
  thinkTwiceIf: string[];
}

const CURRICULA: Record<string, DegreeCurriculum> = {
  medicine: {
    coreSubjects: [
      'Human Anatomy & Dissection',
      'Physiology & Biochemistry',
      'Pathology & Microbiology',
      'Pharmacology',
      'Internal Medicine & Surgery',
      'Pediatrics, Obs & Gyn',
      'Community & Forensic Medicine',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Pre-clinical sciences: Anatomy, Physiology, Biochemistry & lab practicals.' },
      { year: 'Yr 3–4', focus: 'Para-clinical (Pathology, Pharmacology) + start of hospital ward rotations.' },
      { year: 'Yr 5', focus: 'Professorial clinical appointments (Medicine, Surgery, Pediatrics, Obs/Gyn) & Final MBBS.' },
      { year: 'Yr 6', focus: 'Mandatory 1-year state hospital internship before full SLMC registration.' },
    ],
    studyMix: ['Heavy Memorization', 'Hospital Ward Rounds', 'Clinical Exams (OSCE)', 'Long Study Hours'],
    bestFitFor: [
      'Genuinely drawn to patient care and human biology.',
      'Ready for sustained, disciplined studying over 5+ years.',
    ],
    thinkTwiceIf: [
      'You want to start earning quickly after 3–4 years.',
      'You dislike high-pressure hospital environments or night shifts.',
    ],
  },
  dental: {
    coreSubjects: [
      'Oral Anatomy & Histology',
      'Dental Materials Science',
      'Restorative Dentistry',
      'Oral & Maxillofacial Surgery',
      'Orthodontics & Periodontology',
      'Prosthodontics & Oral Pathology',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Basic medical sciences, oral anatomy, and pre-clinical phantom-head lab work.' },
      { year: 'Yr 3–4', focus: 'Supervised patient treatments in fillings, extractions, dentures & oral medicine.' },
      { year: 'Yr 5', focus: 'Advanced clinical cases, oral surgery rotations & Final BDS clinical exams.' },
    ],
    studyMix: ['Precision Hands-On Clinics', 'Medical Theory', 'Patient Procedures', 'Lab Craft'],
    bestFitFor: [
      'You have steady hands, patience, and attention to fine detail.',
      'You like combining healthcare with practical procedures.',
    ],
    thinkTwiceIf: [
      'You prefer broad systemic medicine over focused oral/surgical work.',
      'You are uncomfortable performing delicate physical procedures on awake patients.',
    ],
  },
  veterinary: {
    coreSubjects: [
      'Veterinary Anatomy & Physiology',
      'Animal Nutrition & Genetics',
      'Veterinary Pharmacology',
      'Livestock & Poultry Medicine',
      'Small Animal Surgery',
      'Wildlife & Zoonotic Diseases',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Animal anatomy, physiology, biochemistry, and livestock farm management.' },
      { year: 'Yr 3', focus: 'Pathology, parasitology, microbiology, and veterinary pharmacology.' },
      { year: 'Yr 4', focus: 'Clinical rotations at Peradeniya Teaching Hospital, dairy farms & wildlife units.' },
    ],
    studyMix: ['Clinical & Surgical Labs', 'Farm Fieldwork', 'Animal Handling', 'Medical Science'],
    bestFitFor: [
      'Passionate about animal health, wildlife, or livestock science.',
      'Comfortable with both urban pet clinics and outdoor farm fieldwork.',
    ],
    thinkTwiceIf: [
      'You expect only cute companion-animal work (livestock and farm modules are mandatory).',
    ],
  },
  engineering: {
    coreSubjects: [
      'Engineering Mathematics',
      'Mechanics & Thermodynamics',
      'Electrical & Electronic Circuits',
      'Computer Programming',
      'Materials & Fluid Mechanics',
      'Engineering Design & CAD',
      'Specialization Core (Yr 2–4)',
    ],
    yearRoadmap: [
      { year: 'Yr 1', focus: 'Common engineering core (Maths, Mechanics, Circuits, Coding) — GPA decides your Year-2 field.' },
      { year: 'Yr 2', focus: 'Enter chosen field (CSE, Civil, Electrical, Mechanical, etc.) & core lab modules.' },
      { year: 'Yr 3', focus: 'Advanced design projects + mandatory 6-month Industrial Training (NAITA/Corporate).' },
      { year: 'Yr 4', focus: 'Final-year engineering design/research capstone & management electives.' },
    ],
    studyMix: ['Heavy Maths & Physics', 'Labs & Workshops', 'Design Projects', '6-Month Internship'],
    bestFitFor: [
      'You enjoy solving structured technical problems using maths and physics.',
      'You want an internationally recognized IESL / Washington Accord degree.',
    ],
    thinkTwiceIf: [
      'You only want one specific field (like CSE) and would be unhappy if your Year-1 GPA places you in another engineering branch.',
    ],
  },
  software_engineering: {
    coreSubjects: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Systems (SQL / NoSQL)',
      'Web & Mobile Engineering',
      'Software Architecture & Testing',
      'Cloud Computing & DevOps',
      'Agile Project Management',
    ],
    yearRoadmap: [
      { year: 'Yr 1', focus: 'Programming fundamentals, discrete maths, web basics & version control (Git).' },
      { year: 'Yr 2', focus: 'Data structures, databases, full-stack systems & team software projects.' },
      { year: 'Yr 3', focus: 'Software architecture, cloud/DevOps + 6-month industry software internship.' },
      { year: 'Yr 4', focus: 'Final-year research/software product capstone & advanced electives (AI/Security).' },
    ],
    studyMix: ['Heavy Coding Labs', 'Team Sprints', 'Self-Learning Tech', '6-Month Internship'],
    bestFitFor: [
      'You enjoy building apps, debugging logic, and learning new tools independently.',
      'You want direct entry into software careers without Year-1 engineering GPA competition.',
    ],
    thinkTwiceIf: [
      'You dislike sitting at a computer for long hours troubleshooting code.',
      'You expect lectures alone to teach every modern framework.',
    ],
  },
  computer_science: {
    coreSubjects: [
      'Algorithms & Complexity',
      'Operating Systems & Networks',
      'Artificial Intelligence & ML',
      'Database Management Systems',
      'Cybersecurity & Cryptography',
      'Compiler Design & Theory',
      'Discrete Mathematics & Linear Algebra',
    ],
    yearRoadmap: [
      { year: 'Yr 1', focus: 'Core programming, discrete maths, computer architecture & web fundamentals.' },
      { year: 'Yr 2', focus: 'Algorithms, operating systems, databases, networks & group software projects.' },
      { year: 'Yr 3', focus: 'AI/ML, security, software engineering & industry internship.' },
      { year: 'Yr 4', focus: 'Honours research thesis & specialized computing electives.' },
    ],
    studyMix: ['Coding & Algorithms', 'Maths Theory', 'System Design', 'Industry Internship'],
    bestFitFor: [
      'You like both deep logical/mathematical thinking and building complex software.',
      'You aim for top software engineering, AI, cybersecurity, or overseas postgraduate paths.',
    ],
    thinkTwiceIf: [
      'You prefer purely business-facing roles over technical algorithms and system internals.',
    ],
  },
  information_technology: {
    coreSubjects: [
      'Web & Mobile Development',
      'Computer Networks & Security',
      'Database & Cloud Systems',
      'Software Engineering & QA',
      'UI/UX & Multimedia Design',
      'IT Project Management',
    ],
    yearRoadmap: [
      { year: 'Yr 1', focus: 'Programming basics, hardware/networking, web design & communication skills.' },
      { year: 'Yr 2', focus: 'Databases, enterprise web/mobile apps, UI/UX & team software builds.' },
      { year: 'Yr 3', focus: 'Cloud/networking, QA engineering + mandatory 6-month IT industry internship.' },
      { year: 'Yr 4', focus: 'Capstone IT solution project & emerging tech electives.' },
    ],
    studyMix: ['Applied Coding Labs', 'Group App Builds', 'UI/UX & Networking', '6-Month Internship'],
    bestFitFor: [
      'You want a practical, job-ready tech degree with less abstract mathematical proof than pure CS.',
      'You enjoy building real-world web, mobile, or cloud products.',
    ],
    thinkTwiceIf: [
      'You aren’t willing to build personal projects and practice coding outside class.',
    ],
  },
  information_systems: {
    coreSubjects: [
      'Business Analysis & Requirements',
      'Enterprise Systems (ERP)',
      'Software Development & Databases',
      'Data Analytics & BI',
      'IT Governance & Project Management',
      'Digital Marketing & E-Business',
    ],
    yearRoadmap: [
      { year: 'Yr 1', focus: 'Business fundamentals, accounting basics, intro programming & web tech.' },
      { year: 'Yr 2', focus: 'Systems analysis, databases, business process modeling & project management.' },
      { year: 'Yr 3', focus: 'Enterprise systems, analytics + mandatory corporate/tech internship.' },
      { year: 'Yr 4', focus: 'IT strategy, digital transformation & final-year research project.' },
    ],
    studyMix: ['Business Case Studies', 'Tech & SQL Labs', 'Presentations', 'Industry Internship'],
    bestFitFor: [
      'You enjoy bridging tech teams and business clients (Business Analyst / Product Manager track).',
      'You want tech-sector pay with strong communication and management components.',
    ],
    thinkTwiceIf: [
      'You want hardcore low-level systems engineering or hardware electronics.',
    ],
  },
  data_science_ai: {
    coreSubjects: [
      'Probability & Mathematical Statistics',
      'Python, R & SQL for Data',
      'Machine Learning & Deep Learning',
      'Big Data Engineering',
      'Data Visualization & Storytelling',
      'Linear Algebra & Optimization',
    ],
    yearRoadmap: [
      { year: 'Yr 1', focus: 'Calculus, linear algebra, programming fundamentals & introductory statistics.' },
      { year: 'Yr 2', focus: 'Statistical modeling, databases, data wrangling & exploratory analytics.' },
      { year: 'Yr 3', focus: 'Machine learning, deep learning, big data tools & industry internship.' },
      { year: 'Yr 4', focus: 'Applied AI/Data Science research thesis & production ML deployment.' },
    ],
    studyMix: ['Statistics & Maths', 'Python/Data Labs', 'Model Building', 'Research Projects'],
    bestFitFor: [
      'You genuinely enjoy both mathematics/statistics and coding.',
      'You like extracting patterns and predictions from messy real-world datasets.',
    ],
    thinkTwiceIf: [
      'You struggle with probability, calculus, and statistical theory.',
    ],
  },
  physical_science: {
    coreSubjects: [
      'Pure & Applied Mathematics',
      'Classical & Modern Physics',
      'Organic, Inorganic & Physical Chemistry',
      'Probability & Statistics',
      'Computer Science (Subject Combo)',
      'Laboratory Instrumentation',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Choose 3 core science subjects (e.g., Maths + CS + Stats, or Maths + Physics + Chem).' },
      { year: 'Yr 3', focus: 'Complete General BSc degree OR get selected (by GPA) into a 4-year Honours stream.' },
      { year: 'Yr 4', focus: '(Honours only) Specialized advanced coursework + independent scientific research thesis.' },
    ],
    studyMix: ['Maths Problem Sets', 'Science Labs', 'Theory Exams', 'GPA-Based Honours Entry'],
    bestFitFor: [
      'You want flexibility to combine Maths with Computer Science, Statistics, Physics, or Chemistry.',
      'You plan to target Data Science, Software, Actuarial, or funded overseas MSc/PhD paths.',
    ],
    thinkTwiceIf: [
      'You want a guaranteed 4-year specialized degree from Day 1 without competing for Honours in Year 2.',
    ],
  },
  biological_science: {
    coreSubjects: [
      'Cell & Molecular Biology',
      'Genetics & Microbiology',
      'Biochemistry & Organic Chemistry',
      'Plant & Animal Physiology',
      'Ecology & Conservation Biology',
      'Biostatistics & Lab Methods',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Broad biological & chemical sciences with weekly laboratory practicals and field trips.' },
      { year: 'Yr 3', focus: 'Complete 3-year General BSc OR qualify by GPA into a 4-year Honours specialization.' },
      { year: 'Yr 4', focus: '(Honours only) Focused lab research thesis in Microbiology, Biotech, Zoology, or Chemistry.' },
    ],
    studyMix: ['Wet-Lab Practicals', 'Scientific Writing', 'Fieldwork', 'Research Focus'],
    bestFitFor: [
      'You love biology, genetics, lab research, or environmental science.',
      'You are open to pursuing an MSc/PhD (often funded abroad) or QA/pharma lab roles.',
    ],
    thinkTwiceIf: [
      'You expect direct clinical hospital patient care (consider Nursing, Pharmacy, or Allied Health instead).',
    ],
  },
  agriculture: {
    coreSubjects: [
      'Crop Science & Agronomy',
      'Soil Science & Plant Nutrition',
      'Agricultural Economics & Agribusiness',
      'Plant Pathology & Entomology',
      'Agricultural Engineering & Irrigation',
      'Animal Production & Food Basics',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Core agricultural sciences, soil/crop labs, and hands-on university farm plots.' },
      { year: 'Yr 3', focus: 'Choose a specialization (Agribusiness, Crop Science, Food, Soil, etc.).' },
      { year: 'Yr 4', focus: '6-month industry/plantation training + final-year agricultural research project.' },
    ],
    studyMix: ['Outdoor Farm Practicals', 'Lab Analysis', 'Agribusiness Modules', 'Industry Training'],
    bestFitFor: [
      'You enjoy applied biology, food systems, sustainability, and agribusiness management.',
      'You don’t mind a mix of lab work, outdoor fieldwork, and corporate management.',
    ],
    thinkTwiceIf: [
      'You strictly want an indoor urban office job with zero fieldwork.',
    ],
  },
  food_science: {
    coreSubjects: [
      'Food Chemistry & Analysis',
      'Food Microbiology & Safety',
      'Food Processing & Engineering',
      'Human Nutrition',
      'Quality Assurance (HACCP / ISO)',
      'New Product Development (R&D)',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Chemistry, microbiology, nutrition fundamentals, and food analysis labs.' },
      { year: 'Yr 3', focus: 'Food processing tech, packaging, sensory evaluation & quality standards.' },
      { year: 'Yr 4', focus: 'Factory QA/R&D industrial internship + new food product research project.' },
    ],
    studyMix: ['Chemistry & Micro Labs', 'Factory Visits', 'Product R&D', 'Mandatory Internship'],
    bestFitFor: [
      'You like chemistry/biology and want strong private-sector corporate demand in Sri Lanka.',
      'You are interested in FMCG brands, food quality, and nutrition.',
    ],
    thinkTwiceIf: [
      'You dislike laboratory testing, strict hygiene protocols, or manufacturing environments.',
    ],
  },
  nursing: {
    coreSubjects: [
      'Anatomy & Human Physiology',
      'Fundamentals of Nursing Care',
      'Medical-Surgical Nursing',
      'Maternal, Child & Pediatric Care',
      'Pharmacology & Pathophysiology',
      'Mental Health & Community Nursing',
    ],
    yearRoadmap: [
      { year: 'Yr 1', focus: 'Medical foundations, nursing skills lab & initial supervised ward exposure.' },
      { year: 'Yr 2–3', focus: 'Intensive hospital clinical rotations across surgical, medical, ICU & maternity wards.' },
      { year: 'Yr 4', focus: 'Ward management, nursing research thesis & clinical leadership practicum.' },
    ],
    studyMix: ['Hospital Clinical Shifts', 'Hands-On Patient Care', 'Medical Theory', 'Teamwork'],
    bestFitFor: [
      'Compassionate, resilient, and practical—wanting a respected healthcare career with global mobility.',
      'Looking for strong job security both in Sri Lanka and overseas (UK/Aus/Europe).',
    ],
    thinkTwiceIf: [
      'You are uncomfortable with shift work, standing for long hours, or direct physical patient care.',
    ],
  },
  pharmacy: {
    coreSubjects: [
      'Pharmaceutics & Drug Formulation',
      'Pharmacology & Toxicology',
      'Medicinal & Pharmaceutical Chemistry',
      'Clinical Pharmacy & Therapeutics',
      'Pharmacognosy (Natural Drugs)',
      'Pharmacy Law & Regulatory Affairs',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Chemistry, human physiology, pharmaceutics & drug formulation labs.' },
      { year: 'Yr 3', focus: 'Pharmacology, medicinal chemistry, clinical therapeutics & quality control.' },
      { year: 'Yr 4', focus: 'Hospital/community/industrial pharmacy training + pharmaceutical research project.' },
    ],
    studyMix: ['Chemistry & Drug Labs', 'Clinical Case Studies', 'Regulatory Rules', 'Hospital Training'],
    bestFitFor: [
      'You enjoy chemistry and medicine and want multiple career paths (hospital, pharma corporate, or own pharmacy).',
    ],
    thinkTwiceIf: [
      'You strongly dislike organic/medicinal chemistry and memorizing drug mechanisms.',
    ],
  },
  allied_health: {
    coreSubjects: [
      'Human Anatomy & Physiology',
      'Clinical Pathology & Diagnostics',
      'Specialized Clinical Instrumentation',
      'Patient Assessment & Safety',
      'Healthcare Ethics & Research',
      'Hospital Clinical Practicum',
    ],
    yearRoadmap: [
      { year: 'Yr 1', focus: 'Core human anatomy, physiology, biochemistry & healthcare foundations.' },
      { year: 'Yr 2–3', focus: 'Core specialty training (Lab/Physio/Radiography/Therapy) + supervised hospital sessions.' },
      { year: 'Yr 4', focus: 'Full clinical placements in teaching hospitals + applied healthcare research thesis.' },
    ],
    studyMix: ['Clinical Equipment / Labs', 'Hospital Rotations', 'Patient Care', 'Applied Science'],
    bestFitFor: [
      'You want a high-demand clinical healthcare profession with a 4-year timeline.',
      'You value practical diagnostic or rehabilitation work over general theory.',
    ],
    thinkTwiceIf: [
      'You are looking for a non-clinical corporate or business degree.',
    ],
  },
  architecture: {
    coreSubjects: [
      'Architectural Design Studio',
      'Building Construction & Structures',
      'Environmental Sustainability & Climate',
      'CAD, BIM (Revit) & 3D Modeling',
      'History & Theory of Architecture',
      'Professional Practice & Contract Law',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Design fundamentals, manual drafting, 3D modeling & small residential studio projects.' },
      { year: 'Yr 3', focus: 'Complex public buildings, structural systems & RIBA Part I milestone.' },
      { year: 'Yr 4', focus: 'Mandatory practical training at an architectural firm + urban/sustainability studios.' },
      { year: 'Yr 5', focus: 'Comprehensive architectural design thesis & portfolio exhibition (Part II).' },
    ],
    studyMix: ['Intensive Design Studios', 'Model Making & 3D', 'Design Critiques', 'Practical Training'],
    bestFitFor: [
      'Creative, visual thinkers who enjoy sketching, spatial design, and solving real-world building challenges.',
    ],
    thinkTwiceIf: [
      'You dislike all-night studio deadlines, subjective design critiques, or a 5-year degree commitment.',
    ],
  },
  quantity_surveying: {
    coreSubjects: [
      'Measurement & Cost Estimation (BOQ)',
      'Construction Technology & Materials',
      'Construction Law & Contracts (FIDIC)',
      'Procurement & Tendering',
      'Project Finance & Cost Control',
      'BIM & Commercial Management',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Building construction tech, measurement rules, economics & engineering basics.' },
      { year: 'Yr 3', focus: 'Construction law, tendering, cost planning + mandatory 6–8 month industry training.' },
      { year: 'Yr 4', focus: 'Commercial management, dispute resolution & final-year research dissertation.' },
    ],
    studyMix: ['Cost & Measurement Work', 'Contract Law', 'Construction Tech', 'Industry Training'],
    bestFitFor: [
      'Detail-oriented, analytical minds who like numbers, contracts, and high-earning overseas opportunities.',
    ],
    thinkTwiceIf: [
      'You dislike spreadsheets, detailed measurements, and contractual documentation.',
    ],
  },
  facilities_management: {
    coreSubjects: [
      'Building Services (HVAC, MEP, Fire)',
      'Corporate Real Estate & Asset Mgmt',
      'Energy & Sustainability Management',
      'Maintenance & Operations Planning',
      'Financial & Contract Management',
      'Health, Safety & Workplace Design',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Building technology, MEP systems, management fundamentals & accounting.' },
      { year: 'Yr 3', focus: 'Energy auditing, space/asset management + mandatory 6-month corporate FM internship.' },
      { year: 'Yr 4', focus: 'Strategic facilities planning, sustainability & capstone dissertation.' },
    ],
    studyMix: ['Building Tech + Business', 'Site Audits', 'Operations Case Studies', '6-Month Internship'],
    bestFitFor: [
      'You want a practical mix of engineering systems and corporate management with fast job placement.',
    ],
    thinkTwiceIf: [
      'You only want pure software coding or pure theoretical science.',
    ],
  },
  transport_logistics: {
    coreSubjects: [
      'Supply Chain & Inventory Mgmt',
      'Maritime, Port & Aviation Ops',
      'Transport Economics & Policy',
      'Operations Research & Optimization',
      'Freight Forwarding & Customs',
      'Data Analytics for Logistics',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Transport systems, quantitative maths/stats, economics & supply chain basics.' },
      { year: 'Yr 3', focus: 'Port/shipping/aviation management, logistics analytics + industry internship.' },
      { year: 'Yr 4', focus: 'Global supply chain strategy & industry-linked research project.' },
    ],
    studyMix: ['Operations Analytics', 'Industry Case Studies', 'Port/Logistics Visits', 'Mandatory Internship'],
    bestFitFor: [
      'You like business operations, global trade, shipping/aviation, and data-driven decision-making.',
    ],
    thinkTwiceIf: [
      'You want hands-on mechanical/civil design rather than systems and supply chain management.',
    ],
  },
  engineering_tech: {
    coreSubjects: [
      'Applied Mechanics & Materials',
      'Electrical, Electronics & PLC Automation',
      'CAD, CNC & Manufacturing Tech',
      'Industrial Maintenance & Safety',
      'Project & Operations Management',
      'Track Core (Mechanical / Civil / Electrical / Mechatronics)',
    ],
    yearRoadmap: [
      { year: 'Yr 1', focus: 'Applied engineering maths, workshop practice, CAD drawing & basic circuits.' },
      { year: 'Yr 2–3', focus: 'Hands-on labs in automation, manufacturing, or civil tech + design builds.' },
      { year: 'Yr 4', focus: 'Mandatory 6-month industrial training + practical engineering technology capstone.' },
    ],
    studyMix: ['Hands-On Workshops', 'Lab Prototyping', 'Applied Tech Theory', '6-Month Internship'],
    bestFitFor: [
      'You learn best by building, wiring, testing, and troubleshooting real machines and systems.',
    ],
    thinkTwiceIf: [
      'You prefer purely theoretical research or non-technical desk work.',
    ],
  },
  biosystems_tech: {
    coreSubjects: [
      'Bioprocess & Food Technology',
      'Controlled-Environment Agriculture',
      'Environmental & Waste-Tech Systems',
      'Post-Harvest & Cold-Chain Tech',
      'Microbiology & Applied Chemistry',
      'Agri-Tech Automation & Sensors',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Applied biology, chemistry, engineering tech basics & biosystems lab work.' },
      { year: 'Yr 3', focus: 'Food processing, smart agriculture, environmental tech & quality control.' },
      { year: 'Yr 4', focus: 'Mandatory 6-month industry placement + applied biosystems capstone project.' },
    ],
    studyMix: ['Applied Bio/Tech Labs', 'Field & Factory Visits', 'Quality Testing', '6-Month Internship'],
    bestFitFor: [
      'You enjoy practical biology combined with food manufacturing, agri-tech, or sustainability.',
    ],
    thinkTwiceIf: [
      'You want pure IT/software coding (consider BICT instead).',
    ],
  },
  management: {
    coreSubjects: [
      'Financial & Management Accounting',
      'Corporate Finance & Economics',
      'Marketing & Consumer Behavior',
      'Human Resource Management',
      'Business Law & Corporate Strategy',
      'Operations & Business Analytics',
    ],
    yearRoadmap: [
      { year: 'Yr 1', focus: 'Core business foundation across accounting, economics, marketing, HR & IT.' },
      { year: 'Yr 2', focus: 'Enter specialization (Accounting, Finance, Marketing, HR, or Operations).' },
      { year: 'Yr 3', focus: 'Advanced specialist modules, corporate case studies & professional exam prep.' },
      { year: 'Yr 4', focus: 'Mandatory corporate internship + business research dissertation.' },
    ],
    studyMix: ['Case Studies', 'Presentations & Reports', 'Finance/Excel Work', 'Corporate Internship'],
    bestFitFor: [
      'You enjoy business strategy, leadership, finance, marketing, or corporate teamwork.',
      'You plan to pair the degree with CA Sri Lanka, CIMA, ACCA, or CFA.',
    ],
    thinkTwiceIf: [
      'You hate group presentations, business writing, or competitive corporate networking.',
    ],
  },
  law: {
    coreSubjects: [
      'Constitutional & Administrative Law',
      'Criminal Law & Law of Evidence',
      'Contract, Tort & Commercial Law',
      'Property & Family Law',
      'International & Human Rights Law',
      'Legal Research & Moot Court',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Legal systems, constitutional, criminal, contract & Roman-Dutch law foundations.' },
      { year: 'Yr 3–4', focus: 'Commercial, company, evidence, international law, moot courts & legal dissertation.' },
      { year: 'Post-LL.B', focus: 'Sit Final Year exams + 6-month apprenticeship at Sri Lanka Law College to take oaths.' },
    ],
    studyMix: ['Heavy Reading & Case Law', 'Essay & Argument Writing', 'Moot Court Debates', 'Law College Postgrad'],
    bestFitFor: [
      'Strong readers, writers, and logical debaters who enjoy analyzing rules, justice, and corporate agreements.',
    ],
    thinkTwiceIf: [
      'You dislike heavy reading, memorizing case precedents, or taking additional Law College exams after graduation.',
    ],
  },
  fashion_design: {
    coreSubjects: [
      'Design Thinking & Visual Research',
      'Textiles & Fabric Science',
      'Pattern Making & Garment Tech',
      'CAD / Digital Fashion & 3D Clo',
      'Brand Strategy & Merchandising',
      'Portfolio & Collection Development',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Sketching, textile science, pattern drafting, sewing/prototyping & digital design tools.' },
      { year: 'Yr 3', focus: 'Apparel production, merchandising + mandatory internship at a leading apparel/design firm.' },
      { year: 'Yr 4', focus: 'Final graduation collection / product portfolio & runway/industry showcase.' },
    ],
    studyMix: ['Studio Making & Sewing', 'Portfolio Critiques', 'Digital Design Tools', 'Apparel Internship'],
    bestFitFor: [
      'Visual, hands-on creators who want to turn artistic taste into commercial products and brands.',
    ],
    thinkTwiceIf: [
      'You expect traditional textbook exams rather than continuous studio projects and critiques.',
    ],
  },
  arts: {
    coreSubjects: [
      'Economics / Development Studies',
      'English / Sinhala / Tamil Linguistics',
      'Psychology & Sociology',
      'Geography & GIS Mapping',
      'Political Science & Int. Relations',
      'Research Methods & Social Stats',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Pick 3 humanities/social science subjects and build writing, analysis & research skills.' },
      { year: 'Yr 3', focus: 'Complete 3-year General BA OR enter a 4-year Honours major based on GPA.' },
      { year: 'Yr 4', focus: '(Honours only) Deep seminar modules + independent social/economic research thesis.' },
    ],
    studyMix: ['Reading & Essays', 'Research Seminars', 'Field Surveys', 'Self-Directed Skill Building'],
    bestFitFor: [
      'Curious thinkers drawn to economics, policy, languages, psychology, media, or public administration (SLAS).',
    ],
    thinkTwiceIf: [
      'You aren’t willing to proactively build English, IT, or specialized skills alongside your BA for private-sector jobs.',
    ],
  },
  mass_media: {
    coreSubjects: [
      'Journalism & News Writing',
      'Audio, Video & Film Production',
      'Public Relations & Corporate Comms',
      'Advertising & Digital Media Strategy',
      'Media Law & Communication Ethics',
      'Scriptwriting & Storytelling',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Communication theory, journalism writing, photography, audio & video basics.' },
      { year: 'Yr 3', focus: 'PR campaigns, documentary/digital production & media agency/newsroom internship.' },
      { year: 'Yr 4', focus: 'Final-year media production capstone or communication research thesis.' },
    ],
    studyMix: ['Production Projects', 'Writing & Campaigns', 'Media Theory', 'Agency Internship'],
    bestFitFor: [
      'Storytellers, communicators, and creators who enjoy media, PR, branding, and content production.',
    ],
    thinkTwiceIf: [
      'You dislike tight creative deadlines, public speaking, or building a personal portfolio.',
    ],
  },
  sports_science: {
    coreSubjects: [
      'Exercise Physiology & Biomechanics',
      'Sports Nutrition & Conditioning',
      'Sports Psychology & Coaching',
      'Injury Prevention & Rehabilitation',
      'Sports Management & Event Ops',
      'Practical Athletics & Fitness Labs',
    ],
    yearRoadmap: [
      { year: 'Yr 1–2', focus: 'Human anatomy, exercise physiology, sports nutrition & practical athletic modules.' },
      { year: 'Yr 3', focus: 'Biomechanics, strength & conditioning, coaching pedagogy & sports psychology.' },
      { year: 'Yr 4', focus: 'Practicum with sports teams/academies + sports performance research thesis.' },
    ],
    studyMix: ['Physical Practicals', 'Physiology Labs', 'Coaching Practicum', 'Applied Science'],
    bestFitFor: [
      'Active, athletic students passionate about human performance, coaching, and fitness science.',
    ],
    thinkTwiceIf: [
      'You dislike physical outdoor training sessions or biology/physiology coursework.',
    ],
  },
};

export function getDegreeCurriculum(
  courseCode: string,
  courseName: string,
  category: string,
  durationYears = 4
): DegreeCurriculum {
  const c = courseName.toUpperCase();

  if (courseCode === '001') return CURRICULA.medicine;
  if (courseCode === '002') return CURRICULA.dental;
  if (courseCode === '003') return CURRICULA.veterinary;
  if (courseCode === '004') return CURRICULA.agriculture;
  if (courseCode === '005') return CURRICULA.food_science;
  if (courseCode === '006') return CURRICULA.biological_science;
  if (courseCode === '008' || courseCode === '009' || courseCode === '010') {
    return CURRICULA.engineering;
  }
  if (courseCode === '012') return CURRICULA.computer_science;
  if (courseCode === '013') return CURRICULA.physical_science;
  if (courseCode === '016' || courseCode === '017') return CURRICULA.management;
  if (courseCode === '019') return CURRICULA.arts;
  if (courseCode === '023' || courseCode === '033') return CURRICULA.architecture;
  if (courseCode === '024') return CURRICULA.quantity_surveying;
  if (courseCode === '025') return CURRICULA.law;
  if (courseCode === '026') return CURRICULA.information_technology;
  if (courseCode === '030' || courseCode === '094') return CURRICULA.transport_logistics;
  if (courseCode === '034') return CURRICULA.facilities_management;
  if (courseCode === '037') return CURRICULA.nursing;
  if (courseCode === '051') return CURRICULA.pharmacy;
  if (['052', '053', '054', '055', '059', '114'].includes(courseCode)) {
    return CURRICULA.allied_health;
  }
  if (courseCode === '102') return CURRICULA.engineering_tech;
  if (courseCode === '103') return CURRICULA.biosystems_tech;

  if (c.includes('SOFTWARE ENGINEERING')) return CURRICULA.software_engineering;
  if (c.includes('DATA SCIENCE') || c.includes('ARTIFICIAL INTELLIGENCE')) {
    return CURRICULA.data_science_ai;
  }
  if (
    c.includes('INFORMATION SYSTEMS') ||
    c.includes('MANAGEMENT AND INFORMATION') ||
    c.includes('INDUSTRIAL INFORMATION TECHNOLOGY')
  ) {
    return CURRICULA.information_systems;
  }
  if (c.includes('COMPUTER SCIENCE')) return CURRICULA.computer_science;
  if (c.includes('INFORMATION TECHNOLOGY') || c.includes('ICT')) {
    return CURRICULA.information_technology;
  }
  if (c.includes('ENGINEERING TECHNOLOGY')) return CURRICULA.engineering_tech;
  if (c.includes('BIOSYSTEMS TECHNOLOGY')) return CURRICULA.biosystems_tech;
  if (c.includes('ENGINEERING') && !c.includes('FINANCIAL')) return CURRICULA.engineering;
  if (c.includes('PHYSICAL SCIENCE') || c.includes('STATISTICS') || c.includes('FINANCIAL MATHEMATICS')) {
    return CURRICULA.physical_science;
  }
  if (c.includes('FOOD')) return CURRICULA.food_science;
  if (c.includes('AGRICULTUR') || c.includes('ANIMAL') || c.includes('FISHERIES')) {
    return CURRICULA.agriculture;
  }
  if (c.includes('BIOLOGICAL') || c.includes('MOLECULAR') || c.includes('MICROBIOLOGY')) {
    return CURRICULA.biological_science;
  }
  if (c.includes('NURSING')) return CURRICULA.nursing;
  if (c.includes('PHARMACY')) return CURRICULA.pharmacy;
  if (
    c.includes('PHYSIOTHERAPY') ||
    c.includes('RADIOGRAPHY') ||
    c.includes('MEDICAL LABORATORY') ||
    c.includes('OPTOMETRY') ||
    c.includes('SPEECH') ||
    c.includes('OCCUPATIONAL THERAPY') ||
    c.includes('AYURVEDA') ||
    c.includes('UNANI') ||
    c.includes('SIDDHA')
  ) {
    return CURRICULA.allied_health;
  }
  if (c.includes('ARCHITECTURE')) return CURRICULA.architecture;
  if (c.includes('QUANTITY SURVEYING')) return CURRICULA.quantity_surveying;
  if (c.includes('FACILITIES MANAGEMENT')) return CURRICULA.facilities_management;
  if (c.includes('TRANSPORT') || c.includes('LOGISTICS')) return CURRICULA.transport_logistics;
  if (
    c.includes('MANAGEMENT') ||
    c.includes('COMMERCE') ||
    c.includes('ACCOUNTING') ||
    c.includes('FINANCE') ||
    c.includes('TOURISM') ||
    c.includes('HOSPITALITY') ||
    c.includes('BUSINESS')
  ) {
    return CURRICULA.management;
  }
  if (c.includes('LAW')) return CURRICULA.law;
  if (c.includes('FASHION') || c.includes('DESIGN')) return CURRICULA.fashion_design;
  if (c.includes('SPORTS') || c.includes('PHYSICAL EDUCATION')) return CURRICULA.sports_science;
  if (c.includes('MEDIA') || c.includes('COMMUNICATION') || c.includes('FILM')) {
    return CURRICULA.mass_media;
  }
  if (c.includes('ARTS') || c.includes('TRANSLATION') || c.includes('MUSIC') || c.includes('DANCE')) {
    return CURRICULA.arts;
  }

  // Smart fallback tailored to course duration & category
  const roadmap: YearRoadmapItem[] =
    durationYears === 3
      ? [
          { year: 'Yr 1', focus: `Core foundations and introductory concepts in ${courseName}.` },
          { year: 'Yr 2', focus: 'Intermediate specialized modules, labs/tutorials & elective tracks.' },
          { year: 'Yr 3', focus: 'Applied coursework, capstone project, or Honours upgrade pathway.' },
        ]
      : [
          { year: 'Yr 1', focus: `Foundational principles and core skills in ${courseName}.` },
          { year: 'Yr 2', focus: 'Core discipline modules, practical labs & analytical methods.' },
          { year: 'Yr 3', focus: 'Advanced electives, applied case studies & industry exposure.' },
          { year: 'Yr 4', focus: 'Final-year research dissertation / capstone & career readiness.' },
        ];

  return {
    coreSubjects: [
      `${courseName} Fundamentals`,
      'Applied Research Methodology',
      'Quantitative & Analytical Skills',
      'Industry Case Studies',
      'Communication & Professional Ethics',
      'Final-Year Capstone / Thesis',
    ],
    yearRoadmap: roadmap,
    studyMix: ['Lectures & Tutorials', 'Applied Assignments', 'Group Projects', 'Research Thesis'],
    bestFitFor: [
      `Students genuinely interested in building a career in ${category}.`,
      'Self-motivated learners willing to pair university study with practical internships.',
    ],
    thinkTwiceIf: [
      'You haven’t checked the exact subject syllabus in the UGC Handbook for your target university.',
    ],
  };
}
