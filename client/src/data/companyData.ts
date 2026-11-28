import { ServiceItem, IndustryItem } from '../types';

const base = import.meta.env.BASE_URL || '/';

export const COMPANY_PROFILE = {
  name: 'FRYTBOX WORLDWIDE LOGISTICS',
  legalName: 'FRYTBOX WORLDWIDE LOGISTICS PRIVATE LIMITED',
  tagline: 'Powering Supply Chains. Connecting the Future.',
  heroSubheading:
    'Accelerating international trade with transparency, speed, and seamless Multimodal Logistics from Factory Floor to Customer Door.',
  aboutSummary:
    'FRYTBOX is a global Supply Chain Logistics company providing Ocean and Air Freight Forwarding, Warehousing, Distribution Services, Cargo Returns, International Transportation, Pickup, Last-Mile Delivery, Customs Clearance, and End-to-End Supply Chain Management.',
  headquarters: {
    address:
      'No. 5AC, 961, 2nd Floor, HRBR Layout 1st Block, Bank Avenue Colony, Banaswadi, Bengaluru, Karnataka 560043, India',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    pincode: '560043',
    email: 'info@frytbox.com',
    phone: '+91 80 4123 4567',
    workingHours: 'Mon - Sat: 9:00 AM - 7:00 PM IST',
  },
  stats: [
    { label: 'Global Ports & Hubs', value: '120+', prefix: '', suffix: '+' },
    { label: 'On-Time Performance', value: '99.4', prefix: '', suffix: '%' },
    { label: 'Active Trade Lanes', value: '450+', prefix: '', suffix: '' },
    { label: 'Dedicated Support', value: '24/7', prefix: '', suffix: '' },
  ],
  coreValues: [
    {
      title: 'Customer-Centric Partnership',
      description:
        'We listen to your operational requirements and engineer tailored solutions that keep your business agile and ahead of schedule.',
      icon: 'Handshake',
    },
    {
      title: 'Total Cargo Visibility',
      description:
        'Advanced digital tools and ICEGATE-integrated tracking provide real-time visibility from cargo origin to final doorstep delivery.',
      icon: 'Eye',
    },
    {
      title: 'Operational Precision',
      description:
        'An unwavering commitment to quality, compliant documentation, and strict adherence to international safety and Customs standards.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Agile Multimodal Network',
      description:
        'Global reach combined with deep regional expertise across Air, Sea, Rail, and Road networks for rapid, cost-effective freight movement.',
      icon: 'Globe',
    },
  ],
  videoAssets: {
    brandFilm: `${base}videos/Frytbox11.mp4`,
    heroReel: `${base}videos/Frytbox11.mp4`,
    posterThumb: `${base}videos/frytbox-thumb.jpg`,
  },
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'air-freight',
    slug: 'air-freight',
    title: 'Air Freight Logistics',
    shortDesc:
      'Time-critical global Air Transport with flexible service tiers: Basic, Premium, Express, and full Charter capabilities.',
    fullDesc:
      'When speed is paramount, FRYTBOX Air Freight services deliver fast, reliable global reach. Backed by strong airline partnerships, guaranteed space allocations on prime scheduled routes, and dedicated Charter options, we ensure your urgent and high-value cargo arrives on schedule.',
    iconName: 'Plane',
    image: `${base}images/services/frytbox-air-freight.jpg`,
    category: 'core',
    features: [
      'Basic, Premium, and Express delivery tiers',
      'Door-to-Door and Airport-to-Airport services',
      'Temperature-controlled Cold Chain for Biopharma and Perishables',
      'Dangerous Goods (DG) certified handling',
      'Full and part Aircraft Charters for Oversized or Project Cargo',
      'Daily scheduled consolidations with Tier-1 Carriers',
    ],
    capabilities: [
      {
        title: 'Priority Express Logistics',
        description:
          'Next-flight-out dispatch and dedicated airport ramp oversight for urgent, mission-critical shipments.',
      },
      {
        title: 'Full & Part Chartering',
        description:
          'Custom Aircraft Charter solutions for heavy machinery, emergency relief, or high-volume freight.',
      },
      {
        title: 'End-to-End Cargo Visibility',
        description:
          'Live flight telemetry, milestone updates, and proactive exception management around the clock.',
      },
    ],
    specifications: [
      'Maximum payload flexibility',
      'IATA-compliant standards',
      'Global Bonded Warehouse transit',
      '24/7 flight monitoring',
    ],
  },
  {
    id: 'ocean-freight',
    slug: 'ocean-freight',
    title: 'Ocean Freight Forwarding',
    shortDesc:
      'Reliable FCL and LCL container shipping, non-containerized loads, and global Breakbulk solutions with guaranteed space.',
    fullDesc:
      'FRYTBOX Ocean Logistics connects major global ports through long-term carrier alliances. From Full Container Loads (FCL) to cost-effective Less-than-Container Loads (LCL) and specialized Breakbulk, we manage Maritime trade lanes with transparent pricing and complete cargo visibility.',
    iconName: 'Ship',
    image: `${base}images/services/frytbox-ocean-freight.jpg`,
    category: 'core',
    features: [
      'FCL (Full Container Load) and LCL (Less-than-Container Load)',
      'Port-to-Port, Port-to-Door, and Door-to-Door routing',
      'Breakbulk, Out-of-Gauge (OOG), and Ro-Ro shipping',
      'Reefer Container solutions for temperature-sensitive goods',
      'Direct Carrier space agreements on key Transpacific, European, and Asian routes',
      'Customized Ocean Consolidations and deconsolidation hubs',
    ],
    capabilities: [
      {
        title: 'FCL & Strategic Capacity',
        description:
          'Predictable sailing schedules with prioritized vessel space and container equipment availability.',
      },
      {
        title: 'Consolidated LCL Network',
        description:
          'Cost-optimized shipping for smaller cargo volumes with weekly direct sailings and fast CFS turnaround.',
      },
      {
        title: 'Port-Side Drayage & Customs',
        description:
          'Seamless terminal clearance, container haulage, and swift dispatch to Inland destinations.',
      },
    ],
    specifications: [
      'Standard 20 ft & 40 ft High Cube containers',
      'Open-top & flat-rack equipment',
      'IMO-certified Marine documentation',
      'Multimodal Rail and Truck on-carriage',
    ],
  },
  {
    id: 'road-logistics',
    slug: 'road-logistics',
    title: 'Road Logistics & Inland Freight',
    shortDesc:
      'Time-definite domestic FTL and LTL trucking, Cross-Border Transport, and Heavy-Haulage solutions across India and beyond.',
    fullDesc:
      'FRYTBOX Inland Network Services provides an integrated, time-definite platform supporting cargo movement across domestic and cross-border corridors. Through cost optimization, scalable capacity, and real-time GPS telemetry, we ensure safe, punctual Road Transportation.',
    iconName: 'Truck',
    image: `${base}images/services/frytbox-road-trucking.jpg`,
    category: 'core',
    features: [
      'Domestic FTL (Full Truckload) and LTL (Less-than-Truckload)',
      'Cross-Border Trucking and Bonded Transit Corridors',
      'Port movement, ICD-to-ICD, and CFS-to-CFS connectivity',
      'Contract Pickup, Store-to-Store Distribution, and Last-Mile Delivery',
      'Heavy-Haulage solutions including high-payload and low-bed trailers',
      'Temperature-controlled Reefer Fleet for Cold-Chain integrity',
    ],
    capabilities: [
      {
        title: 'Dedicated Fleet Network',
        description:
          'Scalable transport options with vetted drivers, GPS telematics, and digital Proof of Delivery.',
      },
      {
        title: 'Multi-Hub Intermodal Transit',
        description:
          'Connecting Ports, Inland Container Depots (ICD), and distribution centers without bottlenecks.',
      },
      {
        title: 'Last-Mile Precision',
        description:
          'Scheduled store drops, factory deliveries, and project-site staging executed with complete care.',
      },
    ],
    specifications: [
      'Real-time GPS telemetry on all vehicles',
      'Air-suspension trailers for sensitive equipment',
      'Hydraulic multi-axle modular trailers',
      'Strict transit safety compliance',
    ],
  },
  {
    id: 'project-logistics',
    slug: 'project-logistics',
    title: 'Project Logistics & Heavy Lift',
    shortDesc:
      'Engineering-led transport for Over-Dimensional Cargo, Heavy-Lift plant machinery, and complex Multimodal movements.',
    fullDesc:
      'Our Project & Energy Services team delivers specialized engineering solutions for oversized and heavy loads. From industrial presses to wind turbine components and defense assets, we manage concept-to-delivery logistics backed by route feasibility studies, rigging analysis, and on-site supervision.',
    iconName: 'Compass',
    image: `${base}images/services/frytbox-project-logistics.jpg`,
    category: 'specialized',
    features: [
      'Over-Dimensional Cargo (ODC) and Heavy-Lift freight management',
      'Full and part Ocean Breakbulk chartering',
      'Route feasibility studies, bridge clearances, and civil permits',
      'On-site technical supervision during loading, securing, and offloading',
      'Turnkey logistics for Renewable Energy, Power, Mining, Oil & Gas, and Aerospace',
      'Custom jacking, skidding, and heavy crane operations',
    ],
    capabilities: [
      {
        title: 'Route & Civil Survey Studies',
        description:
          'Detailed engineering surveys evaluating Road curvature, overhead clearances, and load-bearing structures.',
      },
      {
        title: 'Vessel Chartering & Stowage Planning',
        description:
          'Naval architect calculations for heavy cargo lashing, center-of-gravity distribution, and marine stability.',
      },
      {
        title: 'On-Site Operational Command',
        description:
          'Dedicated logistics engineers stationed at departure, transshipment, and installation sites.',
      },
    ],
    specifications: [
      'Up to 1,000+ metric ton single-piece capacity',
      'Multimodal Sea-River-Road routing',
      'Marine cargo insurance consultation',
      'Turnkey factory relocation',
    ],
  },
  {
    id: 'customs-clearance',
    slug: 'customs-clearance',
    title: 'Customs Clearance & Brokerage',
    shortDesc:
      'Licensed Customs House Brokerage, ICEGATE integration, Foreign Trade Policy advisory, Duty Drawback, and SEZ filings.',
    fullDesc:
      'Looking for seamless Customs Clearance solutions in India? As a licensed Customs Broker, FRYTBOX guides importers and exporters through statutory declarations, regulatory compliance, and electronic ICEGATE filings to prevent detention and demurrage.',
    iconName: 'FileCheck',
    image: `${base}images/services/frytbox-customs-clearance.jpg`,
    category: 'specialized',
    features: [
      'Import and Export Clearance across major Air Cargo Complexes and Seaports',
      'Direct ICEGATE electronic filing and automated EDI status updates',
      'Duty Drawback, EPCG schemes, Advance Authorisation, and SEZ applications',
      'SVB (Special Valuation Branch) clearance, plus Bonded and De-Bonded Warehousing',
      'Advisory on Foreign Trade Policy (FTP), Customs Tariff Classifications, and DGFT formalities',
      'Pre-shipment verification and HS Code audits to eliminate penal liabilities',
    ],
    capabilities: [
      {
        title: 'Government Scheme Optimization',
        description:
          'Helping exporters and manufacturers unlock duty benefits, exemptions, and FTWZ privileges.',
      },
      {
        title: 'Fast-Track Port Release',
        description:
          'Proactive document audits before vessel berthing to secure immediate Customs Clearance upon arrival.',
      },
      {
        title: 'Regulatory & Valuation Defense',
        description:
          'Technical and regulatory support for SVB related-party transactions, PCA, and tariff dispute resolution.',
      },
    ],
    specifications: [
      'AEO-certified operational practices',
      'Direct EDI Customs server integration',
      'Specialized Chemical and Pharma clearances',
      'Export Promotion Council liaison',
    ],
  },
  {
    id: 'warehousing-contract-logistics',
    slug: 'warehousing-contract-logistics',
    title: 'Warehousing & Value-Added Logistics',
    shortDesc:
      'Strategically located facilities, modern WMS, FTWZ handling, E-Commerce order fulfillment, and Contract Packaging.',
    fullDesc:
      'FRYTBOX Warehousing and Contract Logistics facilities keep your Supply Chain agile, resilient, and responsive. Equipped with modern Warehouse Management Systems (WMS), 24/7 surveillance, and value-added capabilities including kitting, labeling, and FTWZ operations, we optimize your storage footprint.',
    iconName: 'Boxes',
    image: `${base}images/services/frytbox-warehousing.jpg`,
    category: 'core',
    features: [
      'Short-term and long-term Bonded and Non-Bonded storage',
      'Consolidation and deconsolidation hubs near major Gateway Ports',
      'Modern WMS with real-time barcode inventory control and ERP integrations',
      'Value-added services: co-packing, kitting, labeling, tagging, and QA testing',
      'Free Trade Warehousing Zone (FTWZ) solutions for duty deferment',
      '3PL and outsourced inventory management for Omnichannel distribution',
    ],
    capabilities: [
      {
        title: 'Real-Time WMS Intelligence',
        description:
          'Granular visibility down to SKU, batch number, FIFO rotation, and expiration dates.',
      },
      {
        title: 'E-Commerce & Retail Fulfillment',
        description:
          'High-speed pick, pack, and ship workflows engineered to meet demanding marketplace delivery SLAs.',
      },
      {
        title: 'High-Security Inventory Protection',
        description:
          '24/7 CCTV surveillance, biometric access control, fire suppression, and temperature stability.',
      },
    ],
    specifications: [
      'High-bay pallet racking',
      'FTWZ duty deferral capability',
      'Temperature-controlled zones (15°C to 25°C & 2°C to 8°C)',
      'Reverse logistics and return processing',
    ],
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'technology-retail',
    slug: 'technology-retail',
    title: 'Technology & Retail',
    subtitle: 'High-velocity supply chains for Consumer Electronics, Fast Fashion, and Omnichannel Retail.',
    description:
      'We connect your factory floor to warehouses, distribution centers, and direct-to-store channels so goods reach shelves and consumer doorsteps faster. With serialized tracking and high-security handling, we safeguard high-value electronic components.',
    highlights: [
      'High-security logistics with anti-theft protocols and GPS geofencing',
      'Omnichannel fulfillment and reverse logistics management',
      'Peak seasonal capacity guarantees during product launches and festive sales',
      'Direct-to-store distribution with scheduled time-window deliveries',
    ],
    sectors: ['Consumer Electronics', 'Apparel & Footwear', 'E-Commerce Brands', 'Telecommunications Hardware'],
    image: `${base}images/industries/frytbox-retail.jpg`,
    iconName: 'Cpu',
  },
  {
    id: 'automotive-energy',
    slug: 'automotive-energy',
    title: 'Automotive & Energy',
    subtitle: 'Just-in-Time component feeding, EV battery transport, and heavy infrastructure Energy Logistics.',
    description:
      'Moving vehicles and components from the factory floor to the customer door or final destination. We deliver innovative, reliable, and tailored transport solutions for Solar, Wind, Power Plant equipment, and conventional Energy Infrastructure.',
    highlights: [
      'Just-in-Time (JIT) and Just-in-Sequence (JIS) manufacturing line feeds',
      'Dangerous Goods-certified logistics for lithium-ion EV battery packs',
      'Specialized low-bed trailer logistics for transformers, wind blades, and generators',
      'Cross-Border Customs Clearance for automotive assembly parts',
    ],
    sectors: [
      'Automotive OEMs & Tier 1 Suppliers',
      'Electric Vehicles & Batteries',
      'Solar & Wind Renewable Energy',
      'Oil, Gas & Power Utilities',
    ],
    image: `${base}images/industries/frytbox-automotive.jpg`,
    iconName: 'Zap',
  },
  {
    id: 'healthcare-chemical',
    slug: 'healthcare-chemical',
    title: 'Healthcare & Chemical',
    subtitle: 'Strict GDP-compliant Cold Chains, Medical Device shipping, and specialized Chemical distribution.',
    description:
      'For Biopharma, Medical Devices, Diagnostic Laboratories, Hospitals, and Home Care, FRYTBOX’s experienced and dedicated teams design global and local temperature-controlled solutions to safeguard patient care.',
    highlights: [
      'Validated cold-chain solutions (-20°C, 2°C to 8°C, and 15°C to 25°C)',
      'Real-time temperature data logger integration and active telemetry',
      'Classified chemical freight handling in compliance with Hazmat and ADR standards',
      'Priority Customs fast-track for life-saving medicines and biological samples',
    ],
    sectors: [
      'Pharmaceuticals & Vaccines',
      'Medical Devices & Equipment',
      'Diagnostic Labs & Reagents',
      'Specialty Industrial Chemicals',
    ],
    image: `${base}images/industries/frytbox-pharma.jpg`,
    iconName: 'Activity',
  },
  {
    id: 'industrial-aerospace',
    slug: 'industrial-aerospace',
    title: 'Industrial & Aerospace',
    subtitle: 'Mission-critical AOG support, precision Heavy Machinery, and secure Defense transport.',
    description:
      'Dedicated teams move your Industrial Machinery, Aerospace parts, and Defense cargo worldwide with the highest safety standards—delivering tailored solutions that manage complex demands and keep supply chains lean and agile.',
    highlights: [
      '24/7/365 Aircraft-on-Ground (AOG) rapid emergency logistics',
      'ITAR and defense cargo security compliance with vetted personnel',
      'Air-ride transport for high-precision CNC tooling and turbine blades',
      'Heavy crane loading, skidding, and assembly support at installation sites',
    ],
    sectors: [
      'Commercial & Defense Aerospace',
      'Heavy Machinery & Industrial Tools',
      'Maritime Spares',
      'Infrastructure & Construction Engineering',
    ],
    image: `${base}images/industries/frytbox-energy.jpg`,
    iconName: 'Shield',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'FRYTBOX transformed our Transpacific Ocean shipments. Their proactive Customs Clearance and dedicated Bengaluru support team saved us days of lead time across our peak quarters.',
    author: 'Rajesh K. Mehta',
    role: 'VP of Global Supply Chain',
    company: 'Apex Precision Engineering',
  },
  {
    quote:
      'Handling temperature-controlled Biopharma freight demands zero margin of error. FRYTBOX provides impeccable visibility and flawless regulatory paperwork from factory door to destination hospital.',
    author: 'Dr. Anita Roy',
    role: 'Director of International Distribution',
    company: 'BioVanguard Therapeutics',
  },
  {
    quote:
      'For our wind turbine installation project, FRYTBOX delivered 400-ton oversized Breakbulk movements without a single delay. Their engineering team is best in class.',
    author: 'Michael Vance',
    role: 'Project Director',
    company: 'Helios Renewable Solutions',
  },
];
