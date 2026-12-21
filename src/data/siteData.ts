export type PageId =
  | 'home'
  | 'vps-hosting'
  | 'forex-vps'
  | 'trading-vps'
  | 'windows-vps'
  | 'locations'
  | 'pricing'
  | 'about'
  | 'faq'
  | 'contact'
  | 'terms'
  | 'privacy'
  | 'refund';

export const ASSET_HERO_SERVER =
  '/src/assets/images/nexusvps_hero_server_1797838856877.jpg';
export const ASSET_TRADING_INFRA =
  '/src/assets/images/nexusvps_trading_infra_1797838858393.jpg';
export const ASSET_DATACENTER =
  '/src/assets/images/nexusvps_about_datacenter_1797838860522.jpg';

export interface HostingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyEur: number;
  recommended?: boolean;
  cpu: string;
  ram: string;
  storage: string;
  bandwidth: string;
  ip: string;
  os: string;
  platforms: string;
  support: string;
  locations: string;
  workload: string;
}

export const HOSTING_PLANS: HostingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Compact environment for individual trading terminals.',
    monthlyEur: 25,
    cpu: '2 vCPU',
    ram: '4 GB DDR4',
    storage: '60 GB NVMe',
    bandwidth: '2 TB',
    ip: '1 IPv4',
    os: 'Windows / Linux',
    platforms: 'MT4 / MT5 / cTrader',
    support: '24/7 Standard',
    locations: 'US / UK / DE / NL / SG',
    workload: '1–2 terminals',
  },
  {
    id: 'trader-plus',
    name: 'Trader Plus',
    tagline: 'Balanced CPU and memory for active trading setups and EAs.',
    monthlyEur: 40,
    recommended: true,
    cpu: '4 vCPU',
    ram: '8 GB DDR4',
    storage: '120 GB NVMe',
    bandwidth: '4 TB',
    ip: '1 IPv4',
    os: 'Windows / Linux',
    platforms: 'MT4 / MT5 / cTrader',
    support: '24/7 Priority',
    locations: 'US / UK / DE / NL / SG',
    workload: '3–5 terminals & EAs',
  },
  {
    id: 'pro-trader',
    name: 'Pro Trader',
    tagline: 'Higher capacity for multi-terminal and automated strategies.',
    monthlyEur: 70,
    cpu: '6 vCPU',
    ram: '16 GB DDR4',
    storage: '240 GB NVMe',
    bandwidth: '8 TB',
    ip: '1 IPv4',
    os: 'Windows / Linux',
    platforms: 'Multi-Terminal & EAs',
    support: '24/7 Priority',
    locations: 'US / UK / DE / NL / SG',
    workload: 'Multi-terminal & algo',
  },
  {
    id: 'institutional',
    name: 'Institutional',
    tagline: 'Dedicated capacity for trading desks and heavy workloads.',
    monthlyEur: 125,
    cpu: '8 vCPU',
    ram: '32 GB DDR4',
    storage: '480 GB NVMe',
    bandwidth: 'Unmetered*',
    ip: '2 IPv4',
    os: 'Windows / Linux',
    platforms: 'Custom Multi-Terminal',
    support: '24/7 Dedicated',
    locations: 'Multi-Region Option',
    workload: 'Heavy multi-region desks',
  },
];

export interface ServerLocation {
  id: string;
  name: string;
  hub: string;
  summary: string;
  availability: string;
  mapX?: number;
  mapY?: number;
  pin?: boolean;
}

export const SERVER_LOCATIONS: ServerLocation[] = [
  {
    id: 'us',
    name: 'United States',
    hub: 'East Coast · Configurable (NY / Chicago)',
    summary: 'Positioned for North American liquidity hubs, futures venues, and global brokers.',
    availability: 'Selectable per plan',
    mapX: 26,
    mapY: 38,
    pin: true,
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    hub: 'London Financial Hub',
    summary: 'Built for European and international FX desks operating around London session hours.',
    availability: 'Selectable per plan',
    mapX: 47.6,
    mapY: 28,
    pin: true,
  },
  {
    id: 'nl',
    name: 'Netherlands',
    hub: 'Amsterdam Metro Region',
    summary: 'Direct European peering footprint suited to automated trading and cross-border routing.',
    availability: 'Selectable per plan',
    mapX: 50.8,
    mapY: 27,
    pin: true,
  },
  {
    id: 'de',
    name: 'Germany',
    hub: 'Frankfurt Region',
    summary: 'Central European connectivity well aligned with multi-asset platforms and EU brokers.',
    availability: 'Selectable per plan',
    mapX: 53.5,
    mapY: 31,
    pin: true,
  },
  {
    id: 'sg',
    name: 'Singapore',
    hub: 'Asia-Pacific Hub',
    summary: 'Serves APAC trading desks and broker endpoints requiring regional stability.',
    availability: 'Selectable per plan',
    mapX: 78,
    mapY: 58,
    pin: true,
  },
  {
    id: 'custom',
    name: 'Additional Regions',
    hub: 'Configurable upon request',
    summary: 'Need proximity to a specific exchange or broker endpoint? Request a custom deployment.',
    availability: 'Contact sales',
    pin: false,
  },
];

