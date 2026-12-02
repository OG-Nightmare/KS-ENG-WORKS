export const SITE = {
  name: 'KS Engineering Works',
  shortName: 'KS Engineering',
  url: 'https://ksengineeringwork.com',
  tagline: 'End-to-End Special-Purpose Vehicle Engineering, Fabrication & System Integration',
  promoter: 'Mr. Kuljit Singh',
  // Placeholder contact details — replace with verified client numbers/emails before production launch
  phone: '+91-98100-00000',
  phoneHref: 'tel:+919810000000',
  whatsapp: '919810000000',
  email: 'info@ksengineeringwork.com',
  officeAddress: '2378, Karol Bagh, New Delhi - 110005, India',
  factoryAddress: 'Noida, Uttar Pradesh, India (10,764 sq. ft. Manufacturing Facility)',
  businessHours: 'Monday – Saturday, 9:30 AM – 6:30 PM IST (Unverified placeholder — confirm with client)',
  brochureAvailable: false,
};

export const VERIFIED_STATS = [
  { value: 10764, suffix: ' sq.ft', label: 'Noida Manufacturing Facility' },
  { value: 9, suffix: '', label: 'In-House Engineering Shops' },
  { value: 20, suffix: '+', label: 'Institutional & Media Clients' },
  { value: 6, suffix: '', label: 'Core Vehicle Verticals' },
];

