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
  name: 'D R S Marine Consultancy',
  shortName: 'DRS Marine Consultancy',
  slogan: 'It is not about ideas. It is about making ideas happen.',
  logo: '/assets/aistudio/logo_8d360307.png',
  heroRender: '/assets/aistudio/6_-_Copy_930544e9.png',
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
  { period: '2017', text: 'The company is revamped as D R S Marine Consultancy.' }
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
          'Sea keeping and powering characteristics',
          'Propulsion package selection basis',
          'Speed specifications',
          'Quantity and capacity of machinery',
          'Equipment package'
        ]
      },
      {
        title: 'Basic and initial design',
        items: [
          'Hull form design and optimization',
          'Detailed technical specifications',
          'Finalized general arrangement',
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
          'Life extension studies'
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
          'Vessel hull modeling'
        ]
      }
    ],
    shots: [
      {
        src: '/assets/aistudio/1_50b0bd14.jpg',
        alt: 'General arrangement drawing of a tug',
        caption: 'General arrangement drawing of a tug'
      },
      {
        src: '/assets/aistudio/2_ccb2b352.jpg',
        alt: 'Finite element analysis result of a structure',
        caption: 'Finite element analysis (FEM) stress plot'
      },
      {
        src: '/assets/aistudio/3_fcbf1568.jpg',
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
        title: 'Pre contract',
        items: [
          'Technical specification review',
          'Equipment package review',
          'Shipyard evaluation and selection',
          'Shipbuilding contract review'
        ]
      },
      {
        title: 'Post contract',
        items: [
          'Design and drawing appraisal',
          'Site supervision and reporting',
          'Commissioning, dock and sea trials assistance'
        ]
      }
    ],
    shots: [
      {
        src: '/assets/aistudio/5_9109cce5.jpg',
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
          'Rule based calculations',
          'Damage stability and probabilistic damage stability analysis',
          'Stability booklets to IMO, MARPOL or other statutory criteria',
          'Loading manual',
          'Sea fastening calculations',
          'Tonnage and freeboard calculations',
          'Loadline calculations',
          'Deadweight survey and inclining experiments',
          'Statutory manuals',
          'Customized manuals',
          'Preparation of ship plans',
          'Ship plans digitization'
        ]
      }
    ],
    shots: [
      {
        src: '/assets/aistudio/7_0503318b.jpg',
        alt: '3D stability model of a hull',
        caption: '3D stability model of a hull'
      },
      {
        src: '/assets/aistudio/8_489d4850.jpg',
        alt: 'Compartment model of a vessel',
        caption: 'Compartment model of a vessel'
      },
      {
        src: '/assets/aistudio/9_413b4f79.jpg',
        alt: 'GZ righting lever curve',
        caption: 'GZ righting lever curve'
      },
      {
        src: '/assets/aistudio/10_8d5d8d57.jpg',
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
          'Vessel life extension studies',
          'Vessel upgradation studies',
          'Dry dock and repair superintending assistance',
          'Shipboard surveys and inspections',
          'Vessel condition assessment',
          'Shore based surveys and inspections',
          'Logistics management'
        ]
      }
    ],
    shots: [
      {
        src: '/assets/aistudio/11_c35c1e45.jpg',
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
    title: 'Fiber Boat',
    group: 'done',
    label: 'Completed',
    image: '/assets/aistudio/1_bf0c5670.jpg',
    description: 'Completed naval architecture design and technical documentation for a fibre vessel.'
  },
  {
    id: 'flat-top-barge',
    title: 'Flat Top Barge',
    group: 'done',
    label: 'Completed',
    image: '/assets/aistudio/2_7dfaedcf.jpg',
    description: 'Basic and structural engineering delivery for a flat top deck cargo barge.'
  },
  {
    id: 'hopper-barge-done',
    title: 'Hopper Barge',
    group: 'done',
    label: 'Completed',
    image: '/assets/aistudio/3_64a30345.jpg',
    description: 'Dredging hopper barge hull design, stability, and statutory drawings.'
  },
  {
    id: 'tarakshya',
    title: 'Tarakshya',
    group: 'done',
    label: 'Completed',
    image: '/assets/aistudio/4_9a181c20.jpg',
    description: 'Vessel engineering and documentation completed for Tarakshya.'
  },
  {
    id: 'tug-2',
    title: 'Tug 2',
    group: 'done',
    label: 'Completed',
    image: '/assets/aistudio/5_821c9518.jpg',
    description: 'General arrangement, hull structure, and naval architecture for Tug 2.'
  },
  {
    id: 'dock-gates',
    title: 'Dock Gates',
    group: 'done',
    label: 'Completed',
    image: '/assets/aistudio/6_60702eb2.jpg',
    description: 'Structural steel design and hydrostatic verification for dock gates.'
  },
  {
    id: 'yamuna-1',
    title: 'Yamuna 1',
    group: 'done',
    label: 'Completed',
    image: '/assets/aistudio/7_961396a4.jpg',
    description: 'Inland vessel design and statutory compliance package for Yamuna 1.'
  },
  {
    id: 'modular-jackup-barge',
    title: 'Modular Jackup Barge',
    group: 'other',
    label: 'Other project',
    image: '/assets/aistudio/8_a76e7c8a.jpg',
    description: 'Modular pontoon and leg-well engineering for jack-up barge operations.'
  },
  {
    id: 'crane-barge',
    title: 'Crane Barge',
    group: 'other',
    label: 'Other project',
    image: '/assets/aistudio/9_223421f4.jpg',
    description: 'Heavy-lift deck crane barge layout, stability, and under-deck reinforcement.'
  },
  {
    id: '15m-fibre-boat',
    title: '15 m Fibre Boat',
    group: 'other',
    label: 'Other project',
    image: '/assets/aistudio/10_f031e4be.jpg',
    description: '15 m composite fibre boat hull form and stability booklet preparation.'
  },
  {
    id: 'locking-pin-analysis',
    title: 'Locking Pin Analysis',
    group: 'other',
    label: 'Other project',
    image: '/assets/aistudio/11_df50eba6.jpg',
    description: 'Finite element stress and shear verification of jacking locking pin assemblies.'
  },
  {
    id: 'elevated-analysis',
    title: 'Elevated Analysis',
    group: 'other',
    label: 'Other project',
    image: '/assets/aistudio/12_1376a02f.jpg',
    description: 'Global elevated condition structural FEA for jack-up platform loading.'
  },
  {
    id: 'hopper-barge-other',
    title: 'Hopper Barge',
    group: 'other',
    label: 'Other project',
    image: '/assets/aistudio/13_7a41a9d6.jpg',
    description: 'Additional hopper barge structural arrangement and hydrodynamic study.'
  },
  {
    id: 'mooring-buoy-4m',
    title: 'Structural Analysis of 4 m Mooring Buoy',
    group: 'other',
    label: 'Other project',
    image: '/assets/aistudio/17_acdef2da.jpg',
    description:
      'FEA report DRS-26-10-09 for 4 m diameter mooring buoy (ALHW - Kavaratti / MSz Offshore).'
  },
  {
    id: 'mooring-analysis-150m',
    title: 'Mooring Analysis of 150 m Vessel with Buoy',
    group: 'other',
    label: 'Other project',
    image: '/assets/aistudio/18_6059dcdb.jpg',
    description: 'Dynamic mooring line tension analysis of a 150 m vessel moored to a buoy.'
  }
];

