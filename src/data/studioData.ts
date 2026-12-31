export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface SpatialNote {
  zone: string;
  note: string;
}

export interface MaterialSpec {
  name: string;
  swatch: string;
  finish: string;
  zone?: string;
}

export interface ReferenceImage {
  src: string;
  title: string;
  caption: string;
  category: string;
}

export interface FloorPlanSpec {
  dwgCode: string;
  areaLabel: string;
  imageUrl: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  filterGroup: string;
  layoutVariant: string;
  title: string;
  category: string;
  location: string;
  year: string;
  duration: string;
  projectType: string;
  scope: string;
  drawingSpec: string;
  status: string;
  heroVideo: string;
  view3dUrl: string;
  floorPlan: FloorPlanSpec;
  shortDesc: string;
  overview: string;
  concept: string;
  architecturalApproach: string;
  spatialNotes: SpatialNote[];
  materials: MaterialSpec[];
  images: string[];
  imageLabels: string[];
  socialLinks: SocialLink[];
  referenceImages: ReferenceImage[];
}

export interface LandmarkWork {
  id: string;
  title: string;
  typology: string;
  architects: string;
  developer: string;
  role: string;
  summary: string;
  image: string;
  linkProjectId: string;
}

export interface LeaderProfile {
  roleTag: string;
  name: string;
  designation: string;
  education: string;
  award?: string;
  experienceFirms?: string[];
  bio: string;
  portraitUrl: string;
  portraitAlt: string;
  placeholderNotice: string;
  landmarkWorks?: LandmarkWork[];
}

export interface GfcBlueprintStudy {
  code: string;
  title: string;
  reference: string;
  summary: string;
  image: string;
}

export interface SelectedStudy {
  id: string;
  number: string;
  filterGroup: string;
  duration: string;
  title: string;
  shortDesc: string;
  image: string;
  modalProjectId: string;
  socialLinks: SocialLink[];
}

export interface CraftStudy {
  id: string;
  number: string;
  category: string;
  materialTag: string;
  title: string;
  summary: string;
  image: string;
  modalProjectId: string;
  socialLinks: SocialLink[];
}

export interface ServiceItem {
  num: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
  image: string;
}

export interface TurnkeyStep {
  step: string;
  title: string;
  desc: string;
  clientDeliverable: string;
  checkpoint: string;
}

export interface MaterialShowcaseItem {
  id: string;
  name: string;
  origin: string;
  detail: string;
  img: string;
}

export interface FoundationalPrinciple {
  num: string;
  title: string;
  desc: string;
}

export interface BlueprintRealityStudy {
  id: string;
  label: string;
  dwgCode: string;
  zoneNote: string;
  realityLabel: string;
  photoUrl: string;
  projectId: string;
  notes: string;
}

