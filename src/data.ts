import {
  ClientLogo,
  FaqItem,
  HistoryMilestone,
  ProcessStep,
  ProjectItem,
  ReportMetric,
  ServiceTab
} from './types';

export const COMPANY_INFO = {
  name: 'DRS Marine Consultancy',
  shortName: 'DRS Marine Consultancy',
  slogan: 'It is not about ideas. It is about making ideas happen.',
  logo: '/assets/webp/logo_8d360307.webp',
  heroRender: '/assets/webp/6_-_Copy_930544e9.webp',
  phoneDisplay: '+91 98675 96573',
  phoneHref: 'tel:+919867596573',
  whatsappHref:
    'https://wa.me/919867596573?text=Hello%20DRS%20Marine%20Consultancy%2C%20I%20have%20an%20enquiry.',
  email: 'drsmarineconsultancy@gmail.com',
  emailHref: 'mailto:drsmarineconsultancy@gmail.com',
  mumbaiOffice: '601, A-Wing, Orchid Tower, Simla Park, Kausa, Mumbai 400612',
  registeredOffice: 'H No. 289, Prabhat Colony, Chas, Bokaro, Jharkhand 827013',
  reportPdfUrl: '/assets/aistudio/DRS-26-10-09_Structural_Analysis_of_Buoy_R0_82c46641.pdf'
} as const;

export const MARQUEE_WORDS: readonly string[] = [
  'Ship design',
  'Naval architecture',
  'New building supervision',
  'Marine surveys',
  'Stability booklets',
  'Offshore engineering',
  'Making ideas happen'
];

export const ABOUT_HIGHLIGHTS: readonly { icon: 'calendar' | 'doc' | 'yard' | 'globe'; text: string }[] = [
  { icon: 'calendar', text: 'Working in ship design since 2010' },
  { icon: 'doc', text: 'Around 150 vessels registered under MMB' },
  { icon: 'yard', text: "Team from India's leading shipyards" },
  { icon: 'globe', text: 'Indian and international clients' }
];

export const HISTORY_MILESTONES: readonly HistoryMilestone[] = [
  { period: '2010', text: 'The company starts as J D Associates.' },
  {
    period: '2012 to 2014',
    text: 'J D Associates is registered on the naval architects panel.'
  },
  { period: '2017', text: 'The company is revamped as DRS Marine Consultancy.' }
];

