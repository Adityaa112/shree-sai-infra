/**
 * Single source of truth for all site content.
 * Everything here comes from the Shree Sai Infra company profile.
 * Edit this file to update text — components only read from it.
 */

export type DisciplineId = 'hvac' | 'fire' | 'electrical' | 'elv' | 'engineering';

export interface Discipline {
  id: DisciplineId;
  code: string;
  title: string;
  short: string;
  summary: string;
  groups: { heading: string; items: string[] }[];
}

export interface Project {
  name: string;
  location: string;
  sector: string;
  scope: string;
  specs: string[];
}

export const company = {
  name: 'Shree Sai Infra',
  tagline: 'MEPF Designers & Contractors',
  email: 'shreesaiinfra045@gmail.com',
  phone: '+91 82009 59305',
  phoneRaw: '+918200959305',
  whatsapp: '918200959305',
  address: {
    line1: 'FF/8, Chandan Complex',
    line2: 'Dabhoi - Waghodia Ring Rd, opp. Bank of Baroda',
    city: 'Vadodara, Gujarat 390025',
  },
  mapQuery:
    'Chandan Complex, Dabhoi Waghodia Ring Road, Vadodara 390025',
  about:
    'Shree Sai Infra has been established with the purpose of providing Engineering Design Solutions for Electrical, HVAC, Fire & Safety and ELV Systems, for clients across industrial, commercial, institutional and hospitality sectors.',
  vision:
    'To be the top most leading company renowned for excellence, quality and performance in the global market.',
  mission:
    'To develop new areas of specialization that involve information systems and technology-based solutions.',
};

export const stats = [
  { value: 20, suffix: '+', label: 'Years of technical & execution experience' },
  { value: 28, suffix: '+', label: 'MEPF projects led by our founder' },
  { value: 66, suffix: ' kV', label: 'Substation & switchyard design capability' },
  { value: 75, suffix: '', label: 'Skilled & unskilled workforce on call' },
];

export const disciplines: Discipline[] = [
  {
    id: 'hvac',
    code: 'M-01',
    title: 'HVAC Systems',
    short: 'Heating, ventilation & air conditioning — supply, installation, testing and commissioning.',
    summary:
      'From central chiller plants to VRF and cold rooms, we deliver complete high-side and low-side HVAC packages, validated to standard and backed by long-term maintenance.',
    groups: [
      {
        heading: 'Supply, Installation, Testing & Commissioning',
        items: [
          'High side and low side equipment',
          'Central air conditioning chiller systems incl. FCUs, AHUs & humidifiers',
          'Chilled water and condenser water piping systems',
          'Ventilation and exhaust systems',
          'Scrubber & air washer systems for kitchen ventilation',
          'VRF / DX ductable units, cold rooms, walk-in coolers & domestic units',
        ],
      },
      {
        heading: 'Specialist Works',
        items: [
          'Basement ventilation with CFD analysis',
          'Smoke extraction system integrated with HVAC',
          'Ducting — factory fabricated & site fabricated',
          'Duct & pipe insulation, under-deck and acoustical insulation',
          'System validation / renovation as per standards',
        ],
      },
      {
        heading: 'Maintenance',
        items: [
          'CAMC / AMC of central AC plants',
          'CAMC / AMC of VRV systems',
          'CAMC / AMC of domestic & central AC units',
        ],
      },
    ],
  },
  {
    id: 'fire',
    code: 'F-02',
    title: 'Fire & Life Safety',
    short: 'Hydrant, sprinkler and gas suppression systems — designed to NBC-16 and NFPA.',
    summary:
      'Code-compliant fire protection designed and installed end-to-end, including liaisoning with the Fire Department for provisional and final NOC.',
    groups: [
      {
        heading: 'Design',
        items: [
          'Space planning of fire water storage & pump room',
          'Fire water demand as per NBC-16 / Indian prevailing standards',
          'Fire water distribution by Hazen-Williams equation',
          'Pumping / boosting system for fire protection',
          'Selection of fire accessories & equipment',
        ],
      },
      {
        heading: 'Systems',
        items: [
          'Hydrant & sprinkler systems — NBC-16, NFPA, TAC, local fire authority',
          'Gas based suppression — NOVEC / clean agent / FM-200 / inert gas (NBC, NFPA, FM Global, UL)',
          'Flooding system with detection / tubing for panels & servers',
          'High pressure water mist systems',
          'All types of extinguishers',
        ],
      },
      {
        heading: 'Statutory & Maintenance',
        items: [
          'Liaisoning with Fire Department — provisional & final NOC',
          'Statutory fire licences',
          'CAMC / AMC of fire fighting, detection & alarm equipment',
        ],
      },
    ],
  },
  {
    id: 'electrical',
    code: 'E-03',
    title: 'Electrical Works',
    short: 'HT & LT power distribution, substations up to 66 kV, DG sets, lighting and power studies.',
    summary:
      'Detail engineering, EPC execution and protection testing for complete power systems — from 66 kV switchyards down to final point wiring.',
    groups: [
      {
        heading: 'EPC & Installation',
        items: [
          'EPC of 66 kV HV switchyards & downstream works',
          'PCC, MCC, intelligent MCC, changeover, APFC & RTPFC panels',
          'Bus duct up to 8000 A; AMF & auto synchronizing panels',
          'MV VCB & RMU up to 33 kV, MV MCC, capacitor panels, CSS, NGR',
          'DG sets up to 2500 kVA, UPS, transformers, AVAR',
          'Control panels, DCS / PLC, SCADA-HMI, AC drives & soft starters',
        ],
      },
      {
        heading: 'Design & Power Studies',
        items: [
          'Conceptual design of substations / switchyards up to 66 kV',
          'Single line diagrams with protection, control & interface',
          'CT/PT, battery & earthing sizing calculations',
          'Short circuit, fault level & load flow analysis using ETAP',
          'Relay testing, calibration & coordination',
          'Energy audits with full power/system analysis',
        ],
      },
      {
        heading: 'Lighting & Protection',
        items: [
          'Internal & external façade lighting — industries, malls, hotels, SEZs',
          'High mast & complete illumination solutions',
          'Earthing & lightning protection systems',
          'Testing of transformers, differential & bus-bar protection schemes',
        ],
      },
    ],
  },
  {
    id: 'elv',
    code: 'L-04',
    title: 'IP, CCTV & ACS',
    short: 'Extra low voltage — CCTV, access control, networking, PA, BMS and solar.',
    summary:
      'Integrated ELV and security systems engineered alongside the power design, so cabling, containment and panels are coordinated from day one.',
    groups: [
      {
        heading: 'Security & Communication',
        items: [
          'CCTV security & surveillance systems',
          'Access control systems',
          'Computer networking (IP) systems',
          'Telephone systems',
          'PA & music systems',
        ],
      },
      {
        heading: 'Building Systems',
        items: [
          'Fire detection & alarm systems',
          'Building Management Systems (BMS)',
          'Automation systems',
          'Solar — off-grid & on-grid solutions',
          'AMC contracts for all ELV systems',
        ],
      },
    ],
  },
  {
    id: 'engineering',
    code: 'C-05',
    title: 'Engineering Consultancy',
    short: 'Cost estimation, tendering, specifications and techno-commercial evaluation.',
    summary:
      'Independent design consultancy for owners, architects and PMCs — clash-free coordinated MEPF design and complete pre- and post-tender support.',
    groups: [
      {
        heading: 'Commercial',
        items: [
          'Budget / cost estimation',
          'Quantity take-off',
          'Preparation of pre & post tender documents',
          'Techno-commercial evaluation',
        ],
      },
      {
        heading: 'Technical',
        items: [
          'Specification & contract drafting',
          'Technical evaluation for material selection',
          'CPM & PERT chart preparation',
          'Project management',
          'Liaisoning with Electrical Department',
        ],
      },
    ],
  },
];