export interface VehicleCategory {
  slug: string;
  title: string;
  shortTitle: string;
  sector: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  summary: string;
  imageKey: 'ob' | 'dsng' | 'medical' | 'expandable' | 'armored' | 'obControlRoom';
  imageAlt: string;
  chassisOptions: string[];
  keySpecs: { label: string; value: string }[];
  features: string[];
  applications: string[];
  relatedProjectSlugs: string[];
}

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  {
    slug: 'ob-dsng-vans',
    title: 'OB & DSNG Broadcast Vans',
    shortTitle: 'OB / DSNG Vans',
    sector: 'Broadcasting & Communication',
    metaTitle: 'OB & DSNG Van Manufacturer in India | KS Engineering Works',
    metaDescription:
      'Custom OB and DSNG vehicle manufacturing, broadcast system integration, shock-mounted AV racks, acoustic insulation, and mobile broadcasting solutions in India.',
    h1: 'OB & DSNG Broadcast Van Manufacturing & System Integration',
    tagline: 'Mission-ready mobile broadcast studios engineered for uninterrupted live satellite transmission.',
    summary:
      'KS Engineering Works engineers and fabricates turnkey Outside Broadcast (OB) and Digital Satellite News Gathering (DSNG) vans for national broadcasters and media networks. Every build includes structural roof reinforcement for motorized antennas, acoustic-insulated production cabins, shock-mounted 19-inch racks, and redundant power with copper earthing.',
    imageKey: 'ob',
    imageAlt: 'Govt of India Doordarshan Hyderabad Outside Broadcast van fabricated by KS Engineering Works',
    chassisOptions: ['Tata LPT / Ultra Series', 'Force Traveller', 'BharatBenz / Eicher', '4x4 Pickup Platforms'],
    keySpecs: [
      { label: 'Rack Architecture', value: 'Shock-mounted 19" ruggedized AV & RF racks' },
      { label: 'Power & Earthing', value: 'On-board silent DG set, UPS, AC/DC distribution & copper earthing' },
      { label: 'Climate Control', value: 'Precision dual-zone HVAC for rack cooling & operator cabin' },
      { label: 'Validation', value: '100% high-pressure rain test & structural load balancing' },
    ],
    features: [
      '3D CAD ergonomic layout for production, PCR, and engineering consoles',
      'Roof-mounted motorized Ku/C-band satellite antenna reinforcement & walkways',
      'Acoustic and thermal sandwich panel insulation',
      '7-stage phosphated, chromatised, and zinc-sprayed body with 2K exterior paint',
      'Integrated pneumatic telescopic mast and weatherproof external I/O patch panels',
    ],
    applications: ['Live News & Sports Broadcasting', 'Satellite Uplink Operations', 'Regional Media Networks', 'Government Information Units'],
    relatedProjectSlugs: ['doordarshan-prasar-bharati-ob-fleet', 'dsng-army-defence-projects'],
  },
  {
    slug: 'mobile-medical-vehicles',
    title: 'Mobile Medical Units & Ambulances',
    shortTitle: 'Mobile Medical Vans',
    sector: 'Healthcare',
    metaTitle: 'Mobile Medical Van Manufacturer India | KS Engineering Works',
    metaDescription:
      'Custom Mobile Medical Units (MMUs), diagnostic outreach clinics, and critical-care ambulances with hygienic FRP interiors, HVAC, and medical-grade power.',
    h1: 'Mobile Medical Units (MMUs) & Custom Ambulances',
    tagline: 'Hospital-grade mobile healthcare clinics engineered to reach urban and remote communities.',
    summary:
      'Our Mobile Medical Vans and Ambulances bring diagnostics, primary care, and emergency response directly to the field. Engineered with joint-free, washable FRP/aluminium interiors, medical gas manifolds, cold-chain power, and vibration-isolated equipment mounts for NGOs, CSR programs, and state health missions.',
    imageKey: 'medical',
    imageAlt: 'Custom Mobile Medical Unit van fabricated by KS Engineering Works',
    chassisOptions: ['Force Traveller 3350 / 4020', 'Tata Winger / Starbus', 'Eicher Skyline', 'Ashok Leyland Chassis'],
    keySpecs: [
      { label: 'Interior Finish', value: 'Single-piece, washable FRP moulding & anti-skid flooring' },
      { label: 'Medical Power', value: 'Pure sine-wave inverter, shore power & silent generator' },
      { label: 'Water & Hygiene', value: 'Stainless steel clean/grey water tanks, washbasin & biomedical bin' },
      { label: 'Exterior Awning', value: 'Retractable side awning with LED examination lighting' },
    ],
    features: [
      'Dedicated consultation cabin, pharmacy cabinetry & diagnostic lab zone',
      'X-ray / ECG / cold-chain vaccine refrigerator mounting & dedicated circuits',
      'Oxygen cylinder manifolds with medical-grade copper piping',
      'Hydraulic wheelchair lift or low-angle patient ramp options',
      'Thermal insulation & high-capacity roof-mounted ambulance HVAC',
    ],
    applications: ['Primary Healthcare & Rural Outreach', 'CSR & NGO Health Camps', 'Eye & Dental Screening Clinics', 'Critical Care & Triage'],
    relatedProjectSlugs: ['mobile-medical-units-healthcare-outreach'],
  },
  {
    slug: 'communication-vehicles',
    title: 'Communication & Disaster Management Vans',
    shortTitle: 'Communication Vans',
    sector: 'Defence & Security',
    metaTitle: 'Communication & Disaster Management Van Manufacturer | KS Engineering Works',
    metaDescription:
      'Ruggedized mobile communication vans, command vehicles, and disaster management units with antenna masts, RF racks, and all-weather enclosures.',
    h1: 'Communication & Disaster Management Vehicles',
    tagline: 'All-terrain mobile command and satellite communication units for critical field operations.',
    summary:
      'Engineered for defence agencies, paramilitary units, and disaster response teams, our Communication and Disaster Management Vans integrate ruggedized AV/RF racks, telescopic masts, redundant power generation, and weatherproof body construction tested for demanding field conditions.',
    imageKey: 'dsng',
    imageAlt: 'Black 4x4 DSNG and satellite communication pickup unit fabricated by KS Engineering Works',
    chassisOptions: ['4x4 Pickup & SUV Platforms', 'Force Gurkha / Traveller 4x4', 'Tata LPTA / 407', 'Custom Heavy 4x4 Chassis'],
    keySpecs: [
      { label: 'Comms Integration', value: 'VHF/UHF/SatCom roof arrays & RF-shielded cabling' },
      { label: 'Power Autonomy', value: 'Silent DG set, dual battery bank & pure sine-wave UPS' },
      { label: 'Surface Treatment', value: 'Sand blasting, zinc spray & chemical-resistant 2K coat' },
      { label: 'Testing', value: 'High-pressure rain test & load-distribution verification' },
    ],
    features: [
      'Shock-mounted ruggedized equipment racks and operator workstations',
      'Reinforced roof platforms for satellite dishes and telescopic floodlight masts',
      'Disaster rescue equipment racking and external weatherproof power outlets',
      'Climate-conditioned cabins for continuous multi-hour field deployment',
    ],
    applications: ['Disaster Response & Relief', 'Tactical Field Communications', 'Emergency Command Posts', 'Border & Remote Connectivity'],
    relatedProjectSlugs: ['dsng-army-defence-projects', 'nsg-sherpa-tactical-unit'],
  },
  {
    slug: 'expandable-vehicles',
    title: 'Hydraulic Expandable Vehicles',
    shortTitle: 'Expandable Vans',
    sector: 'Mobile Exhibitions',
    metaTitle: 'Expandable Vehicle Manufacturer in India | KS Engineering Works',
    metaDescription:
      'Custom hydraulic expandable trucks and double/single slide-out vehicles engineered for mobile command centers, roadshows, and industrial demo units.',
    h1: 'Hydraulic Expandable Vehicles',
    tagline: 'Transform a road-legal commercial chassis into a wide-span operational interior in minutes.',
    summary:
      'Our Hydraulic Expandable Vehicles use synchronized electro-hydraulic slide-out mechanisms and stabilizing outriggers to double or triple usable interior floor space on site—built with EPDM weather seals and heavy-duty structural framing.',
    imageKey: 'expandable',
    imageAlt: 'Tata Ultra custom hydraulic expandable vehicle with side awnings and stairs by KS Engineering Works',
    chassisOptions: ['Tata LPT 1613 / 1918', 'BharatBenz Heavy Duty', 'Eicher Pro Series', 'Custom Articulated Trailers'],
    keySpecs: [
      { label: 'Expansion System', value: 'Electro-hydraulic single or dual slide-out wings' },
      { label: 'Leveling', value: '4-point hydraulic outrigger stabilizing jacks' },
      { label: 'Weatherproofing', value: 'EPDM dual-lip perimeter seals & rain-tested roof' },
      { label: 'Interior Fit-Out', value: 'Modular display walls, AV systems & climate control' },
    ],
    features: [
      'Rapid on-site deployment with fold-out entry staircases and safety handrails',
      'Acoustic generator compartment for silent off-grid operation',
      'Integrated LED lighting, display mounting, and power distribution',
      '2K automotive exterior paint ready for full-body fleet graphics',
    ],
    applications: ['Corporate Innovation Yatras', 'Mobile Command & Control Rooms', 'Technical Training Labs', 'Industrial Product Demonstrations'],
    relatedProjectSlugs: ['schneider-electric-innovation-yatra'],
  },
  {
    slug: 'mobile-exhibition-vehicles',
    title: 'Mobile Exhibition & Display Vans',
    shortTitle: 'Exhibition Vans',
    sector: 'Mobile Exhibitions',
    metaTitle: 'Mobile Exhibition Vehicle Manufacturer India | KS Engineering Works',
    metaDescription:
      'Bespoke mobile exhibition vans, roadshow display trucks, and customer-experience vehicles fabricated in Noida for pan-India brand activations.',
    h1: 'Mobile Exhibition & Display Vans',
    tagline: 'Turnkey mobile showrooms built for high-footfall brand roadshows and public outreach.',
    summary:
      'Designed for multi-city corporate roadshows, product launches, and public awareness campaigns, our Exhibition and Display Vans combine fold-out stages, interactive AV walls, climate-controlled interiors, and rugged commercial chassis engineering.',
    imageKey: 'expandable',
    imageAlt: 'Custom mobile exhibition and display truck fabricated by KS Engineering Works',
    chassisOptions: ['Tata Ultra / LPT Series', 'Eicher Pro Series', 'Force Traveller', 'BharatBenz Platforms'],
    keySpecs: [
      { label: 'Stage & Access', value: 'Fold-out stage decks, awnings & twin entry stairs' },
      { label: 'AV & Lighting', value: 'Integrated LED screens, sound & ambient display lighting' },
      { label: 'Power Supply', value: 'On-board silent DG set & shore-power changeover' },
      { label: 'Finish', value: '2K automotive paint & custom interior carpentry/FRP' },
    ],
    features: [
      'Custom product demonstration benches, digital kiosks, and storage lockers',
      'Retractable hydraulic or manual canopies for outdoor visitor engagement',
      'Thermal insulation and high-capacity HVAC for crowded summer roadshows',
      'Balanced axle-load engineering for long-distance highway reliability',
    ],
    applications: ['Pan-India Corporate Roadshows', 'Skill Development & Training Vans', 'Public Awareness Campaigns', 'Retail & B2B Product Demos'],
    relatedProjectSlugs: ['schneider-electric-innovation-yatra'],
  },
  {
    slug: 'custom-special-purpose-vehicles',
    title: 'Custom Special-Purpose, Cash & Armored Vehicles',
    shortTitle: 'Custom & Armored Vans',
    sector: 'Custom Special-Purpose Vehicles',
    metaTitle: 'Custom Special Purpose Vehicle Manufacturer India | KS Engineering Works',
    metaDescription:
      'Custom special-purpose vehicle fabrication including cash-in-transit vans, bulletproof vehicles, power vehicles, and customer support vans in India.',
    h1: 'Custom Special-Purpose, Cash & Armored Vehicles',
    tagline: 'Purpose-engineered utility, security, and support vehicles tailored to exact operational briefs.',
    summary:
      'Beyond standard categories, KS Engineering Works fabricates specialized Cash Vans, Bulletproof Vehicles, Mobile Power Vehicles, Customer Support Vehicles, and SatCom SUVs—engineered from 3D CAD concept through structural fabrication, electrical integration, and validation.',
    imageKey: 'armored',
    imageAlt: 'Matte olive custom SatCom tactical SUV conversion fabricated by KS Engineering Works',
    chassisOptions: ['Tata Xenon / 407 / LPTA', 'Force Gurkha / Traveller', 'Toyota / Mahindra SUV Platforms', 'Custom Commercial Chassis'],
    keySpecs: [
      { label: 'Protection & Security', value: 'Custom reinforcement, armor plating & dual-lock compartments' },
      { label: 'Electrical Systems', value: 'Custom AC/DC harnesses, inverters & heavy-duty alternators' },
      { label: 'Surface Coating', value: 'Phosphating, zinc spray & 2K industrial finish' },
      { label: 'Validation', value: 'Rain-chamber testing & structural inspection' },
    ],
    features: [
      'Cash-in-transit vaults, CCTV integration, and reinforced door hardware',
      'Mobile workshop & power utility racking with heavy-duty suspension upgrades',
      'Bespoke interior ergonomics designed in our in-house CAD department',
      'Full documentation and post-delivery technical support',
    ],
    applications: ['Cash-in-Transit & Banking Security', 'Law Enforcement & Tactical Support', 'Mobile Power & Utility Maintenance', 'Mobile Customer Support Units'],
    relatedProjectSlugs: ['custom-satcom-utility-suv-conversions', 'nsg-sherpa-tactical-unit'],
  },
];

