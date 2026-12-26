import { callOutContacts, primaryPhone } from "@/data/company";
import type { ServiceText } from "../types";

const areaText = "We work in every district of Tbilisi: Vake, Saburtalo, Mtatsminda, Krtsanisi, Isani, Samgori, Didube, Chughureti, Nadzaladevi, Gldani, Tskneti and Okrokana, and also in and around Mtskheta: Zahesi, Tserovani, Saguramo and Natakhtari. Our team is based in Dighomi, so we get to Dighomi Massive, Dighomi 1–9, New Dighomi and Dighomi Chala the fastest.";
const founderWork = "The founders' earlier work, done before VoltNet was formed";

const contacts = callOutContacts("Hello! I need an electrician.");

export const services: Record<string, ServiceText> = {
  "electrical-installation": {
    title: "Electrical installation in Tbilisi",
    description: `Electrical installation and wiring in Tbilisi for apartments, houses, offices and new buildings: cable routes, power and lighting circuits, earthing. Call ${primaryPhone.label}.`,
    shortTitle: "Electrical installation",
    summary: "Power and lighting circuits in residential and commercial buildings.",
    introduction: "We carry out electrical installation in residential and commercial buildings for homeowners, developers and general contractors in Tbilisi. We work to the agreed design.",
    scope: ["Cable routes and trays", "Power and lighting cabling", "Installing electrical equipment, sockets, switches and lights", "Earthing and checking the finished installation"],
    image: { src: "/images/work/apartment-ceiling-wiring.webp", alt: "Cables in corrugated conduit and junction boxes on the ceiling of a new apartment, work by VoltNet", position: "center 35%" },
    aside: { title: "Schedule and materials", text: "We fit the installation stages to the construction schedule and agree them with the other trades. Before work starts we agree whether you supply the materials or VoltNet does." },
    audience: ["New residential and commercial buildings", "Full rewiring of apartments and houses during renovation", "Offices, shops and restaurants", "Replacing old wiring"],
    sections: [
      { heading: "What electrical installation includes", paragraphs: [
        "Wiring a house, apartment or office starts with planning the cable routes: where the power and lighting circuits run and where the sockets, switches and lights go. Then we install the conduits, pull the cables, fit the equipment and connect everything to the distribution board.",
        "At the end we check the installation and the earthing, and tell you which circuit is connected to which breaker." ] },
      { heading: "How we work", paragraphs: [
        "On new construction we follow the agreed design and match our stages to the construction schedule, so our work does not hold up other teams. In an apartment or house we first visit the site, agree where the points go and then start.",
        "You can buy the materials yourself or VoltNet can supply them. We agree this before the work begins." ] },
      { heading: "What the price depends on", paragraphs: ["The price depends on the floor area, the number of electrical points, the wall material (concrete, brick, plasterboard), who supplies the materials and the deadline. For an exact price, call us or send us a drawing."] },
    ],
    faq: [
      { question: "Do you work in private apartments and houses?", answer: "Yes. We wire new buildings as well as apartments and houses, including replacing old wiring during renovation." },
      { question: "Do you take small jobs?", answer: "Yes. To replace a socket, breaker or light, see [electrician call-out](/services/electrician-call-out)." },
      { question: "What do you need to calculate a price?", answer: "The address, the floor area, a drawing or the approximate number of electrical points, and the date you have in mind. If needed, we visit the site." },
      { question: "Do you buy the materials?", answer: "Either way works: you supply the materials or VoltNet does. We agree this before the work begins." },
      { question: "Which cities do you work in?", answer: "Mostly Tbilisi. For large projects we also work in other cities in Georgia, for example Batumi." },
      { question: "Do you build distribution boards too?", answer: "Yes. Assembling and installing [distribution boards](/services/distribution-panels) is a separate service that we often do together with the wiring." },
    ],
  },
  "electrician-call-out": {
    title: "Electrician call-out in Tbilisi",
    description: `Electrician call-out in Tbilisi and Mtskheta from 100 ₾: sockets, switches, breakers, chandeliers, fuse boxes and power cuts. Every day 9:00–24:00. Call ${primaryPhone.label}.`,
    shortTitle: "Electrician call-out",
    summary: "An electrician for your apartment, house or office: sockets, breakers, chandelier replacement and power cuts. From 100 ₾, every day 9:00–24:00.",
    introduction: "We replace sockets and breakers, install lights and find out why the power keeps tripping.",
    scope: ["Replacing and adding sockets and switches", "Replacing breakers and residual current protection", "Replacing and hanging chandeliers, fitting lights", "Connecting household appliances", "Finding and repairing the cause of a power trip"],
    image: { src: "/images/work/apartment-panel.webp", alt: "Apartment distribution board with Schneider breakers and labelled circuits, work by VoltNet", position: "center 70%" },
    aside: { title: "What to send us before the visit", text: "Briefly describe the problem, send a photo of the board or the damaged spot on WhatsApp, and tell us the address. Then we know in advance which tools and materials to bring." },
    audience: ["Apartments and private houses", "Rental apartments", "Offices and shops", "Cafes and restaurants"],
    sections: [
      { id: "pricing", heading: "Call-out price", paragraphs: [
        `An electrician call-out in Tbilisi costs from 100 ₾. We work every day from 9:00 to 24:00. Call or message us: ${contacts}.`,
        "The final price depends on the type of work, the number of points and the address. For simple jobs we give an estimate from a photo, and for hidden faults after checking on site. We start once you have agreed the price.",
        "If you need a whole apartment wired, see the price table on the [apartment wiring](/services/apartment-wiring) page." ] },
      { heading: "Jobs we come out for", paragraphs: [
        "We replace and add sockets and switches, fit lights, replace breakers and residual current devices, put distribution boards in order and connect appliances: water heaters, electric hobs, washing machines, air conditioners.",
        "If the power trips often, a socket gets hot or a light flickers, we find the cause and tell you what needs to be done." ] },
      { heading: "Chandelier replacement and installation", paragraphs: [
        `Replacing a chandelier in Tbilisi costs from 100 ₾. An electrician comes every day from 9:00 to 24:00. Call or message us: ${contacts}.`,
        "We take down the old chandelier, check the wires and the fixing, then hang and connect the new one. We also fit ceiling, wall and spot lights, including LED.",
        "Before the visit, send us a photo of the chandelier and the ceiling, and tell us the ceiling height and the weight of the chandelier. If you have a stretch or plasterboard ceiling, tell us in advance. A heavy chandelier may need an extra fixing." ] },
      { heading: "What to do before the electrician arrives", paragraphs: [
        "If you smell burning, a socket sparks or a wall gives electric shocks, switch off the main breaker and do not touch the damaged spot. In case of fire or smoke, call 112.",
        "If a breaker trips, unplug the appliances on that circuit and try switching it on once. If it trips again, leave it off and call us. If the whole entrance has no power, the cause is probably in the grid and you should call the distribution company." ] },
      { heading: "Where and when we come", paragraphs: ["Call-outs run every day from 9:00 to 24:00, weekends included.", areaText] },
    ],
    faq: [
      { question: "Will you come to replace just one socket?", answer: "Yes. We come out for small jobs too, and the minimum price is 100 ₾. If you have several small jobs, it is better to do them in one visit." },
      { question: "How much does an electrician call-out cost?", answer: "At least 100 ₾. For bigger jobs we give the price from a photo or after checking on site, and we start only once you have agreed it." },
      { question: "How much does it cost to replace or hang a chandelier?", answer: "The minimum price is 100 ₾. The final price depends on the weight of the chandelier and the type and height of the ceiling. Send us a photo and we will give you an estimate." },
      { question: "What hours do you work?", answer: "Every day from 9:00 to 24:00, weekends included." },
      { question: "Why does my breaker keep tripping?", answer: "The most common causes are an overloaded circuit, a faulty appliance, a short circuit or a worn-out breaker. Fitting a bigger breaker is not a solution: the cable can overheat." },
      { question: "My socket gets hot. Is it dangerous?", answer: "Yes. It is often a sign of a loose contact or overload. Unplug the appliance, stop using that socket and call an electrician." },
      { question: "Who buys the materials?", answer: "Either way works: you buy them or we bring them. We agree this before the visit." },
      { question: "Which districts do you cover?", answer: "Every district of Tbilisi, and Mtskheta. Our team is based in Dighomi, so we reach Dighomi and nearby districts the fastest." },
    ],
  },
  "distribution-panels": {
    title: "Distribution board assembly and installation in Tbilisi",
    description: "Assembly, installation, connection and labelling of main and floor distribution boards in Tbilisi, for apartments, offices and whole buildings.",
    shortTitle: "Distribution boards",
    summary: "Assembly, installation and connection of main and floor distribution boards.",
    introduction: "We assemble and install electrical distribution boards to the site's diagram and the agreed specification. When placing a board we consider where the cables enter and the access needed for later maintenance.",
    scope: ["Choosing components and the enclosure to the specification", "Assembling the board and its internal wiring", "Installation, connection and labelling of circuits", "Checking the connections and operation"],
    image: { src: "/images/work/apartment-panel.webp", alt: "Apartment distribution board with Schneider breakers and labelled circuits, work by VoltNet", position: "center 70%" },
    audience: ["Main and floor boards in new buildings", "Boards for apartments and houses", "Offices and commercial spaces", "Replacing or extending an old board"],
    sections: [
      { heading: "What a distribution board does", paragraphs: ["A distribution board splits the supply into circuits and protects each one with circuit breakers and residual current devices. A properly assembled and labelled board makes maintenance easier and lets you switch off the right circuit when you need to."] },
      { heading: "How we build a board", paragraphs: [
        "We choose the components and the enclosure to match the diagram and the load. We wire the board, install it on site, connect the circuits and label each one. Finally we check the connections and operation.",
        "When placing the board we consider where the cables come in and how an electrician will reach it in the future." ] },
      { heading: "What the price depends on", paragraphs: ["The price depends on the number of circuits, the type of protection devices, the size of the enclosure and whether we are building a new board or replacing an old one."] },
    ],
    faq: [
      { question: "Can you replace an old distribution board?", answer: "Yes. We assess the existing circuits, build a new board, then reconnect and label the circuits." },
      { question: "What do you need to calculate a price?", answer: "The board diagram or a list of circuits, the type of property and the address. If you have no diagram, we visit the site." },
      { question: "Do you build boards for developers?", answer: "Yes. We build main and floor boards for residential and commercial buildings to the agreed specification." },
      { question: "Do you label the board?", answer: "Yes. We label every circuit, so it is clear which breaker serves which line." },
    ],
  },
  "fire-safety": {
    title: "Fire alarm installation in Tbilisi",
    description: "Fire alarm installation in Tbilisi: smoke detectors, manual call points, sounders and the control panel. Offices, buildings, schools.",
    shortTitle: "Fire alarms",
    summary: "Installation of fire detection and alarm systems.",
    introduction: "We install fire alarm networks to the site's design. We agree cable routes and device positions with the other engineering teams, including in common areas and ceiling zones.",
    scope: ["Fire alarm cabling", "Installing detectors, manual call points and sounders", "Connection to the control panel", "Functional check of the system within the agreed scope"],
    image: { src: "/images/projects/tbilisi-school-218/metal-cable-trays.webp", alt: "Cable bundles fixed to a concrete ceiling at Tbilisi Public School No. 218", caption: founderWork },
    audience: ["Offices and business centres", "Shops, restaurants and hotels", "Common areas of residential buildings", "Schools, warehouses and factories"],
    sections: [
      { heading: "What a fire alarm system consists of", paragraphs: ["The system includes a control panel, smoke and heat detectors, manual call points, sounders and light signs. Every device is connected to the panel with special fire-rated cable."] },
      { heading: "How we install it", paragraphs: [
        "We work to the site's fire safety design. We run the cables, install the detectors, call points and sounders, connect them to the control panel and check that the system works.",
        "In ceiling zones and common areas we agree the routes and device positions with the other engineering teams." ] },
      { heading: "What the price depends on", paragraphs: ["The price depends on the floor area, the number of rooms and floors, the number and type of detectors, the panel model and the type of ceiling."] },
    ],
    faq: [
      { question: "Do you need a fire safety design to start?", answer: "It is preferable. If you already have a design, we work to it. If not, contact us and we will discuss how to begin." },
      { question: "Do you install alarms in single apartments?", answer: "Our main work is offices, commercial sites and whole buildings, but call us and we will consider smaller sites too." },
      { question: "What do you need to calculate a price?", answer: "The type of property, the floor area, the number of floors, a drawing or fire safety design, and the address." },
      { question: "Do you check the system after installation?", answer: "Yes. After installation we check that the detectors, call points and sounders work correctly with the panel." },
    ],
  },
  "low-voltage": {
    title: "Access control installation in Tbilisi",
    description: "Low-voltage systems in Tbilisi: access control, card entry, intercoms and low-voltage cabling for buildings.",
    shortTitle: "Low-voltage systems",
    summary: "Access control, intercoms and low-voltage infrastructure.",
    introduction: "We install low-voltage networks in residential and commercial buildings. We fit and connect the equipment to match the project's technical requirements and the layout of the other systems.",
    scope: ["Low-voltage cabling", "CCTV installation", "Access control and intercoms", "Labelling and checking the technical nodes"],
    image: { src: "/images/projects/tbilisi-school-218/ceiling-cable-route.webp", alt: "Cable route along a concrete ceiling above a window at Tbilisi Public School No. 218", position: "center 32%", caption: founderWork },
    audience: ["Entrances of residential buildings", "Offices and business centres", "Schools and factories", "Low-voltage networks in new buildings"],
    sections: [
      { heading: "What low-voltage systems are", paragraphs: ["These are the building systems that run on low voltage: cameras, access control, intercoms, computer networks and fire alarms. This page covers access control. [Intercoms](/services/intercom-installation), [cameras](/services/cctv-installation), [networks](/services/network-infrastructure) and [fire alarms](/services/fire-safety) have their own pages."] },
      { heading: "What we install", paragraphs: ["We set up entry by card, code or phone, electric locks, intercoms and video intercoms. We run the low-voltage cables, install the equipment, label the technical nodes and check that everything works."] },
      { heading: "What the price depends on", paragraphs: ["The price depends on the number of entrances and doors, the type of equipment, the cable length and whether the system goes into a new or an existing building."] },
    ],
    faq: [
      { question: "Do you install intercoms in apartment buildings?", answer: "Yes. We install intercoms and video intercoms in entrances and apartments. See [intercom installation](/services/intercom-installation)." },
      { question: "Can entry work by card or phone?", answer: "Yes. We set up access control opened by card, code or phone, depending on what the site needs." },
      { question: "Can you install cameras and access control together?", answer: "Yes. We often do cameras, access control and the network in one project, which saves time and cable." },
    ],
  },
  "intercom-installation": {
    title: "Intercom installation in Tbilisi",
    description: `Intercom and video intercom installation in Tbilisi and Mtskheta for apartments, building entrances and private houses: cabling, door panel, screen and electric lock. Call ${primaryPhone.label}.`,
    shortTitle: "Intercom installation",
    summary: "Intercoms and video intercoms for apartments, building entrances and private houses.",
    introduction: "We install intercoms and video intercoms: we run the cable, fit the devices, connect the electric lock and check that everything works.",
    scope: ["Running the intercom cable", "Fitting the door panel at the entrance", "Installing the handset or screen in the apartment", "Connecting the electric lock and checking the system"],
    aside: { title: "What we need to work out the price", text: "Send us the address and the number of apartments or entrances. Add photos of the door, the existing intercom and the place where the screen should go." },
    audience: ["Apartments", "Entrances of residential buildings", "Private houses", "Offices"],
    sections: [
      { heading: "What intercom installation includes", paragraphs: [
        "We fit the door panel at the entrance and a handset or video intercom screen inside. We run the cable, connect the electric lock and check the call, sound, picture and door release.",
        "If the door should also open by card, code or phone, we set up [access control](/services/low-voltage) together with the intercom." ] },
      { heading: "Planning the intercom during renovation", paragraphs: ["If you are [wiring a new apartment](/services/apartment-wiring), plan the intercom line before the walls are closed. The cable stays hidden and finished walls do not have to be cut."] },
      { heading: "What the price depends on", paragraphs: ["The price depends on the type of intercom, the number of apartments and entrances, the cable length and whether the line is already in place or has to be run.", `Call or message us: ${callOutContacts("Hello! I need an intercom installed.")}.`] },
      { heading: "Where we work", paragraphs: [areaText] },
    ],
    faq: [
      { question: "Do you install an intercom in just one apartment?", answer: "Yes. If the building already has a shared system, we first check which handset or screen works with it." },
      { question: "Do you install intercoms for a whole entrance?", answer: "Yes. We fit the door panel, run the lines to the apartments and connect the electric door lock." },
      { question: "How is a video intercom different from a regular one?", answer: "With a regular intercom you only talk to the visitor. With a video intercom you also see them on the screen." },
      { question: "Can you install an intercom and cameras together?", answer: "Yes. We often do the intercom, [cameras](/services/cctv-installation) and the network in one project." },
    ],
  },
  "cctv-installation": {
    title: "CCTV camera installation in Tbilisi",
    description: "Security camera installation in Tbilisi for homes, offices, shops and buildings: camera selection, cabling, recorder and viewing on your phone. 4 cameras from 350 ₾.",
    shortTitle: "CCTV cameras",
    summary: "Choosing and installing security cameras, with viewing on your phone.",
    introduction: "We plan camera positions, run cables and set up recording and viewing on your phone.",
    scope: ["Planning camera positions on site", "Installing IP cameras and a recorder (NVR)", "Network cabling and PoE power", "Setting up recording and remote viewing"],
    image: { src: "/images/projects/tbilisi-school-218/equipment-cabinet.webp", alt: "Open cabinet with installed equipment and cables at Tbilisi Public School No. 218", caption: founderWork },
    priceTable: {
      heading: "Camera installation price", columns: ["Number of cameras", "Installation"],
      rows: ["1 camera", "2 cameras", "4 cameras", "8 cameras", "16 or more"],
      note: "These indicative prices include up to 15 metres of surface-run cable per camera and setting up the recorder. The cameras, recorder and cable are charged separately. We give the exact price after seeing the site.",
    },
    audience: ["Private houses and yards", "Offices and shops", "Entrances and parking of residential buildings", "Warehouses and construction sites"],
    sections: [
      { heading: "What camera installation includes", paragraphs: [
        "First we plan what should be visible and where the cameras go. Then we choose the cameras and the recorder (NVR), run the cables, mount the cameras, set up recording and arrange viewing from your phone or computer.",
        "We work with IP cameras that get power and data over one network cable (PoE). This makes installation and later expansion simpler." ] },
      { heading: "How we work", paragraphs: [
        "We visit the site, agree the number and positions of the cameras and prepare an offer. After installation we check the view and the recording of every camera and show you how to watch the video.",
        "If needed, we combine the cameras with access control and an intercom, or set up the site's computer network at the same time." ] },
      { heading: "What the price depends on", paragraphs: ["The price depends on the number and type of cameras (indoor, outdoor, night vision), how long recordings are kept, the cable length and whether you or we buy the equipment."] },
    ],
    faq: [
      { question: "Can I watch the cameras on my phone?", answer: "Yes. After installation we set up remote access and show you how to watch live video and recordings on your phone." },
      { question: "Do you install cameras at home?", answer: "Yes. We install cameras in private houses, yards, offices, shops and residential buildings." },
      { question: "How long are recordings kept?", answer: "It depends on the size of the recorder's disk and the number of cameras. With the offer we tell you how many days the chosen system will store." },
      { question: "Do you sell the cameras too?", answer: "We can supply the equipment or install cameras you have bought yourself." },
      { question: "What do you need to calculate a price?", answer: "The address and type of property, and the number of cameras or the places that should be visible. For an exact price we visit the site." },
    ],
  },
  "ev-charger-installation": {
    title: "EV charger installation in Tbilisi",
    description: "EV charger (wallbox) installation in Tbilisi and Mtskheta from 250 ₾: private houses, building parking, offices. All brands, Type 2 and GB/T.",
    shortTitle: "EV chargers",
    summary: "Electric car charger (wallbox) installation at home, in building parking and for business.",
    introduction: "We install chargers at homes, apartment car parks and businesses. We check the available power, fit protection and test the charger.",
    scope: ["Checking the available power and the distribution board", "Running a separate cable from the board to the charger", "Installing the breaker and residual current protection, checking the earthing", "Installing the charger (wallbox), switching it on and testing it"],
    image: { src: "/images/projects/ev-charger-vashlijvari/cover.webp", alt: "EVDANCE electric car charger installed by VoltNet in Vashlijvari, Tbilisi", position: "center bottom" },
    aside: { title: "What we need to calculate a price", text: "Send us photos of the distribution board and the place for the charger, your car model and the address. We will tell you which charger power suits you and what work is needed." },
    audience: ["Private houses and country homes", "Underground and open parking of residential buildings", "Offices, business centres and car dealers", "Hotels, restaurants, shops and vehicle fleets"],
    sections: [
      { id: "pricing", heading: "How much installation costs", paragraphs: [
        "Standard home installation costs from 250 ₾. That covers checking the site, up to 10 metres of cable from the board in surface trunking, the breaker and residual current protection, and installing and switching on the charger. Materials and the charger itself are not included.",
        "The final price depends on the charger model and power, the cable length, the wall material, single-phase or three-phase supply, whether the board needs upgrading and whether you or we buy the charger. For an exact price, send us photos of the board and the charger location, or call us." ] },
      { heading: "How much it costs to charge an electric car", paragraphs: [
        "At home, charging for 100 km of driving costs about 5–6 ₾, and filling a 60 kWh battery from empty costs 17–19 ₾. We used the 2026 Tbilisi tariff of 28.5 tetri per kWh, which applies when a household uses more than 301 kWh a month.",
        "At public chargers in December 2026, 1 kWh mostly costs 0.55–1.00 ₾, so the same 60 kWh comes to about 33–60 ₾. Charging at home is usually 2–3 times cheaper." ] },
      { heading: "Why you need a home charger", paragraphs: [
        "The easiest way to charge an electric car is at home, overnight. Charging from an ordinary socket is slow, and under a long load the socket and wiring heat up. A wallbox on its own circuit with its own protection charges faster and more safely.",
        "On a single-phase supply a home charger usually runs at up to 7.4 kW, and on three-phase at 11 or 22 kW. Which one suits you depends on your car and the power available at the property." ] },
      { heading: "What installation includes", paragraphs: [
        "First we check how much power you have, whether it is single-phase or three-phase, and the condition of the board. Then we choose the place, run a separate cable from the board, fit the breaker and residual current protection, check the earthing, mount the charger and connect it to the car.",
        "If the available power is not enough, we explain the options: limiting the charger's power, load management, or increasing the supply through the distribution company." ] },
      { heading: "Chargers in apartment building parking", paragraphs: [
        "In building parking the line has to come from the common supply or your apartment's meter, and the homeowners' association or management company has to agree. We visit the site, plan the cable route and prepare a solution where each owner's consumption is metered separately.",
        "If you are renovating a new apartment, plan the charger line together with the [apartment wiring](/services/apartment-wiring). The cable is laid once and you will not have to cut the walls later.",
        "For developers we prepare parking for future chargers: we install cable routes and leave space in the board, so chargers can be added later without cutting walls." ] },
      { heading: "Chargers for business", paragraphs: ["In offices, hotels, restaurants and shops we install several chargers for staff, guests and company cars. With several chargers we plan load sharing so the site's supply is not overloaded."] },
      { heading: "Where we install chargers", paragraphs: [areaText] },
    ],
    work: { heading: "Our work: Vashlijvari, Tbilisi", text: "The old charger charged the car poorly and overheated, so we replaced it with a better-quality three-phase EVDANCE charger. The metal cabinet was already on site, and we fitted the new charger inside it. See the [project page](/projects/ev-charger-vashlijvari)." },
    photos: [{ src: "/images/projects/ev-charger-vashlijvari/charger.webp", alt: "Charger display showing 32 amps and the voltage of three phases", caption: "The charger is on: 32 A, all three phases" }],
    faq: [
      { question: "Which cars do you install chargers for?", answer: "Electric cars and plug-in hybrids of any brand (Tesla, BYD, Zeekr, Volkswagen, Hyundai, Kia and others), with either the European (Type 2) or the Chinese (GB/T) connector." },
      { question: "Can I charge the car from an ordinary socket?", answer: "You can, but it is slow, and under a long load an old socket and wiring can overheat. For regular charging a wallbox on its own circuit with its own protection is better." },
      { question: "What charger power do I need?", answer: "Usually up to 7.4 kW on single-phase and 11 or 22 kW on three-phase. It also matters how much power your car accepts. We recommend an option after checking the site." },
      { question: "How much does EV charger installation cost in Tbilisi?", answer: "Standard home installation is from 250 ₾: checking, up to 10 metres of cable from the board, protection, and installing and switching on the charger. Materials and the charger are charged separately. For building parking and business we agree the price after seeing the site." },
      { question: "Do you sell chargers too?", answer: "Yes. We choose and supply a charger for your car and property. If you already have one, we install any brand." },
      { question: "Do I need consent to install a charger in building parking?", answer: "Usually yes. The cable crosses common areas, so the homeowners' association or management company has to agree. We check where the supply can come from and prepare a short technical description you can show them." },
      { question: "Do I need to increase my power supply?", answer: "A 7.4 kW single-phase charger often works on the existing supply if you charge at night. An 11 or 22 kW charger needs three-phase supply. If yours is not enough, we tell you how much you need and how to apply to the distribution company. Many chargers have load management, which often avoids an increase." },
      { question: "How long does installation take?", answer: "In a house, when the board is close and the power is sufficient, usually one working day. In building parking and for business it depends on the cable length and the number of chargers." },
    ],
  },
  "apartment-wiring": {
    title: "New apartment wiring in Tbilisi: prices",
    description: "Electrical wiring for new-build \"white frame\" and \"black frame\" apartments in Tbilisi and Mtskheta from 1,200 ₾: point plan, cables, distribution board, internet.",
    shortTitle: "New apartment wiring",
    summary: "Full wiring, distribution board and low-voltage lines for a new-build apartment bought as a white or black frame.",
    introduction: "We plan outlets and lights, run cables and install distribution boards in unfinished new-build apartments.",
    scope: ["Plan of electrical points based on the furniture and appliance layout", "Cabling in walls, floor and ceiling", "Apartment distribution board with breakers and residual current protection", "Internet, TV and intercom lines, checking and labelling"],
    image: { src: "/images/work/apartment-ceiling-wiring.webp", alt: "Cables in corrugated conduit and junction boxes on the ceiling of a new apartment, work by VoltNet", position: "center 35%" },
    priceTable: {
      heading: "Apartment wiring price", columns: ["Apartment area", "Basic (to sell)", "Comfort (to live in)"],
      rows: ["40–60 m²", "Over 60 to 80 m² inclusive", "Over 80 to 120 m² inclusive", "Over 120 m²"],
      note: "These are indicative prices for labour, without materials. The final price depends on the number of points and the complexity of the work. We give the exact price after seeing the apartment.",
    },
    aside: { title: "What we need to calculate a price", text: "The apartment plan, or its area and number of rooms, the interior design project if you have one, the building address and the date you have in mind. We visit the apartment." },
    audience: ["Apartments bought as a white or black frame", "New-build apartments before renovation", "Private houses and duplexes", "Designers and renovation crews"],
    sections: [
      { heading: "Why wiring comes first", paragraphs: [
        "In a white-frame renovation the wiring is the first job: cables go into the walls, floor and ceiling before plastering, screed and plasterboard ceilings. Whatever you leave out at this stage will later mean cutting and refinishing walls.",
        "In some new buildings the developer leaves only the incoming cable, in others partial wiring. We visit the apartment and tell you what can be used and what needs to be done." ] },
      { heading: "What the work includes", paragraphs: [
        "We start with a plan of points: where the bed, kitchen, TV, washing machine, air conditioner and water heater will stand. From that we plan the sockets, switches and lights and split the circuits so powerful appliances have their own line and breaker.",
        "Then we cut the channels, lay the cables in corrugated conduit, fit the back boxes, build the apartment board with breakers and residual current protection and check every circuit. After finishing works we fit the sockets, switches and lights." ] },
      { heading: "Internet, TV and intercom", paragraphs: ["At the same stage we run [internet and network cables](/services/network-infrastructure) to the rooms, TV and [intercom](/services/intercom-installation) lines, and prepare a place for the router. If you wish, we prepare lines for cameras, smart home devices and a future car charger. If the building has parking, it is worth thinking about an [EV charger](/services/ev-charger-installation) now."] },
      { heading: "What the price depends on", paragraphs: ["We visit the apartment, plan the points together and then prepare a price. It depends on the area, the number of electrical and low-voltage points, the wall material (concrete, block, brick), the type of ceiling, the contents of the board and whether you or we buy the materials."] },
      { heading: "Where we work", paragraphs: [areaText] },
    ],
    photos: [{ src: "/images/work/apartment-panel.webp", alt: "Apartment distribution board with Schneider breakers and labelled circuits", caption: "Assembled and labelled distribution board" }],
    faq: [
      { question: "What is a white frame apartment?", answer: "It is how new apartments are usually sold in Georgia: an unfinished apartment that still needs renovation. It often needs complete wiring: a point plan, cables, a distribution board, and internet and intercom lines. After a visit we tell you what can be kept." },
      { question: "When should the wiring be done?", answer: "At the start of the renovation, before plastering, floor screed and plasterboard ceilings. The cables are laid in the walls and floor and you will not need to cut them later." },
      { question: "Do I need an interior design project?", answer: "No. If you have one, we work to it. If not, we plan the points together based on where the furniture and appliances will stand." },
      { question: "Do you buy the materials?", answer: "Either way works: you buy the materials or VoltNet does. We agree this before the work begins." },
      { question: "How much does it cost to wire a new apartment in Tbilisi?", answer: "For 40–60 m², labour starts at 1,200 ₾ for basic wiring or 2,000 ₾ for comfort. For apartments over 60 m² and up to 80 m² inclusive, prices start at 1,600 ₾ or 2,800 ₾. Above 80 m² and up to 120 m² inclusive, they start at 2,100 ₾ or 3,700 ₾. Materials are extra. We confirm the price after a site visit, based on the number of points and the complexity of the work." },
      { question: "How long does it take?", answer: "Electrical and low-voltage wiring, including the board, usually takes 4–6 working days for 40–60 m², 5–8 days for apartments over 60 m² up to 80 m² inclusive, and 8–12 days for larger apartments. We give you an exact schedule before starting." },
      { question: "What cable do you use?", answer: "Copper only. Usually 3×1.5 mm² for lighting (10 A breaker), 3×2.5 mm² for sockets (16 A), and 3×6 mm² single-phase or 5×2.5 mm² three-phase for an electric hob. Air conditioners, water heaters and washing machines have their own circuits. Wet areas have 30 mA residual current protection." },
      { question: "Which low-voltage lines should I plan?", answer: "A Cat6 network cable to every room with a TV or computer and one ceiling point for a Wi-Fi access point, all meeting in one box next to the router. We also prepare lines for TV, the intercom, cameras and the alarm." },
      { question: "What do I get at the end?", answer: "A labelled distribution board and a circuit diagram, so you know which breaker serves which room. We also advise photographing the walls before plastering, so you know where the cables run." },
    ],
  },
  "backup-power": {
    title: "Backup power in Tbilisi: generator, ATS and inverter",
    description: "Backup power for power cuts: automatic generator start (ATS), inverter with batteries and UPS for homes and businesses in Tbilisi.",
    shortTitle: "Backup power",
    summary: "Automatic generator start (ATS), UPS and battery inverters that keep your home or business running in a power cut.",
    introduction: "We install backup power systems for homes, offices, shops and restaurants. We connect generators through an automatic transfer switch (ATS), install UPS units and battery inverters, and separate the important circuits so the main equipment keeps running in a power cut.",
    scope: ["Identifying the important loads and calculating the power", "Connecting a generator through an automatic transfer switch (ATS)", "Installing an inverter with batteries or a UPS", "Separating the backup circuits in the board and testing the system"],
    image: { src: "/images/work/ats-panel.webp", alt: "Backup power panel with an automatic transfer switch (ATS), work by our team", position: "center 45%" },
    aside: { title: "What we need to calculate a price", text: "What has to run in a power cut (heating boiler, fridge, router, till, lighting) and for how long, whether you already have a generator, and a photo of the distribution board." },
    audience: ["Private houses: boiler, pump, fridge, router", "Shops and pharmacies: till, fridges, lighting", "Restaurants and hotels", "Offices, server rooms and cameras"],
    sections: [
      { heading: "Why you need backup power", paragraphs: ["In a power cut the heating boiler and pump stop, and the fridge, internet and cameras go off. In a business so do the till and the lighting. Backup power keeps this equipment running until the grid returns."] },
      { heading: "What the options are", paragraphs: [
        "Generator with an automatic transfer switch (ATS): when the power goes out, the ATS starts the generator and moves the load to it, then back to the grid when power returns. It suits long cuts and large loads.",
        "Inverter with batteries: silent, switches over instantly, needs no fuel, and is good for homes and small businesses when a cut lasts a few hours. A UPS protects computers, servers, routers and cameras from short cuts and voltage drops." ] },
      { heading: "How we work", paragraphs: [
        "First we establish what has to run and for how long, and calculate the power needed. Then we separate the backup circuits in the board, install the ATS, inverter or UPS, connect the batteries or generator and test the switchover with a real power-off.",
        "Usually only the important load stays on the backup line. That makes the system cheaper and the generator or battery lasts longer." ] },
      { heading: "What the price depends on", paragraphs: ["The price depends on the power of the backup load, how long it has to run, single-phase or three-phase supply, the type and capacity of the batteries and whether you already have a generator."] },
    ],
    photos: [{ src: "/images/work/generator-mccb.webp", alt: "Generator output circuit breaker and current transformers", caption: "Connecting a generator: circuit breaker and current transformers" }],
    faq: [
      { question: "Which is better, a generator or an inverter?", answer: "An inverter with batteries is silent, switches over instantly and needs no fuel, so it is good for homes and small loads. A generator is better for large loads and long cuts. We often combine the two." },
      { question: "What is an ATS?", answer: "An automatic transfer switch. When the power goes out it starts the generator and moves the load to it, then returns the load to the grid when power is back. Nobody has to switch anything by hand." },
      { question: "I already have a generator. Can you connect it?", answer: "Yes. We check its power and whether it can start automatically, install an ATS or a manual switch and separate the backup circuits in the board." },
      { question: "Will my heating boiler work in a power cut?", answer: "Yes, if the boiler and pump are on the backup line. An inverter with a battery is often enough, because a boiler uses little electricity." },
      { question: "How long will it run on batteries?", answer: "It depends on the battery capacity and the load. After calculating the load we tell you how many hours the chosen system will run." },
      { question: "What do you need to calculate a price?", answer: "What has to run in a power cut and for how long, the address, a photo of the distribution board and, if you have one, the generator model." },
    ],
  },
  "network-infrastructure": {
    title: "Internet and computer network cabling in Tbilisi",
    description: "Network cabling in Tbilisi for offices and homes: internet cables, sockets, patch panels, server cabinets, Wi-Fi access points and testing.",
    shortTitle: "Network cabling",
    summary: "Structured cabling, network sockets and cabinets.",
    introduction: "We build the physical infrastructure of computer networks for offices and commercial sites in Tbilisi. We run cables from the workplaces to the network cabinet and test the lines to the agreed specification.",
    scope: ["Structured cabling to the agreed specification", "Installing network sockets and patch panels", "Organising network cabinets", "Labelling and testing the lines"],
    image: { src: "/images/projects/tbilisi-school-218/metal-cable-trays.webp", alt: "Cable bundles fixed to a concrete ceiling at Tbilisi Public School No. 218", caption: founderWork },
    aside: { title: "What we need to calculate a price", text: "Send us the location, a drawing or the number of network points, and the date you have in mind. If you already have the materials, tell us." },
    audience: ["Offices and business centres", "Shops, restaurants and hotels", "Schools and computer rooms", "Private houses and large apartments"],
    sections: [
      { heading: "What network cabling includes", paragraphs: [
        "We run network cables from each workplace to the cabinet, install the sockets, patch panels and cabinet, then label and test every line.",
        "If needed, we install Wi-Fi access points, switches and the router, so the network is organised in one place." ] },
      { heading: "Why proper cabling matters", paragraphs: ["A tidy, labelled network causes fewer problems and is easy to extend. Once every line has been tested, you know that every point works."] },
      { heading: "What the price depends on", paragraphs: ["The price depends on the number of network points, the cable length and category, the cabinet equipment and whether the cable runs in trunking or inside the walls."] },
    ],
    faq: [
      { question: "What do you need to calculate a price?", answer: "The address, a drawing or the number of network points, and the date you have in mind. If you already have the materials, mention it." },
      { question: "Do you set up Wi-Fi too?", answer: "Yes. Together with the cabling we can install Wi-Fi access points, switches and the router." },
      { question: "Do you work in offices that are in use?", answer: "Yes. We plan the work so that it disturbs the office as little as possible." },
      { question: "Do you test the lines?", answer: "Yes. We label every line and test it to the agreed specification." },
    ],
  },
  "complete-building-systems": {
    title: "Complete electrical and low-voltage systems for buildings",
    description: "A complete electrical and low-voltage package for developers and contractors in Georgia: wiring, boards, fire alarm, cameras and network in one plan.",
    shortTitle: "Complete building systems",
    summary: "Power, lighting and low-voltage systems in one installation package.",
    introduction: "The complete package brings a building's electrical and low-voltage systems into one work plan. We work with materials you supply, or supply them ourselves under the agreed contract.",
    scope: ["Agreeing the stages of electrical and low-voltage work", "Installing power and lighting circuits", "Distribution boards and the agreed low-voltage systems", "Checking the systems and handing over the agreed documents"],
    image: { src: "/images/projects/batumi-school-21/cover.webp", alt: "Facade of Batumi Public School No. 21 from the street", position: "center 43%", caption: founderWork },
    audience: ["Developers and general contractors", "New residential and commercial buildings", "Schools and public buildings", "Large reconstruction projects"],
    sections: [
      { heading: "One team for every system", paragraphs: ["The package combines power and lighting circuits, distribution boards, fire alarm, cameras, access control and the computer network in one work plan. You deal with one responsible team, and the cable routes are coordinated from the start."] },
      { heading: "How we work", paragraphs: [
        "We start by going through the project and prepare a commercial offer. We match the installation stages to the construction schedule. At the end we check the systems and hand over the agreed documents.",
        "This is how the founders worked on public schools in Tbilisi and Batumi. See the details on the [projects](/projects) page." ] },
    ],
    faq: [
      { question: "Who is the complete package for?", answer: "Developers and general contractors who prefer to give all electrical and low-voltage work to one team." },
      { question: "Does it include materials?", answer: "It can. You supply the materials or VoltNet does; we agree this in the contract." },
      { question: "Do you work outside Tbilisi?", answer: "Yes, on large projects across Georgia." },
    ],
  },
};
