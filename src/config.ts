export interface SiteConfig {
  language: string
  siteTitle: string
  siteDescription: string
}

export interface NavigationLink {
  label: string
  href: string
}

export interface NavigationConfig {
  brandName: string
  links: NavigationLink[]
}

export interface HeroConfig {
  eyebrow: string
  titleLines: string[]
  leadText: string
  supportingNotes: string[]
}

export interface ManifestoConfig {
  videoPath: string
  text: string
}

export interface FacilityArticle {
  title: string
  paragraphs: string[]
}

export interface FacilityItem {
  slug: string
  name: string
  code: string
  address: string
  status: string
  email: string
  phone: string
  ctaText: string
  ctaHref: string
  image: string
  utcOffset: number
  article: FacilityArticle
}

export interface FacilitiesConfig {
  sectionLabel: string
  detailBackText: string
  detailNotFoundText: string
  detailReturnText: string
  items: FacilityItem[]
}

export interface ObservationConfig {
  sectionLabel: string
  videoPath: string
  statusText: string
  latLabel: string
  lonLabel: string
  initialLat: number
  initialLon: number
}

export interface ArchiveItem {
  src: string
  label: string
}

export interface ArchivesConfig {
  sectionLabel: string
  vaultTitle: string
  closeText: string
  items: ArchiveItem[]
}

export interface FooterConfig {
  copyrightText: string
  statusText: string
}

export const siteConfig: SiteConfig = {
  language: "en",
  siteTitle: "Alex Chen — Graphic Designer",
  siteDescription: "Independent graphic designer specializing in brand identity, editorial design, and visual systems.",
}

export const navigationConfig: NavigationConfig = {
  brandName: "CHEN",
  links: [
    { label: "Work", href: "#facilities" },
    { label: "Studio", href: "#observation" },
    { label: "Archive", href: "#archives" },
  ],
}

export const heroConfig: HeroConfig = {
  eyebrow: "Independent Graphic Designer",
  titleLines: [
    "ALEX",
    "CHEN",
  ],
  leadText: "Crafting visual systems that bridge clarity and expression. Based in Brooklyn, working globally.",
  supportingNotes: [
    "Brand identity, editorial design, and digital experiences for cultural institutions and emerging brands.",
    "Every project begins with listening and ends with a system that outlives the brief.",
    "Currently accepting projects for Q3 2026.",
  ],
}

export const manifestoConfig: ManifestoConfig = {
  videoPath: "/videos/manifesto.mp4",
  text: "I believe design is a form of translation. The designer's job is not to decorate but to clarify, to take the complex and render it legible without stripping it of meaning. My practice sits at the intersection of rigorous grid systems and intuitive composition. I work with clients who value restraint as much as impact. Each project begins with research, continues through iteration, and resolves in a visual language that feels both inevitable and surprising. The best work does not announce itself. It simply belongs.",
}