export interface ManufacturingDepartment {
  id: string;
  name: string;
  summary: string;
  expertise: string;
  applications: string;
  imageKey: 'cadWorkstation' | 'facility' | 'obControlRoom' | 'ob' | 'expandable' | 'medical';
}

export const MANUFACTURING_DEPARTMENTS: ManufacturingDepartment[] = [
  {
    id: 'cad-design',
    name: 'CAD & Engineering Design',
    summary: '3D structural, aerodynamic, and ergonomic vehicle modelling with axle-load distribution analysis prior to fabrication.',
    expertise: '3D CAD layout, centre-of-gravity & payload calculations',
    applications: 'OB/DSNG rack layouts, expandable wing kinematics, MMU ergonomics',
    imageKey: 'cadWorkstation',
  },
  {
    id: 'sheet-metal-structural',
    name: 'Sheet Metal & Structural Fabrication',
    summary: 'Heavy-duty MS and aluminium superstructure fabrication engineered for highway vibration and off-road torsional loads.',
    expertise: 'Chassis reinforcement, roof antenna platforms, roll-cage structures',
    applications: 'DSNG roof mounts, armored utility bodies, expandable frames',
    imageKey: 'facility',
  },
  {
    id: 'mechanical-machine',
    name: 'Mechanical Engineering & Machine Shop',
    summary: 'Precision machining of custom hinges, hydraulic actuator brackets, telescopic mast mounts, and outrigger assemblies.',
    expertise: 'Custom hardware, hydraulic wing linkages, heavy-duty suspension mounts',
    applications: 'Hydraulic expandable trucks, wheelchair ramps, pneumatic masts',
    imageKey: 'facility',
  },
  {
    id: 'frp-moulding',
    name: 'FRP, Pattern & Mould Making',
    summary: 'In-house pattern making and Fibre-Reinforced Plastic (FRP) moulding for aerodynamic roof pods and joint-free interiors.',
    expertise: 'Custom SatCom radomes, aerodynamic cab fairings, hygienic medical shells',
    applications: 'Mobile Medical Units, SatCom SUV roof pods, ambulance interiors',
    imageKey: 'medical',
  },
  {
    id: 'painting-pretreatment',
    name: '7-Stage Pre-Treatment & 2K Painting',
    summary: 'Phosphating, chromatisation, sand blasting, zinc spray, and 2K automotive exterior painting for long-term corrosion protection.',
    expertise: 'Anti-corrosion chemical pre-treatment & oven-baked 2K coat',
    applications: 'All coastal, defence, broadcast, and commercial fleet builds',
    imageKey: 'expandable',
  },
  {
    id: 'electrical-integration',
    name: 'Electrical, Electronic & RF Integration',
    summary: 'Turnkey silent DG sets, UPS, AC/DC distribution, copper earthing & grounding, HVAC climate conditioning, and AV/RF cabling.',
    expertise: 'Power budgeting, RF shielding, dual-zone HVAC, medical gas & power',
    applications: 'OB/DSNG control rooms, communication vans, MMUs',
    imageKey: 'obControlRoom',
  },
  {
    id: 'carpentry-interiors',
    name: 'Carpentry & Interior Fabrication',
    summary: 'Acoustic and thermal wall panelling, shock-mounted operator consoles, medical cabinetry, and modular exhibition fit-outs.',
    expertise: 'Acoustic damping, fire-retardant laminates, ergonomic consoles',
    applications: 'Broadcast PCR cabins, exhibition showrooms, mobile clinics',
    imageKey: 'obControlRoom',
  },
  {
    id: 'quality-testing',
    name: 'Quality Control & Rain-Chamber Testing',
    summary: 'Systematic inspection of weld integrity, electrical earthing, HVAC thermal performance, and mandatory high-pressure rain testing.',
    expertise: 'Water-ingress rain testing, electrical load & road validation',
    applications: '100% of completed vehicles prior to client handover',
    imageKey: 'ob',
  },
];

