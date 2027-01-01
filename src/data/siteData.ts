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
  businessName: 'Inti Tarun Services',
  businessLocation: 'Kakinada, Andhra Pradesh',
  businessModelSummary:
    'Inti Tarun Services is a local AC technician referral and coordination service in Kakinada. We do not operate a physical repair shop or employ in-house technicians; we connect customers with independent local technicians who handle inspection, pricing, and service directly.',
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
  serviceCoverage: 'Kakinada, Andhra Pradesh (subject to independent technician availability)',
  email: 'support@acrepairinkakinada.taruninti.in',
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
    aliases: ['AC repair in Kakinada', 'Split & Window AC Repair'],
    bookingValue: 'A/C system repair',
    category: 'repair',
    categoryLabel: 'Repair & Troubleshooting',
    shortDescription:
      'Fault diagnosis and repair coordination for low cooling, water leakage, frozen coils, PCB errors, and compressor issues.',
    longDescription:
      'Inti Tarun Services connects you with independent local AC technicians in Kakinada for Split, Window, Inverter, and Tower air conditioner repairs. From cooling drops and capacitor faults to PCB checks and leak inspection, technicians discuss findings and pricing directly with you before starting work.',
    image: '/images/services/ac-system-repair.jpg',
    imageAlt: 'AC technician inspecting a wall-mounted split air conditioner in Kakinada with diagnostic tools',
    quoteLabel: 'Direct Quote',
    badge: 'Popular Request',
    keywords: ['cooling', 'water leak', 'pcb', 'compressor', 'split ac', 'window ac', 'gas'],
    whatsIncluded: [
      'Electrical, PCB, and thermostat error-code inspection',
      'Compressor ampere draw and capacitor health testing',
      'Gas leak inspection and flare joint checking',
      'Indoor drain tray and condensate line clearing',
      'Post-repair cooling airflow check',
    ],
    commonIssues: [
      'AC running but blowing warm or humid air',
      'Water dripping down the indoor wall unit',
      'Outdoor unit tripping the MCB or failing to start',
      'Error codes blinking on the inverter display',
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
      'Request independent specialists for commercial cassette units, VRV/VRF systems, and ductable HVAC troubleshooting.',
    longDescription:
      'Offices, clinics, showrooms, and commercial spaces in Kakinada can request independent HVAC technicians through Inti Tarun Services. Scope, spare parts, timelines, and pricing for cassette, ductable, or VRV/VRF units are confirmed directly with the assigned technician.',
    image: '/images/services/hvac-repair.jpg',
    imageAlt: 'HVAC technician inspecting a commercial ceiling cassette air conditioning unit in Kakinada',
    quoteLabel: 'Direct Quote',
    keywords: ['commercial', 'central hvac', 'cassette', 'vrf', 'vrv', 'chiller', 'ductable'],
    whatsIncluded: [
      '3-phase power and inverter drive checks',
      'VRV/VRF communication and valve troubleshooting',
      'Cassette drain pump and float switch inspection',
      'Airflow and static pressure assessment',
    ],
    commonIssues: [
      'Uneven cooling across office zones or rooms',
      'Cassette drain pump overflow or ceiling condensation',
      'High-pressure or low-pressure fault lockouts',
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
      'Troubleshooting coordination for heat pumps, hot & cold inverter ACs, thermostats, and defrost sensor faults.',
    longDescription:
      'Connect with independent local technicians in Kakinada for hot-and-cold inverter ACs, heat pumps, reversing valves, and climate-control thermostats. Confirm repair availability and pricing directly before work begins.',
    image: '/images/services/heating-system-repair.jpg',
    imageAlt: 'Technician checking a digital climate thermostat for reverse-cycle heating repair in Kakinada',
    quoteLabel: 'Direct Quote',
    keywords: ['heat pump', 'reverse cycle', 'thermostat', 'hot and cold', 'heating'],
    whatsIncluded: [
      '4-way reversing valve and solenoid coil checks',
      'Ambient and coil defrost sensor inspection',
      'Thermostat relay and control board testing',
      'Safety cutoff and thermal overload checks',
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
    title: 'AC Installation',
    aliases: ['A/C installation', 'Split & Window AC Mounting', 'AC installation Kakinada'],
    bookingValue: 'AC installation',
    category: 'installation',
    categoryLabel: 'Installation & Dismantlement',
    shortDescription:
      'Connect with local technicians for Split, Window, Inverter & Tower AC mounting, copper piping, and leak checks.',
    longDescription:
      'Need Split, Window, or Inverter AC installation in Kakinada? Inti Tarun Services connects you with independent technicians who handle bracket mounting, copper piping, drainage slope setup, and leak checks. Discuss piping lengths, wall work, and installation charges directly before scheduling.',
    image: '/images/services/ac-installation.jpg',
    imageAlt: 'Technicians installing a wall-mounted split inverter AC unit using a spirit level in Kakinada',
    quoteLabel: 'Direct Quote',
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
      'Indoor mounting plate alignment and wall routing',
      'Outdoor bracket mounting and placement check',
      'Air/moisture purging (discuss vacuum pump availability directly)',
      'Copper flare joint leak check and drain slope testing',
    ],
    commonIssues: [
      'Preventing post-installation gas leaks from poor flare joints',
      'Maintaining proper indoor tilt to avoid water dripping',
      'Planning neat copper pipe and drain routing',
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
      'Refrigerant pump-down and careful indoor/outdoor unmounting for home or office shifting in Kakinada.',
    longDescription:
      'Moving homes or renovating an office in Kakinada? Request an independent AC technician to perform controlled refrigerant pump-down before disconnecting copper lines, wiring, and mounting brackets.',
    image: '/images/services/ac-system-dismantlement.jpg',
    imageAlt: 'Technician checking manifold gauges prior to AC dismantlement in Kakinada',
    quoteLabel: 'Direct Quote',
    keywords: ['uninstallation', 'shifting', 'pump down', 'unmounting', 'relocation'],
    whatsIncluded: [
      'Controlled refrigerant pump-down into the outdoor unit (when operational)',
      'Protective capping of copper valves and pipe ends',
      'Indoor unit, backplate, and outdoor stand removal',
      'Coiling copper piping for transport or re-installation',
    ],
    commonIssues: [
      'Losing refrigerant gas during careless removal',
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
      'Coordinate residential and commercial hot-and-cold AC or heat pump installation with local technicians.',
    longDescription:
      'For hot-and-cold inverter climate systems or heat pump installations in Kakinada, share your unit details on WhatsApp so we can connect you with an available independent technician to assess placement, electrical readiness, and pricing.',
    image: '/images/services/heating-system-installation.jpg',
    imageAlt: 'Outdoor inverter heat pump unit installed on wall brackets in Kakinada',
    quoteLabel: 'Direct Quote',
    keywords: ['climate control', 'heat pump setup', 'all-weather', 'commercial'],
    whatsIncluded: [
      'Placement and airflow clearance assessment',
      'Insulated line routing and mounting checks',
      'MCB and earthing inspection with thermostat setup',
      'Basic heating and cooling cycle test',
    ],
    commonIssues: [
      'Undersized electrical wiring or missing protection',
      'Restricted outdoor airflow reducing efficiency',
    ],
    iconName: 'thermometer',
  },
  {
    slug: 'ac-system-maintenance',
    title: 'A/C System Maintenance',
    aliases: ['AC maintenance in Kakinada', 'Annual AC Tune-Up'],
    bookingValue: 'A/C system maintenance',
    category: 'maintenance',
    categoryLabel: 'Maintenance, Cleaning & Air Quality',
    shortDescription:
      'Seasonal AC maintenance in Kakinada including coil checks, ampere readings, and drain inspection.',
    longDescription:
      'Kakinada’s coastal humidity and salt air contribute to dust buildup and coil wear. Regular AC maintenance in Kakinada helps keep coils clean, drain lines clear, and cooling reliable. Request an independent technician to discuss routine servicing or multi-visit maintenance options.',
    image: '/images/services/ac-system-maintenance.jpg',
    imageAlt: 'Technician checking AC maintenance readings with a clamp meter in Kakinada',
    quoteLabel: 'Direct Quote',
    badge: 'Seasonal Care',
    keywords: ['amc', 'tune-up', 'preventive', 'ampere', 'annual', 'maintenance'],
    whatsIncluded: [
      'Evaporator and condenser coil inspection',
      'Compressor running ampere and basic pressure check',
      'Electrical terminal and moisture inspection',
      'Optional multi-visit schedule discussed directly with technician',
    ],
    commonIssues: [
      'Reduced cooling and higher power draw from clogged coils',
      'Unexpected summer compressor strain or overheating',
    ],
    iconName: 'shield-check',
  },
  {
    slug: 'hvac-system-maintenance',
    title: 'HVAC System Maintenance',
    aliases: ['Commercial HVAC Maintenance', 'VRV / Cassette Maintenance'],
    bookingValue: 'HVAC system maintenance',
    category: 'maintenance',
    categoryLabel: 'Maintenance, Cleaning & Air Quality',
    shortDescription:
      'Coordinate scheduled maintenance for commercial VRV/VRF, ducted, and cassette HVAC units in Kakinada.',
    longDescription:
      'Businesses, clinics, and offices in Kakinada can request independent HVAC technicians for periodic checks across cassette, ductable, and multi-zone VRV/VRF systems. Confirm maintenance scope, frequency, and pricing directly with the technician.',
    image: '/images/services/hvac-system-maintenance.jpg',
    imageAlt: 'Commercial VRV and VRF outdoor HVAC units undergoing inspection in Kakinada',
    quoteLabel: 'Direct Quote',
    keywords: ['hvac maintenance', 'commercial amc', 'cassette', 'ductable', 'vrv'],
    whatsIncluded: [
      'Scheduled commercial HVAC inspection planning',
      'Drain pan, belt, and bearing visual checks',
      'Condenser fin rinsing and airflow verification',
      'Direct service terms agreed with the technician',
    ],
    commonIssues: [
      'Rising electricity consumption during peak afternoon heat',
      'Stale airflow in multi-room ducted setups',
    ],
    iconName: 'settings',
  },
  {
    slug: 'ac-services-cleaning',
    title: 'A/C Services & Cleaning',
    aliases: ['AC service in Kakinada', 'Foam-Jet AC Cleaning'],
    bookingValue: 'A/C services',
    category: 'maintenance',
    categoryLabel: 'Maintenance, Cleaning & Air Quality',
    shortDescription:
      'Foam-jet indoor coil wash, blower cleaning, and drain line flushing for Split and Window ACs.',
    longDescription:
      'Looking for deep AC service in Kakinada? Connect with independent local technicians for foam-jet cleaning of indoor cooling fins, blower wheels, drain trays, and outdoor condenser coils. Confirm exact cleaning method and protective cover availability directly before the visit.',
    image: '/images/services/ac-services-cleaning.jpg',
    imageAlt: 'Technician performing foam-jet AC coil cleaning with a service jacket in Kakinada',
    quoteLabel: 'Direct Quote',
    badge: 'Frequently Requested',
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
      'Indoor coil cleaning (request jacketed foam-jet wash when booking)',
      'Filter wash and blower wheel dust removal',
      'Drain tray and outlet pipe flushing',
      'Outdoor condenser rinse and airflow check',
    ],
    commonIssues: [
      'Weak airflow even at high fan speed',
      'Musty or damp smell when turning on the AC',
      'Algae blockage causing indoor water dripping',
    ],
    iconName: 'droplets',
  },
  {
    slug: 'ac-system-vent-cleaning',
    title: 'A/C System Vent Cleaning',
    aliases: ['AC Vent & Duct Cleaning', 'Airflow Cleaning'],
    bookingValue: 'A/C system vent cleaning',
    category: 'maintenance',
    categoryLabel: 'Maintenance, Cleaning & Air Quality',
    shortDescription:
      'Cleaning of air vents, louvers, and accessible duct grilles to reduce dust buildup and stale odors.',
    longDescription:
      'Dust and coastal moisture collect inside AC vents, louvers, and supply grilles over time. Request an independent local technician in Kakinada to inspect and clean accessible vents and grilles to help improve indoor airflow freshness.',
    image: '/images/services/ac-system-vent-cleaning.jpg',
    imageAlt: 'Technician cleaning ceiling AC air vents and louvers in Kakinada',
    quoteLabel: 'Direct Quote',
    keywords: ['duct sanitization', 'airflow', 'smell', 'mold', 'vent', 'coastal'],
    whatsIncluded: [
      'Inspection and cleaning of accessible supply grilles and louvers',
      'Removal of visible settled dust in reachable vent housings',
      'Optional odor-control cleaning discussed directly',
      'Basic airflow check across vents',
    ],
    commonIssues: [
      'Dust particles blowing from AC vents',
      'Persistent stale odor when the unit starts',
    ],
    iconName: 'wind',
  },
  {
    slug: 'ac-filter-replacement',
    title: 'A/C Filter Replacement',
    aliases: ['Anti-Dust & Carbon AC Filter Replacement'],
    bookingValue: 'A/C filter replacement',
    category: 'maintenance',
    categoryLabel: 'Maintenance, Cleaning & Air Quality',
    shortDescription:
      'Replacement of damaged mesh screens or compatible anti-dust, PM2.5, and carbon AC filters.',
    longDescription:
      'Torn mesh filters or worn PM2.5/carbon inserts restrict airflow and let fine dust reach the evaporator coil. Share your AC brand and model on WhatsApp to check replacement filter compatibility and pricing with an independent local technician.',
    image: '/images/services/ac-filter-replacement.jpg',
    imageAlt: 'Technician fitting a clean pleated air filter into a split AC unit in Kakinada',
    quoteLabel: 'Direct Quote',
    keywords: ['hepa', 'carbon filter', 'anti-dust', 'air quality', 'mesh'],
    whatsIncluded: [
      'Filter sizing and model compatibility check',
      'Basic cleaning of the filter bay before fitting',
      'Mesh, anti-dust, or compatible filter options (subject to stock)',
      'Post-replacement airflow check',
    ],
    commonIssues: [
      'Cracked or warped indoor mesh screens letting dust into coils',
      'Heavy dust accumulation reducing indoor airflow',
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
      'Routine inspection, coil cleaning, and electrical checks for heat pumps and hot & cold ACs.',
    longDescription:
      'Request an independent local technician in Kakinada for seasonal checks of your heat pump or dual-climate heating system, including sensor verification, coil cleaning, and electrical safety inspection.',
    image: '/images/services/heating-system-maintenance.jpg',
    imageAlt: 'Technician conducting a routine heating system maintenance check in Kakinada',
    quoteLabel: 'Direct Quote',
    keywords: ['annual check', 'safety', 'calibration', 'heating tune-up'],
    whatsIncluded: [
      'Heat pump coil inspection and cleaning',
      'Safety switch and thermostat function checks',
      'Wiring insulation and breaker visual inspection',
      'Basic operational heating/cooling test',
    ],
    commonIssues: [
      'Slow warm-up cycles or uneven thermostat cycling',
      'Dust odor when first switching to heating mode',
    ],
    iconName: 'settings',
  },
];

// Keep booking selector options comprehensive while avoiding duplicate footer links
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

// Unique service catalog links for footer & structured data (no duplicate URLs)
export const UNIQUE_FOOTER_SERVICES: { label: string; slug: string }[] = SERVICES.map(
  (service) => ({
    label: service.title,
    slug: service.slug,
  })
);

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

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Submit Details via WhatsApp or Call',
    description:
      'Share your AC issue, unit type, location in Kakinada, and preferred time slot using the form, WhatsApp, or phone.',
  },
  {
    step: '02',
    title: 'Connect With a Local Technician',
    description:
      'Inti Tarun Services coordinates your request with an available independent AC technician in Kakinada.',
  },
  {
    step: '03',
    title: 'Confirm Pricing Before Work Begins',
    description:
      'Discuss the inspection findings, spare part options, and total charges directly with the technician before approving any repair.',
  },
];

