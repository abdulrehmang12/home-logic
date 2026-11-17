
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { notFound } from "next/navigation";
import { categories, publishedEntries } from "@/data/editorial";
import { canonicalMetadata, siteBaseUrl } from "@/lib/seo";

type Article = {
  title: string;
  category: string;
  description: string;
  published: string;
  readTime: string;
  introduction: string;
  sections: {
    heading: string;
    body: string | string[];
    sourceLinks?: { label: string; url: string }[];
    table?: { caption: string; headers: string[]; rows: string[][] };
    checklist?: { heading: string; items: string[] };
  }[];
  faqs: { question: string; answer: string }[];
  sources: { name: string; url: string }[];
  related: { title: string; slug: string }[];
};

const articles: Record<string, Article> = {
  "window-roof-replacement": {
    title: "Window and Roof Replacement in Canada",
    category: "HOME IMPROVEMENT",
    description:
      "A detailed guide to window replacement, roofing materials and home improvement considerations for Canadian homeowners.",
    published: "November 12, 2026",
    readTime: "7 min read",
    introduction:
      "Windows and roofing are important parts of a home's exterior. They help protect against weather, support indoor comfort and contribute to energy efficiency. Canadian homeowners considering upgrades should understand available materials, warning signs, maintenance requirements and local building regulations.",
    sections: [
      {
        heading: "When Should You Consider Replacing Your Windows?",
        body: [
          "Drafts, condensation between glass panes, difficulty opening windows and visible frame deterioration may indicate that a window needs attention. First note where and when the problem occurs: condensation on the room-side glass can have different causes from moisture trapped between panes, and a draft may come from a sash, frame, trim or nearby wall joint. These signs do not automatically mean a full replacement is necessary.",
          "Ask a qualified window professional to identify the source and compare a targeted repair with replacement. If energy performance is a goal, compare the whole-window rating and installation details, not just the glass label. The opening, flashing, air sealing and surrounding wall all affect the result."
        ],
        checklist: { heading: "Before requesting window quotes", items: ["Record the room, window location and conditions when the problem appears.", "Photograph visible damage or condensation and note whether it is between panes or on a surface.", "Ask whether hardware, weatherstripping, glazing or a sealed unit can be repaired.", "For replacement, record the proposed window type, performance label, installation scope and disposal costs.", "Ask who is responsible for permits, flashing, air sealing and making good interior or exterior finishes."] },
      },
      {
        heading: "Understanding Roofing Materials",
        body: [
          "Asphalt shingles, metal roofing and other roofing systems differ in weight, installation details, maintenance and compatibility with the existing roof. A material that performs well on one house may not suit another roof's slope, structure, drainage details or exposure. Have the contractor explain the system as a whole, including underlayment, flashing, ventilation and the manufacturer's installation requirements.",
          "Do not compare proposals by material name alone. Ask each contractor to describe whether the quote includes removal of existing layers, replacement of damaged sheathing if found, ice and water protection where specified, flashing at penetrations, ventilation changes, cleanup and warranty terms. Local building and permit requirements depend on the project and municipality."
        ],
        table: { caption: "Roofing proposal comparison", headers: ["Question", "What to record"], rows: [["Scope", "Repair or full replacement; tear-off and disposal included?"], ["Materials", "Product and system components, specifications and colour"], ["Existing conditions", "How hidden damage is documented and priced if discovered"], ["Water management", "Flashing, valleys, penetrations and edge details"], ["Ventilation", "Whether existing ventilation is assessed and any changes explained"], ["Project terms", "Permits, insurance, schedule, payment milestones and written warranties"]] },
      },
      {
        heading: "What Should Canadian Homeowners Consider?",
        body:
          "Canadian weather varies significantly by region. Snow accumulation, wind exposure, rainfall, freeze-thaw cycles and summer temperatures can influence the suitability of windows and roofing materials. Check municipal requirements and applicable provincial building regulations before starting a renovation.",
      },
      {
        heading: "Planning a Replacement Project",
        body: [
          "Request detailed written quotations from multiple contractors using the same scope so you can compare like with like. Confirm insurance, relevant qualifications, warranties, material specifications, cleanup and project timelines. Ask who obtains permits or arranges inspections, if required, and how changes to the quoted scope will be approved and priced.",
          "Before signing, review the payment schedule, start and completion assumptions, cancellation terms and the process for documenting concealed damage. Keep the signed contract, product information, permits, inspection records, invoices and warranty documents together."
        ],
      },
      {
        heading: "Repair or replace the whole assembly?",
        body: [
          "A localized window fault, such as worn weatherstripping or a hardware problem, may be repairable without replacing the frame. By contrast, repeated water entry, extensive rot or a failed sealed glass unit may call for a broader assessment. Ask the contractor to separate the repair needed now from optional efficiency upgrades so you can understand the trade-off. A new high-performance window will not correct water entering through defective flashing or a nearby wall joint unless those details are also addressed.",
          "The same distinction matters for roofs. A leak around one penetration may be a flashing issue; widespread deterioration, recurring leaks in several areas or damage to roof sheathing can change the scope. These are prompts to request an inspection, not a remote diagnosis. Have the contractor show the evidence, explain the limits of a patch and describe what would trigger a larger repair once existing layers are removed."
        ],
      },
      {
        heading: "Sequence the work and review the finished project",
        body: [
          "Roofing and window work may affect interior finishes, insulation, ventilation and water management. If several upgrades are planned, ask how the sequence protects the building while one part is opened and how the new components will connect to existing walls or roof edges. Consider whether the work needs to be coordinated with insulation or air-sealing improvements, but do not assume every energy upgrade is appropriate without checking moisture and ventilation implications.",
          "At completion, walk through the agreed scope with the contractor. Note any outstanding items, confirm that debris has been removed, and collect product labels, care instructions, warranties, permits and inspection records. Photograph the finished work and keep the contractor's contact and invoice with the property records. If a leak or draft appears later, these records help describe what was installed and where follow-up is needed."
        ],
        checklist: { heading: "Project close-out checklist", items: ["Compare completed work with the signed scope and approved change orders.", "Ask how flashing, air sealing and penetrations were completed and documented.", "Collect permits, inspection records, product details, invoices and warranty documents.", "Record any remaining work and the date it is expected to be addressed.", "Keep before-and-after photographs with the home's maintenance records."] },
      },
      {
        heading: "Prepare the home and compare project proposals",
        body: [
          "Before work begins, ask which rooms, exterior areas and access points the crew will need, how furniture or landscaping should be protected, and whether occupants or pets must stay clear of work zones. Confirm how weather delays, material delivery, disposal and temporary exposure of the building will be handled. For a roof replacement, ask how the contractor will protect an opened roof if conditions change. For windows, clarify whether interior coverings, alarms or trim need to be removed and who reinstalls them.",
          "A useful comparison is a written scope, not a total at the bottom of a quote. Check that each proposal describes the same number of openings or roof area, removal and disposal, product specifications, flashing and water management, finishing, permits, cleanup, payment milestones and warranty responsibilities. Ask how concealed damage will be photographed, approved and priced before extra work proceeds. Keep the signed agreement and change orders together; verbal assumptions are difficult to compare after work starts."
        ],
      },
    ],
    faqs: [
      {
        question: "How do I know if my windows need replacement?",
        answer:
          "Persistent drafts, damaged frames, failed sealed glass units and difficulty operating windows can indicate a problem. An inspection can help establish whether repair or replacement is the better option.",
      },
      {
        question: "Which roofing material is best for a Canadian home?",
        answer:
          "There is no single best material for every property. Climate, roof design, structural requirements, budget, maintenance and manufacturer specifications should all be considered.",
      },
      {
        question: "Should I get multiple contractor quotations?",
        answer:
          "Yes. Comparing detailed written quotations helps you understand the proposed materials, labour, warranty coverage, exclusions and project timelines.",
      },
      {
        question: "Do home replacement projects require permits?",
        answer:
          "Requirements vary by municipality and project scope. Contact your local building department before work begins.",
      },
    ],
    sources: [
      {
        name: "Government of Canada — Keeping the heat in",
        url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/keeping-heat.html",
      },
      {
        name: "Innovation, Science and Economic Development Canada — Home renovations",
        url: "https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/home-renovations",
      },
    ],
    related: [
      { title: "Home Insulation Guide", slug: "home-insulation-guide" },
      { title: "Home Heating Guide", slug: "home-heating-guide" },
      { title: "Smart Home Repair Guide", slug: "smart-home-repair" },
    ],
  },

  "smart-home-repair": {
    title: "Smart Home Repair and Maintenance Guide",
    category: "SMART HOMES",
    description:
      "Understand common smart home problems, device maintenance and practical troubleshooting steps.",
    published: "November 12, 2026",
    readTime: "7 min read",
    introduction:
      "Connected devices can make everyday household tasks more convenient. However, smart thermostats, lighting systems, cameras and other connected products sometimes experience connection or configuration problems. Understanding basic maintenance can help homeowners keep their systems working reliably.",
    sections: [
      {
        heading: "Check Your Home Network",
        body: [
          "Many connected devices depend on a stable internet connection. Start by checking whether other devices can reach the internet, whether the router or internet provider recently changed settings, and whether the affected device is within reliable Wi-Fi range. Some products require a specific Wi-Fi frequency or network configuration, so consult the manufacturer's instructions rather than guessing at router settings.",
          "If only one device is affected, note its model, software version and any error message before changing settings. If several devices fail at once, troubleshoot the network first. A simple record of what changed and what you tried makes a support call more useful."
        ],
        table: { caption: "A safe troubleshooting order", headers: ["Step", "What to check"], rows: [["1. Power", "Battery, outlet, breaker and visible cable condition"], ["2. Service", "Internet connection and any provider or cloud-service outage"], ["3. Network", "Wi-Fi signal, router changes and the device's supported network settings"], ["4. App and account", "App updates, permissions, sign-in status and device ownership"], ["5. Manufacturer guidance", "Approved restart, reset or re-pair steps and their consequences"]] },
      },
      {
        heading: "Maintain Smart Home Devices",
        body:
          "Install manufacturer-recommended software updates, inspect power connections and replace batteries when necessary. Clean sensors and other components according to the product's maintenance instructions.",
      },
      {
        heading: "Troubleshoot Common Problems",
        body:
          "If a device stops responding, check its power supply, network connection and application settings. Restarting a device may help. Before resetting it to factory settings, review the manufacturer's support guidance because a reset may remove saved configurations.",
      },
      {
        heading: "Protect Your Connected Home",
        body: [
          "Use a unique password for each important account, enable multi-factor authentication when available, and install updates through the manufacturer's official app or support process. Review which household members and third-party services can access cameras, locks, speakers and location data. Remove old users and devices when you sell or give them away.",
          "A separate guest Wi-Fi network can reduce how directly visitor devices interact with computers or storage on your main network, if your router supports it. Check the product's support period before purchase; if updates end, review the manufacturer's mitigation advice and consider replacing a device that controls an important function."
        ],
        checklist: { heading: "Connected-device security review", items: ["Change default device and router administrator passwords.", "Turn on automatic updates where the manufacturer supports them, or schedule regular checks.", "Enable multi-factor authentication for accounts that offer it.", "Review camera, microphone, location and household-member access permissions.", "Remove devices and accounts you no longer use, and factory-reset devices before transfer.", "Check whether the manufacturer still provides security updates and support."] },
      },
      {
        heading: "Check compatibility and support before adding a device",
        body: [
          "Compatibility is specific to the product and the equipment already in the home. Before buying a smart thermostat, confirm the exact heating and cooling system, wiring and control configuration it supports. For a smart lock or camera, check whether the door hardware, hub, app, phone operating system and network are supported. Keep the product model number and compatibility answer so a return or installer conversation is based on the same device.",
          "Look beyond the feature list. Ask how long security updates are expected, what functions require a cloud account or paid subscription, whether the core feature works when the internet is down, and how stored recordings or household data can be deleted. A device that depends on an unsupported service may lose important features even when its hardware still works. These questions are useful before purchase and again when a manufacturer announces an end-of-support date."
        ],
        checklist: { heading: "Before connecting a new device", items: ["Confirm compatibility using the exact model and existing system details.", "Check which features require internet, a hub, account or subscription.", "Review data collection, sharing, deletion and offline behaviour.", "Find the manufacturer's stated support and security-update period.", "Save setup instructions and recovery steps in a secure place."] },
      },
      {
        heading: "Keep a simple device and account inventory",
        body: [
          "A short inventory makes maintenance and troubleshooting easier when several people use the home. Record each device's room, model, app or hub, account owner, update setting and support contact. Store the information securely; do not write passwords in an open household document. Note which devices control access, heating, smoke or water alerts so you can prioritize them when an update or outage occurs.",
          "Review the list when a resident changes, a router is replaced or a device reaches end of support. Remove access that is no longer needed, update recovery details and verify that essential functions still work. If a product stops receiving security updates, check the manufacturer's current guidance and consider whether its remaining use is acceptable for the function and data involved. A general checklist cannot determine the risk of a specific device, so consult the vendor for model-specific advice."
        ],
      },
      {
        heading: "Use a symptom log when troubleshooting",
        body: [
          "Smart-home problems are easier to isolate when you change one thing at a time. Record the time, device state, router or app changes, error text and whether other devices failed at the same time. For example, if a camera disconnects after a router replacement while lights remain online, check whether its saved network details and supported Wi-Fi settings changed before resetting the camera. If several devices disconnect together, examine the network or internet service before reconfiguring each device.",
          "For a lock, alarm or thermostat controlling essential equipment, do not bypass a safety feature to restore an app connection. Use the local manual control if the manufacturer provides one and contact support or a qualified technician if the issue affects safe operation. If a device may be compromised, disconnect it from the network when safe, secure the associated account from a trusted device and follow the vendor's incident guidance."
        ],
      },
      {
        heading: "Plan for outages, account changes and device handover",
        body: [
          "A connected feature can stop working when internet access, a cloud service, an app account or a phone changes. Identify which functions still work locally, such as a manual thermostat control or a physical key, and keep instructions for using them. For safety-related devices, maintain the manufacturer's recommended backup method and test it as directed. Do not assume a camera recording, door lock or alarm will remain available during a router or power outage unless the product documentation says so.",
          "When a household member moves out or a device changes owners, remove their app access and follow the manufacturer's transfer or factory-reset steps. Review shared accounts, voice assistants and third-party integrations because a permission can remain active even after a phone is replaced. Before buying a replacement, check whether the new device can use the existing hub, wiring and routines; replacing a single component can affect automations elsewhere in the home."
        ],
        checklist: { heading: "Household continuity check", items: ["Keep a manual or offline way to operate essential devices.", "Know which functions depend on internet, power, subscription or cloud service.", "Remove old household accounts and revoke shared access when circumstances change.", "Record device model numbers and transfer or reset instructions.", "Review automation rules after replacing a device or changing a user account."] },
      },
    ],
    faqs: [
      {
        question: "Why do smart home devices disconnect?",
        answer:
          "Possible causes include weak Wi-Fi coverage, router changes, power interruptions, outdated software or device compatibility problems.",
      },
      {
        question: "Should I update smart home device software?",
        answer:
          "Follow manufacturer guidance and install legitimate security and software updates to help maintain device functionality and protection.",
      },
      {
        question: "When should I contact technical support?",
        answer:
          "Contact the manufacturer or a qualified technician when basic troubleshooting does not resolve the issue or when electrical wiring and safety are involved.",
      },
    ],
    sources: [
      {
        name: "Innovation, Science and Economic Development Canada — Internet of Things checklist for consumers",
        url: "https://ised-isde.canada.ca/site/office-consumer-affairs/en/connected-consumer/internet-things-iot-checklist-consumers",
      },
      {
        name: "Canadian Centre for Cyber Security — Router security best practices",
        url: "https://www.cyber.gc.ca/en/guidance/routers-cyber-security-best-practices-itsap80019",
      },
    ],
    related: [
      { title: "Home Heating Guide", slug: "home-heating-guide" },
      { title: "Window and Roof Replacement", slug: "window-roof-replacement" },
      { title: "Home Insulation Guide", slug: "home-insulation-guide" },
    ],
  },

  "home-heating-guide": {
    title: "Home Heating Guide for Canadian Homeowners",
    category: "HEATING & COOLING",
    description:
      "Explore common heating systems, home comfort and energy efficiency considerations in Canada.",
    published: "November 12, 2026",
    readTime: "8 min read",
    introduction:
      "Heating is an important part of maintaining a comfortable home in Canada. Different properties use different heating systems depending on climate, building design, energy availability and household requirements. Understanding these systems can help homeowners make informed maintenance and improvement decisions.",
    sections: [
      {
        heading: "Common Home Heating Systems",
        body: [
          "Canadian homes may use forced-air furnaces, boilers, electric baseboard heating or heat pumps. These systems distribute heat differently and have different equipment, fuel, electrical, control and maintenance needs. The presence of ductwork, available energy services, room layout and the condition of the building envelope all influence what is practical.",
          "A system label alone cannot tell you what replacement is suitable. Before changing equipment, ask a qualified HVAC contractor to assess the home's heat-loss needs, distribution system, electrical capacity, ventilation and any backup requirements. Request a written explanation of sizing assumptions and what work is included."
        ],
        table: { caption: "Questions to ask about the system already in your home", headers: ["System", "Useful starting questions"], rows: [["Forced-air furnace", "When was it last serviced? Are filters, ducts, controls and venting in good condition?"], ["Boiler or hydronic heat", "Which zones and emitters are served? Are there leaks, air or balancing issues?"], ["Electric baseboards", "Are thermostats working, and are rooms consistently comfortable?"], ["Heat pump", "What are the model's operating limits, maintenance schedule and backup arrangements?"]] },
      },
      {
        heading: "Improve Heating Efficiency",
        body: [
          "Regular equipment maintenance, appropriate controls, air sealing and adequate insulation can support indoor comfort, but improvements interact. For example, tightening a home changes air movement; ventilation and combustion-safety needs must still be considered. Follow the equipment manufacturer's maintenance instructions and use qualified professionals for work involving fuel, electrical systems, refrigerant or combustion venting.",
          "A useful first step is to record comfort complaints by room, note drafts or moisture, and review recent energy bills for patterns. An energy evaluation can help identify building-envelope priorities before you size or replace heating equipment. Savings are not guaranteed and depend on the house, local energy prices, weather, equipment and how it is operated."
        ],
        checklist: { heading: "Before replacing heating equipment", items: ["Record rooms that are hard to heat, temperature swings and unusual sounds or odours.", "Gather equipment make, model, age and service records if available.", "Ask whether insulation, air leakage, ducts or controls are affecting performance.", "Request written sizing assumptions, efficiency information and installation scope.", "Confirm electrical, venting, condensate, drainage and backup-heat requirements.", "Ask what maintenance is required and who to contact if the system stops working."] },
      },
      {
        heading: "Understanding Heat Pumps",
        body: [
          "A heat pump moves heat between indoors and outdoors using a refrigeration cycle. Air-source systems exchange heat with outdoor air; ground-source systems use buried loops. Some units can provide both heating and cooling, but the equipment, distribution and controls must suit the home. Cold-weather performance varies by model and outdoor conditions, so ask for the specific unit's operating range and how capacity changes as temperatures fall.",
          "A proposal should explain whether the existing ducts or hydronic system can distribute heat effectively, whether electrical upgrades or backup heat are included, and what commissioning checks will be completed. Ask how the installer assessed the home's heat loss and what happens during a power outage or equipment failure. Do not compare equipment by a single efficiency label alone; design, installation, maintenance, local climate and household use all affect real-world operation."
        ],
        sourceLinks: [{ label: "Government of Canada heat-pump facts", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/heat-pumps/find-facts-about-electric-heat-pumps.html" }],
      },
      {
        heading: "When to Contact a Professional",
        body:
          "Unusual equipment noises, persistent heating problems, damaged electrical connections or concerns involving fuel-burning appliances should be assessed by qualified professionals. Never ignore carbon monoxide alarms or suspected fuel leaks.",
        sourceLinks: [{ label: "Health Canada carbon-monoxide safety guidance", url: "https://www.canada.ca/en/health-canada/services/air-quality/pollutants/carbon-monoxide/preventing-exposure.html" }],
      },
      {
        heading: "Keep a maintenance and comfort record",
        body: [
          "A short log can help a technician distinguish a recurring issue from a one-time event. Note the date, outdoor conditions, thermostat setting, room affected, equipment behaviour and any service completed. Record filter type and replacement dates where the manufacturer calls for a filter, and keep invoices or model information with the home's records. Do not set a universal maintenance interval from a general article; follow the equipment manual and qualified service advice.",
          "Before the heating season, check that vents and returns are unobstructed, controls respond as expected and outdoor equipment is not blocked by stored items. In winter, keep snow and ice from restricting equipment airflow only when it is safe to do so and the manufacturer's instructions permit it. Before the cooling season, clear debris from around the outdoor unit without opening electrical panels or bending fins. If you notice burning smells, fuel odours, repeated shutdowns or an alarm, stop troubleshooting and seek qualified or emergency help as appropriate."
        ],
        checklist: { heading: "Information to have ready for an HVAC service call", items: ["Equipment make, model and any displayed fault code.", "When the problem began and whether it affects one room or the whole home.", "Recent filter, thermostat, electrical or renovation changes.", "Previous service records and the homeowner's manual, if available.", "Any safety alarm, odour, leak or unusual sound; leave the area first if there is an immediate hazard."] },
      },
      {
        heading: "Compare heating and cooling proposals",
        body: [
          "Request proposals that describe the same comfort goals and scope. Record the system model, how the contractor assessed heating and cooling loads, changes to ducts or hydronic distribution, thermostat or zoning work, electrical upgrades, condensate handling, backup heat, commissioning and warranty. Ask whether the quoted system can provide both heating and cooling or whether separate equipment is needed for the home's layout.",
          "Consider how the design handles rooms with different exposures, existing fireplaces or supplemental heaters, and periods when the home is unoccupied. A written proposal should explain what is included, what could require an extra charge and how performance will be checked after installation. Compare the service plan and equipment fit as well as any efficiency label; neither a label nor a lower quoted payment alone establishes the best choice for a particular home."
        ],
      },
      {
        heading: "Investigate comfort problems before changing the thermostat",
        body: [
          "A room that feels cold may reflect more than the heat source. Note whether the problem follows a time of day, outdoor temperature, closed door, recent renovation or change in furniture. Check that supply registers and return-air paths are not blocked, and confirm that the thermostat is not exposed to a draft or direct sun. In a hydronic system, record which rooms or zones are affected rather than adjusting valves without understanding the system balance.",
          "If the problem persists, share the log with an HVAC professional and ask them to check distribution, controls, insulation, air leakage and equipment operation as appropriate. Raising the thermostat can increase run time without addressing an airflow or building-envelope issue. Do not cover vents, alter combustion-air openings or open equipment panels to investigate. If there is a carbon-monoxide alarm, suspected fuel leak or electrical hazard, leave the affected area and follow emergency guidance."
        ],
      },
    ],
    faqs: [
      {
        question: "What heating systems are commonly used in Canada?",
        answer:
          "Common systems include natural gas and propane furnaces, boilers, electric heating and heat pumps. Availability varies by region and property.",
      },
      {
        question: "Can insulation improve heating efficiency?",
        answer:
          "Adequate insulation and air sealing can reduce unwanted heat loss and help maintain more consistent indoor temperatures.",
      },
      {
        question: "How often should heating equipment be serviced?",
        answer:
          "Follow the manufacturer's maintenance schedule and consult a qualified HVAC professional for system-specific recommendations.",
      },
    ],
    sources: [
      {
        name: "Government of Canada — Facts about electric heat pumps",
        url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/heat-pumps/find-facts-about-electric-heat-pumps.html",
      },
    ],
    related: [
      { title: "Home Insulation Guide", slug: "home-insulation-guide" },
      { title: "Window and Roof Replacement", slug: "window-roof-replacement" },
      { title: "Smart Home Repair Guide", slug: "smart-home-repair" },
    ],
  },

  "home-insulation-guide": {
    title: "Home Insulation Guide for Canadian Homes",
    category: "ENERGY EFFICIENCY",
    description:
      "Understand insulation materials, air sealing and important considerations for improving home comfort.",
    published: "November 12, 2026",
    readTime: "7 min read",
    introduction:
      "Insulation helps slow the transfer of heat between indoor and outdoor spaces. The right approach depends on the home's construction, climate, existing insulation and ventilation requirements.",
    sections: [
      {
        heading: "Common Types of Insulation",
        body: [
          "Fibreglass, mineral wool, cellulose and rigid foam are among the materials used in residential construction. Their performance depends on the product, thickness, installation quality and where they are used. Some products suit open cavities, while others are used in continuous exterior assemblies or specific foundation details. A label or nominal R-value by itself does not show whether a product is appropriate for a particular wall or attic.",
          "Compare the assembly, not just the insulation: air control, moisture movement, vapour control, thermal bridging and ventilation all affect durability. In older homes, avoid disturbing unknown insulation or finishes until you understand potential hazards and have an appropriate assessment."
        ],
        table: { caption: "Questions before choosing an insulation approach", headers: ["Location or condition", "What to assess"], rows: [["Attic", "Existing depth and condition, air leaks from below, ventilation and moisture signs"], ["Exterior wall", "Wall construction, wiring, moisture exposure and how cavities can be accessed"], ["Basement or crawlspace", "Water entry, drainage, foundation condition and whether work is interior or exterior"], ["Any older assembly", "Potential hazardous materials and safe assessment before disturbance"]] },
      },
      {
        heading: "Why Air Sealing Matters",
        body: [
          "Uncontrolled air leakage can affect comfort and energy use, and air movement can carry moisture into building assemblies. Gaps around windows, doors, plumbing, wiring and attic hatches may need attention. However, sealing a house without considering required ventilation, combustion appliances and moisture can create new problems. The right sequence depends on how the home is built and what systems it uses.",
          "Look for patterns rather than sealing every visible gap with the first available product. Persistent condensation, musty odours, water stains or ice buildup can point to moisture or ventilation issues that need diagnosis before insulation work proceeds."
        ],
      },
      {
        heading: "Plan an Insulation Upgrade",
        body: [
          "Consider a home energy assessment before selecting materials. An assessment can identify opportunities across the building envelope and may help sequence insulation, air sealing, ventilation and equipment upgrades. It is not a substitute for a structural inspection, hazardous-material assessment or permit review.",
          "For a contractor proposal, record the exact area to be upgraded, proposed products and thickness, preparation and air-sealing scope, moisture and ventilation details, cleanup, permits and how concealed conditions will be handled. Check local rules with the municipality; requirements vary by jurisdiction and project."
        ],
        checklist: { heading: "Insulation project planning checklist", items: ["Identify the specific comfort, moisture or energy problem you want to address.", "Photograph existing conditions and gather renovation or energy-assessment records.", "Ask how the proposed work handles air, water, vapour and ventilation control.", "For an older home, ask whether material testing or specialist review is needed before opening assemblies.", "Compare written scopes, product specifications, cleanup and warranty terms.", "Confirm permits and inspection requirements with the local building department."] },
      },
      {
        heading: "Prioritize areas without losing sight of the whole home",
        body: [
          "An attic, exterior wall, basement and crawlspace have different exposure and construction details. In an attic, a professional may look for air leakage from the rooms below, signs of roof moisture, ventilation paths and whether insulation covers the intended area. Wall work may involve wiring, plumbing, cladding and weather barriers. Basement improvements should be considered alongside water entry, foundation condition and drainage rather than treating insulation as a stand-alone layer.",
          "A building is a system: changing one layer can alter heat flow, air movement and moisture behaviour elsewhere. An energy evaluation can help rank possible upgrades, but it is not a home inspection or approval that a product meets building code. Ask which work is measured, what recommendations assume, and whether separate structural, electrical, hazardous-material or permit review is needed. Compare the expected disruption and maintenance needs as well as the thermal performance claimed for a product."
        ],
      },
      {
        heading: "Plan safely in an older home",
        body: [
          "Older buildings may contain materials that should not be disturbed casually. If insulation, textured finishes, pipe wrap or other materials are unknown, stop before cutting, drilling or removing them and seek appropriate testing or specialist advice. Government renovation guidance identifies hazards such as asbestos, lead and some older insulation materials; an energy assessment does not replace a hazardous-material assessment. Keep occupants away from dust and debris while work is planned.",
          "After upgrades, watch for new condensation, persistent musty smells or changes in indoor comfort and bring them to the contractor's attention. Do not block vents or combustion air openings to reduce drafts. If work changes ventilation equipment or air tightness, ask what fresh-air provision and follow-up checks are appropriate for the home."
        ],
        sourceLinks: [{ label: "Health Canada asbestos safety guidance", url: "https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/health-risks-asbestos.html" }, { label: "Health Canada lead-based paint safety guidance", url: "https://www.canada.ca/en/health-canada/services/home-safety/lead-based-paint.html" }],
      },
      {
        heading: "Review the work after an insulation upgrade",
        body: [
          "Before concealed work is covered, ask the contractor to document the areas completed, materials and installed depth or configuration, air-sealing details and any deviations from the proposal. Keep product documentation, invoices, permits and assessment reports with the home's records. A photograph of an open wall or attic can help a future contractor understand what is behind the finish, but it does not replace required inspection or proof that work complies with local code.",
          "After the project, pay attention to changes in indoor comfort, odours, condensation and moisture. If new symptoms appear, document when they occur and contact the contractor or an appropriate building professional. Avoid making another layer of changes until the cause is understood; an insulation improvement can change air movement and drying potential. If you are considering incentives or financing, verify current eligibility, application timing and approved-work requirements directly with the program administrator before signing or starting work."
        ],
        checklist: { heading: "Insulation project records", items: ["Save product names, specifications and installation details.", "Keep before-and-after photos and contractor invoices.", "Record permit and inspection information where applicable.", "Note any areas not completed or changes approved during the work.", "Verify any incentive terms with its administrator before relying on reimbursement."] },
      },
      {
        heading: "Map comfort and moisture patterns before choosing a project",
        body: [
          "Before requesting an assessment, sketch the rooms and note where drafts, cold surfaces, condensation or uneven temperatures occur. Add when the issue appears, the weather, ventilation or fan use and whether a door was open or closed. A recurring problem at one exterior wall may call for a different investigation from a whole-home issue. This record helps a professional focus on the building details rather than starting with a product recommendation.",
          "Do not use an infrared image or a single temperature reading as proof that insulation is missing; surface readings can be affected by weather, sunlight, air movement and measurement conditions. Ask the assessor what the observation can and cannot establish, whether further inspection is needed and how findings translate into a scoped project. If active water entry, mould-like growth or a safety concern is present, address that condition with the appropriate professional before enclosing the area with new insulation."
        ],
      },
    ],
    faqs: [
      {
        question: "Which insulation material should I choose?",
        answer:
          "The choice depends on the location, building assembly, moisture conditions, required thermal performance and installation method.",
      },
      {
        question: "Can I add insulation without an assessment?",
        answer:
          "Some simple projects may not require a full assessment, but professional advice can help identify moisture, ventilation and building-envelope issues.",
      },
    ],
    sources: [
      {
        name: "Natural Resources Canada — Keeping the heat in",
        url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/keeping-heat.html",
      },
      {
        name: "Government of Canada — Renovating for energy efficiency",
        url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/renovating-energy-efficiency.html",
      },
    ],
    related: [
      { title: "Home Heating Guide", slug: "home-heating-guide" },
      { title: "Window and Roof Replacement", slug: "window-roof-replacement" },
      { title: "Smart Home Repair Guide", slug: "smart-home-repair" },
    ],
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

const expansionArticles: Record<string, Article> = {
  "understanding-mortgages-canada": {
    title: "Understanding Mortgages in Canada", category: "MORTGAGES & HOME LOANS", description: "A plain-language introduction to Canadian mortgage terms, rates, qualification and the questions to ask before signing.", published: "November 13, 2026", readTime: "7 min read",
    introduction: "A mortgage is a loan secured against a property. To compare offers well, separate the contract term from the amortization period, understand how the rate can change, and look at the cost of changing or ending the contract early. A pre-approval is an early estimate based on information available at the time; it is not a promise that a lender will finance a particular home. This guide gives you a practical way to organize questions and documents before speaking with lenders or a mortgage professional.",
    sections: [
      { heading: "Mortgage term, amortization and payment", body: ["The term is the period the current mortgage contract is in effect. The amortization period is the projected time to repay the full balance if the scheduled payments and assumptions continue. Many borrowers have several terms during one amortization period, so renewal is a decision point rather than the end of the original repayment plan.", "A longer amortization generally spreads repayment over more time and can lower scheduled payments, while increasing the time interest accrues. Your actual payment also depends on the balance, rate, payment frequency and contract terms. Ask the lender to show how much of a sample payment goes to principal and interest and how the balance changes under the offered schedule."] },
        { heading: "Fixed and variable rates", body: ["A fixed rate stays unchanged for the agreed term. A variable rate can move according to the contract and its reference rate. A variable-rate mortgage may have an adjustable payment, or a payment that stays fixed while the share applied to interest changes. With the latter, a rate increase can slow repayment and may trigger a contract-specific payment or balance threshold.", "Compare the consequences rather than trying to predict rate movements. Ask how often the rate can change, what drives the change, how much notice you receive, whether the payment changes automatically, and what happens if the payment no longer covers the interest. The lender's documents should define any trigger rate, trigger point or required payment increase that applies to that product."] },
        { heading: "Pre-approval and final qualification", body: ["A pre-approval can help estimate a borrowing range and may hold a quoted rate for a limited period, depending on the lender's terms. It does not guarantee final approval. The lender may still verify income, employment, debts, down payment, property details and value, and may apply its lending criteria to the specific home.", "Treat the approved ceiling as a lender's estimate, not a household budget. Add expected property tax, utilities, maintenance, closing and moving costs, and leave room for changes in income or expenses. Federally regulated lenders may apply a mortgage stress test; the rules and how they apply depend on the product and borrower. Check current FCAC and lender guidance rather than relying on an old online threshold."], sourceLinks: [{ label: "FCAC mortgage pre-approval guidance", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html" }, { label: "FCAC mortgage qualification guidance", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html" }] },
        { heading: "Compare offers beyond the advertised rate", body: ["A useful comparison records the same details for every offer: rate type and term, amortization, payment amount and frequency, fees, prepayment privileges, portability, renewal process and the charge for paying out or transferring early. A low advertised rate may depend on conditions or come with less flexibility. Ask for the full written offer and a sample disclosure, and confirm what could change before funding.", "For example, imagine two hypothetical offers with similar scheduled payments but different prepayment rules. If you expect to sell or make extra payments, the contract with more flexibility could matter even if its initial rate is not the lowest. This is an illustration of how contract features can affect fit; it does not predict which offer is cheaper for a particular borrower."],
          table: { caption: "Mortgage offer comparison worksheet", headers: ["Item to record", "Offer A", "Offer B"], rows: [["Rate type and contract term", "", ""], ["Amortization and payment frequency", "", ""], ["Payment amount and what can change it", "", ""], ["Prepayment privileges and limits", "", ""], ["Early payout or transfer cost", "", ""], ["Fees, conditions and rate-hold expiry", "", ""]] } },
        { heading: "Down payment, mortgage insurance and closing costs", body: ["A down payment is the amount paid toward the purchase price from funds outside the mortgage. Depending on the down payment and transaction, mortgage loan insurance may be required or otherwise form part of the financing. This is different from optional creditor life, illness or disability insurance offered to protect a borrower or lender against certain events. Ask which insurance is required for the specific transaction, who it protects, how the premium is paid and what exclusions apply.", "Build a separate cash-to-close list. Depending on location and transaction, costs may include legal or notary services, inspection, appraisal, title-related expenses, adjustments, moving and local taxes or fees. These are not one national fixed amount; request an estimate from the relevant professionals and authorities."], sourceLinks: [{ label: "FCAC down payment and mortgage loan insurance", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html" }, { label: "FCAC optional mortgage insurance products", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/optional-insurance-products.html" }] },
        { heading: "Build a household budget around the payment", body: ["A lender's payment illustration usually describes the mortgage payment, not every cost of owning the home. Prepare a separate monthly worksheet for property tax, utilities, home insurance, maintenance, transportation and any condominium fees. Keep one-time purchase expenses such as legal services, inspection, moving and local taxes in a separate cash-to-close list so they are not mistaken for recurring costs.", "Use your own current bills and estimates from providers or local authorities rather than a national rule of thumb. A simple stress check is to ask what would happen if a household expense increased, income temporarily fell or a repair arrived soon after moving. This is not a prediction or a required reserve amount; it is a way to see whether the proposed commitment leaves room for ordinary uncertainty. If you are buying with another person, agree in advance how shared payments and unexpected costs will be handled."] },
        { heading: "A practical lender conversation checklist", body: "Take the same questions to each lender or mortgage broker so the answers are comparable.", checklist: { heading: "Before you choose", items: ["What conditions remain before final approval and funding?", "How long is this rate offer valid, and what could void it?", "How do payments and the outstanding balance respond if a variable rate rises?", "What prepayments can I make without a charge, and how is a penalty calculated?", "Can I transfer or port the mortgage, and what restrictions apply?", "Which fees and insurance costs are mandatory, optional or conditional?", "What information and documents should I use to build a realistic monthly housing budget?"] } },
    ],
    faqs: [
      { question: "Does a mortgage pre-approval guarantee financing?", answer: "No. It is an early assessment. Final approval depends on verified borrower information, the property, lender criteria and any outstanding conditions." },
      { question: "Why can the mortgage term be shorter than the amortization?", answer: "The term is the period for the current contract; amortization is the planned repayment horizon. A borrower may renew or otherwise renegotiate several terms before the balance is repaid." },
      { question: "What should I ask about a variable-rate mortgage?", answer: "Ask what reference rate it follows, how often it can change, how your payment and principal repayment respond, and which thresholds or payment changes are described in the contract." },
      { question: "Is mortgage loan insurance the same as creditor mortgage insurance?", answer: "No. Mortgage loan insurance protects the lender against certain default losses, while optional creditor insurance is a separate product that may pay under specified life, illness or disability terms. Confirm the purpose and conditions of each product." },
    ],
    sources: [{ name: "Financial Consumer Agency of Canada — Choosing a mortgage", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html" }, { name: "Financial Consumer Agency of Canada — Getting preapproved for a mortgage", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html" }, { name: "Canada Mortgage and Housing Corporation — Home buying", url: "https://www.cmhc-schl.gc.ca/consumers/home-buying" }],
    related: [{ title: "Personal Loans in Canada", slug: "personal-loans-canada" }, { title: "Home Insurance in Canada", slug: "home-insurance-canada" }],
  },
  "personal-loans-canada": {
    title: "Personal Loans in Canada: A Complete Guide", category: "PERSONAL LOANS & FINANCING", description: "How personal loans work, which costs to compare and what to ask before accepting a borrowing offer in Canada.", published: "November 13, 2026", readTime: "7 min read",
    introduction: "Personal borrowing can take several forms, and the product name alone does not tell you the full cost or risk. Compare the amount you receive, the total amount you must repay, fees, payment schedule, rate-change terms and whether an asset secures the debt. This Canadian guide provides a practical offer-review worksheet and explains where protections may differ between federally regulated banks and provincially or territorially regulated lenders. It is general education, not a recommendation to borrow.",
    sections: [
      { heading: "Choose the product type you are actually comparing", body: ["An instalment loan usually provides a set amount that is repaid on a schedule. A line of credit is reusable up to an approved limit; interest is generally charged on the amount borrowed, and the rate is commonly variable. Credit cards, retail financing, overdraft protection and payday loans have different pricing and legal rules. Compare like with like and read the agreement for the specific product rather than assuming that every form of credit works as a personal instalment loan.", "Secured credit is backed by an asset, such as a vehicle or home; unsecured credit is not secured by a specific asset. Security can affect the lender's remedies and the borrower's risk if payments stop. It does not guarantee a lower cost, and pledging a home or vehicle can put that property at risk."] },
        { heading: "Compare the full cost and repayment terms", body: ["A payment that looks manageable can still result in a larger total cost if repayment lasts longer or fees apply. Ask for the amount advanced, interest-rate basis, whether the rate can change, payment amount and dates, total scheduled repayment, all fees, optional products, missed-payment consequences and early-repayment rules. Confirm which amounts are included in any quoted annual percentage or cost-of-borrowing disclosure; applicable disclosure requirements depend on the lender, product and jurisdiction.", "Hypothetical offer comparison: suppose one lender offers a shorter repayment schedule with a higher regular payment, while another offers a longer schedule with a lower payment and more interest over time. These are illustrative terms only, not market quotes. To compare, write down each offer's amount received, all payments, compulsory fees and total repayment, then check whether the payment fits your budget if income or expenses change."],
          table: { caption: "Personal borrowing offer worksheet", headers: ["Question", "Offer A", "Offer B"], rows: [["Amount actually advanced", "", ""], ["Rate and whether it can change", "", ""], ["Payment amount, frequency and term", "", ""], ["Total repayment and mandatory fees", "", ""], ["Optional insurance or add-ons", "", ""], ["Security and what happens after missed payments", "", ""], ["Early repayment, cancellation or change fees", "", ""]] } },
        { heading: "Check the lender and understand Canadian protections", body: ["Start by confirming the lender's legal name, address, contact method and regulator. Banks and other federally regulated financial institutions have federal complaint-handling requirements; other lenders may be overseen under provincial or territorial laws. Licensing, interest-cost disclosures, cancellation rights and complaint routes depend on the lender and product. Use the FCAC's regulator directory or the relevant provincial/territorial authority to verify the route that applies; do not assume a single national licence covers every lender.", "Read every page before signing, including the security agreement, payment authorization and any optional creditor insurance. Ask for a copy to review without pressure. Treat guaranteed-approval promises or urgent demands for unusual advance payments as reasons to pause and independently verify the lender, not as proof of a scam by themselves."], sourceLinks: [{ label: "FCAC personal-loan disclosures and protections", url: "https://www.canada.ca/en/financial-consumer-agency/services/loans/personal-loans.html" }] },
        { heading: "Plan for repayment and compare alternatives", body: ["Before borrowing, map the proposed payment against essential expenses and existing debt. Consider whether the purchase can be delayed, paid for from savings, or financed another way at a lower total cost. A balance transfer, line of credit or consolidation loan is not automatically cheaper: compare fees, the time needed to repay, and whether an asset becomes collateral.", "If you think you may miss a payment, contact the lender early and keep notes of what was agreed. A non-profit credit counsellor can explain general options and help you review a budget, but ask about fees and services before engaging one. Avoid sharing banking passwords or sending sensitive identity documents through unverified channels."] },
        { heading: "Read the agreement before authorizing payments", body: ["Check that the written agreement matches the offer you compared. Confirm the legal lender, amount advanced, payment dates, interest calculation, mandatory fees, late-payment terms, security interest and any automatic debit authorization. If the agreement includes optional insurance, add-ons or a separate service contract, ask for each document and cost separately. Do not assume a verbal description changes the written terms; request corrections in writing before signing.", "Keep a copy of the signed agreement, disclosure, payment schedule and lender contact details. If a payment is withdrawn incorrectly, or the lender changes an amount or date you do not recognize, contact the lender promptly through a verified channel and review your bank's dispute process. The correct complaint route depends on the type of institution and jurisdiction, so use the regulator identified for that lender rather than assuming every lender uses the same process."], sourceLinks: [{ label: "FCAC complaint process for banks", url: "https://www.canada.ca/en/financial-consumer-agency/services/complaints/file-complaint-financial-institution.html" }] },
        { heading: "Before you accept an offer", body: "Use this short checklist for each written offer.", checklist: { heading: "Borrowing decision checklist", items: ["I know the lender's legal name and the regulator or complaint process that applies.", "I have the written agreement and understand the rate, fees and total repayment.", "I know whether the rate can change and what happens after a missed payment.", "I understand whether a home, vehicle or other asset secures the debt.", "I reviewed optional insurance separately and know whether it is optional.", "The scheduled payment fits my budget with room for essential costs and emergencies.", "I compared at least one realistic alternative and the time needed to repay it."] } },
    ],
    faqs: [
      { question: "What should I compare when shopping for a personal loan?", answer: "Compare the amount advanced, rate and rate-change terms, fees, total repayment, payment schedule, security, optional add-ons, early-repayment rules and default terms." },
      { question: "Is a secured loan always cheaper?", answer: "No. Cost and terms depend on the borrower, lender and product, and a secured loan can put the pledged property at risk if the debt is not repaid." },
      { question: "Are personal-loan rules the same across Canada?", answer: "No. Federal rules apply to federally regulated institutions, while other lenders and products may be governed by provincial or territorial laws. Check the regulator for the specific lender and agreement." },
      { question: "Can a lender guarantee approval before checking my details?", answer: "A claim of guaranteed approval should prompt careful verification. Do not provide sensitive information or pay a fee until you have independently confirmed the lender and reviewed the written terms." },
      { question: "Does a lender have to offer credit insurance?", answer: "Creditor insurance is a separate product and is optional for a personal loan under FCAC guidance. Review its coverage, exclusions and cost independently before deciding." },
    ],
    sources: [{ name: "Financial Consumer Agency of Canada — Personal loans", url: "https://www.canada.ca/en/financial-consumer-agency/services/loans/personal-loans.html" }, { name: "Financial Consumer Agency of Canada — Lines of credit", url: "https://www.canada.ca/en/financial-consumer-agency/services/loans/loans-lines-credit.html" }, { name: "Financial Consumer Agency of Canada — Canadian oversight organizations", url: "https://www.canada.ca/en/financial-consumer-agency/corporate/federal-oversight-bodies-regulators.html" }, { name: "Financial Consumer Agency of Canada — Credit reports and scores", url: "https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score.html" }],
    related: [{ title: "Understanding Mortgages in Canada", slug: "understanding-mortgages-canada" }, { title: "Home Insurance in Canada", slug: "home-insurance-canada" }],
  },
  "home-insurance-canada": {
    title: "Home Insurance in Canada: Complete Guide", category: "HOME INSURANCE", description: "Learn the purpose of home insurance, common coverage terms and how to review limits, exclusions and deductibles.", published: "November 13, 2026", readTime: "8 min read",
    introduction: "Home insurance is a contract, and the policy wording determines what is insured, against which losses, for which people and up to what limits. A policy summary or a general article cannot confirm that a particular claim will be paid. This guide helps Canadian homeowners, condo owners and tenants prepare a useful policy review: identify the type of protection, check high-impact exclusions and limits, and ask the insurer or licensed representative about the risks specific to the property and province.",
    sections: [
        { heading: "Start with the policy type and insured people", body: ["Home insurance is not one standard package. Owner-occupied houses, condominium units, rented homes, tenant contents and seasonal properties can involve different forms of coverage. A condo corporation's insurance and an individual unit owner's policy serve different purposes; tenants generally insure belongings and liability rather than the building itself. Landlords and people who rent out a home should tell the insurer about the use of the property because an unreported change can affect coverage.", "On the declarations page, confirm the insured address, named insureds, occupancy, policy period and limits. Then check whether detached structures, improvements, storage areas or belongings temporarily away from home are included and subject to separate limits. The insurer's current policy wording and endorsements take priority over any general summary."], sourceLinks: [{ label: "FCAC home, condominium and tenant insurance overview", url: "https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html" }],
          table: { caption: "Coverage review starting points", headers: ["Situation", "Questions to check in the policy"], rows: [["Homeowner", "Is the dwelling, contents, outbuildings and liability shown with limits that reflect the property?"], ["Condo or strata unit owner", "What does the corporation insure, and what unit improvements, contents, liability or assessments require your own policy?"], ["Tenant", "Are belongings, personal liability and additional living expenses included, and what limits or exclusions apply?"], ["Landlord or short-term rental host", "Has the insurer been told about rental use, occupancy changes and any business activity?"]] } },
        { heading: "Understand covered causes, exclusions and water risks", body: ["Some policies describe named perils, while broader forms cover risks subject to listed exclusions. The labels and exact protections vary. Gradual wear, maintenance problems and sudden accidental damage are not interchangeable categories; do not assume a home policy pays for a problem simply because it caused physical damage.", "Water deserves a separate review. Sudden escape from plumbing, sewer backup, overland flooding and groundwater or seepage may be treated differently. Some protections may be optional, limited, excluded or unavailable based on the property and insurer. Ask about each cause in plain language and record the answer, endorsement name, limit and deductible. IBC is an industry association's consumer-information source; the actual policy and the relevant provincial regulator remain the controlling references for your situation."],
          checklist: { heading: "Water coverage questions", items: ["Is sudden plumbing escape covered, and what exclusions apply?", "Is sewer backup included or available as an endorsement?", "How does the policy define overland water or flood?", "Are groundwater, seepage, storm surge or surface runoff treated separately?", "Does a special deductible or sub-limit apply to any water loss?", "What mitigation steps or vacancy conditions does the policy require?"] } },
        { heading: "Limits, deductibles and settlement basis", body: ["A limit is the maximum amount payable for a covered item or loss, subject to policy terms. A deductible is the amount the insured must bear for a claim before eligible payment is calculated; a separate deductible or rule may apply to a particular loss. Ask the insurer to explain the arithmetic using the actual wording rather than relying on a generic example.", "For belongings, ask whether settlement is on a replacement-cost basis or actual cash value, which may account for depreciation. For the building, an insured rebuilding limit is not necessarily the same as the home's market value or municipal assessment. Ask how the insurer estimates rebuilding cost and how renovations, building materials, local labour costs and code requirements are reflected. Check sub-limits for valuables, tools, business property, watercraft or items kept off-site."], sourceLinks: [{ label: "FCAC home insurance deductibles and settlement options", url: "https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html" }],
          table: { caption: "Terms to locate in your policy", headers: ["Term", "Plain-language question"], rows: [["Limit", "What is the most the policy may pay for this property or type of loss?"], ["Deductible", "What amount do I pay, and does this loss have a separate deductible?"], ["Replacement cost", "What conditions must be met for repair or replacement-cost settlement?"], ["Actual cash value", "How can age, wear or depreciation affect a payment?"], ["Endorsement or rider", "What extra coverage or changed terms does this document add?"]] } },
        { heading: "Prepare a home inventory and claim record", body: ["An inventory is most useful before a loss. Record belongings room by room with a short description, make and model where available, approximate purchase date, receipts for higher-value items and clear photographs or video. Store a copy somewhere separate from the home, such as secure cloud storage or another location. Update it after major purchases or renovations.", "If damage occurs, first protect people and address immediate hazards. Follow emergency directions and take reasonable steps to prevent further damage when safe. Photograph the damage before cleanup if possible, keep receipts for urgent expenses, and contact the insurer promptly for claim instructions. Ask before disposing of damaged property unless keeping it creates a safety risk."],
          checklist: { heading: "Before and after a loss", items: ["Keep the policy, endorsements and insurer claim contact together.", "Save an off-site inventory with photos and receipts for important items.", "Know who to call for an emergency and how to report a claim.", "Document damage and temporary expenses when safe to do so.", "Keep repair estimates, invoices and all claim correspondence.", "Ask the adjuster before discarding items or authorizing non-emergency work."] } },
        { heading: "Review your policy at renewal and after changes", body: ["Review coverage when the policy renews and after renovations, a new household member, a change in occupancy, a home-based business or a rental arrangement. Ask whether the change affects the insured value, liability, exclusions or eligibility. Provincial insurance regulation and available products differ, so use the provincial regulator's consumer material and your insurer's written answers for location-specific decisions.", "A practical annual review can use three columns: what changed at the property, which policy detail may be affected, and who confirmed the answer. This creates a small record of unresolved questions without assuming that a premium change automatically means coverage has changed."],
          checklist: { heading: "Annual policy review", items: ["Confirm occupancy, residents and rental use are accurate.", "Update the insurer about additions, renovations or major equipment.", "Review dwelling, contents, liability and additional-living-expense limits.", "Check deductibles, exclusions, water endorsements and special item limits.", "Refresh the home inventory and emergency contact information."] } },
    ],
    faqs: [
      { question: "Does every home policy cover flooding?", answer: "No. Water coverage depends on the policy and endorsements. Ask separately about sewer backup, overland water, surface runoff and any special deductible or limit." },
      { question: "Is the home's market value the same as its insurance limit?", answer: "Not necessarily. Market value and rebuilding cost are different measures. Ask how the insurer estimates the cost to repair or rebuild the insured structure and what assumptions apply." },
      { question: "What is the difference between replacement cost and actual cash value?", answer: "Replacement-cost settlement generally concerns the cost to repair or replace under policy conditions. Actual cash value may account for depreciation. The definitions and claim conditions in your contract control." },
      { question: "Does a condo corporation's policy cover everything in my unit?", answer: "No. The corporation's policy and a unit owner's policy cover different interests. Check the corporation's insurance summary and ask a licensed representative about unit improvements, contents, liability and loss assessments." },
      { question: "Will making a claim raise my premium?", answer: "Pricing and renewal decisions depend on the insurer, jurisdiction, policy and circumstances. Ask your insurer how claims history may affect your contract." },
    ],
    sources: [{ name: "Financial Consumer Agency of Canada — Home insurance", url: "https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html" }, { name: "Insurance Bureau of Canada — Water damage and flood protection", url: "https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water" }, { name: "Insurance Bureau of Canada — Types of home coverage", url: "https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage" }],
    related: [{ title: "Window and Roof Replacement in Canada", slug: "window-roof-replacement" }, { title: "Car Insurance in Canada", slug: "car-insurance-canada" }],
  },
  "car-insurance-canada": {
    title: "Car Insurance in Canada: Complete Guide", category: "AUTO & CAR INSURANCE", description: "A Canadian overview of auto insurance, mandatory provincial coverage, optional protection and questions to ask when comparing policies.", published: "November 13, 2026", readTime: "8 min read",
    introduction: "Canadian auto insurance is shaped by provincial and territorial law, the policy contract, and the insurer or public plan that provides coverage. The same coverage label can have different details across jurisdictions, while requirements and claim systems can change. This guide explains the main concepts and gives you a quote-comparison worksheet. Use it as a starting point, then confirm the current rules and policy wording with the regulator and insurer for the vehicle's registration location.",
    sections: [
        { heading: "Mandatory coverage and provincial insurance systems", body: ["Every province and territory sets minimum auto-insurance requirements, but coverage names, limits, insurers and claim routes vary. The Insurance Bureau of Canada describes a mixed landscape: British Columbia, Manitoba and Saskatchewan require drivers to obtain mandatory minimum coverage through a government insurer, while other jurisdictions generally use private insurers for mandatory coverage. Québec divides some responsibilities between its public bodily-injury plan and private property-damage liability coverage. These are broad descriptions, not a substitute for current local rules.", "Use the regulator or public insurer for the province where the vehicle is registered. Check the effective date of any information you find, especially when a province has recently changed accident-benefit or claims rules. A move between provinces can require a new policy and different proof, limits or coverage choices."], sourceLinks: [{ label: "IBC province-by-province mandatory coverage overview", url: "https://www.ibc.ca/insurance-basics/auto/types-of-auto-coverage/mandatory-auto-insurance-requirements" }, { label: "FCAC provincial and territorial insurance regulators", url: "https://www.canada.ca/en/financial-consumer-agency/corporate/federal-oversight-bodies-regulators.html" }],
          table: { caption: "Examples of why local verification matters", headers: ["Jurisdictional example", "What to verify locally"], rows: [["British Columbia, Manitoba and Saskatchewan", "Which coverages are included in the public basic plan and where optional coverage can be purchased."], ["Québec", "How public bodily-injury compensation and private civil-liability/property coverage work together."], ["Other provinces and territories", "Current minimum limits, required coverages, insurer availability and claim process."], ["After moving or changing vehicle use", "Registration deadline, new policy requirements, garaging address and any business or rideshare use."]] } },
        { heading: "What the common coverage terms mean", body: ["Third-party liability can respond to covered claims that an insured driver is legally responsible for, up to the policy limit. Accident benefits provide specified benefits after an accident, subject to local rules, the policy and eligibility. Direct compensation property damage systems may let an insured claim certain vehicle damage through their own insurer when local conditions are met. None of these labels means every loss or injury is automatically paid.", "Collision or upset coverage generally concerns damage to the insured vehicle from a collision or overturning. Comprehensive coverage generally addresses specified non-collision losses, with the covered perils and exclusions defined by the contract. Some public plans package physical-damage protection differently. Check the declarations page, wording, deductibles and any endorsements rather than relying on a shorthand description."],
          table: { caption: "Coverage terms to compare", headers: ["Coverage label", "Question for your insurer"], rows: [["Third-party liability", "What limit applies, and what claims or drivers are excluded?"], ["Accident benefits", "Which benefits are included or optional here, and who qualifies?"], ["Direct compensation property damage", "When does this respond, and what deductible or opt-out rules apply?"], ["Collision or upset", "Which collision events are covered, what is the deductible, and how is a total loss valued?"], ["Comprehensive or specified perils", "Which non-collision events are included, excluded or limited?"], ["Endorsements", "What extra or changed coverage does each form add, and what does it cost?"]] } },
        { heading: "Build a comparable quote request", body: ["Insurance quotes only compare fairly when the information and selected coverage are similar. Provide accurate details about every regular driver, the vehicle identification and use, annual distance if requested, address, claims and convictions when asked. Do not omit a driver or describe personal use when the vehicle is used for delivery, rideshare or other business activity. Ask the insurer how each detail is used and how to correct an error.", "Compare the written coverage, not just the premium. Record the limits, deductibles, optional benefits, exclusions, endorsements, payment fees, cancellation terms and claims contact. If a quote is much cheaper, ask which coverage or assumption differs before choosing. Premiums depend on the individual, vehicle, location, insurer and chosen coverages; this guide does not estimate or predict a reader's price."],
          table: { caption: "Auto-insurance quote worksheet", headers: ["Comparison item", "Quote A", "Quote B"], rows: [["Insurer or public plan and policy term", "", ""], ["Mandatory limits and benefits", "", ""], ["Collision/comprehensive or included damage protection", "", ""], ["Deductibles and exclusions", "", ""], ["Endorsements and optional benefits", "", ""], ["Premium, payment fees and cancellation terms", "", ""], ["Claims reporting and roadside/repair arrangements", "", ""]] } },
        { heading: "Decide whether optional physical-damage coverage fits", body: ["For an older or lower-value vehicle, compare the annual cost of optional physical-damage coverage and its deductible with the amount you could reasonably pay to repair or replace the vehicle. For a financed or leased vehicle, the contract may require particular coverage. The insurer's total-loss valuation method, exclusions and settlement terms also matter. A simple comparison can organize the questions, but it cannot predict whether a future claim will be accepted or what a vehicle will be worth then.", "An Ontario-specific example illustrates why location matters: Ontario's regulator lists collision/upset and comprehensive as distinct optional coverages and explains their covered perils and limits. Other provinces may use different wording, packages or public-plan structures. Do not carry Ontario descriptions over to another jurisdiction without checking its regulator and policy."] },
        { heading: "After a collision: prepare without assuming the claim outcome", body: ["Know in advance how to report an emergency and a claim, which documents to keep, and whether your insurer has preferred repair or appraisal steps. After a collision, prioritize safety, contact emergency services where needed and follow the applicable police-reporting requirements. Exchange required information, record what happened when safe, and contact the insurer promptly for instructions. Local collision-reporting rules and timelines vary.", "Keep the policy number, insurer's claims contact, driver and vehicle documents, photos when safe, witness information and receipts for necessary expenses. Do not admit legal responsibility or sign a settlement you do not understand. Ask the insurer to explain coverage, deductibles, the claims process and any deadlines in your jurisdiction."],
          checklist: { heading: "Policy and collision checklist", items: ["Confirm the policy reflects all regular drivers and actual vehicle use.", "Keep proof of insurance and the claims contact accessible.", "Know local emergency and collision-reporting requirements.", "Document the scene only when it is safe and lawful to do so.", "Ask the insurer before authorizing non-emergency repairs.", "Keep claim communications, estimates and receipts together."] } },
    ],
    faqs: [
      { question: "Is auto insurance mandatory everywhere in Canada?", answer: "Yes. Each province and territory sets its own mandatory requirements and insurance system. Check the current local regulator or public insurer for exact coverage and limits." },
      { question: "Are collision and comprehensive coverage mandatory?", answer: "They are optional in many situations, but financing or leasing terms and public plans can affect what protection is included or required. Check your contract and local rules." },
      { question: "What should I compare between auto-insurance quotes?", answer: "Compare limits, benefits, deductibles, exclusions, optional endorsements, payment fees and claims arrangements, using the same accurate driver and vehicle details for every quote." },
      { question: "Can I use the same coverage choices after moving provinces?", answer: "Do not assume so. Requirements and policy terms vary. Contact your insurer and the regulator in the new jurisdiction before relying on an existing policy." },
      { question: "Does comprehensive cover every non-collision loss?", answer: "No. It covers only the perils and circumstances described in the policy, subject to exclusions, limits and deductibles." },
    ],
    sources: [{ name: "Insurance Bureau of Canada — Mandatory auto insurance requirements", url: "https://www.ibc.ca/insurance-basics/auto/types-of-auto-coverage/mandatory-auto-insurance-requirements" }, { name: "Insurance Bureau of Canada — Types of auto coverage", url: "https://www.ibc.ca/insurance-basics/auto/types-of-auto-coverage" }, { name: "Financial Services Regulatory Authority of Ontario — Optional and extra coverage (Ontario-specific)", url: "https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/optional-and-extra-coverage" }, { name: "Financial Consumer Agency of Canada — Canadian oversight organizations", url: "https://www.canada.ca/en/financial-consumer-agency/corporate/federal-oversight-bodies-regulators.html" }],
    related: [{ title: "Personal Loans in Canada", slug: "personal-loans-canada" }, { title: "Home Insurance in Canada", slug: "home-insurance-canada" }],
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles[slug] ?? expansionArticles[slug];
  const entry = publishedEntries.find((item) => item.slug === slug);
  const title = article ? (entry?.brief.seoTitle ?? `${article.title} | Home Logic`) : "Article Not Found";
  const description = article ? (entry?.brief.metaDescription ?? article.description) : "";

  return {
    title,
    description: article ? description : undefined,
    ...canonicalMetadata(`/search/article/${slug}`, title, description),
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles[slug] ?? expansionArticles[slug];
  if (!article) notFound();

  const entry = publishedEntries.find((item) => item.slug === slug);
  const category = entry ? categories.find((item) => item.slug === entry.category) : undefined;
  const categoryLabel = category?.name ?? article.category;
  const relatedArticles = article.related.filter((item) => articles[item.slug] || expansionArticles[item.slug]);
  const articleUrl = siteBaseUrl ? new URL(`/search/article/${slug}`, siteBaseUrl).toString() : undefined;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: entry?.publishedAt,
    dateModified: entry?.updatedAt,
    author: { "@type": "Organization", name: "Home Logic" },
    publisher: { "@type": "Organization", name: "Home Logic" },
    ...(articleUrl ? { mainEntityOfPage: articleUrl } : {}),
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 py-5 text-xs text-[#536170]"><Link href="/" className="hover:text-[#8e6938]">Home</Link><span>/</span>{category ? <Link href={`/category/${category.slug}`} className="hover:text-[#8e6938]">{category.name}</Link> : <Link href="/#categories" className="hover:text-[#8e6938]">Home &amp; Property Guides</Link>}<span>/</span><span className="text-[#172b46]">{article.title}</span></nav>
      </div>
      <section className="border-y border-[#e8e5df] bg-white">
        <div className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14">
          <p className="inline-flex rounded-md bg-[#f4ecdf] px-3 py-2 text-sm font-semibold text-[#765a33]">{categoryLabel}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight md:text-6xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#5c6670] md:text-xl">{article.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#ece9e3] pt-5 text-sm text-[#536170]"><span className="font-semibold text-[#34485b]">Home Logic</span><span>Published {article.published}</span>{entry?.updatedAt && <span>Last updated {new Date(`${entry.updatedAt}T00:00:00.000Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</span>}<span>{article.readTime}</span></div>
        </div>
      </section>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 md:px-8 lg:grid-cols-[260px_minmax(0,760px)] lg:justify-center lg:gap-14 lg:py-14">
        <aside className="h-fit lg:sticky lg:top-8">
          <nav aria-label="Table of contents" className="rounded-xl border border-[#e8e3da] bg-white p-5 shadow-[0_8px_28px_rgba(23,43,70,.04)]"><h2 className="text-sm font-bold ">In this guide</h2><ol className="mt-4 space-y-3 border-l border-[#e7ddcd] pl-4 text-sm leading-5 text-[#536170]"><li><a href="#introduction" className="hover:text-[#8e6938]">Introduction</a></li>{article.sections.map((section, index) => <li key={section.heading}><a href={`#section-${index}`} className="hover:text-[#8e6938]">{section.heading}</a></li>)}<li><a href="#faqs" className="hover:text-[#8e6938]">Frequently asked questions</a></li><li><a href="#sources" className="hover:text-[#8e6938]">Sources and references</a></li></ol></nav>
          <div className="mt-4 rounded-xl bg-[#172b46] p-5 text-white"><p className="text-xs font-bold  text-[#dfbd8b]">Explore Home Logic</p><p className="mt-2 text-sm leading-6 text-slate-200">Browse more Canadian consumer and home guides.</p><Link href="/search" className="mt-4 inline-block text-sm font-semibold text-white underline decoration-[#bd9860] underline-offset-4">Find a guide</Link></div>
        </aside>
        <article className="min-w-0">
          <section id="introduction" className="scroll-mt-8 rounded-xl border border-[#e8e3da] bg-white p-6 shadow-[0_8px_28px_rgba(23,43,70,.04)] md:p-9"><h2 className="text-2xl font-bold">Introduction</h2><p className="mt-4 text-[17px] leading-8 text-[#394653]">{article.introduction}</p></section>
          <div className="mt-8 space-y-3">{article.sections.map((section, index) => <section key={section.heading} id={`section-${index}`} className="scroll-mt-8 border-b border-[#e7e3dc] py-7 first:pt-2"><h2 className="mt-2 text-2xl font-bold leading-snug md:text-[28px]">{section.heading}</h2>{(Array.isArray(section.body) ? section.body : [section.body]).map((paragraph, paragraphIndex) => <p key={paragraphIndex} className="mt-4 text-base leading-8 text-[#46515c]">{paragraph}</p>)}{section.sourceLinks?.length ? <p className="mt-4 text-sm leading-6 text-[#536170]">Related guidance: {section.sourceLinks.map((source, sourceIndex) => <span key={source.url}>{sourceIndex > 0 ? "; " : ""}<a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172b46]">{source.label}</a></span>)}</p> : null}{section.table && <><div className="mt-6 overflow-x-auto rounded-xl border border-[#e5e0d7] bg-white" role="region" aria-label={section.table.caption} tabIndex={0}><table className="w-full min-w-[640px] border-collapse text-left text-sm"><caption className="px-4 py-3 text-left font-semibold text-[#34485b]">{section.table.caption}</caption><thead className="bg-[#f2f0eb] text-[#34485b]"><tr>{section.table.headers.map((header) => <th key={header} scope="col" className="border-y border-[#e5e0d7] px-4 py-3 font-bold">{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex} className="odd:bg-white even:bg-[#faf9f6]">{row.map((cell, cellIndex) => cell ? <td key={cellIndex} className="border-b border-[#eeeae3] px-4 py-3 align-top leading-6 text-[#46515c]">{cell}</td> : <td key={cellIndex} className="border-b border-[#eeeae3] px-4 py-3 align-top"><span className="sr-only">Enter a value</span></td>)}</tr>)}</tbody></table></div><p className="mt-2 text-xs text-[#536170] md:hidden">Swipe horizontally to read all columns.</p></>}{section.checklist && <div className="mt-6 rounded-xl border border-[#e8e3da] bg-white p-5 md:p-6"><h3 className="text-lg font-bold">{section.checklist.heading}</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-7 text-[#46515c]">{section.checklist.items.map((item) => <li key={item}>{item}</li>)}</ul></div>}</section>)}</div>
          <section id="faqs" className="scroll-mt-8 mt-10 rounded-xl border border-[#e8e3da] bg-white p-6 md:p-8"><h2 className="mt-2 text-2xl font-bold">Frequently asked questions</h2><div className="mt-4 divide-y divide-[#eeeae3]">{article.faqs.map((faq) => <div key={faq.question} className="py-5"><h3 className="font-bold leading-6 text-[#26394c]">{faq.question}</h3><p className="mt-2 text-[15px] leading-7 text-[#5b6670]">{faq.answer}</p></div>)}</div></section>
          <section id="sources" className="scroll-mt-8 mt-8 rounded-xl border border-[#e8e3da] bg-[#f2f0eb] p-6 md:p-8"><h2 className="mt-2 text-2xl font-bold">Sources and references</h2><p className="mt-2 text-sm leading-6 text-[#536170]">Consult the original guidance and confirm current requirements with the authorities relevant to your location.</p><ul className="mt-5 grid gap-3">{article.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 rounded-xl border border-[#e3ddd2] bg-white px-4 py-3 text-sm font-semibold text-[#315c80] transition hover:border-[#bd9860] hover:text-[#8e6938]"><span>{source.name}</span><span aria-hidden="true">↗</span></a></li>)}</ul><p className="mt-5 text-sm leading-6 text-[#536170]">Explore more Canadian government and established industry references in the <Link href="/resources" className="font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4">Home Logic Resources directory</Link>.</p></section>
          {relatedArticles.length > 0 && <section className="mt-10"><p className="text-sm font-semibold text-[#765a33]">Keep exploring</p><h2 className="mt-2 text-2xl font-bold">Related home topics</h2><p className="mt-2 text-sm leading-6 text-[#536170]">Continue with practical guides connected to this topic.</p><div className="mt-5 grid gap-4 sm:grid-cols-2">{relatedArticles.map((item) => <Link key={item.slug} href={`/search/article/${item.slug}`} className="group rounded-xl border border-[#e4dfd6] bg-white p-5 transition-colors hover:border-[#bd9860]"><span className="text-[11px] font-bold  text-[#765a33]">Home Logic Guide</span><span className="mt-2 block text-lg font-bold leading-6 text-[#20374d] group-hover:text-[#8e6938]">{item.title}</span><span className="mt-4 block text-sm font-semibold text-[#315c80]">Read guide</span></Link>)}</div></section>}
          <section className="mt-10 border-t border-[#e5e0d7] py-7"><h2 className="text-lg font-bold">Editorial disclaimer</h2><p className="mt-3 text-sm leading-7 text-[#536170]">Home Logic provides general educational information. This article is not a substitute for individualized financial, insurance, legal, engineering, safety or contractor advice. Products, policies, rules and requirements vary by provider and jurisdiction and may change. Verify important decisions with qualified professionals and relevant authorities. <Link href="/disclaimer" className="font-semibold text-[#315c80] underline underline-offset-4">Read our full disclaimer</Link>.</p></section>
        </article>
      </div>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </main>
  );
}