export const ENGINEERING_PROCESS = [
  { step: '01', title: 'Requirement Analysis & Consultation', detail: 'Define operational mission, chassis preference, equipment list, and power/HVAC load.' },
  { step: '02', title: 'Concept Development', detail: 'Establish interior zoning, exterior access points, and functional workflow.' },
  { step: '03', title: 'CAD & Engineering Design', detail: 'Produce 3D CAD models, structural calculations, and axle-load distribution.' },
  { step: '04', title: 'Structural Fabrication', detail: 'Execute sheet-metal body building, FRP moulding, and 7-stage pre-treatment.' },
  { step: '05', title: 'Mechanical & Electrical Integration', detail: 'Install DG sets, AC/DC wiring, copper earthing, HVAC, and AV/medical systems.' },
  { step: '06', title: 'Quality Testing & Validation', detail: 'Run high-pressure rain testing, thermal load checks, and functional QA.' },
  { step: '07', title: 'Final Delivery & Handover', detail: 'Complete client inspection, documentation, and operational handover.' },
];

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category:
    | 'Defence and security'
    | 'Broadcasting and communication'
    | 'Healthcare'
    | 'Mobile exhibitions'
    | 'Custom special-purpose vehicles';
  client: string;
  isDefence?: boolean;
  summary: string;
  overview: string;
  requirements: string[];
  challenges: string[];
  solutions: string[];
  capabilitiesUsed: string[];
  specs: { label: string; value: string }[];
  imageKey: 'nsgHero' | 'dsng' | 'expandable' | 'ob' | 'medical' | 'armored';
  galleryKeys: ('nsgHero' | 'nsgHangar' | 'dsng' | 'ob' | 'obControlRoom' | 'expandable' | 'medical' | 'ambulanceInterior' | 'armored')[];
  videoUrl?: string;
  relatedSlugs: string[];
}

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    slug: 'nsg-sherpa-tactical-unit',
    title: 'NSG SHERPA Project',
    category: 'Defence and security',
    client: 'National Security Guard (NSG)',
    isDefence: true,
    summary: 'Specialized tactical support and intervention vehicle engineered for rapid deployment and ruggedized field operations.',
    overview:
      'KS Engineering Works fabricated and integrated specialized utility infrastructure for the NSG SHERPA Project, focusing on structural durability, organized tactical equipment stowage, and reliable auxiliary electrical power.',
    requirements: [
      'Ruggedized interior racking and rapid-access equipment stowage',
      'Auxiliary electrical distribution and dedicated communication power',
      'All-weather exterior sealing and corrosion-resistant surface treatment',
    ],
    challenges: [
      'Maintaining balanced axle-load distribution under heavy tactical equipment payloads',
      'Ensuring vibration-isolated mounting for sensitive electronic gear',
    ],
    solutions: [
      '3D CAD structural layout optimizing centre of gravity and cabin ergonomics',
      '7-stage chemical pre-treatment with zinc spray and durable 2K finish',
      'High-pressure rain-chamber testing prior to handover',
    ],
    capabilitiesUsed: ['CAD & Engineering Design', 'Sheet Metal & Structural Fabrication', 'Electrical & RF Integration', 'Quality Control & Rain Testing'],
    specs: [
      { label: 'Surface Treatment', value: 'Phosphating, zinc spray & 2K industrial coat' },
      { label: 'Electrical', value: 'Dedicated AC/DC harness with copper earthing' },
      { label: 'Validation', value: 'High-pressure water-ingress rain test' },
    ],
    imageKey: 'nsgHero',
    galleryKeys: ['nsgHero', 'nsgHangar'],
    videoUrl: 'https://player.vimeo.com/video/749453122?h=2c4f63b3ec&autoplay=1&title=0&byline=0&portrait=0',
    relatedSlugs: ['dsng-army-defence-projects', 'custom-satcom-utility-suv-conversions'],
  },
  {
    slug: 'dsng-army-defence-projects',
    title: 'DSNG Army & NTRO Tactical Projects',
    category: 'Defence and security',
    client: 'Indian Defence & NTRO',
    isDefence: true,
    summary: 'All-terrain DSNG satellite uplink and ruggedized communication vehicles built with shock-mounted RF racks and weatherproof enclosures.',
    overview:
      'Designed for reliable satellite and tactical communications in demanding terrain, these vehicles combine 4x4 chassis reinforcement, roof-mounted antenna integration, and redundant power generation.',
    requirements: [
      'Roof reinforcement for satellite dish and communication antenna arrays',
      'Shock-mounted 19-inch equipment racks and operator console',
      'Autonomous on-board power generation and thermal management',
    ],
    challenges: [
      'Protecting sensitive RF equipment from off-road vibration and dust/water ingress',
      'Managing heat dissipation inside compact, sealed equipment bays',
    ],
    solutions: [
      'Custom shock-isolated rack frames and sealed external I/O patch panels',
      'Dedicated HVAC cooling and copper earthing/grounding architecture',
    ],
    capabilitiesUsed: ['CAD & Engineering Design', 'Mechanical & Machine Shop', 'Electrical & RF Integration', '7-Stage Pre-Treatment & 2K Paint'],
    specs: [
      { label: 'Rack System', value: 'Shock-mounted 19" ruggedized AV/RF racks' },
      { label: 'Power', value: 'Silent DG set, UPS & AC/DC distribution' },
      { label: 'Testing', value: 'Rain-chamber & thermal load validation' },
    ],
    imageKey: 'dsng',
    galleryKeys: ['dsng', 'armored'],
    videoUrl: 'https://player.vimeo.com/video/749756421?h=fbe807cbbf&autoplay=1&title=0&byline=0&portrait=0',
    relatedSlugs: ['nsg-sherpa-tactical-unit', 'doordarshan-prasar-bharati-ob-fleet'],
  },
  {
    slug: 'doordarshan-prasar-bharati-ob-fleet',
    title: 'Doordarshan & Prasar Bharati OB / DSNG Fleet',
    category: 'Broadcasting and communication',
    client: 'Doordarshan / Prasar Bharati',
    summary: 'Turnkey Outside Broadcast and DSNG uplink vans featuring acoustic insulation, multi-zone HVAC, and roof-mounted satellite platforms.',
    overview:
      'KS Engineering Works delivered custom Outside Broadcast (OB) vans engineered for national public broadcasting operations—integrating production control rooms, engineering racks, and independent power.',
    requirements: [
      'Acoustic-insulated production and engineering cabin for live broadcast',
      'Multi-monitor wall, vision/audio console integration, and 19" AV racks',
      'Independent silent DG power and precision rack cooling',
    ],
    challenges: [
      'Isolating generator and road noise from live production consoles',
      'Providing safe roof access for satellite and microwave antenna servicing',
    ],
    solutions: [
      'Multi-layer acoustic and thermal sandwich panelling',
      'Anti-slip roof walkways, reinforced antenna mounts, and dual-zone HVAC',
    ],
    capabilitiesUsed: ['CAD & Engineering Design', 'Carpentry & Interior Fabrication', 'Electrical & RF Integration', 'Quality Control & Rain Testing'],
    specs: [
      { label: 'Cabin', value: 'Acoustic & thermal insulated PCR + engineering bay' },
      { label: 'Power', value: 'Silent DG, UPS & dedicated copper earthing' },
      { label: 'Finish', value: '2K exterior automotive paint & livery' },
    ],
    imageKey: 'ob',
    galleryKeys: ['ob', 'obControlRoom'],
    videoUrl: 'https://player.vimeo.com/video/749801704?h=85b3eb7891&autoplay=1&title=0&byline=0&portrait=0',
    relatedSlugs: ['dsng-army-defence-projects', 'schneider-electric-innovation-yatra'],
  },
  {
    slug: 'schneider-electric-innovation-yatra',
    title: 'Schneider Electric Innovation Yatra',
    category: 'Mobile exhibitions',
    client: 'Schneider Electric',
    summary: 'Custom hydraulic expandable mobile exhibition showroom engineered for multi-city industrial automation demonstrations across India.',
    overview:
      'Built on a heavy-duty commercial chassis, this mobile exhibition vehicle brings live industrial automation showcases directly to customer sites across India with rapid deployment and self-contained power.',
    requirements: [
      'Spacious walk-through showroom with live industrial demo panels',
      'Twin access staircases, awnings, and weather-sealed exterior',
      'Silent off-grid power for lighting, HVAC, and live equipment',
    ],
    challenges: [
      'Ensuring long-distance highway reliability across diverse Indian road conditions',
      'Maintaining cool interior temperatures during high-footfall summer demos',
    ],
    solutions: [
      'Balanced structural fabrication with heavy-duty display wall mounting',
      'High-capacity HVAC, dual awnings, and acoustic generator bay',
    ],
    capabilitiesUsed: ['CAD & Engineering Design', 'Sheet Metal & Structural Fabrication', 'Carpentry & Interior Fabrication', '7-Stage Pre-Treatment & 2K Paint'],
    specs: [
      { label: 'Chassis', value: 'Tata Ultra / LPT commercial platform' },
      { label: 'Access', value: 'Dual retractable staircases & side awnings' },
      { label: 'Systems', value: 'Integrated HVAC, LED lighting & DG power' },
    ],
    imageKey: 'expandable',
    galleryKeys: ['expandable'],
    videoUrl: 'https://www.youtube.com/embed/22bTSPPkxSs?rel=0&autoplay=1',
    relatedSlugs: ['doordarshan-prasar-bharati-ob-fleet', 'mobile-medical-units-healthcare-outreach'],
  },
  {
    slug: 'mobile-medical-units-healthcare-outreach',
    title: 'Mobile Medical Units (MMUs) for Healthcare Outreach',
    category: 'Healthcare',
    client: 'Save The Children & NGO Partners',
    summary: 'Self-contained diagnostic and primary-care medical vans featuring joint-free FRP interiors, medical-grade power, and climate conditioning.',
    overview:
      'Designed for rural and urban healthcare outreach, these Mobile Medical Units combine a doctor consultation room, diagnostic equipment bay, pharmacy storage, and clean/grey water systems.',
    requirements: [
      'Washable, hygienic interior surfaces compliant with clinical workflows',
      'Uninterrupted power for diagnostic devices and vaccine cold-chain',
      'Patient privacy, ventilation, and shaded outdoor waiting awning',
    ],
    challenges: [
      'Integrating heavy diagnostic equipment safely within commercial van dimensions',
      'Preventing thermal heat gain in remote high-temperature deployments',
    ],
    solutions: [
      'In-house FRP moulded interior shells with joint-free panels',
      'Pure sine-wave inverter, shore power, medical gas mounts & roof HVAC',
    ],
    capabilitiesUsed: ['FRP, Pattern & Mould Making', 'Carpentry & Interior Fabrication', 'Electrical & RF Integration', 'Quality Control & Rain Testing'],
    specs: [
      { label: 'Interior', value: 'Single-piece FRP moulding & anti-skid vinyl floor' },
      { label: 'Hygiene', value: 'SS clean/grey water tanks & washbasin' },
      { label: 'Power', value: 'Pure sine-wave inverter, shore power & DG' },
    ],
    imageKey: 'medical',
    galleryKeys: ['medical', 'ambulanceInterior'],
    videoUrl: 'https://www.youtube.com/embed/8X3JjP9koZI?rel=0&autoplay=1',
    relatedSlugs: ['schneider-electric-innovation-yatra', 'custom-satcom-utility-suv-conversions'],
  },
  {
    slug: 'custom-satcom-utility-suv-conversions',
    title: 'Custom SatCom & Utility SUV Conversions',
    category: 'Custom special-purpose vehicles',
    client: 'Law Enforcement & Government Agencies',
    summary: 'Custom-built SUV and utility conversions featuring aerodynamic FRP roof pods, reinforced suspension, and integrated comms.',
    overview:
      'KS Engineering Works engineered custom roof-mounted FRP radomes and interior console conversions on SUV platforms, preserving vehicle handling while housing specialized communication equipment.',
    requirements: [
      'Aerodynamic, weather-sealed roof enclosure for satellite/radar hardware',
      'Clean interior console integration and auxiliary battery system',
      'Matte tactical 2K exterior finish',
    ],
    challenges: [
      'Minimizing wind noise and drag while maximizing roof-pod internal volume',
      'Achieving OEM-grade structural mounting without roof-panel deformation',
    ],
    solutions: [
      'Custom pattern-making and FRP moulding in our Noida facility',
      'Internal structural reinforcement and matte 2K automotive refinishing',
    ],
    capabilitiesUsed: ['FRP, Pattern & Mould Making', 'CAD & Engineering Design', '7-Stage Pre-Treatment & 2K Paint'],
    specs: [
      { label: 'Roof Pod', value: 'Custom aerodynamic FRP moulded enclosure' },
      { label: 'Finish', value: 'Matte tactical 2K exterior paint' },
      { label: 'Testing', value: 'Water-seal & highway vibration validation' },
    ],
    imageKey: 'armored',
    galleryKeys: ['armored', 'dsng'],
    relatedSlugs: ['nsg-sherpa-tactical-unit', 'dsng-army-defence-projects'],
  },
];