export const VALUE_PROPS = [
  {
    title: 'Simple Referral Process',
    description:
      'Send one WhatsApp message instead of calling around—we coordinate your request with an available independent AC technician.',
    metric: 'WhatsApp First',
  },
  {
    title: 'Direct Pricing Discussions',
    description:
      'No misleading online price lists. Confirm inspection charges, repair quotes, and spare parts directly before work begins.',
    metric: 'Upfront Talk',
  },
  {
    title: 'Multi-Brand Request Support',
    description:
      'Submit requests for Split, Window, Inverter, Cassette, and commercial HVAC systems across common home and office brands.',
    metric: 'All AC Types',
  },
  {
    title: 'Built for Kakinada Conditions',
    description:
      'Focused on coastal humidity concerns like clogged drain lines, dusty cooling fins, low cooling, and outdoor unit wear.',
    metric: 'Local Focus',
  },
];

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: 'foam-jet',
    name: 'Foam-Jet AC Service & Cleaning',
    subtitle: 'Request coil wash, blower cleaning, and drain line flushing for Split & Window ACs',
    quoteLabel: 'Discuss Directly',
    unit: 'Pricing confirmed directly with the technician',
    badge: 'Popular Request',
    highlighted: true,
    bookingService: 'A/C services',
    features: [
      'Indoor evaporator coil & blower cleaning',
      'Filter wash and basic airflow check',
      'Drain tray and outlet pipe clearing',
      'Outdoor condenser rinse (subject to safe access)',
      'Confirm protective jacket wash availability upfront',
    ],
  },
  {
    id: 'install-dismantle',
    name: 'AC Installation / Dismantlement',
    subtitle: 'Request Split or Window AC mounting, shifting, or pump-down unmounting',
    quoteLabel: 'Discuss Directly',
    unit: 'Depends on AC type, wall work & copper piping',
    bookingService: 'AC installation',
    features: [
      'Refrigerant pump-down discussion before dismantlement',
      'Indoor plate and outdoor bracket mounting',
      'Copper piping and flare joint leak check',
      'Drain slope alignment check',
      'Confirm materials & extra piping charges directly',
    ],
  },
  {
    id: 'amc-plan',
    name: 'Seasonal Maintenance & AMC Inquiry',
    subtitle: 'Ask about periodic AC maintenance for homes, clinics, offices & shops',
    quoteLabel: 'Discuss Directly',
    unit: 'Scope and terms agreed directly with technician',
    badge: 'Homes & Offices',
    bookingService: 'A/C system maintenance',
    features: [
      'Periodic cleaning and coil inspection planning',
      'Drain line clearing before humid/monsoon months',
      'Electrical terminal and basic ampere checks',
      'Outdoor unit clearance and salt-air wear checks',
      'Custom frequency discussed directly on WhatsApp',
    ],
  },
];

