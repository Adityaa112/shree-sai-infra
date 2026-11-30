/**
 * Single source of truth for all site content.
 * Sources: Shree Sai Infra company profile (PDF) + updated company profile (Oct 2026, DOCX).
 * Edit this file to update text — components only read from it.
 */

export type DisciplineId = 'hvac' | 'fire' | 'electrical' | 'elv' | 'plumbing' | 'engineering';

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

export interface Office {
  type: 'Registered Office' | 'Branch Office';
  city: string;
  lines: string[];
  contact?: { name: string; phone: string };
  /** Shown on the map */
  primary?: boolean;
}

export const company = {
  name: 'Shree Sai Infra',
  tagline: 'MEPF Designers & Contractors',
  established: 2019,
  email: 'shreesaiinfra045@gmail.com',
  /** Web3Forms public access key — contact form submissions are emailed to `email` above. */
  web3formsKey: 'af87b81d-a812-42ac-9e52-3cc5f7b0f1ed',
  phone: '+91 82009 59305',
  phoneRaw: '+918200959305',
  whatsapp: '918200959305',
  mapQuery: 'Chandan Complex, Dabhoi Waghodia Ring Road, Vadodara 390025',
  about: [
    'Shree Sai Infra was established in 2019 with the avowed purpose of providing both Consulting and Contracting Services for Mechanical (Fire Fighting & HVAC), Piping, Plumbing and Electrical projects to clients in the industrial, hospitality, commercial, healthcare and infrastructure sectors.',
    'We distinguish ourselves through highly skilled, multi-disciplinary professional experience — focused on delivering work within budgeted time and cost, following good engineering practices.',
  ],
  attributes: [
    {
      title: 'Management competence',
      text: 'Knowledge and competence in applying and integrating management concepts, tools and techniques — with a team professionally qualified across MEPF disciplines.',
    },
    {
      title: 'Proven track record',
      text: 'Technical competence in managing projects, an understanding of the local environment and a clear vision of how to meet the client’s objectives and manage every interface.',
    },
    {
      title: 'Leadership & communication',
      text: 'Strong skills in communication, team leadership and people management on site and with stakeholders.',
    },
    {
      title: 'Innovation',
      text: 'Effective use of innovative technologies — ETAP, CFD and AutoCAD-based design — and encouraging innovation on every project.',
    },
  ],
  vision:
    'To be the top most leading company renowned for excellence, quality and performance in the global market.',
  mission:
    'To develop new areas of specialization that involve information systems and technology-based solutions.',
};