export interface KnowledgeArticle {
  slug: string;
  title: string;
  category: string;
  metaDescription: string;
  readTime: string;
  summary: string;
  sections: { heading: string; body: string }[];
  relatedSolutionSlug: string;
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: 'what-is-a-special-purpose-vehicle',
    title: 'What Is a Special-Purpose Vehicle? Engineering vs. Standard Upfitting',
    category: 'Engineering Fundamentals',
    metaDescription: 'Understand the difference between basic vehicle modification and full special-purpose vehicle engineering, CAD load balancing, and system integration.',
    readTime: '4 min read',
    summary: 'Why mission-critical broadcast, medical, and defence vehicles require full structural CAD engineering rather than ad-hoc aftermarket upfitting.',
    sections: [
      {
        heading: 'Beyond Cosmetic Body Building',
        body: 'A special-purpose vehicle (SPV) is engineered around a specific operational payload—whether that is a motorized Ku-band satellite dish, a diagnostic X-ray unit, or a hydraulic expandable stage. Unlike standard cargo bodies, an SPV requires coordinated structural, thermal, acoustic, and electrical engineering.',
      },
      {
        heading: 'Axle-Load Distribution & Structural Integrity',
        body: 'Before cutting sheet metal, 3D CAD modelling verifies front-to-rear axle weight distribution and centre-of-gravity limits. Overloading a single axle or mounting heavy generators without chassis reinforcement accelerates suspension wear and compromises highway stability.',
      },
      {
        heading: 'Integrated Testing Before Handover',
        body: 'Every purpose-built vehicle should pass electrical earthing checks, HVAC thermal load verification, and high-pressure rain-chamber testing to ensure zero water ingress around roof masts, awnings, and cable glands.',
      },
    ],
    relatedSolutionSlug: 'custom-special-purpose-vehicles',
  },
  {
    slug: 'understanding-ob-and-dsng-broadcast-vehicles',
    title: 'Understanding OB and DSNG Broadcast Vehicle Engineering',
    category: 'Broadcasting',
    metaDescription: 'Key engineering considerations for Outside Broadcast (OB) and DSNG vans: roof antenna reinforcement, acoustic insulation, 19-inch racks, and power earthing.',
    readTime: '5 min read',
    summary: 'How structural roof reinforcement, acoustic damping, shock-mounted racks, and clean power earthing keep live broadcast vans reliable on air.',
    sections: [
      {
        heading: 'Roof Reinforcement for Satellite Antennas',
        body: 'Motorized DSNG antennas exert dynamic wind and deployment torque on a vehicle roof. Dedicated steel sub-frames transfer those loads directly into the body pillars rather than relying on thin sheet-metal skins.',
      },
      {
        heading: 'Acoustic Isolation & Rack Cooling',
        body: 'Production Control Rooms (PCRs) sit feet away from diesel generators and highway traffic. Multi-layer acoustic insulation paired with isolated equipment-rack HVAC prevents thermal throttling and keeps audio monitoring clean.',
      },
      {
        heading: 'Clean Power & Copper Earthing',
        body: 'Broadcast chains are sensitive to ground loops and voltage transients. Separating technical UPS power from HVAC loads and providing dedicated copper earthing points protects vision mixers and encoders.',
      },
    ],
    relatedSolutionSlug: 'ob-dsng-vans',
  },
  {
    slug: 'mobile-medical-vehicle-design-considerations',
    title: 'Mobile Medical Vehicle Design Considerations for Clinical Outreach',
    category: 'Healthcare',
    metaDescription: 'Essential design factors for Mobile Medical Units (MMUs): single-piece FRP interiors, medical gas piping, cold-chain power, and patient ergonomics.',
    readTime: '4 min read',
    summary: 'Engineering hygienic, thermally stable, and power-autonomous Mobile Medical Units (MMUs) for rural and urban healthcare missions.',
    sections: [
      {
        heading: 'Single-Piece, Washable FRP Interiors',
        body: 'Clinical outreach vans operate in dusty environments. Moulded Fibre-Reinforced Plastic (FRP) interior shells eliminate sharp crevices, resist disinfectants, and maintain a clean clinical environment.',
      },
      {
        heading: 'Medical Equipment Power & Cold-Chain Autonomy',
        body: 'Diagnostic analyzers, ECGs, and vaccine refrigerators require clean pure sine-wave power. Hybrid setups combining shore-power hookups, silent generators, and dedicated inverter banks prevent interruptions during field camps.',
      },
      {
        heading: 'Patient Flow & Outdoor Awnings',
        body: 'Retractable side awnings, low-step entry ramps, and exterior LED lighting extend the usable waiting and triage footprint outside the vehicle without crowding the consultation cabin.',
      },
    ],
    relatedSolutionSlug: 'mobile-medical-vehicles',
  },
  {
    slug: 'electrical-integration-in-specialised-vehicles',
    title: 'Electrical & Power Integration in Specialised Commercial Vehicles',
    category: 'Systems Integration',
    metaDescription: 'How AC/DC wiring harnesses, silent DG sets, UPS backup, and copper earthing are engineered in custom utility and expandable vehicles.',
    readTime: '4 min read',
    summary: 'Best practices for safe, serviceable AC/DC power distribution, load balancing, and earthing in custom-fabricated vehicles.',
    sections: [
      {
        heading: 'Separating Chassis DC from Auxiliary AC',
        body: 'Auxiliary mission equipment should never overload the OEM chassis alternator or fuse box. Dedicated auxiliary alternators, isolated battery banks, and clearly labelled AC/DC distribution boards keep the base vehicle reliable.',
      },
      {
        heading: 'Vibration-Proof Routing & Serviceability',
        body: 'Automotive wiring faces constant road vibration and heat. Conduit-protected harnesses, ferrule-crimped terminals, and accessible junction panels simplify field maintenance over years of fleet operation.',
      },
    ],
    relatedSolutionSlug: 'expandable-vehicles',
  },
];