export const FEATURED_REPORT = {
  docNo: 'DRS-26-10-09',
  rev: 'Rev 00 · 20 Nov 2026',
  title: 'Structural Analysis of 4 m Mooring Buoy',
  client: 'ALHW - Kavaratti / MSz Offshore',
  drawingRef: 'MSZ-26-10-02 (6 sheets · IS 2062 Grade A)',
  pdfUrl: COMPANY_INFO.reportPdfUrl,
  previewImage: '/assets/aistudio/17_acdef2da.jpg',
  renderImage: '/assets/aistudio/6_-_Copy_930544e9.png',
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
  image: '/assets/aistudio/ranjeet-kumar_4a2889a5.jpg',
  bio: 'M.Tech in Naval Architecture from IIT Kharagpur, with 11 years in project development, design and construction of offshore structures. He started at Bharati Shipyard on container vessels, bulk carriers, jack-up rigs, defence vessels and tugs, headed design and quality control at SHM Shipcare, and managed the FSRU LNG terminal project at H-Energy (Hiranandani Group). He has published a paper on super-cavitating propeller design and applied for a patent on a floating barge based solar energy project.'
} as const;

export const CLIENT_LOGOS: readonly ClientLogo[] = [
  { name: 'Punj Lloyd', src: '/assets/aistudio/1_ad0f2a2c.png' },
  { name: 'Comacoe', src: '/assets/aistudio/2_d61d707f.png' },
  { name: 'Bharati Shipyard Limited', src: '/assets/aistudio/3_9f289ac9.png' },
  { name: 'Rock & Reef Dredging', src: '/assets/aistudio/4_3bcaa6cb.png' },
  { name: 'Fugro', src: '/assets/aistudio/5_40220d0e.png' },
  { name: 'Gujarat Maritime Board', src: '/assets/aistudio/6_89504e17.png' },
  { name: 'Manavi Tech Marine International', src: '/assets/aistudio/7_9aec0b78.png' },
  { name: 'Modest Infrastructure', src: '/assets/aistudio/8_88fd426f.png' },
  { name: 'PCF', src: '/assets/aistudio/9_8edab7c0.png' },
  { name: 'RINA Services', src: '/assets/aistudio/10_4919b64c.png' },
  { name: 'Vijay Mistry Construction', src: '/assets/aistudio/11_e889b182.png' }
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'what-we-do',
    question: 'What does DRS Marine Consultancy do?',
    answer:
      'We are a ship design and marine consultancy company. Our services include design and engineering of vessels, naval architecture calculations, new building project supervision, marine and offshore surveys, inspections and audits, vessel condition assessment and marine project management.'
  },
  {
    id: 'mmb-registration',
    question: 'Can you prepare drawings for vessel registration under the Maharashtra Maritime Board?',
    answer:
      'Yes. Inland vessels plying in the jurisdiction of the Maharashtra Maritime Board must be registered through the Regional Port Officer. We specialise in the technical drawings and documents this registration requires, and our experience includes around 150 vessels registered under the Board.'
  },
  {
    id: 'vessel-types',
    question: 'Which types of vessels have you worked on?',
    answer:
      'Our projects include fibre boats, flat top barges, hopper barges, crane barges, modular jack-up barges, tugs and dock gates, along with structural analysis of a 4 m diameter steel mooring buoy, mooring analysis of a 150 m vessel moored to a buoy, locking pin analysis and elevated analysis.'
  },
  {
    id: 'calculations',
    question: 'Which naval architecture calculations and documents do you provide?',
    answer:
      'Scantling and steel renewal computations, rule based calculations, damage stability and probabilistic damage stability analysis, stability booklets, loading manuals, sea fastening calculations, tonnage, freeboard and loadline calculations, deadweight surveys and inclining experiments, statutory and customized manuals, and preparation and digitization of ship plans.'
  },
  {
    id: 'newbuild-supervision',
    question: 'Do you supervise new building projects at shipyards?',
    answer:
      'Yes. Before the contract we review technical specifications, equipment packages and the shipbuilding contract, and help evaluate and select the shipyard. After the contract we appraise designs and drawings, supervise on site with regular reporting, and assist with commissioning, dock trials and sea trials.'
  },
  {
    id: 'surveys',
    question: 'Do you carry out vessel surveys and pre-purchase inspections?',
    answer:
      'Yes. We carry out vessel pre-purchase inspections, shipboard and shore based surveys and inspections, vessel condition assessments, life extension and upgradation studies, and provide dry dock and repair superintending assistance.'
  },
  {
    id: 'contact',
    question: 'How can I contact DRS Marine Consultancy?',
    answer:
      'Call or WhatsApp +91 98675 96573, or email drsmarineconsultancy@gmail.com. Our Mumbai office is at 601, A-Wing, Orchid Tower, Simla Park, Kausa, Mumbai 400612.'
  }
];

export const SERVICE_OPTIONS: readonly string[] = [
  'Design & Engineering',
  'New Building Projects',
  'Naval Architect Services',
  'Marine & Engineering Services',
  'Maharashtra Maritime Board registration',
  'Something else'
];