export const offices: Office[] = [
  {
    type: 'Branch Office',
    city: 'Vadodara',
    lines: ['FF/08, Chandan Complex, Opp. Bank of Baroda', 'Waghodiya – Dabhoi Ring Road, Somatalav', 'Vadodara 390025'],
    contact: { name: 'Mr. Amit Parmar', phone: '+91 81405 87155' },
    primary: true,
  },
  {
    type: 'Registered Office',
    city: 'Vadodara',
    lines: [
      'B/2, Umiyadeep Society, Near Baroda Public School-2',
      'Umeshwar Mahadev Mandir Road, Waghodiya – Dabhoi Ring Road',
      'Vadodara 390019',
    ],
  },
  {
    type: 'Branch Office',
    city: 'Rajkot',
    lines: ['Brahmani Krupa, Opp. Vanman Madhi Chowk', 'Raiya Road, Rajkot'],
    contact: { name: 'Mr. Anand', phone: '+91 90699 15555' },
  },
];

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
          'Kitchen ventilation — scrubbers & air washers',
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
          'FM-200 gas flooding for server rooms / IT centres',
          'Flooding system with detection / tubing for panels & servers',
          'High pressure water mist systems',
          'All types of extinguishers, fire & safety signage',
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
    short: 'All types of HT & LT works — substations up to 66 kV, DG sets, panels, lighting and power studies.',
    summary:
      'Detail engineering, EPC execution and protection testing for complete power systems — from HT yards and 66 kV switchyards down to final point wiring.',
    groups: [
      {
        heading: 'HT & LT Works',
        items: [
          'HT yard & EPC of 66 kV switchyards',
          'HT breakers — VCB / SF-6 / SFU / RMU (MV up to 33 kV)',
          'Transformers — hermetically sealed / dry / oil type, with or without OLTC & RTCC panel',
          'DG sets up to 2500 kVA, AMF & synchronizing panels',
          'LT panels — PCC, MCC, starter, APFC & RTPFC panels',
          'Bus duct up to 8000 A, UPS, AVAR',
          'Automation — DCS / PLC, SCADA-HMI, AC drives & soft starters',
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
          'Industrial & domestic lighting; façade lighting for malls, hotels, SEZs',
          'High mast & complete illumination solutions',
          'Earthing & lightning protection systems',
          'Testing of transformers, differential & bus-bar protection schemes',
          'Liaisoning with Electrical Department',
        ],
      },
    ],
  },
  {
    id: 'elv',
    code: 'L-04',
    title: 'ELV, IP, CCTV & ACS',
    short: 'Fire detection, CCTV, access control, PA, telephone & data, IBMS and solar.',
    summary:
      'Integrated extra-low-voltage and security systems engineered alongside the power design, so cabling, containment and panels are coordinated from day one.',
    groups: [
      {
        heading: 'Safety & Security',
        items: [
          'Fire detection — smoke / heat / multi-function detectors',
          'Fire alarm panels & notification devices',
          'CCTV security & surveillance systems',
          'Access control systems',
        ],
      },
      {
        heading: 'Communication & Building Systems',
        items: [
          'Public address & music systems',
          'Telephone and data / IP networking systems',
          'IBMS / BMS — integrated building management',
          'Solar — off-grid & on-grid solutions',
          'AMC contracts for all ELV systems',
        ],
      },
    ],
  },
  {
    id: 'plumbing',
    code: 'P-05',
    title: 'Plumbing Works',
    short: 'WTP / STP plants, hot water systems, water supply, drainage and sanitary installations.',
    summary:
      'The “P” in MEPF — water treatment, supply and drainage designed and executed with the same coordination as our mechanical and electrical services.',
    groups: [
      {
        heading: 'Plants & Systems',
        items: [
          'WTP — water treatment plants',
          'STP — sewage treatment plants',
          'Hot water systems — solar & heat pumps',
        ],
      },
      {
        heading: 'Networks & Fixtures',
        items: [
          'Water supply systems',
          'Drainage systems',
          'Plumbing & sanitary fixture installation',
        ],
      },
    ],
  },
  {
    id: 'engineering',
    code: 'C-06',
    title: 'Engineering Consultancy',
    short: 'Cost estimation, tendering, specifications and techno-commercial evaluation.',
    summary:
      'Independent design consultancy for owners, architects and PMCs — clash-free coordinated MEPF design in AutoCAD, with complete pre- and post-tender support.',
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
          'Detail design & as-built drawings in AutoCAD (Electrical & HVAC)',
          'Specification & contract drafting',
          'Technical evaluation for material selection',
          'CPM & PERT chart preparation',
          'Cost-effective design, planning & execution of MEPF work',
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
  { icon: 'BookOpen', title: 'Industrial Knowledge', text: 'Healthcare, pharma, chemical, food, warehousing, hospitality and institutional experience.' },
  { icon: 'Cpu', title: 'Latest Technology', text: 'ETAP power studies, CFD ventilation analysis and AutoCAD-based detail design.' },
  { icon: 'Users', title: 'Qualified Professionals', text: 'In-house design team, senior planning engineers and site engineers.' },
  { icon: 'CalendarClock', title: 'Long-Term Support', text: 'CAMC / AMC contracts that keep your systems compliant for years.' },
] as const;

export const team = [
  'In-house design team — engineers & draftsmen',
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
  'AutoCAD design workstations',
];

