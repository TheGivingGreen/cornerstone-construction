import type { LucideIcon } from 'lucide-react';
import { Building2, CloudRain, CreditCard, Droplets, HardHat, House, Landmark, Shovel, ShieldAlert, Sun } from 'lucide-react';

export type Service = {
  slug: string;
  /** Short name for menus and cards */
  name: string;
  /** Page headline */
  title: string;
  label: string;
  metaTitle: string;
  metaDescription: string;
  /** One sentence for homepage cards and llms.txt */
  summary: string;
  description: string;
  icon: LucideIcon;
  /** Omit until Cornerstone supplies a photo. A branded panel shows instead. */
  image?: { src: string; alt: string };
  features: string[];
  why: string;
  emergency?: boolean;
  analyzer?: boolean;
  details: {
    title: string;
    intro?: string;
    numbered?: boolean;
    cards: { title: string; text?: string; items?: string[] }[];
  }[];
};

export const services: Service[] = [
  {
    slug: 'roofing',
    name: 'Roofing',
    title: 'Residential Roofing',
    label: 'Roofs, gutters and exteriors',
    metaTitle: 'Residential Roofing in St. Louis, MO',
    metaDescription:
      'Roof replacement, repairs and inspections for St. Louis area homes. Shingle, slate, tile and metal roofing, plus gutters, soffit and fascia. Free estimates.',
    summary: 'Residential roofing, gutters, soffit and fascia, scheduled alongside every other exterior trade.',
    description:
      'Roof replacements, repairs and inspections for homes across the St. Louis region. We look at the whole system, from ventilation and flashing to gutters, so the new roof lasts.',
    icon: House,
    features: [
      'Complete roof replacement and installation',
      'Roof repairs and maintenance',
      'Inspections and condition assessments',
      'Architectural shingles',
      'Slate, tile and metal roofing',
      'Attic ventilation improvements',
      'Gutters, soffit and fascia',
      'Skylights and roof accessories',
      'Warranty options explained in writing',
      'Free written estimates',
    ],
    why: 'A roof touches gutters, siding, attic ventilation and sometimes the ceilings below. We handle all of it under one contract, so nobody points at another contractor when something needs attention.',
    analyzer: true,
    details: [
      {
        title: 'Roofing Materials We Install',
        cards: [
          { title: 'Architectural Shingles', text: 'A dependable choice for most homes in this area when paired with proper ventilation and flashing.' },
          { title: 'Slate and Tile', text: 'Long lasting materials that suit historic homes and roofs built to carry the weight.' },
          { title: 'Metal Roofing', text: 'Sheds rain and snow well and needs little maintenance. A good fit if you plan to stay for decades.' },
        ],
      },
    ],
  },
  {
    slug: 'commercial-roofing',
    name: 'Commercial Roofing',
    title: 'Commercial Roofing Systems',
    label: 'Flat, low slope and metal roofs',
    metaTitle: 'Commercial Roofing Contractor in St. Louis, MO',
    metaDescription:
      'Commercial roof installation, repair and maintenance in Missouri and Illinois. TPO, PVC, EPDM, modified bitumen, built up and metal roofing systems.',
    summary: 'Commercial roofing systems for buildings of all sizes, coordinated with your build out or restoration scope.',
    description:
      'Installation, repair and maintenance of flat, low slope and metal roofs. We plan the work around your tenants, staff and operating hours.',
    icon: Building2,
    image: { src: '/images/commercial-roofing.jpg', alt: 'White membrane roof with rooftop units on a commercial building' },
    features: [
      'TPO and PVC membrane systems',
      'EPDM rubber roofing',
      'Modified bitumen systems',
      'Built up roofing',
      'Metal roof systems',
      'Cool roof options',
      'Preventive maintenance programs',
      'Emergency repairs',
      'Roof asset management',
      'Energy efficiency upgrades',
    ],
    why: 'Building owners need clear documentation and one accountable contact. You get a written scope, a schedule you can plan around, and one team for the roof and any other trade the job involves.',
    details: [
      {
        title: 'Buildings We Work On',
        cards: ['Office buildings', 'Retail centers', 'Warehouses', 'Healthcare facilities', 'Schools', 'Manufacturing plants', 'Multifamily housing', 'Government buildings'].map((title) => ({ title })),
      },
    ],
  },
  {
    slug: 'storm-restoration',
    name: 'Storm Restoration',
    title: 'Storm Restoration',
    label: 'Hail, wind and severe weather',
    metaTitle: 'Storm Damage Restoration in St. Louis, MO',
    metaDescription:
      'Storm damage repair in Missouri and Illinois. Emergency tarping and board up, hail and wind damage repair, and clear damage documentation. Call 314-916-6337.',
    summary: 'Storm and hail damage documented, scoped and repaired in full, not just patched.',
    description:
      'After hail, wind or falling trees, we secure the property, document the damage and repair it. One crew handles the roof, siding, windows and everything behind them.',
    icon: CloudRain,
    features: [
      'Storm damage assessment',
      'Emergency tarping and board up',
      'Hail damage repair and replacement',
      'Wind damage repair',
      'Siding and fascia repair',
      'Window and door replacement',
      'Photo documentation of damage',
      'Clear written scope of repairs',
    ],
    why: 'Storm damage rarely stops at one trade. We document what we find, write a scope your insurance carrier can follow, and complete the repairs under one contract.',
    emergency: true,
    analyzer: true,
    details: [
      {
        title: 'Our Storm Response Process',
        numbered: true,
        cards: [
          { title: 'Secure the Property', text: 'We assess the damage and tarp or board up openings to help prevent more of it.' },
          { title: 'Document', text: 'We photograph and record the damage we find.' },
          { title: 'Write the Scope', text: 'You receive a clear written scope to share with your insurer. You or your representative handle the claim.' },
          { title: 'Restore', text: 'Our team completes the agreed repairs and walks the finished work with you.' },
        ],
      },
    ],
  },
  {
    slug: 'water-mitigation',
    name: 'Water Mitigation',
    title: 'Water Mitigation',
    label: '24/7 emergency response',
    metaTitle: '24/7 Water Damage Mitigation in St. Louis, MO',
    metaDescription:
      '24/7 water extraction, structural drying, and flood and sewage cleanup in the St. Louis region. Call or text 314-916-6337 for emergency help.',
    summary: '24/7 water damage response and full structural dry out, including occupied buildings.',
    description:
      'Water damage needs attention right away. We respond around the clock to extract water, dry the structure and help prevent mold and further damage.',
    icon: Droplets,
    features: [
      '24/7 emergency response',
      'Water extraction and removal',
      'Structural drying and dehumidification',
      'Moisture mapping and monitoring',
      'Flood damage cleanup',
      'Sewage cleanup and sanitizing',
      'Content restoration',
      'Odor control',
      'Mold prevention treatments',
      'Damage documentation',
    ],
    why: 'Drying the building is only half the job. The same team can rebuild the walls, floors and finishes, so you do not have to find a second contractor once the fans are gone.',
    emergency: true,
    analyzer: true,
    details: [
      {
        title: 'Time Matters',
        intro: 'Mold can begin growing within 24 to 48 hours. If it is safe, take these steps while you wait for us.',
        cards: [
          { title: 'Stop the Source', text: 'Shut off the water supply if a pipe or fixture is leaking.' },
          { title: 'Stay Safe', text: 'Keep away from standing water near outlets, panels or appliances.' },
          { title: 'Take Photos', text: 'Photograph the damage before moving anything, if you can do so safely.' },
        ],
      },
    ],
  },
  {
    slug: 'mold-remediation',
    name: 'Mold Remediation',
    title: 'Mold Remediation',
    label: 'Inspection, removal and prevention',
    metaTitle: 'Mold Inspection and Remediation in St. Louis, MO',
    metaDescription:
      'Mold inspection, testing, containment and removal in the St. Louis region, with structural repairs and advice to help keep it from coming back.',
    summary: 'Inspection, containment, removal and air quality testing, tied into any repairs the property needs.',
    description:
      'We find the moisture behind the mold, contain the affected area, remove the growth and repair what it damaged.',
    icon: ShieldAlert,
    features: [
      'Mold inspection and testing',
      'Containment',
      'Air filtration',
      'Mold removal',
      'Antimicrobial treatment',
      'Structural repairs',
      'Air quality testing',
      'Moisture source identification',
      'Prevention recommendations',
    ],
    why: 'Mold comes back when the moisture stays. Because we also handle roofing, drainage and drywall, we can fix the cause and the damage in the same project.',
    details: [
      {
        title: 'Signs You May Have Mold',
        cards: [
          { title: 'Visible Growth', text: 'Black, green or white spots on walls, ceilings or other surfaces.' },
          { title: 'Musty Odors', text: 'A lasting earthy or musty smell, especially in basements and bathrooms.' },
          { title: 'Past Water Damage', text: 'Stains, peeling paint or materials that stayed damp after a leak or flood.' },
        ],
      },
    ],
  },
  {
    slug: 'general-contracting',
    name: 'General Contracting',
    title: 'General Contracting',
    label: 'Every trade, one contract',
    metaTitle: 'General Contractor in St. Louis, MO',
    metaDescription:
      'Licensed general contractor in Missouri and Illinois for new construction, additions, renovations, tenant improvements and commercial build outs.',
    summary:
      'One contract covering every trade, from new construction and tenant build outs to full renovations, with one point of contact from walk through to punch list.',
    description:
      'New construction, additions, renovations and commercial build outs. We manage the permits, the schedule and every trade, so you have one team to call.',
    icon: HardHat,
    image: { src: '/images/general-contracting.jpg', alt: 'Crew working on an interior renovation with large windows' },
    features: [
      'New construction',
      'Home additions',
      'Full renovations',
      'Kitchen and bath remodels',
      'Basement finishing',
      'Commercial build outs',
      'Tenant improvements',
      'Project management',
      'Permit coordination',
    ],
    why: 'You sign one agreement and work with one point of contact. We sequence the trades, keep the schedule and finish the punch list, then put the warranty in writing.',
    details: [
      {
        title: 'Project Types',
        cards: [
          { title: 'Residential', items: ['New homes', 'Additions and expansions', 'Kitchen and bathroom remodels', 'Basement and attic conversions', 'Whole home renovations'] },
          { title: 'Commercial', items: ['Office build outs and renovations', 'Retail spaces', 'Restaurants and hospitality', 'Medical and dental offices', 'Industrial facilities'] },
        ],
      },
    ],
  },
  {
    slug: 'historic-restoration',
    name: 'Historic Restoration',
    title: 'Historic Restoration',
    label: 'Preserving older buildings',
    metaTitle: 'Historic Building Restoration in St. Louis, MO',
    metaDescription:
      'Historic restoration in the St. Louis region: roofs, masonry and tuckpointing, windows, millwork and ornamental metalwork that respect the original building.',
    summary: 'Masonry, woodwork, windows and roofs restored with respect for the original building.',
    description:
      'St. Louis has a rich stock of older buildings. We repair and restore them with materials and methods that fit the original construction and any preservation guidelines that apply.',
    icon: Landmark,
    image: { src: '/images/historic-restoration.jpg', alt: 'Historic red brick home with stone trim and a slate roof' },
    features: [
      'Historic roof restoration',
      'Masonry restoration and tuckpointing',
      'Wood repair and millwork',
      'Window restoration and replacement',
      'Ornamental metalwork repair',
      'Work within preservation guidelines',
      'Structural assessment and repair',
      'Period appropriate material sourcing',
    ],
    why: 'Older buildings hide surprises. Having masonry, carpentry, roofing and structural work under one contract means one team can respond when a wall or roof is opened up.',
    details: [
      {
        title: 'Our Restoration Approach',
        cards: [
          { title: 'Research and Document', text: 'We study the original materials and methods before we propose a repair.' },
          { title: 'Repair With Care', text: 'We keep original material where it is sound and match it where it is not.' },
          { title: 'Protect for the Future', text: 'We address water, ventilation and structure so the restoration holds up.' },
        ],
      },
    ],
  },
  {
    slug: 'site-development',
    name: 'Landscape & Hardscape',
    title: 'Landscape, Hardscape and Land Development',
    label: 'Outdoor and site work',
    metaTitle: 'Landscape, Hardscape and Site Work in St. Louis',
    metaDescription:
      'Landscape design, paver patios, retaining walls, concrete, drainage, grading, pools and land development in the St. Louis region of Missouri and Illinois.',
    summary: 'Complete outdoor scope, from patios and retaining walls to site grading, drainage and land development.',
    description:
      'Patios, retaining walls, driveways, drainage, pools and full site preparation. We handle the outdoor work with the same crew that is accountable for the rest of your project.',
    icon: Shovel,
    image: { src: '/images/landscape-hardscape.jpg', alt: 'Covered outdoor living space with a stone fireplace and patio' },
    features: [
      'Landscape design and installation',
      'Hardscape and pavers',
      'Concrete and flatwork',
      'Retaining walls',
      'Grading and drainage',
      'Pools',
      'Outdoor living spaces and kitchens',
      'Driveways and parking areas',
      'Erosion control',
      'Land development and site preparation',
    ],
    why: 'Grading, drainage and concrete affect the building beside them. We plan them together, so water moves away from the structure and the finished site works as a whole.',
    details: [
      {
        title: 'Our Capabilities',
        cards: [
          { title: 'Landscape', items: ['Landscape design', 'Garden and planting beds', 'Irrigation systems', 'Sod and seeding', 'Landscape lighting'] },
          { title: 'Hardscape', items: ['Retaining and stone walls', 'Paver patios and walkways', 'Outdoor kitchens and fire features', 'Pool surrounds and decking', 'Stamped concrete'] },
          { title: 'Land Development', items: ['Clearing and grading', 'Drainage and erosion control', 'Utility infrastructure', 'Driveways and parking', 'Foundation preparation'] },
        ],
      },
    ],
  },
  {
    slug: 'solar',
    name: 'Solar',
    title: 'Solar Installation',
    label: 'Residential and commercial solar',
    metaTitle: 'Solar Installation in St. Louis, MO',
    metaDescription:
      'Residential and commercial solar in the St. Louis region: site assessment, system design, installation, roof integration, battery storage and net metering help.',
    summary: 'System design, installation and roof integration, with help understanding current incentives.',
    description:
      'We assess your property, design a system that fits it and install it. Because we are also roofers, the panels and the roof beneath them are planned together.',
    icon: Sun,
    features: [
      'Solar site assessment',
      'Residential solar systems',
      'Commercial solar systems',
      'Custom system design',
      'Professional installation',
      'Roof integration',
      'Battery storage options',
      'Net metering assistance',
      'Incentive guidance',
    ],
    why: 'Panels should not go on a roof that needs replacing in a few years. We check the roof first and can handle both jobs under one contract.',
    details: [
      {
        title: 'What to Consider',
        cards: [
          { title: 'Your Roof', text: 'Age, pitch, shade and direction all affect what makes sense.' },
          { title: 'Your Energy Use', text: 'We size the system around how the property uses power.' },
          { title: 'Incentives', text: 'Programs change often. We help you find what currently applies, and your tax advisor can confirm eligibility.' },
          { title: 'Storage', text: 'A battery can keep selected circuits running when the grid is down.' },
        ],
      },
    ],
  },
  {
    slug: 'financing',
    name: 'Financing',
    title: 'Financing Options',
    label: 'Residential and commercial',
    metaTitle: 'Construction and Roofing Financing Options',
    metaDescription:
      'Financing options for residential and commercial roofing, restoration and construction projects in Missouri and Illinois. Talk with our team about your project.',
    summary: 'Financing options for residential and commercial projects.',
    description:
      'Large projects do not always wait for a convenient time. Ask us about financing for roofing, restoration and construction work.',
    icon: CreditCard,
    // TODO(Kirk): confirm every financing term on this page before launch. See docs/LAUNCH-REVIEW.md.
    features: [
      'Terms from 12 to 144 months',
      'No prepayment penalties',
      'Competitive interest rates',
      'Same as cash options available',
      'Quick approval process',
      'Residential and commercial projects',
    ],
    why: 'You receive a clear written scope before you decide how to pay for it, so you know what the work covers and can compare your options.',
    details: [
      {
        title: 'Ways to Finance a Project',
        intro: 'Terms depend on the lender, the project and credit approval. We will go over what is available for yours.',
        cards: [
          { title: 'Residential', items: ['Roof replacement and exterior work', 'Kitchens, baths and basements', 'Additions and full renovations'] },
          { title: 'Commercial', items: ['Project financing', 'Flexible payment schedules', 'Options that help preserve working capital'] },
        ],
      },
      {
        title: 'If Insurance Is Involved',
        intro:
          'We document the damage and prepare a clear written scope you can share with your insurer. We are a general contractor, not a public adjuster, and we do not negotiate claims or pay, waive or rebate deductibles.',
        cards: [],
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const serviceHref = (slug: string) => `/services/${slug}`;
