export type ServiceCategory = 'repair' | 'installation' | 'maintenance';

export interface ServiceItem {
  slug: string;
  title: string;
  aliases: string[];
  bookingValue: string;
  category: ServiceCategory;
  categoryLabel: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  quoteLabel: string;
  badge?: string;
  keywords: string[];
  whatsIncluded: string[];
  commonIssues: string[];
  iconName:
    | 'wrench'
    | 'cpu'
    | 'flame'
    | 'plug'
    | 'arrow-down-up'
    | 'thermometer'
    | 'shield-check'
    | 'droplets'
    | 'wind'
    | 'filter'
    | 'settings';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PackageTier {
  id: string;
  name: string;
  subtitle: string;
  quoteLabel: string;
  unit: string;
  badge?: string;
  highlighted?: boolean;
  bookingService: string;
  features: string[];
}

export const SITE_CONFIG = {
  brandName: 'AC Repair Kakinada',
  siteUrl: 'https://acrepairinkakinada.taruninti.in',
  parentDomain: 'taruninti.in',
  domainDisplay: 'acrepairinkakinada.taruninti.in',
  phoneDisplay: '+91 98481 51735',
  phoneHref: 'tel:+919848151735',
  whatsappNumber: '919848151735',
  workingHours: 'Mon–Sun: 7:00 AM – 10:00 PM',
  openingHours24h: { opens: '07:00', closes: '22:00' },
  hubAddress: {
    locality: 'Kakinada',
    region: 'Andhra Pradesh',
    country: 'IN',
  },
  serviceCoverage: 'All Over Kakinada, Andhra Pradesh',
  email: 'support@acrepairinkakinada.taruninti.in',
  geo: {
    latitude: 16.9891,
    longitude: 82.2475,
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_TABS: { id: 'all' | ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'repair', label: 'Repair & Troubleshooting' },
  { id: 'installation', label: 'Installation & Dismantlement' },
  { id: 'maintenance', label: 'Maintenance, Cleaning & Air Quality' },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'ac-system-repair',
    title: 'A/C System Repair',
    aliases: ['AC repair Kakinada', 'Split & Window AC Repair'],
    bookingValue: 'A/C system repair',
    category: 'repair',
    categoryLabel: 'Repair & Troubleshooting',
    shortDescription:
      'Complete fault diagnostics for low cooling, water leakage, frozen coils, PCB errors, and compressor breakdowns.',
    longDescription:
      'Our certified technicians provide fast A/C system repair in Kakinada for Split, Window, Inverter, and Tower air conditioners. From coastal salt-air PCB faults and capacitor failures to nitrogen leak testing and refrigerant charging, we restore peak cooling on the first visit.',
    image: '/images/services/ac-system-repair.jpg',
    imageAlt: 'Certified technician inspecting a wall-mounted split AC unit in Kakinada with digital diagnostics',
    quoteLabel: 'Discuss Directly',
    badge: 'Most Requested',
    keywords: ['cooling', 'water leak', 'pcb', 'compressor', 'split ac', 'window ac', 'gas'],
    whatsIncluded: [
      'Full electrical, PCB, and thermostat error-code diagnostics',
      'Compressor ampere draw & capacitor health testing',
      'Nitrogen/soap gas leak inspection and flare joint tightening',
      'Indoor drain tray & condensate line unblocking',
      'Post-repair cooling temperature & airflow verification',
    ],
    commonIssues: [
      'AC running but blowing warm or humid air',
      'Water dripping down indoor wall unit',
      'Outdoor unit tripping MCB or refusing to start',
      'Error codes (E1, E5, CH, F1) blinking on inverter display',
    ],
    iconName: 'wrench',
  },
  {
    slug: 'hvac-repair',
    title: 'HVAC Repair',
    aliases: ['HVAC repair Kakinada', 'Commercial & Central HVAC Repair'],
    bookingValue: 'HVAC repair',
    category: 'repair',
    categoryLabel: 'Repair & Troubleshooting',
    shortDescription:
      'Specialized diagnostics and restoration for commercial cassette units, VRV/VRF systems, and central HVAC plants.',
    longDescription:
      'Commercial clinics, offices, showrooms, and restaurants across Kakinada rely on uninterrupted cooling. Our HVAC repair specialists service ductable splits, ceiling cassettes, VRV/VRF multi-zone systems, and packaged air conditioning plants with minimal downtime.',
    image: '/images/services/hvac-repair.jpg',
    imageAlt: 'HVAC engineer inspecting a commercial ceiling cassette air conditioning unit in Kakinada',
    quoteLabel: 'Discuss Directly',
    keywords: ['commercial', 'central hvac', 'cassette', 'vrf', 'vrv', 'chiller', 'ductable'],
    whatsIncluded: [
      '3-phase voltage, phase-preventer & inverter drive inspection',
      'VRV/VRF communication bus & expansion valve troubleshooting',
      'Cassette drain pump & float switch servicing',
      'Airflow balancing and static pressure measurement',
    ],
    commonIssues: [
      'Uneven cooling across office zones or hospital bays',
      'Cassette drain pump overflow or ceiling condensation',
      'High-pressure / low-pressure fault lockouts',
      'Blower motor vibration or unusual duct noise',
    ],
    iconName: 'cpu',
  },
  {
    slug: 'heating-system-repair',
    title: 'Heating System Repair',
    aliases: ['Heat Pump Repair', 'Reverse-Cycle Heating Repair'],
    bookingValue: 'Heating system repair',
    category: 'repair',
    categoryLabel: 'Repair & Troubleshooting',
    shortDescription:
      'Precision troubleshooting for heat pumps, reverse-cycle hot & cold ACs, thermostats, and defrost sensor faults.',
    longDescription:
      'We diagnose and repair residential and commercial heating systems in Kakinada, including hot-and-cold inverter ACs, commercial heat pumps, reversing valves, and climate-control thermostats so your equipment switches cleanly between cooling and heating modes.',
    image: '/images/services/heating-system-repair.jpg',
    imageAlt: 'Technician calibrating a digital climate thermostat for reverse-cycle heating repair in Kakinada',
    quoteLabel: 'Discuss Directly',
    keywords: ['heat pump', 'reverse cycle', 'thermostat', 'hot and cold', 'heating'],
    whatsIncluded: [
      '4-way reversing valve & solenoid coil testing',
      'Ambient and coil defrost sensor calibration',
      'Thermostat relay & control board verification',
      'Safety cutoff and thermal overload inspection',
    ],
    commonIssues: [
      'Hot & cold AC stuck in cooling mode',
      'Thermostat failing to hold target temperature',
      'Outdoor coil icing up during reverse-cycle operation',
      'Tripping breaker during heating startup',
    ],
    iconName: 'flame',
  },
  {
    slug: 'ac-installation',
    title: 'AC Installation & A/C Installation',
    aliases: ['A/C installation', 'AC installation', 'Installation', 'AC installation Kakinada'],
    bookingValue: 'AC installation',
    category: 'installation',
    categoryLabel: 'Installation & Dismantlement',
    shortDescription:
      'Precision Split, Window, Inverter & Tower AC mounting with spirit-level alignment, copper piping, and vacuuming.',
    longDescription:
      'Whether you need residential Split A/C installation, Window AC installation, or multi-unit commercial installation in Kakinada, our team follows manufacturer-mandated vacuum purging, torque-tightened copper flare joints, and proper drainage slopes for maximum compressor longevity.',
    image: '/images/services/ac-installation.jpg',
    imageAlt: 'Technicians installing a matte-white split inverter AC unit using a precision spirit level in Kakinada',
    quoteLabel: 'Discuss Directly',
    badge: 'Vacuum Tested',
    keywords: [
      'a/c installation',
      'ac installation',
      'installation',
      'split',
      'window',
      'inverter',
      'copper piping',
      'mounting',
    ],
    whatsIncluded: [
      'Spirit-level indoor plate anchoring & core-drilled wall routing',
      'Heavy-duty outdoor bracket mounting with anti-vibration pads',
      'Rotary vacuum pump air & moisture purging before gas release',
      'Copper flare joint leak check and drain slope testing',
    ],
    commonIssues: [
      'Preventing post-installation gas leaks from poor flare nuts',
      'Ensuring proper indoor tilt so condensate never drips inside',
      'Clean concealed or PVC-trunked copper pipe routing',
    ],
    iconName: 'plug',
  },
  {
    slug: 'ac-system-dismantlement',
    title: 'A/C System Dismantlement',
    aliases: ['AC Uninstallation', 'AC Shifting & Pump-Down'],
    bookingValue: 'A/C system dismantlement',
    category: 'installation',
    categoryLabel: 'Installation & Dismantlement',
    shortDescription:
      'Zero-loss refrigerant pump-down and damage-free indoor/outdoor unmounting for home or office shifting.',
    longDescription:
      'Moving homes or renovating offices in Kakinada? Our A/C system dismantlement service safely locks all refrigerant gas back into the outdoor condenser via controlled pump-down before disconnecting copper lines, electrical wiring, and wall brackets without damaging walls or coils.',
    image: '/images/services/ac-system-dismantlement.jpg',
    imageAlt: 'Technician performing refrigerant pump-down with manifold gauges prior to AC dismantlement in Kakinada',
    quoteLabel: 'Discuss Directly',
    keywords: ['uninstallation', 'shifting', 'pump down', 'unmounting', 'relocation'],
    whatsIncluded: [
      'Full refrigerant pump-down into outdoor compressor unit',
      'Protective capping of copper valves & pipe ends against moisture',
      'Damage-free indoor unit, backplate, and outdoor stand removal',
      'Neatly coiled copper piping ready for re-installation',
    ],
    commonIssues: [
      'Losing expensive R32/R410A refrigerant during careless removal',
      'Kinked copper pipes or damaged flare fittings during shifting',
    ],
    iconName: 'arrow-down-up',
  },
  {
    slug: 'heating-system-installation',
    title: 'Heating System Installation',
    aliases: ['Heat Pump Installation', 'All-Weather Climate Setup'],
    bookingValue: 'Heating system installation',
    category: 'installation',
    categoryLabel: 'Installation & Dismantlement',
    shortDescription:
      'End-to-end residential and commercial climate control and heat pump setup engineered for year-round comfort.',
    longDescription:
      'From hot-and-cold inverter climate systems to commercial water/air heat pumps in Kakinada, our installation engineers handle load sizing, insulated piping, dedicated electrical protection, and commissioning tests.',
    image: '/images/services/heating-system-installation.jpg',
    imageAlt: 'Modern residential outdoor inverter heat pump unit neatly installed on brackets in Kakinada',
    quoteLabel: 'Discuss Directly',
    keywords: ['climate control', 'heat pump setup', 'all-weather', 'commercial'],
    whatsIncluded: [
      'Thermal load & placement assessment for optimal airflow',
      'Insulated refrigerant/hydronic line installation',
      'MCB & earthing verification with thermostat calibration',
      'Full heating & cooling cycle commissioning test',
    ],
    commonIssues: [
      'Undersized electrical wiring or missing surge protection',
      'Improper outdoor airflow clearance causing efficiency loss',
    ],
    iconName: 'thermometer',
  },
  {
    slug: 'ac-system-maintenance',
    title: 'A/C System Maintenance',
    aliases: ['AC Preventive Maintenance', 'Annual AC Tune-Up'],
    bookingValue: 'A/C system maintenance',
    category: 'maintenance',
    categoryLabel: 'Maintenance, Cleaning & Air Quality',
    shortDescription:
      'Preventive seasonal tune-ups, ampere checks, and Annual Maintenance Contracts (AMC) to lower electricity bills.',
    longDescription:
      'Kakinada’s coastal humidity and salt air accelerate coil oxidation and dust buildup. Regular A/C system maintenance keeps evaporator and condenser coils spotless, lowers compressor power draw, and prevents mid-summer breakdowns.',
    image: '/images/services/ac-system-maintenance.jpg',
    imageAlt: 'Technician running preventive AC maintenance checks with a clamp meter in Kakinada',
    quoteLabel: 'Discuss Directly',
    badge: 'Saves Power',
    keywords: ['amc', 'tune-up', 'preventive', 'ampere', 'annual'],
    whatsIncluded: [
      'Evaporator & condenser heat-transfer coil inspection',
      'Compressor running amperes & refrigerant pressure check',
      'Electrical terminal tightening & PCB moisture check',
      'Customized residential or commercial AMC schedule options',
    ],
    commonIssues: [
      'Rising monthly electricity bills from clogged coils',
      'Sudden summer compressor overheating',
    ],
    iconName: 'shield-check',
  },
  {
    slug: 'hvac-system-maintenance',
    title: 'HVAC System Maintenance',
    aliases: ['Commercial HVAC AMC', 'VRV / Cassette Maintenance'],
    bookingValue: 'HVAC system maintenance',
    category: 'maintenance',
    categoryLabel: 'Maintenance, Cleaning & Air Quality',
    shortDescription:
      'Scheduled preventive maintenance for commercial VRV/VRF, ducted, and cassette HVAC networks in Kakinada.',
    longDescription:
      'Designed for hospitals, IT offices, hotels, and retail showrooms in Kakinada, our HVAC system maintenance program keeps multi-zone climate plants compliant, quiet, and energy-efficient year-round.',
    image: '/images/services/hvac-system-maintenance.jpg',
    imageAlt: 'Commercial VRV and VRF HVAC rooftop units undergoing scheduled maintenance inspection in Kakinada',
    quoteLabel: 'Discuss Directly',
    keywords: ['hvac maintenance', 'commercial amc', 'cassette', 'ductable', 'vrv'],
    whatsIncluded: [
      'Quarterly or bi-annual commercial HVAC inspection logs',
      'AHU/FCU belt tension, bearing, and drain pan treatment',
      'Condenser fin chemical-safe wash & pressure calibration',
      'Priority emergency response SLA for commercial clients',
    ],
    commonIssues: [
      'High commercial kWh consumption during peak afternoon hours',
      'Foul air circulation in multi-room ducted setups',
    ],
    iconName: 'settings',
  },
  {
    slug: 'ac-services-cleaning',
    title: 'A/C Services & Cleaning',
    aliases: ['A/C services', 'Cleaning', 'Foam-Jet AC Cleaning Kakinada'],
    bookingValue: 'A/C services',
    category: 'maintenance',
    categoryLabel: 'Maintenance, Cleaning & Air Quality',
    shortDescription:
      'Mess-free foam-jet high-pressure wash with protective jacket for indoor evaporator coils, blower, and drain tray.',
    longDescription:
      'Our flagship A/C services & deep cleaning package uses a waterproof indoor service jacket and high-pressure foam-jet pump to strip away trapped dust, mold, and coastal grime from blower wheels and cooling fins—boosting airflow and cooling speed.',
    image: '/images/services/ac-services-cleaning.jpg',
    imageAlt: 'Technician performing mess-free foam-jet AC deep cleaning with waterproof service jacket in Kakinada',
    quoteLabel: 'Discuss Directly',
    badge: 'Best Seller',
    keywords: [
      'a/c services',
      'cleaning',
      'foam jet',
      'pressure wash',
      'coil cleaning',
      'drain tray',
      'jet service',
    ],
    whatsIncluded: [
      'Waterproof service jacket setup protecting walls & furniture',
      'Anti-bacterial foam spray + high-pressure jet coil wash',
      'Blower wheel, louver, and drain line pressure flush',
      'Outdoor condenser unit deep rinse & airflow verification',
    ],
    commonIssues: [
      'Weak airflow even at maximum fan speed',
      'Musty or damp smell when turning on the AC',
      'Algae blockage causing indoor water dripping',
    ],
    iconName: 'droplets',
  },
  {
    slug: 'ac-system-vent-cleaning',
    title: 'A/C System Vent Cleaning',
    aliases: ['AC Vent & Duct Sanitization', 'Airflow Cleaning'],
    bookingValue: 'A/C system vent cleaning',
    category: 'maintenance',
    categoryLabel: 'Maintenance, Cleaning & Air Quality',
    shortDescription:
      'Deep sanitization of air vents, louvers, and ducting to remove mold, coastal salt buildup, and stale odors.',
    longDescription:
      'Dust, allergens, and coastal moisture settle deep inside AC vents, plenums, and supply ducts. Our A/C system vent cleaning service sanitizes every vent path and grille so your family or staff breathe crisp, odor-free air.',
    image: '/images/services/ac-system-vent-cleaning.jpg',
    imageAlt: 'Technician sanitizing architectural ceiling AC air vents and louvers in Kakinada',
    quoteLabel: 'Discuss Directly',
    keywords: ['duct sanitization', 'airflow', 'smell', 'mold', 'vent', 'coastal'],
    whatsIncluded: [
      'Removal & deep sanitization of supply grilles and louvers',
      'HEPA vacuum extraction of settled dust in accessible ducts',
      'Food-grade anti-microbial mist treatment for odor control',
      'Airflow velocity check across registers',
    ],
    commonIssues: [
      'Dust particles blowing out of AC vents onto furniture',
      'Allergy flare-ups or persistent stale odor indoors',
    ],
    iconName: 'wind',
  },
  {
    slug: 'ac-filter-replacement',
    title: 'A/C Filter Replacement',
    aliases: ['HEPA & Carbon AC Filter Replacement'],
    bookingValue: 'A/C filter replacement',
    category: 'maintenance',
    categoryLabel: 'Maintenance, Cleaning & Air Quality',
    shortDescription:
      'Genuine anti-dust, PM2.5 HEPA, and activated carbon filter replacements for cleaner indoor breathing air.',
    longDescription:
      'Torn mesh filters or saturated PM2.5/carbon cartridges restrict airflow and let fine dust coat your evaporator coil. We supply and fit exact-size OEM and upgraded anti-dust, HEPA, and activated carbon filters for all major AC brands in Kakinada.',
    image: '/images/services/ac-filter-replacement.jpg',
    imageAlt: 'Technician fitting a clean pleated HEPA anti-dust filter into a split AC unit in Kakinada',
    quoteLabel: 'Discuss Directly',
    keywords: ['hepa', 'carbon filter', 'anti-dust', 'air quality', 'mesh'],
    whatsIncluded: [
      'Filter sizing & compatibility match for your AC brand/model',
      'Sanitization of filter housing bay before new installation',
      'Anti-dust pre-filter, PM2.5, or activated carbon options',
      'Post-replacement airflow & coil intake check',
    ],
    commonIssues: [
      'Cracked or warped indoor mesh screens letting dust into coils',
      'Heavy road dust and coastal humidity across Kakinada homes',
    ],
    iconName: 'filter',
  },
  {
    slug: 'heating-system-maintenance',
    title: 'Heating System Maintenance',
    aliases: ['Annual Heat Pump Servicing'],
    bookingValue: 'Heating system maintenance',
    category: 'maintenance',
    categoryLabel: 'Maintenance, Cleaning & Air Quality',
    shortDescription:
      'Annual safety inspection, coil calibration, and electrical load testing for reliable heating efficiency.',
    longDescription:
      'Keep your heat pump or dual-climate heating system operating safely and efficiently with scheduled electrical load checks, sensor calibration, coil cleaning, and safety limit verification across Kakinada.',
    image: '/images/services/heating-system-maintenance.jpg',
    imageAlt: 'HVAC engineer conducting thermal inspection and annual heating system maintenance in Kakinada',
    quoteLabel: 'Discuss Directly',
    keywords: ['annual check', 'safety', 'calibration', 'heating tune-up'],
    whatsIncluded: [
      'Heating element / heat pump coil inspection & cleaning',
      'Safety limit switch and thermostat accuracy testing',
      'Wiring insulation & breaker load verification',
      'Complete operational cycle report',
    ],
    commonIssues: [
      'Slow warm-up cycles or erratic thermostat cycling',
      'Dust accumulation causing burning smell on initial startup',
    ],
    iconName: 'settings',
  },
];

// All 15 exact requested service names for catalogs, booking selector, footer & schema
export const ALL_15_SERVICES: { label: string; slug: string }[] = [
  { label: 'A/C installation', slug: 'ac-installation' },
  { label: 'A/C filter replacement', slug: 'ac-filter-replacement' },
  { label: 'A/C services', slug: 'ac-services-cleaning' },
  { label: 'A/C system dismantlement', slug: 'ac-system-dismantlement' },
  { label: 'A/C system maintenance', slug: 'ac-system-maintenance' },
  { label: 'A/C system repair', slug: 'ac-system-repair' },
  { label: 'A/C system vent cleaning', slug: 'ac-system-vent-cleaning' },
  { label: 'Cleaning', slug: 'ac-services-cleaning' },
  { label: 'HVAC system maintenance', slug: 'hvac-system-maintenance' },
  { label: 'Heating system installation', slug: 'heating-system-installation' },
  { label: 'Heating system maintenance', slug: 'heating-system-maintenance' },
  { label: 'Heating system repair', slug: 'heating-system-repair' },
  { label: 'AC installation', slug: 'ac-installation' },
  { label: 'Installation', slug: 'ac-installation' },
  { label: 'HVAC repair', slug: 'hvac-repair' },
];

export const BRANDS: string[] = [
  'LG',
  'Daikin',
  'Voltas',
  'Samsung',
  'Lloyd',
  'Blue Star',
  'Carrier',
  'Hitachi',
  'Mitsubishi Electric',
  'Whirlpool',
  'O General',
  'Panasonic',
];

export const VALUE_PROPS = [
  {
    title: '60-Minute Express Response',
    description:
      'Dedicated mobile service teams operating all over Kakinada reach your doorstep fast.',
    metric: '< 60 Mins',
  },
  {
    title: 'Upfront Direct Quotes',
    description:
      'Discuss pricing directly with our technician before any work begins—zero hidden charges or surprise add-ons.',
    metric: 'Direct Quote',
  },
  {
    title: 'Genuine OEM Spare Parts',
    description:
      'We use brand-approved capacitors, copper piping, sensors, and refrigerants for reliable, long-lasting cooling performance.',
    metric: '100% Genuine',
  },
  {
    title: 'Foam-Jet Deep Cleaning Tech',
    description:
      'Zero-mess waterproof service jacket + high-pressure foam-jet wash restores airflow and boosts cooling efficiency up to 30%.',
    metric: '+30% Cooling',
  },
];

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: 'foam-jet',
    name: 'Foam-Jet AC Service & Cleaning',
    subtitle: 'Ideal for Split & Window ACs before or during peak Kakinada summer',
    quoteLabel: 'Discuss Directly',
    unit: 'Custom quote per unit via call or WhatsApp',
    badge: 'Most Popular',
    highlighted: true,
    bookingService: 'A/C services',
    features: [
      'Waterproof jacket mess-free indoor coil wash',
      'Anti-dust filter check & deep sanitization',
      'Drain pipe & tray flush to prevent water dripping',
      'Outdoor condenser high-pressure jet rinse',
      'Cooling temperature & airflow check',
    ],
  },
  {
    id: 'install-dismantle',
    name: 'AC Installation / Dismantlement',
    subtitle: 'Safe mounting or zero-gas-loss unmounting for shifting homes',
    quoteLabel: 'Discuss Directly',
    unit: 'Quoted based on AC type & site piping',
    bookingService: 'AC installation',
    features: [
      'Refrigerant pump-down before dismantlement',
      'Spirit-level indoor bracket & outdoor mounting',
      'Vacuum pump air purging on every installation',
      'Copper flare joint & gas leak pressure test',
      'Complete post-installation cooling & drainage check',
    ],
  },
  {
    id: 'amc-plan',
    name: 'Annual Maintenance Plan (AMC)',
    subtitle: 'Complete peace of mind for homes, clinics, offices & commercial spaces',
    quoteLabel: 'Discuss Directly',
    unit: 'Tailored residential & commercial plans',
    badge: 'Best Value',
    bookingService: 'A/C system maintenance',
    features: [
      '2 scheduled Foam-Jet deep services per year',
      'Priority emergency breakdown visits (< 2 hrs)',
      'Zero inspection & visiting fees all year',
      'Priority discounted rates on spares & refrigerant top-ups',
      'Pre-monsoon anti-corrosion coil protection check',
    ],
  },
];