export const SERVICE_TABS: readonly ServiceTab[] = [
  {
    id: 'design',
    label: 'Design & Engineering',
    shortLabel: 'Design',
    summary:
      'Our team works across conceptual, basic and detailed ship design. We identify the design requirements, weigh the physical, economic, technological and operational aspects, and prepare a concept design with outline specifications that balances design and operational capability.',
    groups: [
      {
        title: 'Conceptual design',
        items: [
          'Principal particulars, general arrangement and design concept',
          'Outline technical specifications',
          'Supply, trading and transportation feasibility',
          'Preliminary calculations for class compliance',
          'Estimation of steel weight',
          'Seakeeping and powering characteristics',
          'Propulsion package selection basis',
          'Speed specifications',
          'Quantity and capacity of machinery',
          'Equipment package'
        ]
      },
      {
        title: 'Basic and initial design',
        items: [
          'Hull form design and optimisation',
          'Detailed technical specifications',
          'Finalised general arrangement',
          'Hydrostatics and stability calculations',
          'Main scantling computations',
          'Structural design',
          'Equipment selection and machinery design',
          'Safety and navigation',
          'Ship system schematics',
          'Electrical system design'
        ]
      },
      {
        title: 'Production and detailed design',
        items: [
          'Product hierarchy: assembly sequence and build strategy',
          'Hull: complex surface models and pin jig drawings',
          'Structure: plate parts, stiffeners, corrugated plates',
          'Weld management and welding schedules',
          'Nesting and profile files',
          'Statutory plans (safety plan), manuals and outfit'
        ]
      },
      {
        title: 'Vessel structural analysis',
        items: [
          'Global finite element analysis (FEM)',
          'Longitudinal strength analysis',
          'Stress analysis for static and dynamic loading',
          'Vibration analysis',
          'Fatigue analysis',
          'Life-extension studies'
        ]
      },
      {
        title: 'Offshore engineering',
        items: [
          'FPSO basic design and engineering',
          'Green water analysis',
          'Spread mooring analysis',
          'Tandem offloading analysis',
          'DP capability study',
          'Mooring buoy structural analysis'
        ]
      },
      {
        title: 'Conversion and modelling',
        items: [
          'Vessel conversion design',
          'Design modification',
          'Vessel hull modelling'
        ]
      }
    ],
    shots: [
      {
        src: '/assets/webp/1_50b0bd14.webp',
        alt: 'General arrangement drawing of a tug',
        caption: 'General arrangement drawing of a tug'
      },
      {
        src: '/assets/webp/2_ccb2b352.webp',
        alt: 'Finite element analysis result of a structure',
        caption: 'Finite element analysis (FEM) stress plot'
      },
      {
        src: '/assets/webp/3_fcbf1568.webp',
        alt: 'Stress analysis plot of a tubular member',
        caption: 'Stress analysis plot of a tubular member'
      }
    ]
  },
  {
    id: 'newbuild',
    label: 'New Building Projects',
    shortLabel: 'New Build',
    summary:
      'A team of marine engineers, naval architects, production engineers, electrical engineers and senior ship officers manages each new building project. They bring both shipbuilding and operational experience, so vessels suit commercial requirements and stay practical to operate. From concept to delivery and after, clients get disciplined, professional project management.',
    groups: [
      {
        title: 'Pre-contract',
        items: [
          'Technical specification review',
          'Equipment package review',
          'Shipyard evaluation and selection',
          'Shipbuilding contract review'
        ]
      },
      {
        title: 'Post-contract',
        items: [
          'Design and drawing appraisal',
          'Site supervision and reporting',
          'Commissioning, dock and sea trials assistance'
        ]
      }
    ],
    shots: [
      {
        src: '/assets/webp/5_9109cce5.webp',
        alt: 'Isometric drawing of a modular jack-up barge',
        caption: 'Isometric drawing of a modular jack-up barge'
      }
    ]
  },
  {
    id: 'naval',
    label: 'Naval Architecture',
    shortLabel: 'Naval Arch.',
    summary:
      'Calculations, booklets, manuals and plans prepared to class and statutory requirements.',
    groups: [
      {
        twoColumn: true,
        items: [
          'Scantling computations',
          'Steel renewal computations',
          'Rule-based calculations',
          'Damage stability and probabilistic damage stability analysis',
          'Stability booklets to IMO, MARPOL or other statutory criteria',
          'Loading manual',
          'Sea fastening calculations',
          'Tonnage and freeboard calculations',
          'Loadline calculations',
          'Deadweight survey and inclining experiments',
          'Statutory manuals',
          'Customised manuals',
          'Preparation of ship plans',
          'Ship plan digitisation'
        ]
      }
    ],
    shots: [
      {
        src: '/assets/webp/7_0503318b.webp',
        alt: '3D stability model of a hull',
        caption: '3D stability model of a hull'
      },
      {
        src: '/assets/webp/8_489d4850.webp',
        alt: 'Compartment model of a vessel',
        caption: 'Compartment model of a vessel'
      },
      {
        src: '/assets/webp/9_413b4f79.webp',
        alt: 'GZ righting lever curve',
        caption: 'GZ righting lever curve'
      },
      {
        src: '/assets/webp/10_8d5d8d57.webp',
        alt: 'Ship plan drawing',
        caption: 'Ship tank plan drawing'
      }
    ]
  },
  {
    id: 'marine',
    label: 'Marine & Engineering',
    shortLabel: 'Marine Eng.',
    summary:
      'Value-adding marine engineering services that reduce downtime and the workload on both ship and shore staff.',
    groups: [
      {
        twoColumn: true,
        items: [
          'Vessel pre-purchase inspections',
          'Vessel life-extension studies',
          'Vessel upgradation studies',
          'Dry dock and repair superintending assistance',
          'Shipboard surveys and inspections',
          'Vessel condition assessment',
          'Shore-based surveys and inspections',
          'Logistics management'
        ]
      }
    ],
    shots: [
      {
        src: '/assets/webp/11_c35c1e45.webp',
        alt: 'Harbour tug alongside a container terminal',
        caption: 'Harbour tug alongside a container terminal'
      }
    ]
  }
];

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: 'Requirements',
    description:
      'We identify the design requirements and weigh the physical, economic, technological and operational aspects.'
  },
  {
    number: '02',
    title: 'Concept design',
    description:
      'Principal particulars, general arrangement and outline specifications, with preliminary class calculations.'
  },
  {
    number: '03',
    title: 'Basic design',
    description:
      'Hull form, stability, scantlings, structure, machinery and ship system schematics.'
  },
  {
    number: '04',
    title: 'Detailed design',
    description:
      'Production drawings, build strategy, weld schedules, nesting files, statutory plans and manuals.'
  },
  {
    number: '05',
    title: 'Build and trials',
    description:
      'Site supervision and reporting, then commissioning, dock trials and sea trials assistance.'
  }
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'fiber-boat',
    title: 'Fibre Boat',
    group: 'done',
    label: '',
    image: '/assets/webp/1_bf0c5670.webp',
    description: 'Hull form lines, stability calculations, and technical registration documentation.'
  },
  {
    id: 'flat-top-barge',
    title: 'Flat Top Barge',
    group: 'done',
    label: '',
    image: '/assets/webp/2_7dfaedcf.webp',
    description: 'Basic design, scantlings, and structural steel engineering package.'
  },
  {
    id: 'hopper-barge-done',
    title: 'Hopper Barge',
    group: 'done',
    label: '',
    image: '/assets/webp/3_64a30345.webp',
    description: 'Hull design, stability booklet, and statutory approval drawings.'
  },
  {
    id: 'tarakshya',
    title: 'Tarakshya',
    group: 'done',
    label: '',
    image: '/assets/webp/4_9a181c20.webp',
    description: 'Engineering drawings and class compliance documentation.'
  },
  {
    id: 'tug-2',
    title: 'Tug 2',
    group: 'done',
    label: '',
    image: '/assets/webp/5_821c9518.webp',
    description: 'General arrangement, hull structure, and powering verification.'
  },
  {
    id: 'dock-gates',
    title: 'Dock Gates',
    group: 'done',
    label: '',
    image: '/assets/webp/6_60702eb2.webp',
    description: 'Structural steel design and hydrostatic pressure verification.'
  },
  {
    id: 'yamuna-1',
    title: 'Yamuna 1',
    group: 'done',
    label: '',
    image: '/assets/webp/7_961396a4.webp',
    description: 'Inland vessel technical drawings and statutory compliance package.'
  },
  {
    id: 'modular-jackup-barge',
    title: 'Modular Jack-Up Barge',
    group: 'other',
    label: '',
    image: '/assets/webp/8_a76e7c8a.webp',
    description: 'Modular pontoon layout and leg-well structural engineering.'
  },
  {
    id: 'crane-barge',
    title: 'Crane Barge',
    group: 'other',
    label: '',
    image: '/assets/webp/9_223421f4.webp',
    description: 'Heavy-lift deck layout, stability check, and under-deck reinforcement.'
  },
  {
    id: '15m-fibre-boat',
    title: '15 m Fibre Boat',
    group: 'other',
    label: '',
    image: '/assets/webp/10_f031e4be.webp',
    description: 'Composite hull form lines and stability booklet preparation.'
  },
  {
    id: 'locking-pin-analysis',
    title: 'Locking Pin Analysis',
    group: 'other',
    label: '',
    image: '/assets/webp/11_df50eba6.webp',
    description: 'Finite element stress and shear verification of jacking pin assemblies.'
  },
  {
    id: 'elevated-analysis',
    title: 'Elevated Analysis',
    group: 'other',
    label: '',
    image: '/assets/webp/12_1376a02f.webp',
    description: 'Global elevated structural FEA under environmental platform loads.'
  },
  {
    id: 'hopper-barge-other',
    title: 'Hopper Barge',
    group: 'other',
    label: '',
    image: '/assets/webp/13_7a41a9d6.webp',
    description: 'Structural arrangement optimisation and hydrodynamic assessment.'
  },
  {
    id: 'mooring-buoy-4m',
    title: 'Structural Analysis of 4 m Mooring Buoy',
    group: 'other',
    label: '',
    image: '/assets/webp/17_acdef2da.webp',
    description: 'FEA structural verification — report DRS-26-10-09 (ALHW / MSz Offshore).'
  },
  {
    id: 'mooring-analysis-150m',
    title: 'Mooring Analysis of 150 m Vessel with Buoy',
    group: 'other',
    label: '',
    image: '/assets/webp/18_6059dcdb.webp',
    description: 'Dynamic mooring line tension and station-keeping simulation.'
  }
];