export const facilitiesConfig: FacilitiesConfig = {
  sectionLabel: "Selected Work",
  detailBackText: "Back to Index",
  detailNotFoundText: "Project not found.",
  detailReturnText: "Return to all work",
  items: [
    {
      slug: "meridian-brand",
      name: "Meridian",
      code: "2025",
      address: "Meridian Audio",
      status: "Brand Identity System",
      email: "Identity / Print / Digital",
      phone: "Brooklyn, NY",
      ctaText: "View Case Study",
      ctaHref: "#",
      image: "/images/project-brand.jpg",
      utcOffset: -5,
      article: {
        title: "A sonic identity rendered in silence.",
        paragraphs: [
          "Meridian approached the studio with a challenge: how do you visualize sound without falling into the clichés of waveform graphics and speaker iconography? The answer lay in the physical properties of their products, precision-engineered components that transform electrical signal into acoustic pressure.",
          "The identity system draws from the geometry of diaphragm suspension, the mathematical curves that allow a driver to move with perfect linearity. A custom logomark was constructed from concentric arcs that reference the radial pleats of a Meridian woofer. The mark lives in a perpetually variable state, expanding and contracting across applications like the movement of a speaker cone.",
          "Typography pairs a modified grotesque for headlines with a monospaced secondary face for technical specifications. The color system is deliberately restrained, warm grays and a single accent tone derived from the anodized aluminum of Meridian's reference amplifiers. The result is an identity that feels engineered rather than decorated, appropriate for a company that measures success in distortion curves rather than impressions.",
        ],
      },
    },
    {
      slug: "form-function-editorial",
      name: "Form & Function",
      code: "2024",
      address: "AIGA Eye on Design",
      status: "Editorial Design",
      email: "Publication / Layout / Art Direction",
      phone: "New York, NY",
      ctaText: "View Case Study",
      ctaHref: "#",
      image: "/images/project-editorial.jpg",
      utcOffset: -5,
      article: {
        title: "Rebuilding a design publication from the page up.",
        paragraphs: [
          "When Eye on Design relaunched its print edition, the editorial team needed a visual system that could accommodate longform criticism, image-driven features, and experimental portfolios without feeling like three different magazines stitched together.",
          "The grid system is built on a 12-column foundation that fractures into asymmetrical zones depending on content type. Essays run in a narrow measure with generous margins, creating a contemplative reading pace. Portfolio features break the grid entirely, with images bleeding to the trim and captions floating in the negative space. The connective tissue is a consistent typographic hierarchy and a restrained palette of black, warm gray, and a single process yellow accent.",
          "Over twelve issues, the system has proven remarkably resilient. New sections have been added, formats have shifted between perfect-bound and saddle-stitched, and the visual language has held together. The best test of a publication design is not the first issue but the twelfth. This one still feels coherent.",
        ],
      },
    },
    {
      slug: "phase-digital",
      name: "Phase",
      code: "2025",
      address: "Phase Collectif",
      status: "Digital Experience",
      email: "Web Design / Interaction / CMS",
      phone: "Montreal, QC",
      ctaText: "View Case Study",
      ctaHref: "#",
      image: "/images/project-digital.jpg",
      utcOffset: -5,
      article: {
        title: "A gallery website that behaves like a space, not a page.",
        paragraphs: [
          "Phase Collectif is an artist-run gallery in Montreal's Mile End. Their previous website treated exhibitions as blog posts in reverse chronological order. We proposed something different: a spatial interface where each show occupies a room, and visitors navigate by moving through corridors rather than clicking pagination.",
          "The technical architecture mirrors the physical gallery. Each exhibition gets a room component with walls for artwork, a floor for didactic text, and a ceiling for documentation. Navigation uses scroll-linked 3D transforms, creating a sense of physical progression. On mobile, the metaphor collapses into a vertical stack that still preserves the sequential logic of a walkthrough.",
          "The design system is intentionally austere. Backgrounds are warm off-white, typography is a single weight of a neo-grotesque, and interface chrome is reduced to thin rules and subtle hover states. The artwork is allowed to be the only color in the room. Since launch, average session duration has increased by 340 percent.",
        ],
      },
    },
    {
      slug: "gravity-type",
      name: "Gravity Sans",
      code: "2024",
      address: "Self-Initiated",
      status: "Type Design",
      email: "Font Design / Specimen / Release",
      phone: "Brooklyn, NY",
      ctaText: "View Case Study",
      ctaHref: "#",
      image: "/images/project-type.jpg",
      utcOffset: -5,
      article: {
        title: "A typeface drawn from the physics of falling.",
        paragraphs: [
          "Gravity Sans began as a question: what would a typeface look like if its letterforms were generated by the same equations that describe free fall? The project started with a simple physics simulation, particles dropping under gravity and colliding with invisible barriers that traced the skeletons of letters.",
          "The resulting forms are recognizably grotesque but subtly distorted by their origin story. Stems are not perfectly vertical but carry a slight acceleration curve. Terminals do not end in clean cuts but in shapes that suggest the moment of impact. The family includes seven weights, each representing a different gravitational constant from lunar to Jovian.",
          "The specimen was printed as a 32-page booklet on uncoated stock, with each weight shown at scale in a different environment, from the airy display settings of the lunar weight to the dense texture of the Jovian. The typeface is now licensed by a dozen publications and is in use by two museum identity systems.",
        ],
      },
    },
  ],
}

export const observationConfig: ObservationConfig = {
  sectionLabel: "Studio Feed",
  videoPath: "/videos/observation.mp4",
  statusText: "Live Process",
  latLabel: "LAT",
  lonLabel: "LON",
  initialLat: 40.678,
  initialLon: -73.944,
}

export const archivesConfig: ArchivesConfig = {
  sectionLabel: "Archive",
  vaultTitle: "Enter Vault",
  closeText: "Close Vault",
  items: [
    { src: "/images/archive-1.jpg", label: "Shape Study No. 04" },
    { src: "/images/archive-2.jpg", label: "Screen Print Session" },
    { src: "/images/archive-3.jpg", label: "Reference Library" },
    { src: "/images/archive-4.jpg", label: "Logo Exploration" },
  ],
}

export const footerConfig: FooterConfig = {
  copyrightText: "© 2026 Alex Chen",
  statusText: "Available for projects",
}