export function makeFallbackSvgDataUri(title?: string, accentHex?: string): string {
  const safeTitle = String(title || 'BOLD LINES STUDY').replace(/[<>&"]/g, '');
  const safeAccent = /^#[0-9A-Fa-f]{6}$/.test(accentHex || '') ? accentHex! : '#1E488F';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
    <rect width="1200" height="900" fill="#ECE5D8"/>
    <rect x="64" y="64" width="1072" height="772" fill="none" stroke="#101D36" stroke-opacity="0.22" stroke-width="2"/>
    <line x1="64" y1="690" x2="1136" y2="690" stroke="${safeAccent}" stroke-width="3"/>
    <text x="96" y="745" font-family="Arial, sans-serif" font-size="22" letter-spacing="5" fill="#44526B">BOLD LINES · ARCHITECTURAL ARCHIVE</text>
    <text x="96" y="795" font-family="Arial, sans-serif" font-size="38" font-weight="bold" fill="#101D36">${safeTitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const FALLBACK_IMG_1 = makeFallbackSvgDataUri('ARCHITECTURAL VOLUME STUDY', '#1E488F');
export const FALLBACK_IMG_2 = makeFallbackSvgDataUri('INTERIOR MATERIAL & LIGHT STUDY', '#101D36');

export function sanitizeSafeUrl(rawUrl?: string): string {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
    return '';
  } catch {
    return '';
  }
}

export function sanitizeImageSrc(rawSrc?: string): string {
  const trimmed = String(rawSrc || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('data:image/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
    return '';
  } catch {
    return '';
  }
}

export function normalizeHexSwatch(hex?: string): string {
  const cleaned = String(hex || '').trim();
  return /^#[0-9A-Fa-f]{6}$/.test(cleaned) ? cleaned.toUpperCase() : '#ECE5D8';
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
}

export const STOCK_VIDEO_URLS = {
  residence: 'https://assets.mixkit.co/videos/preview/mixkit-modern-living-room-with-a-large-window-4953-large.mp4',
  villa: 'https://assets.mixkit.co/videos/preview/mixkit-modern-house-with-a-swimming-pool-at-night-4962-large.mp4',
  hospitality: 'https://assets.mixkit.co/videos/preview/mixkit-luxury-hotel-lobby-with-a-modern-design-4958-large.mp4',
};

export const STUDIO_LEADERSHIP: { current: LeaderProfile; founder: LeaderProfile } = {
  current: {
    roleTag: 'Current Leadership',
    name: 'Divya Maherchandani',
    designation: 'Studio Director / Interior Designer',
    education: 'B.Des Interior Design · Amity University, Noida (2021)',
    award: 'Commendation Certificate — IIID × IIHE Hotel Suite Design Competition (Regional Level – North India, 2019)',
    experienceFirms: ['Bold Lines', 'Sandeep Geeta & Associates', 'Mulberry Design Studio', 'GDM Interiors'],
    bio: 'An Interior Design graduate from Amity University, Noida (2021), Divya Maherchandani leads BOLD LINES across residential apartments, luxury villas, commercial offices, and turnkey interiors. Her prior studio experience with Sandeep Geeta & Associates, Mulberry Design Studio, and GDM Interiors—alongside regional recognition at the IIID × IIHE Hotel Suite Design Competition (2019)—anchors her multidisciplinary coordination with structural, MEP, HVAC, and landscape consultants.',
    portraitUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=960&q=85',
    portraitAlt: 'Editorial portrait placeholder representing Studio Director — Divya Maherchandani',
    placeholderNotice: 'Illustrative Editorial Portrait · Real Studio Portrait Pending',
  },
  founder: {
    roleTag: 'Studio Foundation · 35+ Years of Architectural Practice',
    name: 'Vikram Maherchandani',
    designation: 'Founder & Principal Architect',
    education: 'Architecture Graduate · GCA Lucknow (1988) · Trained under Joseph Allen Stein',
    bio: 'Graduating from GCA Lucknow in 1988 and training under master architect Joseph Allen Stein—followed by tenure with Upal Ghosh & Associates and Jasbir Sawhney & Associates—Vikram Maherchandani brings over 35 years of architectural leadership. Having served as Project Architect with Unitech Ltd, IREO Waterfront, Ansal Housing & Construction Ltd, and Jindal Realty, he has delivered group housing, luxury villas, colleges, universities, clubs, commercial centres, and bespoke residences alongside global practices including Callison (USA), HOK (London), SCDA (Singapore), RMJM (Singapore), Burt Hill (London), Mani Chowfla Associates, and Revathi Kamath.',
    portraitUrl: 'https://images.unsplash.com/photo-1560250097-0b9328c311a?auto=format&fit=crop&w=640&q=85',
    portraitAlt: 'Editorial portrait placeholder representing Founder — Vikram Maherchandani',
    placeholderNotice: 'Illustrative Editorial Portrait · Real Studio Portrait Pending',
    landmarkWorks: [
      {
        id: 'ireo-waterfront-fiveriver',
        title: 'IREO Waterfront & IREO Fiveriver',
        typology: 'Luxury Villas & Township Masterplanning',
        architects: 'SCDA Singapore · HOK London · PSA',
        developer: 'IREO',
        role: 'Project Architect',
        summary: 'Comprehensive masterplanning and luxury villa architecture spanning 160 to 1,000 sq. yd. typologies (Type A, E, Oyster, L-Type, Villa 370 & 500) alongside The IREO Woods group housing.',
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
        linkProjectId: 'noida-contemporary-villa',
      },
      {
        id: 'nirvana-country-close',
        title: 'Nirvana Country — The Close North, South & Club',
        typology: 'Vehicle-Free Group Housing & Clubhouse',
        architects: 'Callison (USA) · Mani Chowfla Associates',
        developer: 'Unitech Ltd',
        role: 'Project Architect',
        summary: 'Peripheral high-rise residential towers encircling a vehicle-free central landscape park with basement parking and a central recreational clubhouse axis.',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
        linkProjectId: 'pawalgarh-hillside-residence',
      },
      {
        id: 'unitech-escape-harmony',
        title: 'The Unitech Escape & The Unitech Harmony',
        typology: 'High-Rise Group Housing',
        architects: 'Mani Chowfla Associates',
        developer: 'Unitech Ltd',
        role: 'Project Architect',
        summary: 'Large-scale contemporary residential communities featuring sculpted tower elevations, landscaped podium greens, and integrated community amenities.',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
        linkProjectId: 'dwarka-contemporary-residence',
      },
      {
        id: 'ireo-hamlet-plotting',
        title: 'The IREO Hamlet',
        typology: '30-Acre Plotted Township & Row Housing',
        architects: 'Oracles Landscape & Masterplanning',
        developer: 'IREO',
        role: 'Project Architect',
        summary: '30-acre integrated plotted development incorporating 17 row housing units, engineered street sections, saucer kerb drainage, and green boulevard corridors.',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
        linkProjectId: 'ngf-college-campus',
      },
    ],
  },
};

export const GLOBAL_PEDIGREE = {
  mentorshipAndEducation: [
    'Joseph Allen Stein (Training)',
    'GCA Lucknow (1988)',
    'Amity University, Noida (2021)',
    'Upal Ghosh & Associates',
    'Jasbir Sawhney & Associates',
  ],
  internationalCollaborations: [
    'Callison (USA)',
    'HOK (London)',
    'SCDA (Singapore)',
    'RMJM (Singapore)',
    'Burt Hill (London)',
    'Mani Chowfla Associates',
    'Revathi Kamath',
  ],
  developersAndStudios: [
    'Unitech Ltd',
    'IREO Waterfront & Fiveriver',
    'Ansal Housing & Construction Ltd',
    'Jindal Realty',
    'Sandeep Geeta & Associates',
    'Mulberry Design Studio',
    'GDM Interiors',
  ],
};

export const GFC_BLUEPRINT_STUDIES: GfcBlueprintStudy[] = [
  {
    code: 'DWG · A-01 / A-02',
    title: 'Good-for-Construction (GFC) Architectural Plans',
    reference: 'Pawalgarh Residence & Multi-Level Villas',
    summary: 'Dimensioned structural grids, wall thickness schedules, window/door openings, and double-height lounge volume sections engineered for zero ambiguity on site.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85',
  },
  {
    code: 'DWG · INT-01',
    title: 'Measured Interior Furniture & MEP Layouts',
    reference: 'Dwarka & Greater Kailash Residences',
    summary: 'Millimeter-accurate furniture clearances, Vastu/cardinal orientation checks, false-ceiling lighting circuits, and custom joinery elevations.',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=85',
  },
  {
    code: 'DWG · URB-04',
    title: 'Masterplan Zoning & Infrastructure Sections',
    reference: 'Township Plotting & Institutional Campuses',
    summary: 'Site circulation hierarchy, basement ramp gradients, road cross-sections, and landscape buffer planning coordinated across structural and MEP consultants.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'greater-kailash-residence',
    number: '01',
    filterGroup: 'Residential',
    layoutVariant: 'residence-editorial',
    title: 'Greater Kailash Residence',
    category: 'Architecture & Residential Interiors',
    location: 'Greater Kailash, New Delhi',
    year: '2025',
    duration: 'Architecture & Interiors',
    projectType: 'Private Residence',
    scope: 'Architecture, Custom Millwork & Interior Execution',
    drawingSpec: 'DWG · INT-GK-01 — Measured Furniture, Inlaid Marble Border & Millwork Elevation Set',
    status: 'BOLD LINES Own Work · Illustrative Imagery',
    heroVideo: STOCK_VIDEO_URLS.residence,
    view3dUrl: 'https://kuula.co/share/collection/7Xj1Y?logo=1&info=1&fs=1&vr=0&gyro=0&autorotate=0.02&thumbs=1&alpha=0.60',
    floorPlan: {
      dwgCode: 'PLAN · INT-GK-01 · 1:50',
      areaLabel: '3,400 SQ.FT · 4 BHK RESIDENCE',
      imageUrl: '',
      caption: 'Measured living-dining axis, private bedroom suites, and concealed millwork layout.',
    },
    shortDesc: 'Calmed family living volumes uniting cream marble flooring, walnut joinery, and soft architectural lighting.',
    overview: 'A residential interior study exploring how generous proportions, warm natural timber, and understated lighting create a calm daily rhythm across private and shared rooms.',
    concept: 'Anchor the home around serene neutral surfaces and warm wood accents so daylight and evening fixtures shape mood without visual clutter.',
    architecturalApproach: 'Defined clear sightlines from entry to living and sleeping zones while concealing storage and services within clean architectural millwork.',
    spatialNotes: [
      { zone: 'Arrival & Living Axis', note: 'Continuous honed marble datum paired with full-height walnut wall paneling.' },
      { zone: 'Private Suites', note: 'Soft alabaster plaster planes, concealed wardrobe reveals, and warm indirect coves.' },
      { zone: 'Turnkey Detailing', note: 'Flush skirting profiles and custom brushed bronze hardware across every threshold.' },
    ],
    materials: [
      { name: 'Honed Cream Marble', swatch: '#EAE4D9', finish: 'Honed Natural Stone Slab', zone: 'Primary living & circulation floors' },
      { name: 'American Walnut Veneer', swatch: '#7C5836', finish: 'Matte Open-Grain Timber', zone: 'Architectural millwork & feature wall planes' },
      { name: 'Warm Alabaster Plaster', swatch: '#F6F3EC', finish: 'Hand-Troweled Mineral Finish', zone: 'Ceiling planes & private bedroom walls' },
      { name: 'Brushed Bronze Hardware', swatch: '#B59469', finish: 'Satin Architectural Metal', zone: 'Door levers, reveals & lighting trims' },
    ],
    images: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
    ],
    imageLabels: ['Angle 01 · Primary Living Volume', 'Angle 02 · Dining & Joinery Axis', 'Angle 03 · Daylight & Lounge Composition'],
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'Watch Project Film on YouTube' },
      { platform: 'Facebook', url: 'https://www.facebook.com/share/1A9tCwDW7Z/', label: 'View on Facebook' },
    ],
    referenceImages: [
      { src: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=900&q=85', title: 'Honed Cream Marble & Walnut Grain', caption: 'Tactile material pairing balancing natural stone veining with matte open-grain walnut.', category: 'Material Study' },
      { src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=85', title: 'Warm Linear Cove Illumination', caption: 'Indirect ceiling wash calibrated for calm evening living transitions.', category: 'Lighting Direction' },
    ],
  },
  {
    id: 'dwarka-contemporary-residence',
    number: '02',
    filterGroup: 'Residential',
    layoutVariant: 'apartment-vertical',
    title: 'Dwarka Residence & Apartment Interiors',
    category: 'Space Planning & Turnkey Interiors',
    location: 'Dwarka, New Delhi',
    year: '2025',
    duration: 'Turnkey Interior & Furniture',
    projectType: 'Urban Apartment',
    scope: 'Layout Planning, Custom Furniture & Turnkey Fit-Out',
    drawingSpec: 'DWG · INT-DWK-02 — Ergonomic Space Plan, Balcony Planter Bay & False-Ceiling Lighting Layout',
    status: 'BOLD LINES Own Work · Illustrative Imagery',
    heroVideo: '',
    view3dUrl: 'https://kuula.co/share/collection/7119W?logo=1&info=1&fs=1&vr=0&zoom=1&autorotate=-0.01&thumbs=2&alpha=0.60&inst=0',
    floorPlan: {
      dwgCode: 'PLAN · INT-DWK-02 · 1:50',
      areaLabel: '2,150 SQ.FT · URBAN APARTMENT',
      imageUrl: '',
      caption: 'Perimeter storage spine, sheer window bay zoning, and false-ceiling lighting circuit layout.',
    },
    shortDesc: 'Compact city apartment elevated through custom cabinetry, warm drapery textures, and balanced sightlines.',
    overview: 'A contemporary apartment study demonstrating how tailored joinery and layered textiles bring warmth and order to an urban footprint.',
    concept: 'Treat every wall plane and window bay as an opportunity for quiet function, soft texture, and uninterrupted flow.',
    architecturalApproach: 'Integrated full-height storage walls and calibrated lighting layers to expand perceived width and visual calm.',
    spatialNotes: [
      { zone: 'Perimeter Storage Spine', note: 'Floor-to-ceiling oak and walnut joinery eliminating freestanding clutter.' },
      { zone: 'Glazing & Drapery Bay', note: 'Full-height sheer linen tracks softening city glare while preserving daylight.' },
      { zone: 'Lighting Calibration', note: 'Recessed linear grazers emphasizing stone and timber textures after dusk.' },
    ],
    materials: [
      { name: 'Light Oak & Walnut', swatch: '#8E6A48', finish: 'Custom Millwork & Veneer', zone: 'Integrated storage walls & study desk' },
      { name: 'Linen & Drapery Weaves', swatch: '#E5DFD3', finish: 'Soft Acoustic Textiles', zone: 'Window bays & upholstered lounge seating' },
      { name: 'Matte Stone Surfaces', swatch: '#D6CFC4', finish: 'Honed Counter & Sill Finish', zone: 'Kitchen island, window sills & vanity ledges' },
      { name: 'Warm Linear Lighting', swatch: '#C9A87C', finish: 'Recessed Architectural Illumination', zone: 'Cove wash & joinery shadow reveals' },
    ],
    images: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
    ],
    imageLabels: ['Angle 01 · Main Living & Daylight Bay', 'Angle 02 · Architectural Trim & Joinery', 'Angle 03 · Intimate Seating Corner'],
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'Watch Tour on YouTube' },
      { platform: 'Facebook', url: 'https://www.facebook.com/share/1A9tCwDW7Z/', label: 'View on Facebook' },
    ],
    referenceImages: [
      { src: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=85', title: 'Flush Oak & Walnut Millwork', caption: 'Concealed full-height joinery detail maximizing compact urban circulation.', category: 'Joinery Detail' },
    ],
  },
  {
    id: 'dwarka-sector-12-residence',
    number: '03',
    filterGroup: 'Residential',
    layoutVariant: 'apartment-vertical',
    title: 'Dwarka Sector 12 Residence',
    category: 'Turnkey Interior & Layout Planning',
    location: 'Sector 12, Dwarka, New Delhi',
    year: '2025',
    duration: 'Turnkey Interior & Furniture',
    projectType: 'Furnished Residence',
    scope: 'Complete Layout Plan, Custom Furniture & Turnkey Execution',
    drawingSpec: 'DWG · INT-SEC12-01 — Measured Layout Plan, Living-Dining Zoning & Custom Wardrobe Elevations',
    status: 'BOLD LINES Own Work · Illustrative Imagery',
    heroVideo: '',
    view3dUrl: 'https://kuula.co/share/collection/7Xj1Y?logo=1&info=1&fs=1&vr=0&gyro=0&autorotate=0.02&thumbs=1&alpha=0.60',
    floorPlan: {
      dwgCode: 'PLAN · INT-SEC12-01 · 1:50',
      areaLabel: '2,400 SQ.FT · 3 BHK TURNKEY PLAN',
      imageUrl: '',
      caption: 'Foyer-to-dining axial zoning, modular kitchen work triangle, and custom wardrobe elevations.',
    },
    shortDesc: 'Tailored three-bedroom apartment uniting structured layout planning, bespoke wardrobes, and warm living-dining flow.',
    overview: 'A complete turnkey residential interior executed in Sector 12, Dwarka—resolving spatial zoning across living, dining, modular kitchen, and private bedrooms with custom furniture.',
    concept: 'Maximize everyday family comfort through a disciplined layout plan, dedicated storage zones, and layered warm ceiling illumination.',
    architecturalApproach: 'Realigned internal circulation between foyer, dining court, and bedrooms while integrating custom veneer cabinetry and modular finishes.',
    spatialNotes: [
      { zone: 'Living & Dining Axis', note: 'Open conversational seating paired with a dedicated dining bay and feature wall panelling.' },
      { zone: 'Private Bedrooms', note: 'Floor-to-ceiling wardrobes with integrated study and dressing niches.' },
      { zone: 'Modular Kitchen & Utility', note: 'Ergonomic work triangle with high-durability finishes and concealed appliance bays.' },
    ],
    materials: [
      { name: 'American Walnut Veneer', swatch: '#7C5836', finish: 'Custom Veneer & Laminate Joinery', zone: 'Wardrobes, TV console & feature ceiling bands' },
      { name: 'Honed Cream Marble', swatch: '#EAE4D9', finish: 'Polished & Honed Floor Slab', zone: 'Living hall & dining circulation' },
      { name: 'Warm Linear Lighting', swatch: '#C9A87C', finish: 'Recessed Cove & Pendant Luminaires', zone: 'False ceiling perimeter & dining table focus' },
      { name: 'Linen & Drapery Weaves', swatch: '#E5DFD3', finish: 'Tailored Upholstery & Window Blinds', zone: 'Sectional lounge seating & bay windows' },
    ],
    images: [
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
    ],
    imageLabels: ['Angle 01 · Living & Dining Spatial Flow', 'Angle 02 · Custom Bedroom Joinery', 'Angle 03 · Architectural Ceiling & Lighting'],
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'Watch Tour on YouTube' },
      { platform: 'Facebook', url: 'https://www.facebook.com/share/1A9tCwDW7Z/', label: 'View on Facebook' },
    ],
    referenceImages: [
      { src: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85', title: 'Measured Interior Layout & Furniture Plan', caption: 'Detailed floor layout coordinating seating clearances, dining flow, and bedroom storage.', category: 'Layout Blueprint' },
    ],
  },
  {
    id: 'pawalgarh-hillside-residence',
    number: '04',
    filterGroup: 'Residential',
    layoutVariant: 'villa-architectural',
    title: 'Pawalgarh Hillside Residence',
    category: 'Architectural Design & GFC Execution',
    location: 'Pawalgarh, Uttarakhand',
    year: '2025',
    duration: 'Architecture & GFC Drawings',
    projectType: 'Hillside Residence',
    scope: 'Complete Architecture, GFC Drawings & Site Execution',
    drawingSpec: 'DWG · A-01 / A-02 — Good-for-Construction (GFC) Ground, First Floor & Section Working Set',
    status: 'BOLD LINES Own Work · Illustrative Imagery',
    heroVideo: STOCK_VIDEO_URLS.villa,
    view3dUrl: 'https://kuula.co/share/collection/7119W?logo=1&info=1&fs=1&vr=0&zoom=1&autorotate=-0.01&thumbs=2&alpha=0.60&inst=0',
    floorPlan: {
      dwgCode: 'PLAN · GFC-A01/A02 · 1:100',
      areaLabel: '4,800 SQ.FT · G+1 HILLSIDE VILLA',
      imageUrl: '',
      caption: 'Structural column grid, cantilevered valley-facing terraces, and garden level floor plan.',
    },
    shortDesc: 'Multi-level architectural elevation combining timber-lined balconies, dark metal railings, and stone massing.',
    overview: 'A hillside villa study focusing on exterior massing, shaded terrace overhangs, and a smooth transition between outdoor greenery and interior rooms.',
    concept: 'Balance grounded architectural planes with warm timber soffits and open garden connections.',
    architecturalApproach: 'Structured cantilevered terraces, durable exterior finishes, and cohesive indoor-outdoor thresholds.',
    spatialNotes: [
      { zone: 'Cantilevered Overhangs', note: 'Deep timber-lined soffits modulating summer sun while framing valley views.' },
      { zone: 'Facade Composition', note: 'Board-formed concrete planes anchored by crisp charcoal steel balustrades.' },
      { zone: 'Garden Threshold', note: 'Flush flagstone paving extending seamlessly from living pavilion to terrace.' },
    ],
    materials: [
      { name: 'Architectural Concrete', swatch: '#C8C2B8', finish: 'Board-Formed & Fair-Faced Plane', zone: 'Primary structural volumes & shear walls' },
      { name: 'Timber Soffit Cladding', swatch: '#7C5836', finish: 'Weather-Treated Hardwood Slats', zone: 'Cantilevered terrace ceilings & entry canopy' },
      { name: 'Charcoal Metalwork', swatch: '#141413', finish: 'Powder-Coated Aluminum & Steel', zone: 'Window mullions, louvers & balcony railings' },
      { name: 'Natural Garden Stone', swatch: '#5D7359', finish: 'Landscaped Flagstone & Planting', zone: 'Courtyard pathways & outdoor terrace' },
    ],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    ],
    imageLabels: ['Angle 01 · Primary Facade & Overhangs', 'Angle 02 · Garden Elevation & Terrace', 'Angle 03 · Interior-Exterior Threshold'],
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'Watch Architectural Film on YouTube' },
      { platform: 'Facebook', url: 'https://www.facebook.com/share/1A9tCwDW7Z/', label: 'View on Facebook' },
    ],
    referenceImages: [
      { src: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=900&q=85', title: 'Board-Formed Concrete & Timber Soffit', caption: 'Exterior massing contrast between raw mineral planes and warm hardwood slats.', category: 'Facade Materiality' },
    ],
  },
  {
    id: 'rohtak-plotted-residence',
    number: '05',
    filterGroup: 'Residential',
    layoutVariant: 'villa-architectural',
    title: 'Rohtak Plotted Residence',
    category: 'Plotted Residential Architecture',
    location: 'Sector 3, Rohtak, Haryana',
    year: '2025',
    duration: 'Architecture & Elevation',
    projectType: 'Plotted Private Residence',
    scope: 'Architectural Planning, Ground Floor Layout & Elevation Design',
    drawingSpec: 'DWG · ARC-RHT-01 — Plotted Ground Floor Architecture, Dual-Car Porch & Front Elevation Set',
    status: 'BOLD LINES Own Work · Illustrative Imagery',
    heroVideo: '',
    view3dUrl: 'https://kuula.co/share/collection/7Xj1Y?logo=1&info=1&fs=1&vr=0&gyro=0&autorotate=0.02&thumbs=1&alpha=0.60',
    floorPlan: {
      dwgCode: 'PLAN · ARC-RHT-01 · 1:100',
      areaLabel: '3,150 SQ.FT · PLOTTED RESIDENCE',
      imageUrl: '',
      caption: 'Dual-car front porch, central drawing-dining court, and cross-ventilated bedroom bay plan.',
    },
    shortDesc: 'Plotted urban residence organized around a central drawing-dining court, cross-ventilated bedrooms, and contemporary facade.',
    overview: 'A bespoke plotted house design balancing generous family gathering areas, dedicated parking court, and balanced facade proportions.',
    concept: 'Organize private bedrooms around a central sunlit drawing and dining core with clear structural spans and ventilated setbacks.',
    architecturalApproach: 'Engineered clean structural bays, front vehicular porch integration, and a crisp contemporary elevation.',
    spatialNotes: [
      { zone: 'Central Drawing & Dining Core', note: 'Axially aligned living and dining space connecting all three bedroom suites.' },
      { zone: 'Front Porch & Entry Court', note: 'Covered two-car parking bay leading to a sheltered main entrance foyer.' },
      { zone: 'Contemporary Facade', note: 'Balanced horizontal projections, stone cladding accents, and shaded window reveals.' },
    ],
    materials: [
      { name: 'Architectural Concrete', swatch: '#C8C2B8', finish: 'Structural Frame & Smooth Stucco', zone: 'Primary facade planes & cantilevered canopies' },
      { name: 'Natural Garden Stone', swatch: '#5D7359', finish: 'Textured Exterior Stone Cladding', zone: 'Feature elevation piers & boundary wall' },
      { name: 'American Walnut Veneer', swatch: '#7C5836', finish: 'Hardwood Entry Door & Louvers', zone: 'Main entrance portal & upper balcony soffit' },
      { name: 'Charcoal Metalwork', swatch: '#141413', finish: 'Powder-Coated Steel & Glazing', zone: 'Terrace railings & window frames' },
    ],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    ],
    imageLabels: ['Angle 01 · Plotted Residence Elevation', 'Angle 02 · Central Drawing & Dining Hall', 'Angle 03 · Courtyard & Entrance Setback'],
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'Watch Project Overview on YouTube' },
      { platform: 'Facebook', url: 'https://www.facebook.com/share/1A9tCwDW7Z/', label: 'View on Facebook' },
    ],
    referenceImages: [
      { src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85', title: 'Plotted Ground Floor Architectural Plan', caption: 'Structural grid and room adjacency layout engineered for plotted urban sites.', category: 'Architectural Plan' },
    ],
  },
  {
    id: 'noida-contemporary-villa',
    number: '06',
    filterGroup: 'Masterplanning',
    layoutVariant: 'workspace-grid',
    title: 'Noida Contemporary Villa & Luxury Villas',
    category: 'Villa Architecture & Masterplanning',
    location: 'Noida, Delhi NCR',
    year: '2025',
    duration: 'Architecture & Elevation',
    projectType: 'Contemporary Luxury Villa',
    scope: 'Architectural Planning, Contemporary Elevation & Luxury Villa Typologies',
    drawingSpec: 'DWG · ARC-VLA-03 — Structural Grid, Cantilevered Slab & Multi-Level Elevation Study',
    status: 'BOLD LINES & Senior Villa Portfolio · Illustrative Imagery',
    heroVideo: '',
    view3dUrl: 'https://kuula.co/share/collection/7119W?logo=1&info=1&fs=1&vr=0&zoom=1&autorotate=-0.01&thumbs=2&alpha=0.60&inst=0',
    floorPlan: {
      dwgCode: 'PLAN · ARC-VLA-03 · 1:100',
      areaLabel: '6,200 SQ.FT · LUXURY VILLA TYPOLOGY',
      imageUrl: '',
      caption: 'Double-height arrival atrium, private landscape courtyard, and upper family terrace zoning.',
    },
    shortDesc: 'Contemporary multi-level villa elevation balancing structural clarity, shaded terraces, and warm interior volumes.',
    overview: 'A luxury villa architecture study uniting bold geometric massing, private courtyard framing, and integrated indoor-outdoor living.',
    concept: 'Compose clean horizontal slab projections and warm timber-lined recesses to articulate privacy and daylight.',
    architecturalApproach: 'Engineered structural spans, cross-ventilated living pavilions, and durable exterior cladding.',
    spatialNotes: [
      { zone: 'Double-Height Arrival', note: 'Framed entry court transitioning into a sunlit central living pavilion.' },
      { zone: 'Upper Family Terraces', note: 'Deep recessed balconies shielding glazing from harsh afternoon glare.' },
      { zone: 'Landscape Integration', note: 'Perimeter planting beds and natural stone paving anchoring the building footprint.' },
    ],
    materials: [
      { name: 'Architectural Concrete', swatch: '#C8C2B8', finish: 'Fair-Faced & Textured Render', zone: 'Primary structural frames & parapet planes' },
      { name: 'American Walnut Veneer', swatch: '#7C5836', finish: 'Exterior & Interior Timber Cladding', zone: 'Soffit ceilings, entry door & feature louvers' },
      { name: 'Charcoal Metalwork', swatch: '#141413', finish: 'Anodized Aluminum & Steel', zone: 'Full-height glazing mullions & railings' },
      { name: 'Honed Cream Marble', swatch: '#EAE4D9', finish: 'Large-Format Natural Stone', zone: 'Living hall flooring & staircase treads' },
    ],
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
    ],
    imageLabels: ['Angle 01 · Contemporary Villa Elevation', 'Angle 02 · Sunlit Living & Courtyard Axis', 'Angle 03 · Upper Lounge & Material Detail'],
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'Watch Villa Walkthrough on YouTube' },
      { platform: 'Facebook', url: 'https://www.facebook.com/share/1A9tCwDW7Z/', label: 'View on Facebook' },
    ],
    referenceImages: [
      { src: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=900&q=85', title: 'Powder-Coated Steel & Timber Detailing', caption: 'Crisp structural junction detailing engineered for contemporary villa facades.', category: 'Detailing Study' },
    ],
  },
  {
    id: 'ngf-college-campus',
    number: '07',
    filterGroup: 'Institutional',
    layoutVariant: 'hospitality-atmospheric',
    title: 'NGF College & Institutional Architecture',
    category: 'Institutional & Educational Campus',
    location: 'Palwal, Delhi NCR',
    year: '2025',
    duration: 'Campus & Institutional Architecture',
    projectType: 'College & Educational Building',
    scope: 'Institutional Masterplanning, Academic Block Architecture & Site Execution',
    drawingSpec: 'DWG · INS-NGF-04 — Campus Axial Zoning, Academic Wing Grid & Circulation Plan',
    status: 'BOLD LINES Own Work · Illustrative Imagery',
    heroVideo: '',
    view3dUrl: 'https://kuula.co/share/collection/7Xj1Y?logo=1&info=1&fs=1&vr=0&gyro=0&autorotate=0.02&thumbs=1&alpha=0.60',
    floorPlan: {
      dwgCode: 'PLAN · INS-NGF-04 · 1:200',
      areaLabel: 'INSTITUTIONAL CAMPUS · MASTER SITE PLAN',
      imageUrl: '',
      caption: 'Axial arrival portico, north-south academic studio wings, and landscaped pedestrian greens.',
    },
    shortDesc: 'Disciplined institutional campus architecture organized around clear academic wings, shaded colonnades, and landscaped courts.',
    overview: 'An educational campus project structured for intuitive student circulation, abundant natural ventilation, and enduring institutional presence.',
    concept: 'Establish an axial arrival court flanked by rhythmic structural bays that bring daylight deep into lecture halls and studios.',
    architecturalApproach: 'Modular structural planning, durable low-maintenance facade materials, and barrier-free campus connectivity.',
    spatialNotes: [
      { zone: 'Axial Entrance Portico', note: 'Civic-scale arrival canopy anchoring campus orientation and visitor flow.' },
      { zone: 'Academic Studio Wings', note: 'North-south oriented classroom blocks minimizing solar heat gain.' },
      { zone: 'Central Campus Greens', note: 'Landscaped pedestrian spine linking academic, library, and administrative blocks.' },
    ],
    materials: [
      { name: 'Architectural Concrete', swatch: '#C8C2B8', finish: 'Modular Structural Frame', zone: 'Primary columns, sun-breakers & fascia bands' },
      { name: 'Natural Ash & Walnut', swatch: '#9A7B56', finish: 'Acoustic Timber Workstations', zone: 'Lecture halls, library & administrative interiors' },
      { name: 'Powder-Coated Steel', swatch: '#2B2A28', finish: 'Institutional Glazing & Railings', zone: 'Corridor balustrades & window fenestration' },
      { name: 'Natural Garden Stone', swatch: '#5D7359', finish: 'Paved Plazas & Campus Courts', zone: 'Arrival forecourt & landscaped walkways' },
    ],
    images: [
      'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85',
    ],
    imageLabels: ['Angle 01 · Institutional Campus Facade', 'Angle 02 · Academic Studio & Library Wing', 'Angle 03 · Collaborative Learning Interior'],
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'Watch Campus Overview on YouTube' },
      { platform: 'Facebook', url: 'https://www.facebook.com/share/1A9tCwDW7Z/', label: 'View on Facebook' },
    ],
    referenceImages: [
      { src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85', title: 'Modular Academic Grid & Section', caption: 'Coordinated structural bay planning for educational and institutional blocks.', category: 'Architectural Planning' },
    ],
  },
  {
    id: 'hospitality-space',
    number: '08',
    filterGroup: 'Hospitality',
    layoutVariant: 'minimal-sanctuary',
    title: 'Hospitality & Club Lounge Space',
    category: 'Hospitality & Clubhouse Interiors',
    location: 'New Delhi, Delhi NCR',
    year: '2025',
    duration: 'Concept & Turnkey Execution',
    projectType: 'Hospitality & Club Space',
    scope: 'Hospitality Concept, Interior Styling & Turnkey Execution',
    drawingSpec: 'DWG · HSP-CLB-05 — Colonnade Sightline Plan, Inlaid Floor Geometry & Dimming Circuit Schedule',
    status: 'BOLD LINES Portfolio Study · Illustrative Imagery',
    heroVideo: STOCK_VIDEO_URLS.hospitality,
    view3dUrl: 'https://kuula.co/share/collection/7119W?logo=1&info=1&fs=1&vr=0&zoom=1&autorotate=-0.01&thumbs=2&alpha=0.60&inst=0',
    floorPlan: {
      dwgCode: 'PLAN · HSP-CLB-05 · 1:50',
      areaLabel: '4,100 SQ.FT · CLUB & DINING LOUNGE',
      imageUrl: '',
      caption: 'Colonnade dining sightlines, bar counter service core, and inlaid floor geometry plan.',
    },
    shortDesc: 'Inviting dining and club lounge interior with patterned stone flooring, rhythmic columns, and warm ambient light.',
    overview: 'A hospitality and clubhouse environment designed to feel welcoming from arrival through extended dining and social gatherings.',
    concept: 'Combine classical spatial rhythm and tactile floor/wall finishes with relaxed, contemporary hospitality comfort.',
    architecturalApproach: 'Planned seating sightlines, focal architectural elements, and warm dimmable illumination.',
    spatialNotes: [
      { zone: 'Arrival & Bar Counter', note: 'Sculptural stone counter anchored by warm brushed brass ambient fixtures.' },
      { zone: 'Colonnade Dining Room', note: 'Rhythmic plaster columns framing intimate banquettes and patterned stone floors.' },
      { zone: 'Evening Lighting Scenes', note: 'Layered warm-dimming illumination shifting seamlessly from daytime to dinner service.' },
    ],
    materials: [
      { name: 'Patterned Stone & Tile', swatch: '#D6CFC4', finish: 'Inlaid Floor Geometry', zone: 'Main dining hall & arrival threshold' },
      { name: 'Warm Alabaster Plaster', swatch: '#F6F3EC', finish: 'Textured Wall & Column Detail', zone: 'Structural columns & perimeter walls' },
      { name: 'Brushed Bronze Hardware', swatch: '#B59469', finish: 'Brushed Ambient Fixtures', zone: 'Pendant luminaires, bar footrails & trims' },
      { name: 'American Walnut Veneer', swatch: '#7C5836', finish: 'Custom Millwork & Banquettes', zone: 'Lounge paneling & bespoke seating frames' },
    ],
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=85',
    ],
    imageLabels: ['Angle 01 · Dining Hall & Ambient Light', 'Angle 02 · Lounge Seating & Architecture', 'Angle 03 · Evening Hospitality Atmosphere'],
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'Watch Hospitality Film on YouTube' },
      { platform: 'Facebook', url: 'https://www.facebook.com/share/1A9tCwDW7Z/', label: 'View on Facebook' },
    ],
    referenceImages: [
      { src: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=900&q=85', title: 'Inlaid Stone Geometry & Warm Brass', caption: 'Tactile floor patterning paired with brushed brass ambient fixtures.', category: 'Surface & Light' },
    ],
  },
];

