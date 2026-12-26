export type CareerSector =
  | 'Private Sector'
  | 'Government'
  | 'Tech & Remote'
  | 'Migration-Friendly'
  | 'Research & Academia'
  | 'Self-Employment';

export type DemandLevel = 'High' | 'Steady' | 'Niche';

export type InternshipType =
  | 'Mandatory'
  | 'Clinical / Practicum'
  | 'Optional / Varies'
  | 'None';

export type EntryType = 'Direct Entry' | 'Broad Entry (Year-2 Spec)';

export interface PathwayLink {
  courseCode: string;
  title: string;
  note: string;
}

export interface CareerBrief {
  id: string; // Exact UGC courseCode (e.g. "008", "013")
  familyTitle: string;
  entryType: EntryType;
  summary: string;
  jobRoles: string[];
  sectors: CareerSector[];
  demand: DemandLevel;
  accreditation: string;
  internship: InternshipType;
  realityCheck: string;
  year2Specializations?: string[];
  alsoReachableVia?: PathwayLink[];
}

export interface CampusLocation {
  city: string;
  province: string;
}

type BriefTemplate = Omit<CareerBrief, 'id' | 'familyTitle'>;

const TEMPLATES: Record<string, BriefTemplate> = {
  medicine: {
    entryType: 'Direct Entry',
    summary:
      'Trains you to diagnose, treat, and prevent illnesses as a licensed medical doctor, combining clinical hospital rotations with medical science.',
    jobRoles: [
      'Medical Officer (State / Private)',
      'Consultant Specialist (Post-MD)',
      'Medical Researcher',
      'Public Health Administrator',
      'International Physician (PLAB / AMC / USMLE)',
    ],
    sectors: ['Government', 'Private Sector', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'Sri Lanka Medical Council (SLMC)',
    internship: 'Clinical / Practicum',
    realityCheck:
      '5 years of study plus a mandatory 1-year hospital internship before full SLMC registration. Becoming a specialist requires further postgraduate MD exams (PGIM).',
  },
  dental: {
    entryType: 'Direct Entry',
    summary:
      'Focuses on oral health, dental surgery, orthodontics, and maxillofacial care—offered exclusively at the University of Peradeniya.',
    jobRoles: [
      'Dental Surgeon (State / Private)',
      'Orthodontist / Oral Surgeon (Postgrad)',
      'Private Dental Clinic Owner',
      'Academic / Clinical Lecturer',
    ],
    sectors: ['Government', 'Private Sector', 'Self-Employment', 'Migration-Friendly'],
    demand: 'Steady',
    accreditation: 'Sri Lanka Medical Council (SLMC)',
    internship: 'Clinical / Practicum',
    realityCheck:
      '5-year degree with heavy clinical practice. Setting up a private dental practice requires significant initial equipment investment.',
  },
  veterinary: {
    entryType: 'Direct Entry',
    summary:
      'Covers animal medicine, surgery, livestock health, wildlife conservation, and food safety—offered exclusively at Peradeniya.',
    jobRoles: [
      'Government Veterinary Surgeon',
      'Companion Animal Clinic Doctor',
      'Livestock & Poultry Industry Specialist',
      'Wildlife Veterinarian',
      'Food Safety & Quarantine Officer',
    ],
    sectors: ['Government', 'Private Sector', 'Self-Employment', 'Migration-Friendly'],
    demand: 'Steady',
    accreditation: 'Sri Lanka Veterinary Council (SLVC)',
    internship: 'Clinical / Practicum',
    realityCheck:
      'Strong demand in urban pet clinics and agri-corporates, with solid migration pathways to Australia, New Zealand, and the UK.',
  },
  engineering: {
    entryType: 'Broad Entry (Year-2 Spec)',
    summary:
      'Applies maths and physics to design infrastructure, power systems, machinery, electronics, chemical plants, and computer/software systems.',
    jobRoles: [
      'Civil / Structural Engineer',
      'Electrical / Electronic Engineer',
      'Mechanical / Mechatronics Engineer',
      'Computer / Software Engineer (via CSE)',
      'Chemical & Process Engineer',
    ],
    sectors: ['Private Sector', 'Tech & Remote', 'Migration-Friendly', 'Government'],
    demand: 'High',
    accreditation: 'IESL (Washington Accord Recognized)',
    internship: 'Mandatory',
    year2Specializations: [
      'Computer Science & Engineering (CSE / Software Engineering)',
      'Electronic & Telecommunication Engineering',
      'Electrical Engineering',
      'Civil Engineering',
      'Mechanical / Mechatronics Engineering',
      'Chemical & Process Engineering',
      'Materials Science & Engineering',
    ],
    realityCheck:
      'You enter a common Year 1 and compete for your specialization (like CSE / Software, Electronic, or Civil) in Year 2 based strictly on your Year-1 GPA.',
  },
  engineering_specialized: {
    entryType: 'Direct Entry',
    summary:
      'A specialized direct-entry BSc Engineering degree focused on a specific industrial discipline from Year 1 without needing to compete for field selection.',
    jobRoles: [
      'Process / Materials Engineer',
      'Textile & Apparel Production Engineer',
      'Mining / Earth Resources Engineer',
      'Quality & R&D Engineer',
    ],
    sectors: ['Private Sector', 'Migration-Friendly', 'Government'],
    demand: 'Steady',
    accreditation: 'IESL (Washington Accord Recognized)',
    internship: 'Mandatory',
    realityCheck:
      'Direct entry removes Year-1 GPA stress for field selection, though the career path is more specialized than general Engineering (008).',
  },
  software_engineering: {
    entryType: 'Direct Entry',
    summary:
      'Dedicated directly to designing, building, testing, and scaling production software systems, cloud architectures, and engineering teams from Day 1.',
    jobRoles: [
      'Software Engineer (Full-Stack / Backend)',
      'DevOps / Cloud Engineer',
      'Mobile Application Engineer',
      'QA Automation Engineer',
      'Software Architect',
    ],
    sectors: ['Tech & Remote', 'Private Sector', 'Migration-Friendly', 'Self-Employment'],
    demand: 'High',
    accreditation: 'UGC Honours Degree (Industry Recognized)',
    internship: 'Mandatory',
    alsoReachableVia: [
      {
        courseCode: '008',
        title: 'Engineering (008)',
        note: 'Enter Engineering at Moratuwa, Peradeniya, or Ruhuna and compete for Computer Science & Engineering (CSE) in Year 2 via top Year-1 GPA.',
      },
      {
        courseCode: '012',
        title: 'Computer Science (012)',
        note: 'UCSC, Peradeniya, Kelaniya, and Jaffna CS graduates directly enter top Software Engineering roles.',
      },
    ],
    realityCheck:
      'Employers test live coding, system design, GitHub projects, and English communication—not just your degree title.',
  },
  computer_science: {
    entryType: 'Direct Entry',
    summary:
      'Deep focus on algorithms, software engineering, artificial intelligence, cybersecurity, and computing theory—highly respected locally and globally.',
    jobRoles: [
      'Software Engineer',
      'AI / Machine Learning Engineer',
      'Cybersecurity Analyst',
      'Systems / Cloud Architect',
      'Computing Researcher',
    ],
    sectors: ['Tech & Remote', 'Private Sector', 'Migration-Friendly', 'Research & Academia'],
    demand: 'High',
    accreditation: 'CSSL / UGC Honours Computing Degree',
    internship: 'Mandatory',
    alsoReachableVia: [
      {
        courseCode: '008',
        title: 'Engineering (008)',
        note: 'Select Computer Science & Engineering (CSE) after Year 1 based on GPA.',
      },
      {
        courseCode: '013',
        title: 'Physical Science (013)',
        note: 'Choose Computer Science as a subject combination and qualify for a 4-year Honours specialization.',
      },
    ],
    realityCheck:
      'Requires strong mathematical thinking and self-driven coding practice outside lectures to stand out for top tech internships.',
  },
  information_technology: {
    entryType: 'Direct Entry',
    summary:
      'Practical degree covering software development, networking, databases, web/mobile systems, and enterprise IT solutions.',
    jobRoles: [
      'Software / Web Developer',
      'IT Systems & Network Engineer',
      'QA / Test Automation Engineer',
      'Cloud Support / DevOps Engineer',
      'UI/UX Engineer',
    ],
    sectors: ['Tech & Remote', 'Private Sector', 'Migration-Friendly', 'Self-Employment'],
    demand: 'High',
    accreditation: 'UGC Honours IT Degree (CSSL Recognized)',
    internship: 'Mandatory',
    realityCheck:
      'Moratuwa IT and similar honours IT programs have very high placement rates in Colombo tech firms; building a strong internship portfolio is key.',
  },
  information_systems: {
    entryType: 'Direct Entry',
    summary:
      'Bridges business strategy and technology—combining software development with business analysis, project management, and enterprise systems.',
    jobRoles: [
      'Business Analyst (BA)',
      'Product Manager / Scrum Master',
      'ERP Consultant (SAP / Oracle)',
      'Data & BI Analyst',
      'Software / QA Engineer',
    ],
    sectors: ['Tech & Remote', 'Private Sector', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'UGC Honours Degree (Industry Recognized)',
    internship: 'Mandatory',
    realityCheck:
      'Less low-level maths/hardware than pure Computer Science, with strong employability in Colombo tech and corporate consulting firms.',
  },
  data_science_ai: {
    entryType: 'Direct Entry',
    summary:
      'Focuses on machine learning, statistical modeling, big data engineering, and applied artificial intelligence.',
    jobRoles: [
      'Data Scientist',
      'Machine Learning / AI Engineer',
      'Data Engineer',
      'Analytics Consultant',
    ],
    sectors: ['Tech & Remote', 'Private Sector', 'Migration-Friendly', 'Research & Academia'],
    demand: 'High',
    accreditation: 'UGC Specialized Honours Degree',
    internship: 'Mandatory',
    alsoReachableVia: [
      {
        courseCode: '012',
        title: 'Computer Science (012)',
        note: 'Specialize in AI / Machine Learning tracks during Years 3–4.',
      },
      {
        courseCode: '013',
        title: 'Physical Science (013)',
        note: 'Combine Statistics + Computer Science + Mathematics for a strong Data Science foundation.',
      },
    ],
    realityCheck:
      'Junior pure-AI roles are competitive; combining strong software engineering + SQL/Python skills makes landing your first role much easier.',
  },
  physical_science: {
    entryType: 'Broad Entry (Year-2 Spec)',
    summary:
      'Core science degree where you combine subjects like Pure/Applied Maths, Physics, Chemistry, Statistics, and Computer Science—with competitive entry into 4-year Honours.',
    jobRoles: [
      'Data / Statistical Analyst',
      'Software Developer (with CS combo)',
      'Industrial / Quality Control Chemist',
      'Actuarial / Quantitative Analyst',
      'Research Scientist / Graduate Teacher',
    ],
    sectors: ['Private Sector', 'Tech & Remote', 'Research & Academia', 'Government'],
    demand: 'Steady',
    accreditation: 'UGC BSc / BSc (Hons) Degree',
    internship: 'Optional / Varies',
    year2Specializations: [
      'Computer Science (Hons)',
      'Statistics / Operations Research (Hons)',
      'Industrial / Applied Mathematics (Hons)',
      'Chemistry (Hons)',
      'Physics / Engineering Physics (Hons)',
    ],
    realityCheck:
      'Base degree is 3 years (General). You must maintain a strong GPA in Years 1–2 to enter a 4-year Honours specialization. Picking Computer Science or Statistics combos dramatically boosts private-sector pay.',
  },
  physical_science_ict: {
    entryType: 'Direct Entry',
    summary:
      'Combines Physical Science fundamentals (Maths/Physics) with dedicated Information & Communication Technology training.',
    jobRoles: [
      'Software / Web Developer',
      'Systems & Network Analyst',
      'Data & Quantitative Analyst',
      'ICT Educator / Technical Consultant',
    ],
    sectors: ['Tech & Remote', 'Private Sector', 'Government'],
    demand: 'High',
    accreditation: 'UGC Science & ICT Degree',
    internship: 'Optional / Varies',
    realityCheck:
      'More structured toward tech careers than general Physical Science; check whether your target university offers a 4th-year Honours upgrade.',
  },
  applied_sciences_physical: {
    entryType: 'Broad Entry (Year-2 Spec)',
    summary:
      'Industry-oriented physical science degree emphasizing practical lab, industrial, electronics, and computing applications over pure theory.',
    jobRoles: [
      'Industrial / QA Technologist',
      'Electronics / Instrumentation Analyst',
      'Software / Data Analyst',
      'R&D Lab Officer',
    ],
    sectors: ['Private Sector', 'Tech & Remote', 'Research & Academia'],
    demand: 'Steady',
    accreditation: 'UGC Applied Science Degree',
    internship: 'Optional / Varies',
    year2Specializations: [
      'Applied Physics / Electronics',
      'Industrial Mathematics & Statistics',
      'Computing & Information Systems',
      'Chemical Technology',
    ],
    realityCheck:
      'Aim for the 4-year Honours track and secure a corporate internship in Year 3–4 to maximize starting salary.',
  },
  statistics: {
    entryType: 'Direct Entry',
    summary:
      'Applies probability theory, statistical modeling, operations research, and financial mathematics to banking, insurance, and data science.',
    jobRoles: [
      'Data Scientist / Quantitative Analyst',
      'Actuarial Analyst',
      'Credit & Risk Modeler (Banking)',
      'Operations Research Analyst',
    ],
    sectors: ['Private Sector', 'Tech & Remote', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'Strong foundation for Actuarial (IFoA / SOA) exams',
    internship: 'Optional / Varies',
    alsoReachableVia: [
      {
        courseCode: '013',
        title: 'Physical Science (013)',
        note: 'Select Statistics as a major subject and qualify for BSc (Hons) in Statistics after Year 2.',
      },
    ],
    realityCheck:
      'One of the highest-ROI Maths degrees outside Engineering—pairs exceptionally well with Python/R and Actuarial or CFA exams.',
  },
  biological_science: {
    entryType: 'Broad Entry (Year-2 Spec)',
    summary:
      'Broad life-sciences degree covering Botany, Zoology, Chemistry, Microbiology, and Environmental Science, with GPA-based entry into 4-year Honours.',
    jobRoles: [
      'Microbiologist / Lab Quality Analyst',
      'Environmental & Conservation Officer',
      'Clinical / Biotech Research Associate',
      'Pharmaceutical / Medical Sales Executive',
      'Academic Researcher (MSc / PhD)',
    ],
    sectors: ['Research & Academia', 'Private Sector', 'Government', 'Migration-Friendly'],
    demand: 'Steady',
    accreditation: 'Institute of Biology Sri Lanka (IOBSL)',
    internship: 'Optional / Varies',
    year2Specializations: [
      'Molecular Biology & Biotechnology',
      'Microbiology',
      'Chemistry / Biochemistry',
      'Environmental Science',
      'Zoology / Plant Sciences',
    ],
    realityCheck:
      'Top biotech and research careers usually require a 4-year Honours degree followed by a funded MSc/PhD abroad, or pairing the degree with pharma/QA industry training.',
  },
  molecular_biology: {
    entryType: 'Direct Entry',
    summary:
      'Specialized focus on genetics, biochemistry, immunology, and laboratory biotechnology for healthcare and industrial research.',
    jobRoles: [
      'Biotechnology / Genetics Researcher',
      'Clinical Trials Associate',
      'Molecular Diagnostics Lab Scientist',
      'Biopharma Quality Analyst',
    ],
    sectors: ['Research & Academia', 'Private Sector', 'Migration-Friendly'],
    demand: 'Steady',
    accreditation: 'Institute of Biology Sri Lanka (IOBSL)',
    internship: 'Optional / Varies',
    alsoReachableVia: [
      {
        courseCode: '006',
        title: 'Biological Science (006)',
        note: 'Compete for a 4-year Honours specialization in Molecular Biology or Biochemistry in Year 2.',
      },
    ],
    realityCheck:
      'Local pure-research jobs are limited, but strong graduates regularly win fully funded PhD/MSc scholarships in the US, Europe, and Australia.',
  },
  agriculture: {
    entryType: 'Direct Entry',
    summary:
      'Covers modern crop science, soil management, agricultural engineering, agribusiness, and sustainable plantation/farm management.',
    jobRoles: [
      'Agribusiness & Plantation Executive',
      'Agricultural Research Officer',
      'Export Crop / Supply Chain Specialist',
      'Agronomist / Extension Officer',
    ],
    sectors: ['Private Sector', 'Government', 'Research & Academia', 'Migration-Friendly'],
    demand: 'Steady',
    accreditation: 'UGC 4-Year BSc Honours in Agriculture',
    internship: 'Mandatory',
    realityCheck:
      'Private-sector plantation, seed, fertilizer, and export agri-corporates hire steadily, especially graduates with agribusiness and English skills.',
  },
  food_science: {
    entryType: 'Direct Entry',
    summary:
      'Applies chemistry, microbiology, and engineering to food processing, product development, nutrition, and food safety quality assurance.',
    jobRoles: [
      'Food Technologist (FMCG)',
      'Quality Assurance (QA / HACCP) Manager',
      'New Product Development (R&D) Specialist',
      'Food Safety Auditor / Nutritionist',
    ],
    sectors: ['Private Sector', 'Migration-Friendly', 'Research & Academia'],
    demand: 'High',
    accreditation: 'Sri Lanka Institute of Food Science & Technology (SLIFST)',
    internship: 'Mandatory',
    realityCheck:
      'One of the highest-employability Bio-stream degrees outside Medicine—strong hiring by Unilever, Fonterra, Dilmah, Maliban, Cargills, and export processors.',
  },
  fisheries_marine: {
    entryType: 'Direct Entry',
    summary:
      'Focuses on marine biology, aquaculture, aquatic resource management, and seafood export quality.',
    jobRoles: [
      'Aquaculture Farm / Hatchery Manager',
      'Marine Biologist / Conservationist',
      'Seafood Export QA Officer',
      'NARA / Fisheries Research Officer',
    ],
    sectors: ['Private Sector', 'Government', 'Research & Academia'],
    demand: 'Niche',
    accreditation: 'UGC Honours Degree',
    internship: 'Mandatory',
    realityCheck:
      'Niche field with strong opportunities in Sri Lanka’s export aquaculture/ornamental fish industries and coastal conservation.',
  },
  animal_science: {
    entryType: 'Direct Entry',
    summary:
      'Covers livestock production, dairy/poultry science, animal nutrition, and value-added agribusiness.',
    jobRoles: [
      'Livestock / Dairy Production Manager',
      'Animal Nutrition & Feed Specialist',
      'Poultry Processing QA Executive',
      'Agribusiness Consultant',
    ],
    sectors: ['Private Sector', 'Government', 'Self-Employment'],
    demand: 'Steady',
    accreditation: 'UGC Honours Degree',
    internship: 'Mandatory',
    realityCheck:
      'Consistent private-sector demand in Sri Lanka’s large poultry, dairy, and animal feed companies.',
  },
  nursing: {
    entryType: 'Direct Entry',
    summary:
      'Prepares registered graduate nurses with advanced clinical care, patient management, and healthcare leadership skills.',
    jobRoles: [
      'Registered Nurse (State / Private)',
      'ICU / Theatre Specialist Nurse',
      'Overseas Registered Nurse (UK / Australia / Europe)',
      'Nursing Educator / Clinical Instructor',
    ],
    sectors: ['Government', 'Private Sector', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'Sri Lanka Nursing Council (SLNC)',
    internship: 'Clinical / Practicum',
    realityCheck:
      'Massive global demand (UK, Australia, Canada, Germany) once you pass IELTS/OET. Note the mandatory 4\'10" minimum height requirement for UGC admission.',
  },
  pharmacy: {
    entryType: 'Direct Entry',
    summary:
      'Focuses on pharmaceutical sciences, drug formulation, clinical pharmacology, hospital dispensing, and pharmaceutical quality control.',
    jobRoles: [
      'Hospital / Clinical Pharmacist',
      'Licensed Community Pharmacy Owner',
      'Pharmaceutical QA / Regulatory Officer',
      'Medical Product Manager',
    ],
    sectors: ['Private Sector', 'Government', 'Self-Employment', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'Sri Lanka Medical Council (SLMC)',
    internship: 'Clinical / Practicum',
    realityCheck:
      'Versatile healthcare degree—work in state/private hospitals, pharma manufacturing, regulatory affairs, or open your own licensed pharmacy.',
  },
  mls: {
    entryType: 'Direct Entry',
    summary:
      'Trains clinical laboratory scientists to perform diagnostic blood, microbiology, histopathology, and molecular tests in hospitals.',
    jobRoles: [
      'Medical Laboratory Scientist (State / Private)',
      'Clinical Pathology Lab Manager',
      'Diagnostic Equipment Application Specialist',
      'Biomedical Lab Researcher',
    ],
    sectors: ['Government', 'Private Sector', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'SLMC (Professions Supplementary to Medicine)',
    internship: 'Clinical / Practicum',
    realityCheck:
      'Strong demand in private diagnostic networks (Asiri, Durdans, Lanka Hospitals, Nawaloka) and solid overseas migration pathways.',
  },
  physiotherapy: {
    entryType: 'Direct Entry',
    summary:
      'Specializes in physical rehabilitation, sports injury recovery, orthopedic therapy, and neurological mobility care.',
    jobRoles: [
      'Hospital Physiotherapist',
      'Sports Rehabilitation Specialist',
      'Private Physiotherapy Clinic Owner',
      'Overseas Physiotherapist (UK / Australia)',
    ],
    sectors: ['Private Sector', 'Government', 'Self-Employment', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'SLMC (Professions Supplementary to Medicine)',
    internship: 'Clinical / Practicum',
    realityCheck:
      'High global demand and strong private-practice income potential in Sri Lanka as sports and elder-care rehabilitation grows.',
  },
  radiography: {
    entryType: 'Direct Entry',
    summary:
      'Covers medical imaging technologies including X-ray, CT, MRI, ultrasound, and radiotherapy diagnostics.',
    jobRoles: [
      'Diagnostic Radiographer (CT / MRI / X-Ray)',
      'Radiation Therapist',
      'Medical Imaging Application Specialist',
      'Overseas Radiographer (UK / Middle East / Aus)',
    ],
    sectors: ['Government', 'Private Sector', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'SLMC (Professions Supplementary to Medicine)',
    internship: 'Clinical / Practicum',
    realityCheck:
      'Offered at Peradeniya with a small specialized intake—very strong employability both in Sri Lankan private hospitals and abroad.',
  },
  speech_therapy: {
    entryType: 'Direct Entry',
    summary:
      'Diagnoses and treats speech, language, swallowing, and hearing disorders in children and adults.',
    jobRoles: [
      'Speech & Language Therapist',
      'Audiologist',
      'Pediatric / Special-Needs Therapist',
      'Private Therapy Practitioner',
    ],
    sectors: ['Private Sector', 'Government', 'Self-Employment', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'SLMC Recognized Allied Health Degree',
    internship: 'Clinical / Practicum',
    realityCheck:
      'Shortage of qualified therapists in Sri Lanka and abroad makes this a quietly high-demand clinical specialty.',
  },
  occupational_therapy: {
    entryType: 'Direct Entry',
    summary:
      'Helps patients recovering from injury, disability, or developmental conditions regain independence in daily life and work.',
    jobRoles: [
      'Occupational Therapist (Hospital / Rehab)',
      'Pediatric Developmental Therapist',
      'Ergonomics & Workplace Rehab Consultant',
      'Overseas Occupational Therapist',
    ],
    sectors: ['Government', 'Private Sector', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'SLMC Recognized Allied Health Degree',
    internship: 'Clinical / Practicum',
    realityCheck:
      'Strong migration demand in the UK, Australia, and Canada due to aging populations and healthcare shortages.',
  },
  optometry: {
    entryType: 'Direct Entry',
    summary:
      'Focuses on vision science, clinical eye examinations, contact lenses, and detecting ocular diseases.',
    jobRoles: [
      'Clinical Optometrist',
      'Hospital Eye-Care Specialist',
      'Optical Practice Owner',
      'Vision Care Product Specialist',
    ],
    sectors: ['Private Sector', 'Self-Employment', 'Migration-Friendly'],
    demand: 'Steady',
    accreditation: 'UGC Allied Health Honours Degree',
    internship: 'Clinical / Practicum',
    realityCheck:
      'Strong private-sector demand across Sri Lanka’s optical chains and eye hospitals.',
  },
  ayurveda_indigenous: {
    entryType: 'Direct Entry',
    summary:
      '5-year degree plus 1-year internship combining traditional Sri Lankan/Eastern medical systems with modern anatomy, wellness, and herbal pharmacology.',
    jobRoles: [
      'Government Indigenous Medical Officer',
      'Ayurveda Wellness Resort Doctor',
      'Private Practitioner',
      'Herbal Product Formulation Specialist',
    ],
    sectors: ['Government', 'Private Sector', 'Self-Employment'],
    demand: 'Steady',
    accreditation: 'Ayurveda Medical Council of Sri Lanka',
    internship: 'Clinical / Practicum',
    realityCheck:
      'State doctor appointments can face waiting queues, so many graduates thrive in Sri Lanka’s luxury Ayurveda tourism sector or private practice.',
  },
  architecture: {
    entryType: 'Direct Entry',
    summary:
      'Combines creative spatial design, structural knowledge, sustainability, and urban aesthetics to design buildings and environments.',
    jobRoles: [
      'Chartered Architect (Post-Part II)',
      'Interior / Spatial Designer',
      'BIM Coordinator',
      'Urban Design Consultant',
    ],
    sectors: ['Private Sector', 'Self-Employment', 'Migration-Friendly'],
    demand: 'Steady',
    accreditation: 'SLIA & RIBA (Part I / II at Moratuwa)',
    internship: 'Mandatory',
    realityCheck:
      '5-year intensive studio-based degree with a mandatory Aptitude Test. Expect long studio hours, design critiques, and portfolio building.',
  },
  landscape_architecture: {
    entryType: 'Direct Entry',
    summary:
      'Designs sustainable outdoor environments, parks, resorts, urban public spaces, and ecological landscapes.',
    jobRoles: [
      'Landscape Architect',
      'Resort & Hospitality Landscape Designer',
      'Urban Green-Space Planner',
      'Environmental Design Consultant',
    ],
    sectors: ['Private Sector', 'Self-Employment', 'Migration-Friendly'],
    demand: 'Niche',
    accreditation: 'Sri Lanka Institute of Landscape Architects (SLILA)',
    internship: 'Mandatory',
    realityCheck:
      'Requires passing the Moratuwa Aptitude Test; strong niche demand in luxury resorts, real estate, and Middle East/Australian urban projects.',
  },
  quantity_surveying: {
    entryType: 'Direct Entry',
    summary:
      'The financial and contract backbone of construction—managing project budgets, tenders, procurement, and construction law.',
    jobRoles: [
      'Quantity Surveyor',
      'Cost & Commercial Manager',
      'Contracts Administrator',
      'Claims & Dispute Consultant',
    ],
    sectors: ['Private Sector', 'Migration-Friendly', 'Government'],
    demand: 'High',
    accreditation: 'IQSSL, RICS & AIQS (Moratuwa)',
    internship: 'Mandatory',
    realityCheck:
      'One of Sri Lanka’s strongest degrees for high-paying jobs in the Middle East, Australia, UK, and Singapore, though local hiring moves with construction cycles.',
  },
  facilities_management: {
    entryType: 'Direct Entry',
    summary:
      'Manages operations, energy efficiency, safety, budgets, and workplace experience for hospitals, airports, hotels, and corporate towers.',
    jobRoles: [
      'Facilities Manager',
      'Corporate Real Estate Manager',
      'Sustainability & Energy Manager',
      'Property Operations Lead',
    ],
    sectors: ['Private Sector', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'RICS & IFMA Recognized (Moratuwa)',
    internship: 'Mandatory',
    realityCheck:
      'Often overlooked because the name sounds unfamiliar, yet Moratuwa FM graduates enjoy very high local and Middle East placement rates.',
  },
  transport_logistics: {
    entryType: 'Direct Entry',
    summary:
      'Focuses on global supply chains, shipping, aviation, port operations, freight forwarding, and urban transport systems.',
    jobRoles: [
      'Supply Chain Manager',
      'Logistics & Operations Analyst',
      'Shipping / Maritime Executive',
      'Aviation / Port Operations Planner',
    ],
    sectors: ['Private Sector', 'Migration-Friendly', 'Government'],
    demand: 'High',
    accreditation: 'CILT (Chartered Institute of Logistics & Transport)',
    internship: 'Mandatory',
    realityCheck:
      'Strong corporate demand across Sri Lanka’s apparel, shipping, FMCG, and port sectors—an excellent practical alternative to traditional engineering.',
  },
  town_planning: {
    entryType: 'Direct Entry',
    summary:
      'Plans livable cities, smart transport networks, zoning, GIS mapping, and sustainable urban development.',
    jobRoles: [
      'Urban & Regional Planner',
      'GIS & Spatial Data Analyst',
      'Smart City / Environmental Consultant',
      'UDA / Local Authority Planner',
    ],
    sectors: ['Government', 'Private Sector', 'Migration-Friendly'],
    demand: 'Steady',
    accreditation: 'Institute of Town Planners Sri Lanka (ITPSL)',
    internship: 'Mandatory',
    realityCheck:
      'Niche profession with strong international demand in urban planning and GIS analytics, especially when paired with data/mapping tools.',
  },
  surveying: {
    entryType: 'Direct Entry',
    summary:
      'Covers land surveying, GPS/geodesy, drone photogrammetry, hydrography, and geographic information systems (GIS).',
    jobRoles: [
      'Licensed Land Surveyor',
      'GIS & Remote Sensing Specialist',
      'Hydrographic / Construction Surveyor',
      'Government Survey Department Officer',
    ],
    sectors: ['Government', 'Private Sector', 'Migration-Friendly', 'Self-Employment'],
    demand: 'Steady',
    accreditation: 'Surveyors’ Institute of Sri Lanka (SISL)',
    internship: 'Mandatory',
    realityCheck:
      'Involves significant outdoor fieldwork, with strong demand in construction, infrastructure, and overseas mining/GIS sectors.',
  },
  engineering_tech: {
    entryType: 'Direct Entry',
    summary:
      'Hands-on, industry-focused technology degree covering mechanical, electrical, civil, mechatronics, and industrial engineering applications.',
    jobRoles: [
      'Engineering Technologist',
      'Factory / Automation Technologist',
      'Site / Maintenance Operations Lead',
      'Embedded Systems Technologist',
    ],
    sectors: ['Private Sector', 'Tech & Remote', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'IIESL / Sydney Accord Pathway (check university status)',
    internship: 'Mandatory',
    realityCheck:
      'More practical and lab-focused than theoretical BSc Engineering. Note that IESL Chartered Engineer applies to BSc Eng, while BET follows the Engineering Technologist track.',
  },
  biosystems_tech: {
    entryType: 'Direct Entry',
    summary:
      'Blends biology, engineering tech, and sustainability across food processing, smart agriculture, environmental tech, and bioprocessing.',
    jobRoles: [
      'Bioprocess / Food Quality Technologist',
      'Smart Agriculture Specialist',
      'Environmental & Waste-Tech Officer',
      'Post-Harvest & Cold-Chain Executive',
    ],
    sectors: ['Private Sector', 'Government', 'Self-Employment'],
    demand: 'Steady',
    accreditation: 'UGC 4-Year Honours Technology Degree',
    internship: 'Mandatory',
    realityCheck:
      'Best career outcomes come from targeting food manufacturing QA, export agri-tech, and environmental compliance roles in the private sector.',
  },
  ict_tech: {
    entryType: 'Direct Entry',
    summary:
      'Practical Technology-stream computing degree covering software engineering, networking, multimedia, and cybersecurity.',
    jobRoles: [
      'Software / Full-Stack Developer',
      'Network & Systems Administrator',
      'QA / DevOps Engineer',
      'Cybersecurity / IT Support Lead',
    ],
    sectors: ['Tech & Remote', 'Private Sector', 'Migration-Friendly', 'Self-Employment'],
    demand: 'High',
    accreditation: 'UGC 4-Year BICT (Hons) Degree',
    internship: 'Mandatory',
    realityCheck:
      'Tech employers evaluate your coding portfolio and internship experience equally with CS/IT graduates—start building real projects in Year 2.',
  },
  management: {
    entryType: 'Broad Entry (Year-2 Spec)',
    summary:
      'Covers corporate finance, accounting, marketing, human resources, and operations—allowing you to specialize in a core business discipline after Year 1 or 2.',
    jobRoles: [
      'Accountant / External Auditor',
      'Financial & Investment Analyst',
      'Brand / Digital Marketing Executive',
      'HR Business Partner',
      'Management Trainee (Banks / Corporates)',
    ],
    sectors: ['Private Sector', 'Government', 'Self-Employment', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'Substantial exemptions for CA Sri Lanka, CIMA & ACCA',
    internship: 'Mandatory',
    year2Specializations: [
      'Accounting',
      'Finance / Banking',
      'Marketing Management',
      'Human Resource Management',
      'Business Economics / Entrepreneurship',
      'Operations & Supply Chain Management',
    ],
    realityCheck:
      'Because thousands graduate in Management each year, pairing your degree with CA/CIMA/ACCA/CFA plus strong spoken English is what unlocks top salaries.',
  },
  commerce: {
    entryType: 'Direct Entry',
    summary:
      'Strong foundation in accounting, auditing, taxation, economics, and commercial law for corporate finance and banking careers.',
    jobRoles: [
      'Accountant / Tax Consultant',
      'External / Internal Auditor',
      'Banking & Credit Executive',
      'Corporate Finance Analyst',
    ],
    sectors: ['Private Sector', 'Government', 'Migration-Friendly'],
    demand: 'High',
    accreditation: 'Exemptions for CA Sri Lanka, CIMA & ACCA',
    internship: 'Mandatory',
    realityCheck:
      'Pairs naturally with CA Sri Lanka or ACCA—starting your professional exams during university gives you a major head start.',
  },
  accounting_finance: {
    entryType: 'Direct Entry',
    summary:
      'Specialized degree focused directly on financial reporting, corporate finance, auditing, taxation, and investment analysis.',
    jobRoles: [
      'Chartered Accountant (with CA/ACCA)',
      'Investment / Equity Analyst',
      'Corporate Treasury Manager',
      'Audit & Risk Associate (Big 4)',
    ],
    sectors: ['Private Sector', 'Migration-Friendly', 'Government'],
    demand: 'High',
    accreditation: 'Maximum exemptions for CA Sri Lanka, CIMA & ACCA',
    internship: 'Mandatory',
    alsoReachableVia: [
      {
        courseCode: '016',
        title: 'Management (016)',
        note: 'Enter Management at Jayewardenepura, Colombo, or Kelaniya and select Accounting or Finance specialization in Year 2.',
      },
    ],
    realityCheck:
      'Completing CA Sri Lanka, ACCA, or CFA alongside your degree is the fastest path to senior finance roles locally and overseas.',
  },
  tourism_hospitality: {
    entryType: 'Direct Entry',
    summary:
      'Prepares leaders for luxury hotels, resorts, airlines, destination marketing, and international hospitality operations.',
    jobRoles: [
      'Hotel / Resort Operations Manager',
      'Revenue & Hospitality Marketing Executive',
      'Travel & Destination Consultant',
      'International Cruise / Hotel Management',
    ],
    sectors: ['Private Sector', 'Migration-Friendly', 'Self-Employment'],
    demand: 'High',
    accreditation: 'UGC Honours Degree (SLTDA / Industry Recognized)',
    internship: 'Mandatory',
    realityCheck:
      'Fast international mobility (Maldives, Middle East, Europe, Australia) for graduates with strong communication skills and hands-on hotel internships.',
  },
  law: {
    entryType: 'Direct Entry',
    summary:
      'Covers constitutional, criminal, commercial, corporate, and international law—forming the academic path to becoming an Attorney-at-Law.',
    jobRoles: [
      'Attorney-at-Law (Litigation / Chambers)',
      'Corporate Legal Counsel',
      'Company Secretary & Compliance Officer',
      'State Counsel / Magistrate (Post-Practice)',
    ],
    sectors: ['Private Sector', 'Self-Employment', 'Government'],
    demand: 'Steady',
    accreditation: 'Exempts Preliminary & Intermediate exams at Sri Lanka Law College',
    internship: 'Optional / Varies',
    realityCheck:
      'An LL.B alone does NOT let you practice in court—you must still pass the Final Year examination and apprenticeship at Sri Lanka Law College.',
  },
  fashion_design: {
    entryType: 'Direct Entry',
    summary:
      'Blends creative design thinking, textiles, apparel engineering, product design, and brand development—closely tied to Sri Lanka’s apparel export sector.',
    jobRoles: [
      'Fashion / Apparel Designer',
      'Product / Industrial Designer',
      'UI/UX & Brand Designer',
      'Technical Designer & Merchandiser',
    ],
    sectors: ['Private Sector', 'Self-Employment', 'Tech & Remote'],
    demand: 'High',
    accreditation: 'UGC Honours Degree (Strong MAS / Brandix / Hirdaramani ties)',
    internship: 'Mandatory',
    realityCheck:
      'Requires passing a university Aptitude Test. Your final portfolio and internship matter more to employers than exam grades.',
  },
  arts: {
    entryType: 'Broad Entry (Year-2 Spec)',
    summary:
      'Flexible humanities and social sciences degree where you pick subjects such as Economics, Geography, Psychology, English, Sociology, or Political Science.',
    jobRoles: [
      'SLAS / Government Administrative Officer',
      'Economist / Market Researcher (with Econ)',
      'NGO / Development Project Coordinator',
      'Journalist, Educator & Policy Analyst',
    ],
    sectors: ['Government', 'Private Sector', 'Research & Academia'],
    demand: 'Steady',
    accreditation: 'UGC BA / BA (Hons) Degree',
    internship: 'Optional / Varies',
    year2Specializations: [
      'Economics',
      'English / Linguistics',
      'Psychology / Sociology',
      'Geography / GIS',
      'International Relations / Political Science',
      'Statistics / Social Statistics',
    ],
    realityCheck:
      'Private-sector employability depends heavily on subject choice (Economics, English, Psychology, IT, Statistics) and English fluency—avoid relying solely on government graduate schemes.',
  },
  translation_studies: {
    entryType: 'Direct Entry',
    summary:
      'Trains professional trilingual translators and interpreters across legal, diplomatic, corporate, and media fields.',
    jobRoles: [
      'Sworn / Court Translator',
      'Diplomatic & Embassy Interpreter',
      'Localization & Subtitling Specialist',
      'Corporate Communications Officer',
    ],
    sectors: ['Government', 'Private Sector', 'Self-Employment'],
    demand: 'Steady',
    accreditation: 'UGC Honours Degree',
    internship: 'Mandatory',
    realityCheck:
      'Skilled trilingual graduates (Sinhala, Tamil, English) remain in steady demand across embassies, NGOs, courts, and international media.',
  },
  mass_media: {
    entryType: 'Direct Entry',
    summary:
      'Focuses on journalism, digital media production, film/TV, public relations, and corporate communications.',
    jobRoles: [
      'Public Relations & Corporate Comms Officer',
      'Digital Content & Video Producer',
      'Broadcast Journalist / Scriptwriter',
      'Advertising & Brand Strategist',
    ],
    sectors: ['Private Sector', 'Self-Employment', 'Tech & Remote'],
    demand: 'Steady',
    accreditation: 'UGC Honours Degree',
    internship: 'Mandatory',
    realityCheck:
      'Pairing theory with hands-on digital production skills (video editing, copywriting, social strategy, PR campaigns) makes landing agency and brand roles much faster.',
  },
  performing_arts: {
    entryType: 'Direct Entry',
    summary:
      'Specialized studio and performance training in music, dance, drama, or visual arts.',
    jobRoles: [
      'Performing Artist / Choreographer / Musician',
      'Visual Artist / Illustrator / Animator',
      'Film & Audio Production Specialist',
      'Aesthetic Educator / Cultural Officer',
    ],
    sectors: ['Self-Employment', 'Private Sector', 'Government'],
    demand: 'Niche',
    accreditation: 'UGC BPA / BFA / BA Hons Degree',
    internship: 'Optional / Varies',
    realityCheck:
      'Requires passing a Practical / Aptitude Test. Combining traditional training with digital tools (3D, audio engineering, editing, digital design) unlocks stronger freelance and studio income.',
  },
  sports_science: {
    entryType: 'Direct Entry',
    summary:
      'Combines exercise physiology, sports biomechanics, nutrition, coaching science, and sports management.',
    jobRoles: [
      'Strength & Conditioning Coach',
      'Sports Physiologist / Performance Analyst',
      'Physical Education Officer',
      'Fitness & Wellness Program Director',
    ],
    sectors: ['Private Sector', 'Government', 'Self-Employment'],
    demand: 'Niche',
    accreditation: 'UGC BSc Honours Degree',
    internship: 'Clinical / Practicum',
    realityCheck:
      'Requires passing an Aptitude & Practical fitness test. Best career growth comes from pairing the degree with international coaching or strength-conditioning certifications.',
  },
};

function resolveTemplate(
  courseCode: string,
  courseName: string,
  category: string
): BriefTemplate {
  const c = courseName.toUpperCase();

  // 1. Exact high-confidence Course Code mappings (strictly separated)
  if (courseCode === '001') return TEMPLATES.medicine;
  if (courseCode === '002') return TEMPLATES.dental;
  if (courseCode === '003') return TEMPLATES.veterinary;
  if (courseCode === '004') return TEMPLATES.agriculture;
  if (courseCode === '005') return TEMPLATES.food_science;
  if (courseCode === '006') return TEMPLATES.biological_science;
  if (courseCode === '008') return TEMPLATES.engineering;
  if (courseCode === '009' || courseCode === '010') return TEMPLATES.engineering_specialized;
  if (courseCode === '012') return TEMPLATES.computer_science;
  if (courseCode === '013') return TEMPLATES.physical_science;
  if (courseCode === '016') return TEMPLATES.management;
  if (courseCode === '017') return TEMPLATES.commerce;
  if (courseCode === '019') return TEMPLATES.arts;
  if (courseCode === '023') return TEMPLATES.architecture;
  if (courseCode === '024') return TEMPLATES.quantity_surveying;
  if (courseCode === '025') return TEMPLATES.law;
  if (courseCode === '026') return TEMPLATES.information_technology;
  if (courseCode === '027' || courseCode === '092') return TEMPLATES.town_planning;
  if (courseCode === '030' || courseCode === '094') return TEMPLATES.transport_logistics;
  if (courseCode === '031') return TEMPLATES.surveying;
  if (['032', '036', '137'].includes(courseCode)) return TEMPLATES.ayurveda_indigenous;
  if (courseCode === '033') return TEMPLATES.landscape_architecture;
  if (courseCode === '034') return TEMPLATES.facilities_management;
  if (courseCode === '037') return TEMPLATES.nursing;
  if (courseCode === '051') return TEMPLATES.pharmacy;
  if (courseCode === '052') return TEMPLATES.mls;
  if (courseCode === '053') return TEMPLATES.radiography;
  if (courseCode === '054') return TEMPLATES.physiotherapy;
  if (courseCode === '055') return TEMPLATES.speech_therapy;
  if (courseCode === '102') return TEMPLATES.engineering_tech;
  if (courseCode === '103') return TEMPLATES.biosystems_tech;

  // 2. Strict keyword matching for all remaining UGC Courses of Study
  if (c.includes('SOFTWARE ENGINEERING')) return TEMPLATES.software_engineering;
  if (c.includes('DATA SCIENCE') || c.includes('ARTIFICIAL INTELLIGENCE')) {
    return TEMPLATES.data_science_ai;
  }
  if (
    c.includes('INFORMATION SYSTEMS') ||
    c.includes('MANAGEMENT AND INFORMATION TECHNOLOGY') ||
    c.includes('INDUSTRIAL INFORMATION TECHNOLOGY')
  ) {
    return TEMPLATES.information_systems;
  }
  if (c.includes('PHYSICAL SCIENCE') && c.includes('ICT')) {
    return TEMPLATES.physical_science_ict;
  }
  if (c.includes('APPLIED SCIENCES') && c.includes('PHYSICAL')) {
    return TEMPLATES.applied_sciences_physical;
  }
  if (c.includes('APPLIED SCIENCES') && c.includes('BIOLOGICAL')) {
    return TEMPLATES.biological_science;
  }
  if (c.includes('PHYSICAL SCIENCE')) return TEMPLATES.physical_science;
  if (c.includes('ENGINEERING TECHNOLOGY')) return TEMPLATES.engineering_tech;
  if (c.includes('BIOSYSTEMS TECHNOLOGY')) return TEMPLATES.biosystems_tech;
  if (c.includes('INFORMATION AND COMMUNICATION TECHNOLOGY') || c.includes('(ICT)')) {
    return TEMPLATES.ict_tech;
  }
  if (c.includes('COMPUTER SCIENCE')) return TEMPLATES.computer_science;
  if (c.includes('INFORMATION TECHNOLOGY')) return TEMPLATES.information_technology;
  if (c.includes('ENGINEERING') && !c.includes('FINANCIAL')) {
    return TEMPLATES.engineering_specialized;
  }
  if (c.includes('STATISTICS') || c.includes('FINANCIAL MATHEMATICS')) return TEMPLATES.statistics;
  if (c.includes('OCCUPATIONAL THERAPY')) return TEMPLATES.occupational_therapy;
  if (c.includes('OPTOMETRY')) return TEMPLATES.optometry;
  if (c.includes('PHYSIOTHERAPY')) return TEMPLATES.physiotherapy;
  if (c.includes('RADIOGRAPHY') || c.includes('MEDICAL IMAGING')) return TEMPLATES.radiography;
  if (c.includes('MEDICAL LABORATORY')) return TEMPLATES.mls;
  if (c.includes('SPEECH')) return TEMPLATES.speech_therapy;
  if (c.includes('NURSING')) return TEMPLATES.nursing;
  if (c.includes('PHARMACY')) return TEMPLATES.pharmacy;
  if (c.includes('AYURVEDA') || c.includes('UNANI') || c.includes('SIDDHA')) {
    return TEMPLATES.ayurveda_indigenous;
  }
  if (c.includes('MOLECULAR') || c.includes('BIOCHEMISTRY') || c.includes('MICROBIOLOGY')) {
    return TEMPLATES.molecular_biology;
  }
  if (c.includes('FOOD')) return TEMPLATES.food_science;
  if (c.includes('FISHERIES') || c.includes('MARINE') || c.includes('AQUATIC')) {
    return TEMPLATES.fisheries_marine;
  }
  if (c.includes('ANIMAL') || c.includes('EXPORT AG')) return TEMPLATES.animal_science;
  if (c.includes('AGRICULTUR')) return TEMPLATES.agriculture;
  if (c.includes('BIOLOGICAL') || c.includes('ENVIRONMENTAL')) return TEMPLATES.biological_science;
  if (c.includes('QUANTITY SURVEYING')) return TEMPLATES.quantity_surveying;
  if (c.includes('FACILITIES MANAGEMENT')) return TEMPLATES.facilities_management;
  if (c.includes('TRANSPORT') || c.includes('LOGISTICS')) return TEMPLATES.transport_logistics;
  if (c.includes('LANDSCAPE')) return TEMPLATES.landscape_architecture;
  if (c.includes('ARCHITECTURE')) return TEMPLATES.architecture;
  if (c.includes('TOWN') || c.includes('URBAN')) return TEMPLATES.town_planning;
  if (c.includes('SURVEYING')) return TEMPLATES.surveying;
  if (c.includes('TOURISM') || c.includes('HOSPITALITY')) return TEMPLATES.tourism_hospitality;
  if (c.includes('ACCOUNTING') || c.includes('FINANCE') || c.includes('BANKING')) {
    return TEMPLATES.accounting_finance;
  }
  if (c.includes('COMMERCE')) return TEMPLATES.commerce;
  if (c.includes('MANAGEMENT') || c.includes('BUSINESS') || c.includes('MARKETING')) {
    return TEMPLATES.management;
  }
  if (c.includes('LAW')) return TEMPLATES.law;
  if (c.includes('FASHION') || c.includes('DESIGN')) return TEMPLATES.fashion_design;
  if (c.includes('SPORTS') || c.includes('PHYSICAL EDUCATION')) return TEMPLATES.sports_science;
  if (c.includes('TRANSLATION')) return TEMPLATES.translation_studies;
  if (c.includes('MEDIA') || c.includes('COMMUNICATION') || c.includes('FILM')) {
    return TEMPLATES.mass_media;
  }
  if (
    c.includes('MUSIC') ||
    c.includes('DANCE') ||
    c.includes('DRAMA') ||
    c.includes('VISUAL ARTS') ||
    c.includes('PERFORMING')
  ) {
    return TEMPLATES.performing_arts;
  }
  if (c.includes('ARTS') || c.includes('ENGLISH') || c.includes('PEACE') || c.includes('SOCIAL')) {
    return TEMPLATES.arts;
  }

  // 3. Clean course-specific fallback (never mislabels into another degree)
  return {
    entryType: 'Direct Entry',
    summary: `Specialized Sri Lankan state university degree program in ${courseName} (${category}), combining academic depth with applied industry skills.`,
    jobRoles: [
      `${courseName} Specialist`,
      'Operations / Project Executive',
      'Research & Policy Analyst',
      'Private or Public Sector Graduate Officer',
    ],
    sectors: ['Private Sector', 'Government', 'Research & Academia'],
    demand: 'Steady',
    accreditation: 'UGC Recognized State University Degree',
    internship: 'Optional / Varies',
    realityCheck:
      'Review the exact curriculum and specialization tracks in the UGC Handbook, and prioritize practical internships and English/digital skills during university.',
  };
}

/**
 * Returns a strictly separated CareerBrief for a specific UGC Course of Study
 */
export function getCareerBrief(
  courseCode: string,
  courseName: string,
  category: string
): CareerBrief {
  const template = resolveTemplate(courseCode, courseName, category);
  return {
    id: courseCode,
    familyTitle: courseName,
    ...template,
  };
}

/**
 * Maps every Sri Lankan State University / Campus to its City & Province
 */
export function getUniversityLocation(universityName: string): CampusLocation {
  const u = universityName.toUpperCase();

  if (u.includes('SRIPALEE')) return { city: 'Horana', province: 'Western' };
  if (u.includes('TRINCOMALEE')) return { city: 'Trincomalee', province: 'Eastern' };
  if (u.includes('SWAMI') || u.includes('SWAMY') || u.includes('VIPULANANDA')) {
    return { city: 'Batticaloa', province: 'Eastern' };
  }
  if (u.includes('COLOMBO') || u.includes('UCSC') || u.includes('VISUAL') || u.includes('INDIGENOUS')) {
    return { city: 'Colombo', province: 'Western' };
  }
  if (u.includes('MORATUWA')) return { city: 'Moratuwa', province: 'Western' };
  if (u.includes('JAYEWARDENEPURA')) return { city: 'Nugegoda', province: 'Western' };
  if (u.includes('KELANIYA')) return { city: 'Kelaniya', province: 'Western' };
  if (u.includes('GAMPAHA')) return { city: 'Yakkala (Gampaha)', province: 'Western' };
  if (u.includes('PERADENIYA')) return { city: 'Peradeniya (Kandy)', province: 'Central' };
  if (u.includes('RUHUNA')) return { city: 'Matara / Galle', province: 'Southern' };
  if (u.includes('JAFFNA')) return { city: 'Jaffna', province: 'Northern' };
  if (u.includes('VAVUNIYA')) return { city: 'Vavuniya', province: 'Northern' };
  if (u.includes('EASTERN')) return { city: 'Vantharumoolai (Batticaloa)', province: 'Eastern' };
  if (u.includes('SOUTH EASTERN')) return { city: 'Oluvil (Ampara)', province: 'Eastern' };
  if (u.includes('RAJARATA')) return { city: 'Mihintale (Anuradhapura)', province: 'North Central' };
  if (u.includes('SABARAGAMUWA')) return { city: 'Belihuloya (Ratnapura)', province: 'Sabaragamuwa' };
  if (u.includes('WAYAMBA')) return { city: 'Kuliyapitiya / Makandura', province: 'North Western' };
  if (u.includes('UVA WELLASSA')) return { city: 'Badulla', province: 'Uva' };

  return { city: 'Sri Lanka', province: 'State Campus' };
}
