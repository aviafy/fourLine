import type { ProjectText, SiteText } from "../types";

export const site: SiteText = {
  from: (price) => `from ${price} ₾`,
  onRequest: "On request",
  updated: "Updated",
  common: {
    home: "Home", breadcrumbs: "Breadcrumbs", services: "Services", projects: "Projects", about: "About us", contact: "Contact",
    contactUs: "Contact us", allServices: "All services", otherServices: "Other services", relatedProjects: "Related projects", faqLabel: "Questions", faq: "Frequently asked questions",
    work: "Installation work", scope: "Scope of work", ourWork: "Our work", audience: "Who it is for", priceLink: "Contact us for a price", viewPortfolio: "View portfolio",
    location: "Location", buildingType: "Building type", overview: "Project overview", systems: "Installed systems", gallery: "Photo gallery", fullSize: "view full size",
    founderProjects: "Founders' experience", founderProjectsText: "Work done by the founders before VoltNet was formed.", companyProjects: "VoltNet projects", companyProjectsText: "Work done under the company's name.",
  },
  banner: { label: "Plan with us", heading: "Let's talk about your project", text: "Tell us the type of property, the scope of work and your approximate dates." },
  footer: { text: "Electrical and engineering systems for construction.", city: "Tbilisi, Georgia" },
  partners: { label: "Partners", heading: "Who we work with", text: "Companies we cooperate with and whose customers we serve with installation.", descriptions: { "EV Store": "EVSTORE offers a wide choice of electric car chargers, adapters, cables and accessories, with professional advice." } },
  founders: {
    label: "Founders", heading: "The experience behind VoltNet", text: "VoltNet is a newly founded company. It is built on the founders' many years of hands-on experience.", more: "About the founders",
    people: { "founder-one": {
      name: "Sese Kharchilava", position: "Co-founder and director of VoltNet", portraitAlt: "Portrait of Sese Kharchilava", short: "Specialist in energy and electrical engineering.",
      full: [
        "Sese Kharchilava is a specialist in energy and electrical engineering. The career began at JSC Telasi and continued in private companies.",
        "The experience covers electric power, electrical installation, low-voltage and security systems and other engineering fields, at industrial, hotel, educational, commercial and private sites.",
        "It includes reading engineering drawings, making technical decisions, organising projects and leading work teams, with particular attention to quality of work, technical standards and safety rules.",
        "At VoltNet, Sese is responsible for managing the company, developing its engineering side and delivering projects to a high standard.",
      ] } },
  },
  home: {
    title: "Electrician and electrical installation company in Tbilisi | VoltNet",
    description: "Electrical and low-voltage installation in Tbilisi: wiring, EV chargers, network cabling, fire alarms and CCTV for homes, offices and construction projects.",
    headline: ["Electrical and", "low-voltage systems"], lead: "Electric car chargers, solar panels, backup power, UPS, generators, wiring for newly built apartments and lighting in Tbilisi and Mtskheta.",
    hero: { src: "/images/projects/batumi-school-21/ceiling-installation.webp", alt: "Ceiling lighting and a ventilation duct during installation at Batumi Public School No. 21", caption: "Batumi School No. 21, the founders' earlier project" },
    services: {
      cards: [
        { slug: "ev-charger-installation", title: "EV chargers", text: "At home, in apartment buildings and for business. All brands, Type 2 and GB/T. From 250 ₾." },
        { slug: "solar-panels", title: "Solar panels", text: "Roof mounting, inverter, battery and connection." },
        { slug: "backup-power", title: "Backup power", text: "[Generator with an automatic transfer switch (ATS)](/services/generator-installation), UPS and inverter." },
        { slug: "cctv-installation", title: "CCTV and security", text: "Cameras you can view on your phone, intercom and access control." },
        { slug: "apartment-wiring", title: "Full white-frame wiring", text: "Wiring, distribution board and low-voltage systems together. From 1200 ₾." },
        { slug: "fire-safety", title: "Fire alarm and networks", text: "For buildings and businesses." },
      ],
      smallJobs: "Electrician: diagnostics and quick repairs: power cuts, breakers, sockets, chandeliers. From 100 ₾, every day 9:00–24:00.",
    },
    intro: { heading: "Electrical systems for modern buildings", text: "We work with homeowners, developers and general contractors in Tbilisi. We take on large projects across Georgia.", link: "Meet VoltNet" },
    portfolio: { label: "Portfolio", heading: "Selected projects" },
    why: { label: "Working together", heading: "Why VoltNet",
      image: { src: "/images/work/apartment-ceiling-wiring.webp", alt: "Cables in corrugated conduit and junction boxes on the ceiling of a new apartment, work by VoltNet", position: "center 35%" },
      reasons: [
        { title: "One installation package", text: "We plan electrical and low-voltage work on one schedule." },
        { title: "Your materials or ours", text: "We can work with your materials or take care of the supply." },
        { title: "A team sized to the site", text: "We add people as the stages and the project require." },
      ] },
    process: { label: "Process", heading: "From the first conversation to handover", steps: [
      { title: "Getting to know the project", text: "We study the drawings, the site conditions and the construction schedule." },
      { title: "Commercial offer", text: "We agree the scope of work, the supply of materials and the stages." },
      { title: "Installation", text: "We do the work in coordination with the site team." },
      { title: "Checks and handover", text: "We check the agreed systems and hand over the relevant documents." },
    ] },
  },
  aboutPage: {
    title: "About us", description: "Meet the founders of VoltNet and their experience in electrical systems for residential and commercial buildings in Georgia.",
    label: "Company", heading: "About VoltNet", introduction: "An installation team for electrical and low-voltage systems, working with homeowners, developers and general contractors.",
    how: { label: "How we work", heading: "Agreed scope and schedule", paragraphs: [
      "The founders' experience covers residential and commercial sites. We study the drawings and the site conditions, then match the stages of work to the construction schedule.",
      "We can deliver the complete electrical and low-voltage installation package. We expand the team as the project requires, and work either with your materials or with materials we supply.",
    ] },
  },
  servicesPage: {
    title: "Electrical and engineering services in Tbilisi", description: "VoltNet services in Tbilisi: electrical installation, distribution boards, EV chargers, apartment wiring, fire alarms, CCTV and structured cabling.",
    label: "Services", heading: "Electrical and engineering systems", introduction: "Single installation jobs and complete packages for residential and commercial properties.",
    sections: [
      { heading: "Which service do you need?", paragraphs: [
        "Bought a white-frame or black-frame apartment and starting the renovation? Begin with [new apartment wiring](/services/apartment-wiring), where you will find the list of work and indicative prices.",
        "Do you drive an electric car? We install [chargers](/services/ev-charger-installation) in private houses, building parking and businesses. If a socket, breaker or light has failed, [call an electrician](/services/electrician-call-out).",
        "Frequent power cuts? For large loads and long cuts we connect a [generator](/services/generator-installation); for the boiler, internet and computers we install a [UPS or inverter](/services/backup-power). We also install [solar panels](/services/solar-panels).",
        "An office, shop or building under construction often needs electrical installation, a [fire alarm](/services/fire-safety), [cameras](/services/cctv-installation) and a [network](/services/network-infrastructure) at the same time. On such sites we do everything as [one package](/services/complete-building-systems).",
      ] },
      { heading: "Why one team is convenient", paragraphs: [
        "Power and low-voltage cables run through the same walls and ceilings. When one team does both, the routes are coordinated from the start and finished walls do not have to be cut again.",
        "For a price, send us the address, the area and the work you need, with a drawing or photos if you have them. We agree the scope, the materials and the stages before starting.",
      ] },
      { heading: "Where we work", paragraphs: ["We work in every district of Tbilisi and in Mtskheta. Our team is based in Dighomi. We take on large projects in other cities of Georgia too."] },
    ],
  },
  projectsPage: {
    title: "Projects and experience", description: "Completed electrical installation work, installed engineering systems and photos from the sites.",
    label: "Portfolio", heading: "Projects and experience", introduction: "Completed electrical installation work and engineering systems.",
    sections: [
      { heading: "The work in these projects", paragraphs: ["Two of the projects are public schools and two are electric car chargers in Tbilisi. The new building of Batumi School No. 21 received its complete electrical installation, ventilation control panels and an automatic transfer switch (ATS) for the generator. Tbilisi School No. 218 received metal cable trays, a fire detector circuit, CCTV and an internet network. In Vashlijvari we replaced an old car charger with a [new three-phase one](/services/ev-charger-installation). In another job in Tbilisi we installed a charger [in a lockable wall box](/projects/ev-charger-tbilisi)."] },
      { heading: "Experience we bring to your site", paragraphs: [
        "In a school many systems work in one building at the same time, so the cable routes, boards and order of installation have to be planned in advance. We take the same approach in apartments, offices and commercial spaces.",
        "If you need similar work, see [complete building systems](/services/complete-building-systems), [fire alarms](/services/fire-safety) and [generator connection](/services/generator-installation), or [contact us](/contact) and tell us about your site.",
      ] },
    ],
  },
  contactPage: {
    title: "Contact", description: "Call or message VoltNet about electrical, low-voltage and EV charger installation in Tbilisi and Mtskheta.",
    label: "Contact", heading: "Contact us", introduction: "Call or message us to discuss your project, the scope of work and the dates.",
    details: "Contact details", place: "Tbilisi, Georgia", area: "Tbilisi and Mtskheta, large projects across Georgia",
  },
};