export const HOME_SELECTED_STUDIES: SelectedStudy[] = [
  {
    id: 'courtyard-pavilion',
    number: '01',
    filterGroup: 'Architecture',
    duration: 'Masterplanning & Villa',
    title: 'The Courtyard Pavilion',
    shortDesc: 'Indoor-outdoor residential pavilion anchored by shaded limestone colonnades and tranquil water courts.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
    modalProjectId: 'noida-contemporary-villa',
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'YouTube' },
    ],
  },
  {
    id: 'skyline-penthouse',
    number: '02',
    filterGroup: 'Residential',
    duration: 'Turnkey Interiors',
    title: 'Skyline Penthouse',
    shortDesc: 'Full-floor residence balancing bespoke walnut millwork, panoramic glazing, and quiet acoustic zoning.',
    image: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=85',
    modalProjectId: 'greater-kailash-residence',
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'YouTube' },
    ],
  },
  {
    id: 'design-atelier-gallery',
    number: '03',
    filterGroup: 'Commercial',
    duration: 'Workspace Fit-Out',
    title: 'Design Atelier & Gallery',
    shortDesc: 'Collaborative architectural studio organized around a monolithic timber table and daylight north clerestory.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=85',
    modalProjectId: 'ngf-college-campus',
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'YouTube' },
    ],
  },
  {
    id: 'artisan-dining-room',
    number: '04',
    filterGroup: 'Hospitality',
    duration: 'Concept & Execution',
    title: 'Artisan Dining Room',
    shortDesc: 'Intimate culinary room defined by limewashed vaults, inlaid stone floors, and warm brass pendants.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=85',
    modalProjectId: 'hospitality-space',
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'YouTube' },
    ],
  },
  {
    id: 'monolith-bedroom-suite',
    number: '05',
    filterGroup: 'Residential',
    duration: 'Bespoke Joinery',
    title: 'Monolith Bedroom Suite',
    shortDesc: 'Restrained private suite integrating concealed wardrobe planes, warm linen drapery, and cove lighting.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85',
    modalProjectId: 'dwarka-contemporary-residence',
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'YouTube' },
    ],
  },
  {
    id: 'sculpted-stone-kitchen',
    number: '06',
    filterGroup: 'Turnkey',
    duration: 'Precision Millwork',
    title: 'Sculpted Stone Kitchen',
    shortDesc: 'Monolithic honed marble island paired with flush pocket cabinetry and integrated architectural task lighting.',
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85',
    modalProjectId: 'pawalgarh-hillside-residence',
    socialLinks: [
      { platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' },
      { platform: 'YouTube', url: 'https://youtube.com/@_boldlines_', label: 'YouTube' },
    ],
  },
];