export const processSteps = [
  { title: 'Requirement Gathering', text: 'Understanding the client brief, site and statutory needs.' },
  { title: 'Space Planning', text: 'Allocating plant rooms, shafts, risers and service corridors.' },
  { title: 'Concept Design', text: 'System selection, load estimation and design basis report.' },
  { title: 'Tendering', text: 'BOQ, specifications and techno-commercial evaluation.' },
  { title: 'Detail Design', text: 'GFC drawings, calculations and equipment schedules.' },
  { title: 'Clash-free Coordination', text: 'Coordinated MEPF services across all disciplines.' },
  { title: 'On-time Delivery', text: 'Execution, testing, commissioning and handover.' },
];

export const whyUs = [
  { icon: 'Network', title: 'Easy Accessibility', text: 'Direct access to senior engineers — no layers between you and decisions.' },
  { icon: 'PhoneCall', title: 'Responsive Service', text: 'Quick site response for breakdowns, AMC calls and statutory deadlines.' },
  { icon: 'Settings2', title: 'Customised Solutions', text: 'Designs sized to your load, budget and site — not copied from a template.' },
  { icon: 'BookOpen', title: 'Industrial Knowledge', text: 'Pharma, chemical, food, warehousing, hospitality and institutional experience.' },
  { icon: 'Cpu', title: 'Latest Technology', text: 'ETAP power studies, CFD ventilation analysis and modern equipment.' },
  { icon: 'Users', title: 'Qualified Professionals', text: 'In-house design team, senior planning engineers and site engineers.' },
  { icon: 'CalendarClock', title: 'Long-Term Support', text: 'CAMC / AMC contracts that keep your systems compliant for years.' },
] as const;

export const team = [
  'In-house design team',
  'Senior engineers for planning & execution',
  'Project engineers for site execution',
  'Site engineers',
  'In-house electricians, welders & fitters',
  'Outsourced contractor team — 50 to 75 skilled & unskilled labour',
];

export const tools = [
  'Welding machines × 8',
  'Cutter machines — all sizes',
  'Grinding machines',
  'Drilling machines',
  'Hand drilling machines',
  'Bed drilling machines',
  'HVAC tool-kit',
  'General tool-kit',
  'Brazing sets',
  'Gas cutting sets',
  'Vacuum pump',
  'Cladding machines',
  'Grooving machines',
];