export const TRUST_INDICATORS = [
  { value: '[XX.X]%', label: 'Server Uptime', note: 'Target SLA placeholder' },
  { value: '[X] Gbps', label: 'Network Connectivity', note: 'Uplink spec placeholder' },
  { value: '5+', label: 'Server Regions', note: 'Configurable locations' },
  { value: '24/7', label: 'Technical Support', note: 'Response desk' },
];

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'latency',
    title: 'Low-Latency Infrastructure',
    description:
      'Deployed in strategic financial centers with optimized network routing to help reduce round-trip delays.',
  },
  {
    id: 'availability',
    title: '24/7 Server Availability',
    description:
      'Redundant power and uplink pathways keep trading terminals running independently of local outages.',
  },
  {
    id: 'hardware',
    title: 'High-Performance Hardware',
    description:
      'Enterprise x86 processors paired with NVMe SSD arrays deliver responsive terminal performance.',
  },
  {
    id: 'security',
    title: 'Secure Server Environment',
    description:
      'Hardware-isolated virtualization, firewall controls, and DDoS mitigation options protect active setups.',
  },
  {
    id: 'scalability',
    title: 'Scalable VPS Resources',
    description:
      'Expand CPU, RAM, and NVMe storage as your charts, scripts, and active trading accounts grow.',
  },
  {
    id: 'support',
    title: 'Expert Technical Support',
    description:
      'Dedicated hosting specialists assist with server provisioning, OS access, and connectivity questions.',
  },
];

export const INFRASTRUCTURE_CAPABILITIES = [
  {
    title: 'Forex Trading Platforms',
    description: 'Run desktop currency terminals continuously around the clock.',
  },
  {
    title: 'MetaTrader Compatibility',
    description: 'Configured for MetaTrader 4, MetaTrader 5, and cTrader environments.',
  },
  {
    title: 'Algorithmic Trading',
    description: 'Host Expert Advisors, scripts, and automated workflows without interruption.',
  },
  {
    title: 'Stable Connectivity',
    description: 'Redundant carrier routes engineered for steady, continuous sessions.',
  },
  {
    title: 'Remote Desktop Access',
    description: 'Connect via RDP from Windows, macOS, tablet, or mobile devices.',
  },
  {
    title: 'Dedicated Resources',
    description: 'Isolated vCPU and memory allocation reserved per virtual server.',
  },
];

export const TECH_SPECS = [
  {
    component: 'CPU Architecture',
    detail: 'Enterprise x86 multi-core server processors (editable per region).',
  },
  {
    component: 'Memory (RAM)',
    detail: 'Dedicated ECC DDR4 server memory reserved per VPS instance.',
  },
  {
    component: 'Storage (NVMe SSD)',
    detail: 'Enterprise NVMe SSD storage configured in redundant RAID array.',
  },
  {
    component: 'Network Connectivity',
    detail: 'Redundant carrier uplinks with configurable port speeds per tier.',
  },
  {
    component: 'Operating Systems',
    detail: 'Windows Server editions and standard Linux distributions.',
  },
  {
    component: 'Virtualization',
    detail: 'Full hardware-isolated KVM virtualization for steady workloads.',
  },
  {
    component: 'Security',
    detail: 'Firewall controls, isolated accounts, and optional DDoS mitigation.',
  },
  {
    component: 'Backup Options',
    detail: 'Configurable automated snapshots and off-site backup add-ons.',
  },
  {
    component: 'Scalability',
    detail: 'Seamless CPU, RAM, and NVMe storage upgrades through the billing portal.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Select Your VPS Plan',
    description:
      'Pick the CPU, RAM, and NVMe storage tier matched to your trading terminals.',
  },
  {
    step: '02',
    title: 'Choose Your Server Location',
    description:
      'Select a datacenter region aligned with your broker or target market.',
  },
  {
    step: '03',
    title: 'Complete Your Order',
    description:
      'Confirm your operating system and complete checkout via the client portal.',
  },
  {
    step: '04',
    title: 'Connect and Start Trading',
    description:
      'Sign in via Remote Desktop or SSH, launch your platform, and stay connected.',
  },
];