export const FEATURED_REPORT = {
  docNo: 'DRS-26-10-09',
  rev: 'Rev 00 · 20 Nov 2026',
  title: 'Structural Analysis of 4 m Mooring Buoy',
  client: 'ALHW - Kavaratti / MSz Offshore',
  drawingRef: 'MSZ-26-10-02 (6 sheets · IS 2062 Grade A)',
  pdfUrl: COMPANY_INFO.reportPdfUrl,
  previewImage: '/assets/webp/17_acdef2da.webp',
  renderImage: '/assets/webp/6_-_Copy_930544e9.webp',
  metrics: [
    {
      label: 'Max Mooring Stress',
      value: '86 MPa',
      detail: 'Load Case 1 (200 kN line · 2000 kN eye plate)'
    },
    {
      label: 'Max Deformation',
      value: '1.01 mm',
      detail: 'Static hydrostatic + mooring load case'
    },
    {
      label: 'Lifting Stress (DAF 2.2)',
      value: '39 MPa',
      detail: 'Vertical accel. 21.582 m/s² · 0.17 mm def.'
    },
    {
      label: 'Steel Weight Est.',
      value: '5,573.9 kg',
      detail: 'Ø 4 m · Depth 3.65 m · Draught 1.8 m'
    }
  ] as readonly ReportMetric[],
  metocean: [
    { label: 'Water depth', value: '30 m' },
    { label: 'Sig. wave height', value: '4 m' },
    { label: 'Peak period', value: '8 sec' },
    { label: 'Wind speed', value: '23 m/s (80 km/hr)' },
    { label: 'Current speed', value: '5 knots' },
    { label: 'Prepared / Approved', value: 'BP / RK' }
  ]
} as const;