export const HOME_CRAFT_STUDIES: CraftStudy[] = [
  {
    id: 'craft-travertine-plinth',
    number: '01',
    category: 'Stone Masonry',
    materialTag: 'Honed Travertine & Marble',
    title: 'Bookmatched Travertine Plinth',
    summary: 'Precision-cut natural stone slabs with mitered corner returns and hand-honed matte sealers that age gracefully under natural light.',
    image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&q=85',
    modalProjectId: 'greater-kailash-residence',
    socialLinks: [{ platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' }],
  },
  {
    id: 'craft-walnut-portal',
    number: '02',
    category: 'Timber Joinery',
    materialTag: 'American Walnut Millwork',
    title: 'Fluted Walnut Portal & Cabinetry',
    summary: 'Continuous grain-matched walnut veneers fabricated with 6mm shadow reveals and concealed architectural pivot hardware.',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=85',
    modalProjectId: 'dwarka-contemporary-residence',
    socialLinks: [{ platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' }],
  },
  {
    id: 'craft-concrete-cedar',
    number: '03',
    category: 'Facade Craft',
    materialTag: 'Board-Formed Concrete & Timber',
    title: 'Board-Formed Concrete & Cedar Soffit',
    summary: 'Weather-treated hardwood ceiling slats recessed into fair-faced structural concrete overhangs to temper daylight and heat.',
    image: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=1200&q=85',
    modalProjectId: 'pawalgarh-hillside-residence',
    socialLinks: [{ platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' }],
  },
  {
    id: 'craft-steel-mullions',
    number: '04',
    category: 'Architectural Metal',
    materialTag: 'Blackened Steel & Bronze',
    title: 'Slim-Profile Blackened Steel Mullions',
    summary: 'Custom-fabricated architectural steel partitions and brushed bronze inlays providing crisp structural rhythm across open rooms.',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=85',
    modalProjectId: 'noida-contemporary-villa',
    socialLinks: [{ platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' }],
  },
  {
    id: 'craft-plaster-lighting',
    number: '05',
    category: 'Illumination',
    materialTag: '2700K Recessed Cove Wash',
    title: 'Recessed Plaster Wash & Warm Dimming',
    summary: 'Knife-edge gypsum coves housing high-CRI linear LEDs calibrated to graze mineral wall textures without visible glare.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    modalProjectId: 'hospitality-space',
    socialLinks: [{ platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' }],
  },
  {
    id: 'craft-skirting-limewash',
    number: '06',
    category: 'Surface Detailing',
    materialTag: 'Flush Skirting & Limewash',
    title: 'Concealed Skirting & Limewash Plane',
    summary: 'Flush aluminum shadow-gap baseboards paired with breathable hand-troweled mineral limewash for serene gallery-like walls.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85',
    modalProjectId: 'ngf-college-campus',
    socialLinks: [{ platform: 'Instagram', url: 'https://www.instagram.com/_boldlines_/', label: 'Instagram (@_boldlines_)' }],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'Architecture',
    summary: 'Architectural concepts, spatial planning and design development for private residences, luxury villas, group housing, and institutional buildings.',
    details: 'Backed by 35+ years of architectural practice, we establish structural clarity, site orientation, daylight strategy, and proportional discipline before a single surface finish is chosen.',
    deliverables: ['Massing & Form Studies', 'Plotted Residences & Luxury Villas', 'Institutional & Campus Architecture'],
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
  },
  {
    num: '02',
    title: 'Interior Design',
    summary: 'Residential, hospitality, and commercial interior design balancing proportion, custom millwork, furniture curation, lighting, and surface character.',
    details: 'We compose interiors as complete architectural environments—integrating bespoke cabinetry, natural stone, warm timber, textiles, and layered lighting.',
    deliverables: ['Residential & Apartment Interiors', 'Custom Millwork & Joinery', 'Hospitality, Club & Office Environments'],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
  },
  {
    num: '03',
    title: 'Space Planning',
    summary: 'Intelligent layouts and optimized spatial experiences that improve circulation, adjacency, daylight reach, and everyday usability.',
    details: 'Through measured layout iterations and CAD spatial studies, we resolve movement paths, storage integration, acoustic separation, and ergonomic comfort across residential and commercial footprints.',
    deliverables: ['Measured Furniture & Flow Layouts', 'GFC Working Drawing Alignment', 'Functional & Acoustic Zoning'],
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85',
  },
  {
    num: '04',
    title: 'Turnkey Projects',
    summary: 'Complete design-to-execution project coordination—aligning drawings, vendor sourcing, site schedules, and quality control through completion.',
    details: 'One vision, one accountable team: we bridge studio drawings with on-site craftspeople, material procurement, technical services, and final handover.',
    deliverables: ['End-to-End Site Coordination', 'Vendor & Craftsperson Supervision', 'Quality Control & Final Handover'],
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85',
  },
  {
    num: '05',
    title: 'Design Consultation',
    summary: 'Professional guidance, concept development and design direction for clients seeking clarity on layout, materials, or renovation strategy.',
    details: 'Structured advisory sessions providing clear spatial direction, feasibility insights, and material palette alignment prior to full-scale commitment.',
    deliverables: ['Spatial & Layout Advisory Reviews', 'Concept & Palette Direction', 'Renovation & Execution Roadmap'],
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85',
  },
];

export const TURNKEY_STEPS: TurnkeyStep[] = [
  {
    step: '01',
    title: 'Discovery',
    desc: 'On-site spatial evaluation, lifestyle and functional interviews, and alignment on timeline and investment scope.',
    clientDeliverable: 'Measured Site Assessment & Functional Program Brief',
    checkpoint: 'Mutual sign-off on project brief & target schedule',
  },
  {
    step: '02',
    title: 'Concept Development',
    desc: 'Establishing spatial zoning, architectural massing, circulation flow, and the overarching material mood.',
    clientDeliverable: '2D Zoning Layouts, Spatial Mood Boards & Palette Direction',
    checkpoint: 'Approval of spatial layout & visual design language',
  },
  {
    step: '03',
    title: 'Design Development',
    desc: 'Detailing room-by-room elevations, custom cabinetry joinery, lighting atmosphere, and surface finishes.',
    clientDeliverable: 'Detailed Room Elevations, Material Sample Kit & Joinery Specs',
    checkpoint: 'Final freeze on finishes, fixtures & custom furniture',
  },
  {
    step: '04',
    title: 'Technical Coordination',
    desc: 'Integrating structural, electrical, HVAC, and plumbing services into build-ready construction drawings.',
    clientDeliverable: 'Good-for-Construction (GFC) Working Set & MEP Layouts',
    checkpoint: 'Zero-clash technical audit prior to site mobilization',
  },
  {
    step: '05',
    title: 'Execution',
    desc: 'On-site civil and interior craft supervision, vendor fabrication tracking, and finish quality verification.',
    clientDeliverable: 'Weekly Milestone Reports, Mockup Reviews & Site Quality Logs',
    checkpoint: 'Stage-wise surface & installation tolerance inspection',
  },
  {
    step: '06',
    title: 'Final Handover',
    desc: 'Comprehensive snag resolution, lighting scene calibration, final styling, and occupancy-ready delivery.',
    clientDeliverable: 'Snag-Free Finished Space, As-Built Notes & Care Manual',
    checkpoint: 'Formal client walkthrough & key handover sign-off',
  },
];

export const MATERIAL_SHOWCASE: MaterialShowcaseItem[] = [
  {
    id: 'natural-stone',
    name: 'Honed Cream Marble',
    origin: 'Honed Marble & Limestone',
    detail: 'Honed marble and flagstone surfaces selected for tactile depth, subtle veining, and enduring wear.',
    img: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1100&q=85',
  },
  {
    id: 'wood-textures',
    name: 'American Walnut Veneer',
    origin: 'American Walnut & Brushed Oak',
    detail: 'Warm walnut and timber grains that introduce organic warmth, rhythm, and joinery precision.',
    img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1100&q=85',
  },
  {
    id: 'architectural-concrete',
    name: 'Architectural Concrete',
    origin: 'Board-Formed & Mineral Plaster',
    detail: 'Calm mineral and concrete planes lending quiet structure and contemporary restraint.',
    img: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=1100&q=85',
  },
  {
    id: 'metal-finishes',
    name: 'Brushed Bronze Hardware',
    origin: 'Brushed Brass, Bronze & Steel',
    detail: 'Brushed brass, bronze, and blackened steel accents used selectively for crisp edge definition.',
    img: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1100&q=85',
  },
  {
    id: 'lighting',
    name: 'Warm Linear Lighting',
    origin: 'Daylight & Recessed Linear',
    detail: 'Layered natural daylight, recessed architectural beams, and warm accent lamps that shape atmosphere.',
    img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1100&q=85',
  },
  {
    id: 'architectural-detailing',
    name: 'Warm Alabaster Plaster',
    origin: 'Flush Reveals & Mineral Coats',
    detail: 'Clean shadow reveals, hand-troweled mineral walls, and calibrated proportions where craft meets daily function.',
    img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1100&q=85',
  },
];

export const FOUNDATIONAL_PRINCIPLES: FoundationalPrinciple[] = [
  { num: '01', title: 'Thoughtful Design', desc: 'Every space begins with understanding — listening carefully to how people move, work, rest, and inhabit architecture.' },
  { num: '02', title: 'Functional Intelligence', desc: 'A beautiful space must work beautifully — pairing clear circulation, storage logic, and acoustic and spatial comfort.' },
  { num: '03', title: 'Material Precision', desc: 'Every finish and detail matters — from stone veining and timber grain alignment to shadow gaps and edge profiles.' },
  { num: '04', title: 'Complete Execution', desc: 'A consistent design vision from concept to handover — bridging drawings, site supervision, and finished delivery.' },
];

export const STUDIO_APPROACH_POINTS = [
  'Understanding client vision',
  'Intelligent space planning',
  'Design development',
  'Material & finish selection',
  'Technical coordination',
  'Complete project execution',
];

export const STUDIO_CORE_CAPABILITIES = [
  'On-site consultation',
  'Space planning',
  '3D model development',
  'Material and finish guidance',
  'AI-assisted visualisation',
  'Selected working drawings',
  'Scheduled site reviews',
  'Contractor clarification',
  'Architectural coordination',
  'Custom artistic support',
];

export const STUDIO_SPACE_TYPOLOGIES = [
  'Residential interiors',
  'Individual rooms',
  'Children’s spaces',
  'Cafés & hospitality',
  'Salons & clinics',
  'Offices & selected commercial',
  'Luxury villas & plotted residences',
  'Institutional & club spaces',
];

export const BLUEPRINT_REALITY_STUDIES: BlueprintRealityStudy[] = [
  {
    id: 'bp-gk',
    label: '01 GK',
    dwgCode: 'DWG · INT-GK-01 · 1:50',
    zoneNote: 'Grid A–F · Bookmatched Marble & Flush Walnut',
    realityLabel: 'BUILT',
    photoUrl: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85',
    projectId: 'greater-kailash-residence',
    notes: '1:50 GFC living-dining furniture & lighting grid translated into seamless bookmatched marble and flush walnut wall planes.',
  },
  {
    id: 'bp-pawalgarh',
    label: '02 Pawalgarh',
    dwgCode: 'DWG · A-01 / A-02 · 1:100',
    zoneNote: 'Grid B–E · Cantilever Slab & Cedar Soffit',
    realityLabel: 'BUILT',
    photoUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    projectId: 'pawalgarh-hillside-residence',
    notes: 'Cantilevered slab projection and structural bay grid executed with board-formed concrete and weather-treated timber soffits.',
  },
  {
    id: 'bp-hospitality',
    label: '03 Lounge',
    dwgCode: 'DWG · HSP-CLB-05 · 1:50',
    zoneNote: 'Axis 1–4 · Stone Inlay & 2700K Cove',
    realityLabel: 'BUILT',
    photoUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
    projectId: 'hospitality-space',
    notes: 'Axial column rhythm and inlaid geometric floor datum coordinated with dimmable warm architectural lighting scenes.',
  },
];

export function normalizeRoute(rawHash?: string): string {
  const cleaned = String(rawHash || '').trim();
  if (!cleaned || cleaned === '#' || cleaned === '#/' || cleaned === '#screen-01') return '#/home';
  if (cleaned === '#screen-05') return '#/studio';
  if (cleaned === '#screen-02' || cleaned === '#screen-03') return '#/projects';
  if (cleaned === '#screen-06') return '#/services';
  if (cleaned === '#screen-04' || cleaned === '#screen-07') return '#/approach';
  if (cleaned === '#screen-08') return '#/contact';
  const validMain = ['#/home', '#/studio', '#/projects', '#/services', '#/approach', '#/contact'];
  if (validMain.includes(cleaned)) return cleaned;
  if (cleaned.startsWith('#/projects/')) {
    const slug = cleaned.slice('#/projects/'.length);
    return PROJECTS.some((p) => p.id === slug) ? `#/projects/${slug}` : '#/projects';
  }
  return '#/home';
}