export const PLACEHOLDER_TESTIMONIALS = [
  {
    id: 't1',
    initials: 'CN',
    name: '[Client Name 1]',
    role: 'Forex Trader · Replace before launch',
    quote:
      'Placeholder testimonial slot — swap with verified client feedback describing terminal uptime, remote desktop responsiveness, or onboarding experience.',
  },
  {
    id: 't2',
    initials: 'AT',
    name: '[Client Name 2]',
    role: 'Algorithmic Trader · Replace before launch',
    quote:
      'Placeholder testimonial slot — swap with verified feedback from an automated or Expert Advisor trader on session stability across trading weeks.',
  },
  {
    id: 't3',
    initials: 'TF',
    name: '[Client Name 3]',
    role: 'Trading Desk · Replace before launch',
    quote:
      'Placeholder testimonial slot — swap with verified feedback highlighting multi-terminal capacity, scaling, or technical support quality.',
  },
];

export interface FaqItem {
  id: string;
  category: 'General' | 'Trading & OS' | 'Billing & Support';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-vps',
    category: 'General',
    question: 'What is VPS hosting?',
    answer:
      'A Virtual Private Server (VPS) provides an isolated virtual machine with dedicated resources on enterprise server hardware. Your applications run continuously in a datacenter environment independent of your home computer or internet connection.',
  },
  {
    id: 'why-traders-need',
    category: 'Trading & OS',
    question: 'Why do traders need VPS hosting?',
    answer:
      'Keeping trading platforms on a dedicated remote server helps prevent interruptions from local power outages, Wi-Fi drops, or system restarts, while enabling deployment inside regions closer to major financial hubs.',
  },
  {
    id: 'supported-platforms',
    category: 'Trading & OS',
    question: 'Which trading platforms are supported?',
    answer:
      'Supported software depends on your selected operating system. Windows VPS plans support standard desktop trading platforms including MetaTrader 4 (MT4), MetaTrader 5 (MT5), and cTrader. Confirm exact compatibility for custom terminals with our team.',
  },
  {
    id: 'choose-location',
    category: 'General',
    question: 'Can I choose my server location?',
    answer:
      'Yes. You can select from our configurable global regions — including the United States, United Kingdom, Germany, Netherlands, and Singapore — during order configuration.',
  },
  {
    id: 'windows-available',
    category: 'Trading & OS',
    question: 'Is Windows VPS available?',
    answer:
      'Yes. Windows Server environments are available for traders requiring Remote Desktop (RDP) access and Windows-based trading software. Licensing terms are confirmed clearly during checkout.',
  },
  {
    id: 'upgrade-plan',
    category: 'Billing & Support',
    question: 'Can I upgrade my VPS plan?',
    answer:
      'Yes. You can upgrade CPU cores, memory, or NVMe storage at any time as your trading strategies grow through the client billing portal or by contacting support.',
  },
  {
    id: 'payment-methods',
    category: 'Billing & Support',
    question: 'What payment methods are supported?',
    answer:
      'Configure verified payment processors inside WHMCS (such as credit/debit cards, SEPA/bank transfers, or digital wallets) and update this answer with the exact live methods prior to launch.',
  },
  {
    id: 'contact-support',
    category: 'Billing & Support',
    question: 'How can I contact technical support?',
    answer:
      'Reach our technical support desk via the client ticket portal, our contact inquiry form, email (support@nexusvps.example), or WhatsApp once configured for your organization.',
  },
];

export const HEADER_NAV: Array<{ id: PageId; label: string }> = [
  { id: 'vps-hosting', label: 'VPS Hosting' },
  { id: 'forex-vps', label: 'Forex VPS' },
  { id: 'locations', label: 'Locations' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];