export const KAKINADA_COVERAGE_HIGHLIGHTS = [
  {
    title: 'Residential Homes & Apartments',
    description:
      'Doorstep Split, Window, and Inverter AC repair, foam-jet cleaning, and installation all over Kakinada.',
  },
  {
    title: 'Clinics, Offices & Showrooms',
    description:
      'Commercial cassette, ductable, and VRV/VRF HVAC troubleshooting and preventive AMC across Kakinada.',
  },
  {
    title: 'Coastal & High-Humidity Protection',
    description:
      'Anti-corrosion coil cleaning, drain flushing, and nitrogen leak checks tailored for Kakinada weather.',
  },
  {
    title: 'All Over Kakinada Dispatch',
    description:
      'Mobile technician vans covering every residential colony, commercial road, and suburb in Kakinada.',
  },
];

export const PARTNER_SERVICES = [
  {
    name: 'Washing Machine Repair in Kakinada',
    url: 'https://washingmachinerepairinkakinada.taruninti.in/',
    description: 'Front-load, top-load & semi-automatic washing machine repair',
  },
  {
    name: 'Fridge Repair in Kakinada',
    url: 'https://fridgerepairinkakinada.taruninti.in/',
    description: 'Single-door, double-door & side-by-side refrigerator repair',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'How much does AC gas refilling cost in Kakinada?',
    answer:
      'Gas refilling charges depend on your AC tonnage, refrigerant type (R32, R410A, or R22), and whether a full refill or top-up is required. Please discuss directly with our team on call or WhatsApp for a clear estimate. Before adding gas, our technician always performs a nitrogen/soap leak test and seals any flare or coil leak first.',
  },
  {
    question: 'Why is water dripping from my indoor Split AC unit?',
    answer:
      'In Kakinada’s humid coastal weather, algae and dust frequently clog the drain tray and outlet pipe, causing water to overflow indoors. Improper indoor tilt or frozen evaporator coils due to low gas can also cause dripping. Our Foam-Jet AC Service clears the entire drain line under pressure and restores proper drainage.',
  },
  {
    question: 'How are AC installation and uninstallation charges calculated?',
    answer:
      'Installation and dismantlement costs vary depending on AC type (Split, Window, or Cassette), wall mounting height, copper piping length, core cutting, or outdoor stand requirements. Discuss directly with us on call or WhatsApp with your unit details, and we will share a transparent quote upfront before scheduling.',
  },
  {
    question: 'What does your Annual Maintenance Contract (AMC) cover?',
    answer:
      'Our AMC covers 2 scheduled Foam-Jet deep services per year, zero visiting fees on breakdown calls, priority 2-hour dispatch during peak summer, and preferred rates on spare parts or refrigerant top-ups. Discuss directly with our coordinator to customize an AMC plan for your home, clinic, or office.',
  },
  {
    question: 'Which AC brands and models do you repair and install in Kakinada?',
    answer:
      'We service and install all major residential and commercial brands in Kakinada, including LG, Daikin, Voltas, Samsung, Lloyd, Blue Star, Carrier, Hitachi, Mitsubishi Electric, Whirlpool, O General, and Panasonic—covering Split, Inverter, Window, Cassette, Tower, and Central HVAC systems.',
  },
];

export const AC_TYPES = [
  'Split AC',
  'Window AC',
  'Cassette / Commercial HVAC',
  'Heating System',
] as const;

export const TIME_SLOTS = [
  'Immediate / Within 2 Hours',
  'Today Evening',
  'Tomorrow Morning',
] as const;

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