export const LEADER_PROFILE = {
  name: 'Mr. Ranjeet Kumar',
  role: 'Naval Architect',
  image: '/assets/webp/ranjeet-kumar_4a2889a5.webp',
  bio: 'M.Tech in Naval Architecture from IIT Kharagpur, with 18 years in project development, design and construction of offshore structures. He started at Bharati Shipyard on container vessels, bulk carriers, jack-up rigs, defence vessels and tugs, headed design and quality control at SHM Shipcare, and managed the FSRU LNG terminal project at H-Energy (Hiranandani Group). He has published a paper on super-cavitating propeller design and applied for a patent on a floating barge-based solar energy project.'
} as const;

export const CLIENT_LOGOS: readonly ClientLogo[] = [
  { name: 'Punj Lloyd', src: '/assets/webp/1_ad0f2a2c.webp' },
  { name: 'Comacoe', src: '/assets/webp/2_d61d707f.webp' },
  { name: 'Bharati Shipyard Limited', src: '/assets/webp/3_9f289ac9.webp' },
  { name: 'Rock & Reef Dredging', src: '/assets/webp/4_3bcaa6cb.webp' },
  { name: 'Fugro', src: '/assets/webp/5_40220d0e.webp' },
  { name: 'Gujarat Maritime Board', src: '/assets/webp/6_89504e17.webp' },
  { name: 'Manavi Tech Marine International', src: '/assets/webp/7_9aec0b78.webp' },
  { name: 'Modest Infrastructure', src: '/assets/webp/8_88fd426f.webp' },
  { name: 'PCF', src: '/assets/webp/9_8edab7c0.webp' },
  { name: 'RINA Services', src: '/assets/webp/10_4919b64c.webp' },
  { name: 'Vijay Mistry Construction', src: '/assets/webp/11_e889b182.webp' }
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'what-we-do',
    category: 'Marine Services',
    question: 'What marine services does DRS Marine Consultancy provide?',
    answer:
      'DRS Marine Consultancy is a full-service marine consultancy and ship design company based in Mumbai, India. Our core marine services include conceptual, basic and detailed ship design, naval architecture calculations, stability booklets, Finite Element Analysis (FEA), offshore mooring analysis, new building project supervision, marine surveys, pre-purchase inspections, dry dock superintending, vessel condition assessment and Maharashtra Maritime Board (MMB) vessel registration drawings.'
  },
  {
    id: 'why-choose-drs',
    category: 'Company & Contact',
    question: 'Why choose DRS Marine Consultancy for marine consultancy in Mumbai and India?',
    answer:
      'DRS Marine Consultancy has been active in ship design and naval architecture since 2010 and is led by naval architect Mr. Ranjeet Kumar (M.Tech, IIT Kharagpur) alongside engineers from leading Indian shipyards. With around 150 vessels registered under the Maharashtra Maritime Board and experience across offshore structures, tugs, barges and marine surveys, we deliver practical, class-compliant engineering for ship owners, shipyards and dredging contractors across India and internationally.'
  },
  {
    id: 'mmb-registration',
    category: 'Registration & Surveys',
    question: 'Can you prepare drawings for Maharashtra Maritime Board (MMB) vessel registration?',
    answer:
      'Yes. Inland vessels operating under the jurisdiction of the Maharashtra Maritime Board must be registered through the Regional Port Officer with approved technical documentation. DRS Marine Consultancy specialises in preparing general arrangement drawings, lines plans, tank plans, safety plans, stability calculations and statutory documentation for MMB vessel registration, with around 150 vessels already registered through our work. We also support clients working with authorities such as the Gujarat Maritime Board.'
  },
  {
    id: 'vessel-types',
    category: 'Design & FEA',
    question: 'Which types of vessels and marine structures does DRS Marine Consultancy design?',
    answer:
      'We design and engineer flat top barges, hopper barges, heavy-lift crane barges, modular jack-up barges, harbour tugs, fibre boats (including 15 m composite boats), inland vessels, dock gates and steel mooring buoys. Our team also brings shipyard and offshore experience across container vessels, bulk carriers, defence vessels, jack-up rigs and FPSO / FSRU offshore projects.'
  },
  {
    id: 'ship-design-stages',
    category: 'Design & FEA',
    question: 'Do you handle conceptual, basic and detailed production ship design?',
    answer:
      'Yes. In conceptual design we prepare principal particulars, general arrangement, outline specifications, steel weight estimates, powering and propulsion selection. In basic design we deliver hull form optimisation, hydrostatics, stability, scantlings, structural design, machinery and electrical schematics. In production and detailed design we supply build strategies, assembly sequences, complex hull surface models, pin jig drawings, plate and stiffener parts, weld schedules, nesting files and statutory safety plans.'
  },
  {
    id: 'naval-calculations',
    category: 'Marine Services',
    question: 'Which naval architecture calculations, stability booklets and manuals do you prepare?',
    answer:
      'Our naval architecture services cover scantling and steel renewal computations, rule-based calculations, damage stability and probabilistic damage stability analysis, IMO- and MARPOL-compliant stability booklets, loading manuals, sea fastening calculations, tonnage, freeboard and loadline calculations, deadweight surveys, inclining experiments, statutory and customised manuals, ship plan preparation and digitisation of existing ship plans.'
  },
  {
    id: 'fea-mooring-analysis',
    category: 'Design & FEA',
    question: 'Do you provide Finite Element Analysis (FEA), structural analysis and mooring analysis?',
    answer:
      'Yes. We perform global finite element analysis (FEM), longitudinal strength analysis, static and dynamic stress verification, vibration analysis, fatigue analysis, life-extension studies, locking pin shear checks and elevated jack-up structural analysis. Our offshore engineering scope includes FPSO basic design, green water analysis, spread mooring analysis, tandem offloading analysis, dynamic positioning (DP) capability studies and mooring buoy structural analysis such as our 4 m steel mooring buoy report (DRS-26-10-09) and 150 m vessel mooring simulation.'
  },
  {
    id: 'newbuild-supervision',
    category: 'Marine Services',
    question: 'Do you supervise new building projects at shipyards from contract to sea trials?',
    answer:
      'Yes. Before contract signing, our marine engineers, naval architects, electrical and production engineers review technical specifications, equipment packages and shipbuilding contracts, and assist with shipyard evaluation and selection. After contract signing, we carry out design and drawing appraisal, on-site shipyard supervision with regular progress reporting, commissioning support, dock trials and sea trials assistance.'
  },
  {
    id: 'surveys-inspections',
    category: 'Registration & Surveys',
    question: 'Do you carry out marine surveys, pre-purchase inspections and dry dock supervision?',
    answer:
      'Yes. Our marine and engineering services include vessel pre-purchase inspections, shipboard and shore-based surveys and inspections, vessel condition assessments, vessel upgradation and life-extension studies, dry dock and repair superintending assistance and marine logistics management to reduce downtime for both ship and shore staff.'
  },
  {
    id: 'vessel-conversion',
    category: 'Design & FEA',
    question: 'Can you help with vessel conversion, modification and 3D hull modelling?',
    answer:
      'Yes. DRS Marine Consultancy supports existing vessel conversion design, deck and structural modifications, crane or equipment installation reinforcement, steel renewal checks and complete 3D vessel hull modelling so owners can upgrade vessels safely while maintaining statutory and class compliance.'
  },
  {
    id: 'class-compliance',
    category: 'Registration & Surveys',
    question: 'Do your designs comply with classification society rules, IMO and MARPOL criteria?',
    answer:
      'Yes. All ship design drawings, stability booklets, scantling calculations, structural FEA reports and safety plans are prepared in accordance with applicable classification society rules and international and Indian statutory frameworks including IMO, MARPOL, IS 2062 steel standards, Maharashtra Maritime Board and port authority requirements.'
  },
  {
    id: 'service-areas',
    category: 'Company & Contact',
    question: 'Which cities and regions does DRS Marine Consultancy serve?',
    answer:
      'From our office in Mumbai, Maharashtra and registered office in Bokaro, Jharkhand, we serve ship owners, shipyards, ports and offshore operators across Mumbai, Navi Mumbai, Thane, Alibaug, Goa, Gujarat, India’s east and west coasts, inland waterways and international marine projects.'
  },
  {
    id: 'company-history',
    category: 'Company & Contact',
    question: 'How is DRS Marine Consultancy connected to J D Associates?',
    answer:
      'The company began operations in 2010 as J D Associates and was registered on the naval architects panel between 2012 and 2014. In 2017 the firm was revamped and expanded as DRS Marine Consultancy, continuing the same engineering legacy with broader ship design, offshore analysis and marine project management capabilities.'
  },
  {
    id: 'contact',
    category: 'Company & Contact',
    question: 'How can I request a quote or contact DRS Marine Consultancy in Mumbai?',
    answer:
      'You can call or WhatsApp +91 98675 96573, email drsmarineconsultancy@gmail.com, or use the Get a Quote form on this website for ship design, naval architecture, stability booklets, FEA analysis, marine surveys or MMB registration. Our Mumbai office is located at 601, A-Wing, Orchid Tower, Simla Park, Kausa, Mumbai 400612, Maharashtra, India.'
  }
];

export const SERVICE_OPTIONS: readonly string[] = [
  'Design & Engineering',
  'New Building Projects',
  'Naval Architecture',
  'Marine & Engineering',
  'Maharashtra Maritime Board registration',
  'Something else'
];