const batumi = "/images/projects/batumi-school-21";
const tbilisi = "/images/projects/tbilisi-school-218";
const vashlijvari = "/images/projects/ev-charger-vashlijvari";
const tbilisiCharger = "/images/projects/ev-charger-tbilisi";

export const projects: Record<string, ProjectText> = {
  "batumi-school-21": {
    name: "Batumi Public School No. 21", location: "Batumi, 61 Demetre Tavdadebuli Street", buildingType: "Educational institution",
    overview: "The new building of Batumi Public School No. 21 received its complete electrical installation, together with communication and safety systems. After completion the site was accepted by the 112 service.",
    scope: ["Complete electrical installation of the building and assembly of ventilation control panels.", "Air pressurisation fans for the lift shaft and stairwell.", "Cabling and setup of the fire detection, internet and CCTV networks.", "Assembly and testing of the generator's automatic transfer switch (ATS) panel."],
    systems: ["Power supply and lighting", "Ventilation control and air pressurisation", "Fire detection and alarm", "Internet network and CCTV cameras", "Automatic transfer to backup power (ATS)"],
    cover: { src: `${batumi}/cover.webp`, alt: "Facade of Batumi Public School No. 21 from the street", position: "center 43%" },
    gallery: [
      { src: `${batumi}/interior-lighting.webp`, alt: "Finished interior with the ceiling lights on" },
      { src: `${batumi}/ceiling-installation.webp`, alt: "Ceiling lighting and a ventilation duct during installation" },
      { src: `${batumi}/distribution-panel.webp`, alt: "Distribution board with two rows of circuit breakers" },
      { src: `${batumi}/control-panel.webp`, alt: "Devices and wiring inside a control panel" },
      { src: `${batumi}/transfer-switch.webp`, alt: "Automatic transfer switch (ATS) panel for the generator" },
      { src: `${batumi}/generator-controls.webp`, alt: "Devices inside the generator control panel" },
      { src: `${batumi}/generator.webp`, alt: "Backup generator and its control screen" },
    ],
  },
  "tbilisi-school-218": {
    name: "Tbilisi Public School No. 218", location: "Tbilisi", buildingType: "Educational institution",
    overview: "Tbilisi Public School No. 218 received metal cable trays and a complete fire detector circuit, from running the cables to connecting the detectors. The project also included a CCTV system and the school's complete internet network.",
    scope: ["Installation of metal cable trays.", "Cabling for the fire detectors and connection of the complete circuit.", "CCTV system.", "Complete internet network."],
    systems: ["Fire detection", "CCTV", "Internet network"],
    cover: { src: `${tbilisi}/cover.webp`, alt: "Interior of Tbilisi Public School No. 218 with a blue wall and ceiling lights" },
    gallery: [
      { src: `${tbilisi}/metal-cable-trays.webp`, alt: "Cable bundles fixed to a concrete ceiling" },
      { src: `${tbilisi}/ceiling-cable-route.webp`, alt: "Cable route along a concrete ceiling above a window", position: "center 32%" },
      { src: `${tbilisi}/equipment-cabinet.webp`, alt: "Open cabinet with installed equipment and cables" },
      { src: `${tbilisi}/breaker-connections.webp`, alt: "Close view of cables connected to a circuit breaker" },
    ],
  },
  "ev-charger-tbilisi": {
    name: "EV charger in a wall box, Tbilisi", location: "Tbilisi",
    overview: "EV charger installation in Tbilisi, December 2026. EVDANCE charger at 32A in a lockable weatherproof wall box with its own breaker and an industrial socket.",
    scope: ["Installing an EVDANCE charger on the wall in a lockable box.", "Fitting its own breaker and an industrial socket.", "Switching on the charger at 32A."],
    systems: ["EVDANCE electric car charger, 32A"],
    cover: { src: `${tbilisiCharger}/box-wall.webp`, alt: "EVDANCE electric car charger in an open wall-mounted box, Tbilisi", position: "center 48%" },
    gallery: [
      { src: `${tbilisiCharger}/box-wall.webp`, alt: "EVDANCE electric car charger in an open wall-mounted box, Tbilisi", position: "center 48%" },
      { src: `${tbilisiCharger}/box-open.webp`, alt: "EVDANCE charger in the open box: 32A on the display, with a breaker and a blue industrial socket beside it", position: "center 40%" },
      { src: `${tbilisiCharger}/box-blue.webp`, alt: "EVDANCE charger switched on with a blue light, with the breaker and industrial socket in the box", position: "center 38%" },
    ],
  },
  "ev-charger-vashlijvari": {
    name: "EV charger in Vashlijvari", location: "Tbilisi, Vashlijvari",
    overview: "In Vashlijvari an old electric car charger charged the car poorly and overheated, so we replaced it with a better-quality three-phase EVDANCE charger. The metal cabinet was already on site, and we fitted the new charger inside it. The display shows 32 amps and the voltage of all three phases.",
    scope: ["Replacing the existing charger with a new one.", "Fitting the new charger in the existing metal cabinet.", "Switching on the new charger."],
    systems: ["EVDANCE electric car charger, 32 A, three-phase"],
    cover: { src: `${vashlijvari}/cover.webp`, alt: "EVDANCE electric car charger in an open metal cabinet by a green fence, Vashlijvari", position: "center bottom" },
    gallery: [{ src: `${vashlijvari}/charger.webp`, alt: "Close view of the EVDANCE charger: the display shows 32 amps and three-phase voltage", position: "center 22%" }],
  },
};