export const founder = {
  name: 'Mr. Raju Shukla',
  role: 'Founder',
  qualification: 'Graduate Mechanical Engineer',
  bio: [
    'A Graduate Mechanical Engineer with over 20 years of experience in MEPF services, well versed in designing, planning, execution, testing and commissioning — through to handing over projects within the targeted time, following all specifications, standards and tender conditions.',
    'From 2011 to 2019 he worked with M/s. Cube Construction Engineering Limited, Vadodara, in positions of increasing responsibility, rising to Head of the Department of MEPF Projects and completing more than 28 projects.',
  ],
  highlights: [
    { k: '20+', v: 'Years in MEPF' },
    { k: '28+', v: 'Projects completed' },
    { k: 'HOD', v: 'MEPF, Cube Construction' },
  ],
};

export const projects: Project[] = [
  {
    name: 'Vadodara International Airport — New Terminal',
    location: 'Vadodara',
    sector: 'Aviation',
    scope: 'Complete 11 kV to LT system',
    specs: [
      '3 × 1600 kVA, 11/0.433 kV transformers',
      'HT VCB panel — 5 outgoing',
      '4 × 750 kVA DG sets with 40 ft exhaust chimneys',
      '2500 A LT sandwich bus duct — 320 m',
      'HT/LT cabling — 22,860 m',
      'Cable tray 100–900 mm — 4,200 m',
    ],
  },
  {
    name: 'RR Kabel Limited — Waghodia Plant',
    location: 'Waghodia, Vadodara',
    sector: 'Manufacturing',
    scope: 'Engineering unit power distribution',
    specs: ['3 × 2500 kVA transformers', '3 × HT VCB panels', 'LT PCC / MCC / HVAC / APFC panels', 'UPS & emergency panels, high bay lighting'],
  },
  {
    name: 'Sumandeep Vidyapeeth University',
    location: 'Pipria, Waghodia',
    sector: 'Institutional / Healthcare',
    scope: 'HT/LT distribution incl. OT areas',
    specs: ['2500 kVA transformer', '2 × HT VCB panels', 'LT PCC / MCC / HVAC, UPS & emergency panels', 'Point wiring for regular, UPS, emergency & OT areas'],
  },
  {
    name: 'Merino Industries Limited',
    location: 'Dahej',
    sector: 'Manufacturing',
    scope: 'Whole-plant electrical design & installation',
    specs: ['2 × 1500 kVA transformers', '2 × 750 kVA DG sets', 'PCC / MCC / SDB / LPDB panels', 'High bay lighting at 45 ft'],
  },
  {
    name: 'Apnar Pharma Pvt Ltd',
    location: 'Gavasad, Vadodara',
    sector: 'Pharmaceutical',
    scope: 'SITC — industrial pharma electrical',
    specs: ['1000 kVA transformer', '500 kVA DG set', 'Clean room electrification', 'Med bay lighting at 24 ft'],
  },
  {
    name: 'Dazzy Foods Pvt Ltd',
    location: 'Manjusar, Savli',
    sector: 'Food Processing',
    scope: 'Design, installation, testing & commissioning',
    specs: ['500 kVA transformer', '380 kVA DG set', 'Dual voltage levels — 415 V & 380 V', 'LT PCC / SDB / MLDB / LDB panels'],
  },
  {
    name: 'Sondex Heat Exchangers (I) Pvt Ltd',
    location: 'Manjusar, Savli',
    sector: 'Manufacturing',
    scope: 'Complete industrial electrical & ELV',
    specs: ['LT PCC panel to all DBs', 'High bay & street lighting', 'CCTV & fire alarm system', 'Computer networking'],
  },
  {
    name: 'Hotel Oasis',
    location: 'Surat',
    sector: 'Hospitality',
    scope: 'Design, supply, installation & commissioning',
    specs: ['LT PCC & lighting panels', 'Interior & street lighting', 'Wiring & computer networking'],
  },
  {
    name: 'Trimandir — Dada Bhagwan Temple',
    location: 'Varnama, Vadodara',
    sector: 'Religious / Public',
    scope: 'Electrical & ELV systems',
    specs: ['All types of panels & LT cabling', 'CCTV, telephone & speakers', 'Computer networking & street lighting'],
  },
];

export const clients = [
  'Laxmi Snacks Pvt Ltd (Real Farshan)',
  'Anpasnad Beverages Group',
  'Pratham Properties',
  'Nilamber Infratech LLP (Hotel Hayat)',
  'Rock Man Industries Ltd',
  'Amazon Warehouse — Surat',
  'Jain Muni Seva Ashram',
  'Interplex India Pvt Ltd',
  'Luna Chemicals Industries',
  'Kumar Organic Products Ltd',
  'Bharat Parenterals Limited',
  'Pidilite Industries, Dahej',
  'Meghmani Industries, Dahej',
  'Flint Group, Manjusar',
  'Acme Industries',
  'RR Kabel Limited',
  'Merino Industries',
  'Sumandeep Vidyapeeth',
];