export const KAKINADA_COVERAGE_HIGHLIGHTS = [
  {
    title: 'Residential Homes & Apartments',
    description:
      'Request doorstep Split, Window, and Inverter AC repair, cleaning, and installation across Kakinada.',
  },
  {
    title: 'Clinics, Offices & Showrooms',
    description:
      'Submit commercial cassette, ductable, and VRV/VRF HVAC repair or maintenance inquiries in Kakinada.',
  },
  {
    title: 'Coastal Humidity Focus',
    description:
      'Help connecting with technicians for clogged drains, dusty coils, weak cooling, and rust-prone outdoor units.',
  },
  {
    title: 'Independent Local Coordination',
    description:
      'Visits are scheduled based on independent technician availability across Kakinada, Andhra Pradesh.',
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
    question: 'Is Inti Tarun Services a repair shop or a referral service?',
    answer:
      'Inti Tarun Services (AC Repair Kakinada) is a local technician referral and coordination service based in Kakinada. We do not operate a physical repair shop or employ in-house staff. When you send a request via WhatsApp or call, we connect you with an available independent local AC technician who handles inspection, pricing, parts, and repair directly.',
  },
  {
    question: 'How do I know the cost for AC repair, gas refilling, or cleaning?',
    answer:
      'Charges vary depending on your AC type, tonnage, fault, refrigerant type (such as R32, R410A, or R22), and any spare parts or piping required. You discuss the scope, inspection fee, and repair quote directly with the independent technician before approving any work.',
  },
  {
    question: 'Why is water dripping from my indoor Split AC unit?',
    answer:
      'In Kakinada’s humid weather, dust and algae commonly clog the drain tray or outlet pipe, causing water to overflow indoors. Improper indoor tilt or iced-over coils can also cause dripping. A technician can inspect the drain line, coil condition, and unit alignment during a service visit.',
  },
  {
    question: 'How does scheduling an AC technician in Kakinada work?',
    answer:
      'Fill in the service request form on this page or message us directly on WhatsApp with your location, AC type, and issue. Once we receive your request, we check availability with independent local technicians and connect you so you can confirm the visit timing directly.',
  },
  {
    question: 'Which AC brands and types can I request service for?',
    answer:
      'You can submit repair, cleaning, installation, or AC maintenance requests for common residential and commercial brands—including LG, Daikin, Voltas, Samsung, Lloyd, Blue Star, Carrier, Hitachi, Mitsubishi Electric, Whirlpool, O General, and Panasonic—covering Split, Inverter, Window, Cassette, and ductable HVAC units. Brand-specific part availability is confirmed by the independent technician.',
  },
];

export const AC_TYPES = [
  'Split AC',
  'Window AC',
  'Cassette / Commercial HVAC',
  'Heating System',
] as const;

export const TIME_SLOTS = [
  'Earliest Available Today',
  'Today Evening',
  'Tomorrow Morning',
] as const;

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