export const CLIENTS = [
  'Doordarshan',
  'Prasar Bharati',
  'Delhi Police',
  'IIT Roorkee',
  'Zee TV',
  'Star News',
  'Central Electronics Ltd.',
  'Controls & Switchgear Ltd.',
  'Alpha Design Technologies',
  'FOR-A India',
  'Essel Shyam Communication',
  'Save The Children',
  'Salaam Balak Trust',
  'Birla Science & Research',
  'India Sign Pvt. Ltd.',
  'Visual Technology Pvt. Ltd.',
  'Times of Manipur',
  'Jai Maharashtra',
  'TCL',
  'TAIL',
];

export interface ProjectVideo {
  id: string;
  title: string;
  category: string;
  client: string;
  description: string;
  embedUrl: string;
  posterKey: 'nsgHero' | 'expandable' | 'medical' | 'armored' | 'ob';
  featured?: boolean;
}

export const PROJECT_VIDEOS: ProjectVideo[] = [
  {
    id: 'nsg-sherpa',
    title: 'NSG SHERPA Project',
    category: 'Flagship Defence',
    client: 'National Security Guard (NSG)',
    description: 'Walkthrough of the custom-engineered NSG SHERPA tactical vehicle build.',
    embedUrl: 'https://player.vimeo.com/video/749453122?h=2c4f63b3ec&autoplay=1&title=0&byline=0&portrait=0',
    posterKey: 'nsgHero',
    featured: true,
  },
  {
    id: 'expandable-schneider',
    title: 'Expandable Van — Schneider Electric Innovation Yatra',
    category: 'Expandable Truck',
    client: 'Schneider Electric',
    description: 'Hydraulic expandable mobile showroom deployed for the pan-India Innovation Yatra.',
    embedUrl: 'https://www.youtube.com/embed/22bTSPPkxSs?rel=0&autoplay=1',
    posterKey: 'expandable',
    featured: true,
  },
  {
    id: 'ntro-project',
    title: 'NTRO Tactical & Defence Project',
    category: 'Army & Intelligence',
    client: 'NTRO',
    description: 'Specialized technical surveillance and ruggedized communication vehicle.',
    embedUrl: 'https://player.vimeo.com/video/749756421?h=fbe807cbbf&autoplay=1&title=0&byline=0&portrait=0',
    posterKey: 'armored',
  },
  {
    id: 'doordarshan-project',
    title: 'Doordarshan OB / DSNG Project',
    category: 'National Broadcast',
    client: 'Doordarshan / Prasar Bharati',
    description: 'Turnkey Outside Broadcast van engineered for live national transmission.',
    embedUrl: 'https://player.vimeo.com/video/749801704?h=85b3eb7891&autoplay=1&title=0&byline=0&portrait=0',
    posterKey: 'ob',
  },
  {
    id: 'mmu-project',
    title: 'Mobile Medical Units (MMUs)',
    category: 'Healthcare Outreach',
    client: 'Healthcare & NGOs',
    description: 'Self-contained mobile diagnostic clinic and primary healthcare unit.',
    embedUrl: 'https://www.youtube.com/embed/8X3JjP9koZI?rel=0&autoplay=1',
    posterKey: 'medical',
  },
];