export const founder = {
  name: 'Mr. Raju Shukla',
  role: 'Founder',
  qualification: 'B.Tech (Mechanical)',
  bio: [
    'A Graduate Mechanical Engineer with over 20 years of experience in MEPF services, well versed in designing, planning, execution, testing and commissioning — through to handing over projects within the targeted time, following all specifications, standards and tender conditions.',
    'From 2011 to 2019 he worked with M/s. Cube Construction Engineering Limited, Vadodara, in positions of increasing responsibility, rising to Head of the Department of MEPF Projects and completing more than 28 projects.',
  ],
  highlights: [
    { k: '20+', v: 'Years in MEPF' },
    { k: '28+', v: 'Projects completed' },
    { k: 'HOD', v: 'MEPF, Cube Construction' },
  ],
  career: [
    { period: '2019 – Present', org: 'Shree Sai Infra', text: 'Founded the firm to provide MEPF consulting and contracting.' },
    { period: '2011 – 2019', org: 'Cube Construction Engineering Ltd.', text: 'Head of Department — MEPF Projects. 28+ projects completed.' },
    { period: '2006 – 2011', org: 'Future Group', text: 'Executed MEP for malls and multiplexes in various cities.' },
    { period: 'Earlier', org: 'Multinational hotel groups', text: 'Established hotels in various cities.' },
  ],
  /** Projects led by the founder while at Cube Construction (not Shree Sai Infra projects). */
  trackRecord: [
    {
      category: 'Major Hospitals',
      items: [
        { name: 'Sola Civil Hospital, Ahmedabad', detail: '500 TR HVAC & fire fighting' },
        { name: 'Medical College & Hospital, Gotri, Vadodara', detail: '1200 TR chilled water & VRF, fire fighting, elevators, BMS' },
        { name: 'Stem Cell Hospital, Surat', detail: '750 TR chilled water, fire fighting, elevators, BMS' },
        { name: 'Civil Hospital Asarwa & U.N. Mehta Hospital', detail: 'All MEP services' },
      ],
    },
    {
      category: 'Commercial & Residential',
      items: [
        { name: 'Central Bus Port, Vadodara', detail: 'MEP services' },
        { name: 'GSRTC Ranip Bus Port, Ahmedabad', detail: 'MEP services' },
        { name: 'Gujarat Housing Board', detail: 'Ahmedabad / Surat / Vadodara' },
      ],
    },
    {
      category: 'Educational Institutes',
      items: [
        { name: 'Gujarat National Law University', detail: 'Gandhinagar' },
        { name: 'Gujarat Forensic Science University', detail: 'Gandhinagar' },
      ],
    },
  ],
};

/** Shree Sai Infra's own MEPF projects. */
export const mepfProjects = {
  completed: [
    { name: 'Rainbow Hospital', location: 'Sama – Savli Road, Vadodara', sector: 'Healthcare' },
    { name: 'Dhiraj Hospital', location: 'Vadodara', sector: 'Healthcare' },
    { name: 'Nand Hospital', location: 'Vadodara', sector: 'Healthcare' },
    { name: 'High Speed Railway Project — Hostel Building', location: 'Vadodara', sector: 'Infrastructure' },
    { name: 'Robotics Science Museum', location: 'Ahmedabad', sector: 'Public / Institutional' },
    { name: 'Surat Municipal Corporation (EWS-II)', location: 'Surat', sector: 'Government Housing' },
    { name: 'PGL — Ansa Deco Glass Pvt. Ltd.', location: 'Kosamba', sector: 'Industrial' },
    { name: 'Darshanam Aagman', location: 'Waghodiya Road, Vadodara', sector: 'Residential' },
  ],
  ongoing: [
    { name: 'Sukhi Hospital', location: 'Vadodara', sector: 'Healthcare' },
    { name: 'IOCL', location: 'New Delhi', sector: 'Oil & Gas' },
  ],
};

/** Electrical portfolio with detailed scope. */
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

/** Fire products supplied & installed. */
export const fireProducts = [
  {
    group: 'Hydrant & Hose',
    items: ['Landing valves', 'Hose cabinets (single & double door)', 'Fire hoses', 'Branch pipes & nozzles', 'Hose reels', 'Fire brigade inlets (2/4-way)', 'Y-connectors'],
  },
  {
    group: 'Sprinkler & Valves',
    items: ['Sprinkler heads — pendant / upright / sidewall', 'Alarm valve assemblies', 'Ball & isolation valves', 'Pressure gauges', 'Pressure switches'],
  },
  {
    group: 'Pumps & Panels',
    items: ['Main electric fire pumps', 'Vertical multistage jockey pumps', 'Diesel engine pump sets', 'Fire pump control panels'],
  },
  {
    group: 'Detection & Suppression',
    items: ['Addressable & conventional fire alarm panels', 'Smoke / heat / multi-sensor detectors', 'Hooters, MCPs & notification devices', 'Gas suppression — FM-200 / NOVEC / clean agent'],
  },
  {
    group: 'Safety Equipment',
    items: ['All types of fire extinguishers & stands', 'Fire buckets & fire axes', 'Fire & safety signage', 'Fire evacuation plans'],
  },
];

export const standards = ['UL Listed', 'FM Approved', 'NFPA', 'NBC-16', 'TAC'];

/** Authorized dealerships listed in the company profile. */
export const dealerships = [
  { name: 'Carrier', category: 'Air conditioning' },
  { name: 'Toshiba Carrier', category: 'VRF & air conditioning' },
  { name: 'Edwards', category: 'Fire detection & alarm' },
  { name: 'Gloster', category: 'Fire hoses' },
  { name: 'Safe Pro', category: 'Fire protection' },
  { name: 'Shakun', category: 'Fire & safety equipment' },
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
  'IOCL',
  'Surat Municipal Corporation',
  'Rainbow Hospital',
  'Ansa Deco Glass (PGL)',
];
