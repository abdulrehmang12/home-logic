export type Category = {
  name: string;
  slug: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  related: string[];
  overview: string[];
};

export const categories: Category[] = [
  { name: "Mortgages & Home Loans", slug: "mortgages-home-loans", shortName: "Mortgages", description: "Understand Canadian mortgage products, home financing, lending terms and the questions to ask before borrowing.", seoTitle: "Mortgages & Home Loans in Canada", seoDescription: "Explore clear Canadian guides to mortgages, home loans, refinancing, pre-approval and home equity financing.", related: ["personal-loans", "property"], overview: ["Buying a home often involves comparing a range of mortgage terms, payment structures and lender requirements. Our guides explain common concepts in plain language and point readers to Canadian public resources.", "Mortgage rules and products can change, and eligibility depends on the borrower, property and lender. Confirm current terms directly with a federally or provincially regulated financial institution or a licensed mortgage professional."] },
  { name: "Personal Loans & Financing", slug: "personal-loans", shortName: "Personal Loans", description: "Learn about personal borrowing, repayment, interest, credit and common financing choices in Canada.", seoTitle: "Personal Loans & Financing in Canada", seoDescription: "Canadian educational guides to personal loans, interest, credit and borrowing options.", related: ["mortgages-home-loans", "auto-insurance"], overview: ["Personal financing products differ in cost, security, repayment terms and risks. These explainers help readers compare features and understand the questions to ask before accepting a credit offer.", "Home Logic is an independent publisher, not a lender, credit broker or financial adviser. Review all disclosures and consider independent advice for decisions that affect your finances."] },
  { name: "Home Insurance", slug: "home-insurance", shortName: "Home Insurance", description: "Explore home insurance coverage, exclusions, deductibles, water damage and claims for Canadian properties.", seoTitle: "Home Insurance in Canada", seoDescription: "Learn about Canadian home insurance coverage, deductibles, water damage and claims.", related: ["property", "roofing-windows"], overview: ["Home insurance contracts vary by insurer, province, property and selected coverage. Our educational guides explain common terms and help homeowners prepare questions for their insurer or licensed representative.", "A summary cannot determine whether a particular loss is covered. Your policy wording, endorsements, facts of the loss and provincial rules matter; contact your insurer for advice about a claim."] },
  { name: "Auto & Car Insurance", slug: "auto-insurance", shortName: "Auto Insurance", description: "Understand Canadian auto insurance coverage, provincial differences, premiums and what to do after a collision.", seoTitle: "Auto & Car Insurance in Canada", seoDescription: "Canadian guides to auto insurance coverage, provincial requirements, premiums and claims.", related: ["personal-loans", "property"], overview: ["Auto insurance requirements and systems vary across Canada. The guides in this section explain broad concepts while directing readers to provincial regulators and insurers for current details.", "Coverage, claims processes and premiums depend on location, policy wording and individual circumstances. Confirm mandatory coverage and advice with your provincial or territorial regulator and a licensed insurance representative."] },
  { name: "Roofing, Windows & Home Repairs", slug: "roofing-windows", shortName: "Roofing & Windows", description: "Plan roof, window and exterior repairs with practical guidance on materials, maintenance and Canadian weather.", seoTitle: "Roofing, Windows & Home Repairs", seoDescription: "Practical Canadian guides to roof replacement, window upgrades and home repairs.", related: ["home-renovation", "heating-cooling", "home-insurance"], overview: ["A building-envelope project starts with understanding the existing condition, local climate and the scope of work. Our guides help homeowners compare options and prepare useful questions for qualified contractors.", "Roofing and window work can involve fall, electrical, moisture and structural hazards. Follow manufacturer instructions, local permit requirements and qualified professional guidance."] },
  { name: "Heating, Cooling & Energy Efficiency", slug: "heating-cooling", shortName: "Heating & Cooling", description: "Learn about Canadian home heating, cooling, heat pumps, insulation and energy efficiency.", seoTitle: "Heating, Cooling & Energy Efficiency", seoDescription: "Canadian guides to heat pumps, furnaces, air conditioning, insulation and home energy.", related: ["roofing-windows", "home-renovation", "smart-home"], overview: ["Heating and cooling needs vary with climate, building design, fuel availability and household preferences. We explain how common systems work and what to consider when evaluating upgrades.", "Equipment performance and program eligibility change over time. Consult Natural Resources Canada, your utility, local authorities and qualified contractors for current guidance specific to your home."] },
  { name: "Home Improvement & Renovations", slug: "home-renovation", shortName: "Renovations", description: "Plan Canadian home renovations, permits, project scopes, contractor questions and ongoing maintenance.", seoTitle: "Home Improvement & Renovations in Canada", seoDescription: "Planning guides for Canadian home renovations, permits, maintenance and improvement projects.", related: ["roofing-windows", "heating-cooling", "property"], overview: ["A renovation plan should account for the existing building, project scope, budget, schedule, permits and qualified trades. Our resources help homeowners organize decisions before work begins.", "Permit rules and construction requirements are set by local authorities and may vary substantially. Contact your municipality and licensed professionals before undertaking regulated or safety-critical work."] },
  { name: "Smart Homes & Security", slug: "smart-home", shortName: "Smart Homes", description: "Explore connected home devices, smart thermostats, security systems, privacy and device maintenance.", seoTitle: "Smart Homes & Security", seoDescription: "Guides to smart home technology, connected security, thermostats and privacy for Canadian homes.", related: ["heating-cooling", "home-renovation"], overview: ["Connected devices can support convenience, monitoring and energy management, but they also depend on reliable setup, software support and careful account security. Our guides focus on practical use and maintenance.", "Device features and security support vary by manufacturer and model. Check current documentation and privacy settings before connecting a product to your home network."] },
  { name: "Canadian Property & Homeownership", slug: "property", shortName: "Property", description: "Navigate Canadian homeownership, property maintenance, seasonal preparation and local responsibilities.", seoTitle: "Canadian Property & Homeownership", seoDescription: "Practical information about owning, maintaining and caring for property in Canada.", related: ["mortgages-home-loans", "home-insurance", "home-renovation"], overview: ["Owning property brings recurring maintenance, insurance, financing and local compliance decisions. These guides help readers understand common responsibilities and find authoritative Canadian resources.", "Legal and municipal requirements vary by jurisdiction and property type. Verify specific obligations with the responsible authority or a qualified professional."] },
];

export type KeywordBrief = {
  status: "provisional-awaiting-ahrefs";
  country: "Canada";
  primaryKeyword: string;
  secondaryKeywords: string[];
  longTailKeywords: string[];
  questions: string[];
  intent: "Informational" | "Commercial investigation";
  ahrefs: { searchVolume: number | null; keywordDifficulty: number | null; trafficPotential: number | null; parentTopic: string | null; competingPages: string[] };
  seoTitle: string;
  metaDescription: string;
  outline: string[];
  internalLinks: string[];
  sources: string[];
};

export type EditorialEntry = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  image?: { src: string; alt: string; creditName?: string; sourceName?: string; sourceUrl?: string };
  keywords: string[];
  status: "published" | "planned";
  publishedAt?: string;
  updatedAt?: string;
  readTime?: string;
  brief: KeywordBrief;
};

const sourceSets: Record<string, string[]> = {
  "mortgages-home-loans": ["https://www.canada.ca/en/financial-consumer-agency/services/mortgages.html", "https://www.cmhc-schl.gc.ca/consumers/home-buying"],
  "personal-loans": ["https://www.canada.ca/en/financial-consumer-agency/services/loans/personal-loans.html", "https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score.html", "https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-consolidation.html", "https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-help.html", "https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/your-debts-are-getting-out-control", "https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/you-owe-money/compare-debt-solutions"],
  "home-insurance": ["https://www.ibc.ca/insurance-basics/home", "https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water"],
  "auto-insurance": ["https://www.ibc.ca/insurance-basics/auto", "https://www.ibc.ca/insurance-basics/auto/types-of-auto-coverage/mandatory-auto-insurance-requirements"],
  "roofing-windows": ["https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/keeping-heat.html", "https://nrc.canada.ca/en/certifications-evaluations-standards/canadian-construction-materials-centre"],
  "heating-cooling": ["https://natural-resources.canada.ca/energy-efficiency/energy-star/heating-cooling-heat-pump", "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/make-your-home-more-energy-efficient.html"],
  "home-renovation": ["https://www.canada.ca/en/services/business/permits/federally-regulated-business-activities/provincial-municipal-licences.html", "https://nrc.canada.ca/en/certifications-evaluations-standards/canadian-construction-materials-centre", "https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/home-renovations", "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html"],
  "smart-home": ["https://www.cyber.gc.ca/en/guidance/internet-things-iot-security-itsap00012", "https://www.cyber.gc.ca/en/guidance/routers-cyber-security-best-practices-itsap80019"],
  property: ["https://www.cmhc-schl.gc.ca/consumers/home-buying", "https://www.canada.ca/en/services/finance/manage.html", "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html", "https://natural-resources.canada.ca/stories/spotlight-energy-efficiency/guide-maintaining-your-home-heating-cooling-system"],
};

const outlineByCategory: Record<string, string[]> = {
  "mortgages-home-loans": ["How the product works in Canada", "Costs, terms and risks to compare", "Questions to ask a lender or broker", "Provincial and federal considerations"],
  "personal-loans": ["How the borrowing option works", "Rates, fees and repayment terms", "How to compare offers", "Risks and alternatives"],
  "home-insurance": ["How the coverage works", "Common limits, exclusions and endorsements", "Questions to ask your insurer", "How provincial context can matter"],
  "auto-insurance": ["How the coverage works in Canada", "Provincial differences and policy terms", "How to compare protection", "Claims and next steps"],
  "roofing-windows": ["Assess the existing condition", "Compare materials and project options", "Plan contractors, permits and timing", "Maintenance and safety considerations"],
  "heating-cooling": ["How the system works", "Climate and home factors", "Installation, operation and maintenance", "Questions for a qualified contractor"],
  "home-renovation": ["Define scope and priorities", "Permits, codes and qualified trades", "Budget, contracts and schedule", "Safety and project closeout"],
  "smart-home": ["How the technology works", "Compatibility, setup and privacy", "Maintenance and security", "Choosing an approach for your home"],
  property: ["What Canadian owners should know", "Planning and recurring responsibilities", "Local rules and professional help", "Practical checklist"],
};

const topicRows: [string, string, string, string[]][] = [
  ["Understanding Mortgages in Canada", "mortgages-home-loans", "mortgages in Canada", ["how Canadian mortgages work", "mortgage term and amortization Canada"]],
  ["Fixed vs Variable Mortgage Rates in Canada", "mortgages-home-loans", "fixed vs variable mortgage Canada", ["fixed or variable mortgage pros and cons Canada", "what happens when variable mortgage rates change"]],
  ["First-Time Home Buyer Guide in Canada", "mortgages-home-loans", "first-time home buyer Canada", ["steps to buy a first home in Canada", "first home costs and mortgage Canada"]],
  ["Mortgage Refinancing Explained", "mortgages-home-loans", "mortgage refinancing Canada", ["when to refinance a mortgage Canada", "mortgage refinance costs and penalties"]],
  ["Mortgage Pre-Approval: What Buyers Should Know", "mortgages-home-loans", "mortgage pre-approval Canada", ["what documents for mortgage preapproval Canada", "does mortgage preapproval guarantee approval"]],
  ["Home Equity Loans and HELOCs Explained", "mortgages-home-loans", "HELOC Canada", ["home equity loan vs HELOC Canada", "HELOC risks and repayment Canada"]],
  ["Personal Loans in Canada: A Complete Guide", "personal-loans", "personal loans Canada", ["how personal loans work Canada", "questions to ask before taking a personal loan"]],
  ["Understanding Loan Interest and Repayment", "personal-loans", "loan interest and repayment Canada", ["how loan interest is calculated Canada", "loan payment schedule and total cost"]],
  ["Debt Consolidation in Canada: Options, Costs and Risks", "personal-loans", "debt consolidation Canada", ["debt consolidation options Canada", "compare debt consolidation costs Canada"]],
  ["How Credit Scores Affect Borrowing", "personal-loans", "credit score borrowing Canada", ["how lenders use credit scores Canada", "check your credit report Canada"]],
  ["Secured vs Unsecured Loans", "personal-loans", "secured vs unsecured loan Canada", ["difference between secured and unsecured loans", "risks of secured borrowing Canada"]],
  ["Home Insurance in Canada: Complete Guide", "home-insurance", "home insurance Canada", ["how home insurance works in Canada", "compare Canadian home insurance policies"]],
  ["What Does Home Insurance Usually Cover?", "home-insurance", "what does home insurance cover Canada", ["home insurance exclusions Canada", "home insurance policy wording explained"]],
  ["Understanding Home Insurance Deductibles", "home-insurance", "home insurance deductible Canada", ["how a home insurance deductible works", "choosing a home insurance deductible Canada"]],
  ["Water Damage and Home Insurance", "home-insurance", "water damage home insurance Canada", ["does home insurance cover flooding Canada", "sewer backup water coverage endorsement Canada"]],
  ["How to Prepare a Home Insurance Claim", "home-insurance", "home insurance claim Canada", ["steps after home damage insurance claim", "documents for home insurance claim Canada"]],
  ["Car Insurance in Canada: Complete Guide", "auto-insurance", "car insurance Canada", ["how auto insurance works by province Canada", "mandatory car insurance Canada"]],
  ["Understanding Auto Insurance Coverage", "auto-insurance", "auto insurance coverage Canada", ["third party liability coverage Canada explained", "optional auto insurance coverage Canada"]],
  ["Factors That Affect Car Insurance Premiums", "auto-insurance", "car insurance premiums Canada factors", ["what affects auto insurance price Canada", "compare car insurance quotes fairly"]],
  ["What to Do After a Car Accident", "auto-insurance", "what to do after car accident Canada", ["steps after collision Canada insurance", "reporting a car accident by province Canada"]],
  ["Comprehensive vs Collision Coverage", "auto-insurance", "comprehensive vs collision insurance Canada", ["what collision insurance covers Canada", "what comprehensive auto insurance covers"]],
  ["Canadian Roof Replacement Guide", "roofing-windows", "roof replacement Canada", ["plan a roof replacement Canada", "questions to ask roofing contractor Canada"]],
  ["Roof Repair vs Roof Replacement", "roofing-windows", "roof repair vs replacement Canada", ["when to repair or replace roof Canada", "roof inspection warning signs Canada"]],
  ["Understanding Roofing Materials", "roofing-windows", "roofing materials Canada", ["compare asphalt and metal roofing Canada", "roof material climate considerations Canada"]],
  ["Window Replacement in Canada", "roofing-windows", "window replacement Canada", ["planning window replacement Canadian home", "window contractor questions Canada"]],
  ["Energy-Efficient Windows Explained", "roofing-windows", "energy efficient windows Canada", ["window energy ratings Canada", "choose efficient windows for Canadian climate"]],
  ["Heat Pumps in Canada", "heating-cooling", "heat pumps Canada", ["how heat pumps work in Canadian climate", "heat pump home suitability Canada"]],
  ["Furnaces vs Heat Pumps", "heating-cooling", "furnace vs heat pump Canada", ["compare furnace and heat pump for Canadian home", "heat pump furnace backup system Canada"]],
  ["Understanding Home Heating Costs", "heating-cooling", "home heating costs Canada", ["what affects home heating energy use Canada", "reduce heating energy use safely"]],
  ["Air Conditioning Systems for Canadian Homes", "heating-cooling", "air conditioning Canada home", ["central air vs heat pump Canada", "choose air conditioner for Canadian home"]],
  ["Home Insulation and Energy Efficiency", "heating-cooling", "home insulation Canada", ["where to insulate Canadian home", "air sealing and ventilation Canada"]],
  ["Canadian Home Winter Preparation", "property", "prepare home for winter Canada", ["Canadian home winter maintenance checklist", "protect pipes and exterior before winter"]],
  ["Basement Renovation Planning", "home-renovation", "basement renovation Canada", ["plan basement renovation permits Canada", "basement moisture checks before renovation"]],
  ["Kitchen Renovation Planning", "home-renovation", "kitchen renovation Canada", ["plan kitchen renovation contractor Canada", "kitchen renovation permits and electrical Canada"]],
  ["Home Maintenance Checklist for Canadian Homeowners", "property", "home maintenance checklist Canada", ["seasonal home maintenance checklist Canada", "annual home maintenance tasks Canada"]],
  ["Bathroom Renovation Planning in Canada", "home-renovation", "bathroom renovation planning Canada", ["bathroom renovation contractor questions Canada", "bathroom ventilation renovation Canada"]],
  ["Understanding Home Renovation Permits", "home-renovation", "home renovation permits Canada", ["when do I need a renovation permit Canada", "check municipal building permit requirements"]],
  ["Smart Home Technology Guide", "smart-home", "smart home technology Canada", ["plan a smart home system", "smart home privacy and security basics"]],
  ["Smart Thermostats", "smart-home", "smart thermostat Canada", ["smart thermostat compatibility furnace Canada", "smart thermostat setup and privacy"]],
  ["Home Security Cameras", "smart-home", "home security cameras Canada", ["home camera privacy considerations Canada", "install home security camera without privacy issues"]],
  ["Smart Home Energy Management", "smart-home", "smart home energy management Canada", ["monitor household energy use smart home", "home energy monitoring devices Canada"]],
];

function buildBrief(title: string, category: Category, primary: string, related: string[]): KeywordBrief {
  const questions = [`What should Canadian consumers know about ${primary}?`, `How can readers compare options for ${primary}?`, `What Canadian or provincial rules apply to ${category.shortName.toLowerCase()}?`];
  const descriptionTopic = title
    .replace(/\s+in Canada(?::\s+(?:A )?Complete Guide)?$/i, "")
    .replace(/\s+for Canadian (?:Homeowners|Homes)$/i, "")
    .replace(/:\s+(?:A )?Complete Guide$/i, "")
    .replace(/\s+Guide$/i, "")
    .toLocaleLowerCase();
  return {
    status: "provisional-awaiting-ahrefs", country: "Canada", primaryKeyword: primary,
    secondaryKeywords: related,
    longTailKeywords: related.map((keyword) => `${keyword} guide for Canadians`),
    questions, intent: "Informational",
    ahrefs: { searchVolume: null, keywordDifficulty: null, trafficPotential: null, parentTopic: null, competingPages: [] },
    seoTitle: `${title}`,
    metaDescription: `A practical Canadian guide to ${descriptionTopic}, with key considerations, questions to ask and details to verify.`,
    outline: outlineByCategory[category.slug],
    internalLinks: category.related,
    sources: sourceSets[category.slug],
  };
}

const publishedRows: [string, string, string, string, string[]][] = [
  ["window-roof-replacement", "Window and Roof Replacement in Canada", "roofing-windows", "A practical overview of window and roof replacement choices, Canadian weather factors and contractor planning.", ["window and roof replacement Canada", "roof window replacement Canada", "roof financing Canada", "skylight replacement Canada"]],
  ["ice-damming-window-ratings-canada", "Ice Damming and Window Energy Ratings in Canada", "roofing-windows", "Understand attic heat and ice dams, compare Canadian window ratings, and verify repair, insurance and warranty details.", ["ice dam prevention Canada", "window energy ratings Canada", "ER U-factor SHGC windows", "attic air sealing ice dams"]],
  ["smart-home-repair", "Smart Home Repair and Maintenance Guide", "smart-home", "Troubleshooting, device upkeep and account security for connected home devices.", ["smart home repair", "smart device troubleshooting", "connected home maintenance"]],
  ["smart-water-leak-shutoff-canada", "Smart Water Leak Shutoff Systems in Canada", "smart-home", "Compare whole-home shutoff valves, point-of-use leak sensors and winter readiness before selecting connected water protection.", ["smart water shutoff Canada", "automatic water shutoff valve Canada", "water leak sensor insurance discount Canada", "freeze sensor pipes Canada"]],
  ["home-heating-guide", "Home Heating Guide for Canadian Homeowners", "heating-cooling", "An introduction to common Canadian home heating systems and efficiency considerations.", ["home heating Canada", "Canadian heating systems", "home heating efficiency"]],
  ["home-insulation-guide", "Home Insulation Guide for Canadian Homes", "heating-cooling", "Understand insulation, air sealing, ventilation and planning an energy retrofit.", ["house insulation Canada", "insulation types and R-values Canada", "attic wall foundation insulation"]],
  ["understanding-mortgages-canada", "Understanding Mortgages in Canada", "mortgages-home-loans", "Learn how mortgage terms, amortization, interest rates and lender qualification fit together in Canada.", ["mortgage Canada", "Canadian mortgage terms", "mortgage term vs amortization"]],
  ["first-time-home-buyer-guide-canada", "First-Time Home Buyer Guide in Canada", "mortgages-home-loans", "Plan a first home purchase in Canada, from budgeting and financing through offers, closing and moving in.", ["first time home buyer guide Canada", "home buying process Canada", "steps to buying a house for the first time Canada", "first home costs and mortgage Canada", "mortgage pre-approval Canada", "closing costs home purchase Canada", "home inspection offer conditions Canada", "FHSA and Home Buyers' Plan Canada"]],
  ["first-time-home-buyer-closing-costs-canada", "First-Time Home Buyer Closing Costs in Canada by Province (2026)", "mortgages-home-loans", "Estimate first-home closing costs across Canada, including provincial transfer taxes, buyer rebates, legal fees, mortgage insurance tax and federal savings programs.", ["first time home buyer closing costs Canada", "closing costs by province Canada", "first time buyer land transfer tax rebate", "cash to close first home Canada", "closing costs 2026 Canada"]],
  ["home-inspection-guide-canada", "Home Inspection Guide in Canada: What Buyers Need to Know", "property", "Prepare for a pre-purchase home inspection, understand its limits and organize practical next steps for a Canadian property.", ["home inspection Canada", "what does a home inspection include Canada", "how to choose a home inspector Canada", "home inspection checklist for buyers", "home inspection report next steps"]],
  ["tenant-insurance-guide-canada", "Tenant Insurance in Canada: Coverage, Costs and What Renters Need to Know", "home-insurance", "Understand renters insurance, compare coverage and prepare questions before choosing a tenant policy in Canada.", ["tenant insurance Canada", "renters insurance Canada", "tenant insurance coverage and exclusions", "tenant insurance quote comparison", "tenant insurance moving checklist"]],
  ["personal-loans-canada", "Personal Loans in Canada: A Complete Guide", "personal-loans", "Compare common personal loan features, interest costs, fees, security and repayment before borrowing.", ["personal loans Canada", "consumer loans Canada", "long-term personal loans Canada", "compare personal loan offers"]],
  ["home-insurance-canada", "Home Insurance in Canada: Complete Guide", "home-insurance", "Understand common home insurance protections, exclusions, deductibles and questions to ask your insurer.", ["home insurance Canada", "dwelling coverage Canada", "home insurance deductibles and limits"]],
  ["car-insurance-canada", "Car Insurance in Canada: Complete Guide", "auto-insurance", "A Canadian overview of mandatory auto coverage, optional protection and provincial differences.", ["how car insurance works in Canada", "car insurance deductible Canada", "mandatory car insurance by province"]],
  ["winter-tire-insurance-rules-canada", "Winter Tire Insurance Rules in Canada: Province-by-Province Guide", "auto-insurance", "Compare Québec's winter tire law, B.C.'s designated-highway rules and Ontario's insurance discount requirement before changing tires.", ["winter tire insurance rules Canada", "winter tire discount Ontario", "winter tires required Quebec dates", "BC winter tire rules"]],
  ["home-maintenance-checklist-canada", "Home Maintenance Checklist for Canadian Homeowners", "property", "Build a property-specific maintenance plan, spot changes early and organize safe next steps for a Canadian home.", ["home maintenance Canada", "home maintenance checklist", "Canadian home maintenance plan"]],
  ["bathroom-renovation-planning-canada", "Bathroom Renovation Planning in Canada", "home-renovation", "Plan a Canadian bathroom renovation around moisture control, project scope, local requirements and comparable contractor quotes.", ["bathroom renovation Canada", "bathroom renovation planning", "bathroom renovation contractor questions"]],
  ["basement-finishing-waterproofing-canada", "Finishing a Basement in Canada: Moisture, Code and Costs", "home-renovation", "Plan a Canadian basement finish around moisture screening, foundation drainage, locally adopted code, insurance questions and comparable project quotes.", ["finishing a basement in Canada", "basement waterproofing Canada", "basement moisture test", "basement bedroom egress Canada", "basement insulation assembly"]],
  ["debt-consolidation-canada", "Debt Consolidation in Canada: Options, Costs and Risks", "personal-loans", "Compare Canadian debt consolidation options, total costs, secured borrowing risks and next steps if a new loan is not suitable.", ["debt consolidation Canada", "debt consolidation options", "debt consolidation costs and risks"]],
  ["closing-costs-buying-house-canada", "Closing Costs When Buying a House in Canada: A Complete Guide", "property", "Estimate the cash needed to complete a Canadian home purchase, including regional transfer taxes, legal costs, adjustments and new-home tax rebates.", ["closing costs when buying a house in Canada", "closing costs Canada", "first-time home buyer closing costs Canada", "land transfer tax Canada", "closing costs Ontario"]],
  ["mortgage-renewal-canada", "Mortgage Renewal in Canada: A Complete Guide for Homeowners", "mortgages-home-loans", "Prepare for mortgage renewal in Canada by comparing offers, negotiating terms, understanding switches and reviewing costs before maturity.", ["mortgage renewal Canada", "when to renew mortgage in Canada", "mortgage renewal process Canada", "switch mortgage lenders at renewal Canada", "mortgage renewal vs refinancing"]],
  ["heloc-canada", "Home Equity Line of Credit in Canada: A Complete Guide for Homeowners", "mortgages-home-loans", "Understand how a Canadian HELOC works, including eligibility, borrowing limits, costs, repayment choices and risks before borrowing against home equity.", ["HELOC Canada", "home equity line of credit Canada", "how does a HELOC work", "HELOC eligibility Canada", "HELOC borrowing limit", "HELOC interest rates", "HELOC repayment", "HELOC risks"]],
  ["property-taxes-canada", "Property Taxes in Canada Explained: How They Are Calculated and What Homeowners Pay", "mortgages-home-loans", "Understand how Canadian property taxes are assessed and calculated, why bills differ by location, how to pay them and where to find relief or challenge an assessment.", ["property taxes in Canada", "how property taxes are calculated", "Canadian property tax rates", "property assessment Canada", "property tax bill Canada", "property tax appeal Canada"]],
  ["buying-a-condo-canada", "Buying a Condo in Canada: Condo Fees, Reserve Funds and Hidden Costs to Check", "property", "Compare condo fees, reserve planning, building records and recurring costs before buying a resale or pre-construction condo in Canada.", ["buying a condo in Canada", "condo fees Canada", "condo reserve fund", "condo status certificate", "Form B strata certificate", "special assessment condo", "condo buying checklist"]],
  ["property-line-disputes-canada", "Property Line Disputes in Canada: Boundary Issues, Fences and Neighbour Disagreements", "property", "Understand how to approach a Canadian boundary dispute, when to consult a land surveyor, how fence rules differ by jurisdiction and what buyers should verify.", ["property line dispute Canada", "property boundary dispute", "land survey Canada", "fence dispute Canada", "neighbour property line dispute", "boundary survey Canada", "fence encroachment Canada"]],
  ["heat-pump-rebates-canada-2026-2027", "Heat Pump Rebates in Canada: 2026-2027 Programs and Deadlines", "heating-cooling", "A current guide to the announced National Heat Pump Rebate, closed Greener Homes programs, provincial supports and records homeowners should keep.", ["heat pump rebates", "heat pump rebate Canada", "National Heat Pump Rebate", "2027 heat pump rebate", "Canada Greener Homes Grant closed", "Canada Greener Homes Loan closed", "Canada Greener Homes Affordability Program"]],
  ["cmhc-eco-plus-eco-improvement-canada", "CMHC Eco Plus and Eco Improvement: Who May Qualify for a 25% Refund", "mortgages-home-loans", "Compare CMHC Eco Plus for eligible efficient new homes with Eco Improvement for qualifying upgrades, including insurance, documents and application timing.", ["CMHC Eco Refund", "CMHC Eco Plus", "CMHC Eco Improvement", "CMHC 25% mortgage insurance premium refund", "energy efficient home Canada"]],
  ["heloc-vs-refinance-canada", "HELOC vs. Mortgage Refinance in Canada: Compare Costs, Access and Risk", "mortgages-home-loans", "Compare a revolving home equity line of credit with refinancing a Canadian mortgage, including qualification, penalties, rates, repayment and total interest.", ["HELOC vs Refinance", "HELOC vs mortgage refinance Canada", "home equity line of credit or refinance", "home renovation financing Canada", "borrow against home equity"]],
  ["land-transfer-tax-rebates-canada", "Land Transfer Tax in Canada: Provincial Rates and First-Time Buyer Relief", "property", "Compare provincial and municipal property transfer taxes, registration charges and current first-time homebuyer relief across Canada.", ["land transfer tax Canada", "land transfer tax rebate first time home buyer", "property transfer tax by province", "first time buyer land transfer tax exemption", "welcome tax Quebec", "deed transfer tax Nova Scotia"]],
  ["home-insurance-coverage-canada", "Home Insurance Coverage in Canada: Water, Roofs, Deductibles and Claims", "home-insurance", "Review Canadian home insurance essentials, sewer backup and overland water options, roof-age questions, deductibles and claim records.", ["home insurance coverage Canada", "sewer backup insurance Canada", "overland water coverage Canada", "home insurance roof age", "home insurance deductible Canada", "home insurance claim documentation"]],
  ["winterize-canadian-home-before-freeze-up", "Winterize a Canadian Home Before Freeze-Up: A Practical Checklist", "property", "Prepare plumbing, heating, alarms, drainage and insurance records before freezing weather reaches your Canadian home.", ["winterize home Canada", "winterizing a Canadian home", "prepare house for winter Canada", "prevent frozen pipes", "winter home maintenance checklist", "winter home insurance checklist"]],
];

const publishedReadTimes: Record<string, string> = {
  "window-roof-replacement": "10 min read",
  "ice-damming-window-ratings-canada": "10 min read",
  "smart-home-repair": "9 min read",
  "smart-water-leak-shutoff-canada": "9 min read",
  "home-heating-guide": "8 min read",
  "home-insulation-guide": "9 min read",
  "understanding-mortgages-canada": "9 min read",
  "first-time-home-buyer-guide-canada": "14 min read",
  "first-time-home-buyer-closing-costs-canada": "14 min read",
  "home-inspection-guide-canada": "17 min read",
  "tenant-insurance-guide-canada": "17 min read",
  "personal-loans-canada": "9 min read",
  "home-insurance-canada": "10 min read",
  "car-insurance-canada": "10 min read",
  "winter-tire-insurance-rules-canada": "8 min read",
  "home-maintenance-checklist-canada": "6 min read",
  "bathroom-renovation-planning-canada": "6 min read",
  "basement-finishing-waterproofing-canada": "12 min read",
  "debt-consolidation-canada": "6 min read",
  "closing-costs-buying-house-canada": "12 min read",
  "mortgage-renewal-canada": "13 min read",
  "heloc-canada": "13 min read",
  "property-taxes-canada": "14 min read",
  "buying-a-condo-canada": "13 min read",
  "property-line-disputes-canada": "13 min read",
  "heat-pump-rebates-canada-2026-2027": "10 min read",
  "cmhc-eco-plus-eco-improvement-canada": "8 min read",
  "heloc-vs-refinance-canada": "10 min read",
  "land-transfer-tax-rebates-canada": "13 min read",
  "home-insurance-coverage-canada": "11 min read",
  "winterize-canadian-home-before-freeze-up": "12 min read",
};

const publishedImages: Record<string, EditorialEntry["image"]> = {
  "window-roof-replacement": { src: "/images/guides/window-roof-replacement.svg", alt: "Canadian home roof and window upgrades editorial illustration for window and roof replacement in canada" },
  "ice-damming-window-ratings-canada": { src: "/images/guides/ice-damming-window-ratings-canada.svg", alt: "Canadian home roof and window upgrades editorial illustration for ice damming and window energy ratings in canada" },
  "smart-home-repair": { src: "/images/guides/smart-home-repair.svg", alt: "Connected Canadian home technology editorial illustration for smart home repair and maintenance guide" },
  "smart-water-leak-shutoff-canada": { src: "/images/guides/smart-water-leak-shutoff-canada.svg", alt: "Connected Canadian home technology editorial illustration for smart water leak shutoff systems in canada" },
  "home-heating-guide": { src: "/images/guides/home-heating-guide.svg", alt: "Canadian home energy efficiency and heating editorial illustration for home heating guide for canadian homeowners" },
  "home-insulation-guide": { src: "/images/guides/home-insulation-guide.svg", alt: "Canadian home energy efficiency and heating editorial illustration for home insulation guide for canadian homes" },
  "understanding-mortgages-canada": { src: "/images/guides/understanding-mortgages-canada.svg", alt: "Canadian home purchase and mortgage planning editorial illustration for understanding mortgages in canada" },
  "first-time-home-buyer-guide-canada": { src: "/images/guides/first-time-home-buyer-guide-canada.svg", alt: "Canadian home purchase and mortgage planning editorial illustration for first-time home buyer guide in canada" },
  "first-time-home-buyer-closing-costs-canada": { src: "/images/guides/first-time-home-buyer-closing-costs-canada.svg", alt: "Canadian home purchase and mortgage planning editorial illustration for first-time home buyer closing costs in canada by province (2026)" },
  "home-inspection-guide-canada": { src: "/images/guides/home-inspection-guide-canada.svg", alt: "Canadian homeownership and property care editorial illustration for home inspection guide in canada: what buyers need to know" },
  "tenant-insurance-guide-canada": { src: "/images/guides/tenant-insurance-guide-canada.svg", alt: "Canadian home protection and insurance coverage editorial illustration for tenant insurance in canada: coverage, costs and what renters need to know" },
  "personal-loans-canada": { src: "/images/guides/personal-loans-canada.svg", alt: "Canadian personal borrowing and repayment planning editorial illustration for personal loans in canada: a complete guide" },
  "home-insurance-canada": { src: "/images/guides/home-insurance-canada.svg", alt: "Canadian home protection and insurance coverage editorial illustration for home insurance in canada: complete guide" },
  "car-insurance-canada": { src: "/images/guides/car-insurance-canada.svg", alt: "Canadian vehicle protection and auto insurance editorial illustration for car insurance in canada: complete guide" },
  "winter-tire-insurance-rules-canada": { src: "/images/guides/winter-tire-insurance-rules-canada.svg", alt: "Canadian vehicle protection and auto insurance editorial illustration for winter tire insurance rules in canada: province-by-province guide" },
  "home-maintenance-checklist-canada": { src: "/images/guides/home-maintenance-checklist-canada.svg", alt: "Canadian homeownership and property care editorial illustration for home maintenance checklist for canadian homeowners" },
  "bathroom-renovation-planning-canada": { src: "/images/guides/bathroom-renovation-planning-canada.svg", alt: "Canadian home renovation planning editorial illustration for bathroom renovation planning in canada" },
  "basement-finishing-waterproofing-canada": { src: "/images/guides/basement-finishing-waterproofing-canada.svg", alt: "Canadian home renovation planning editorial illustration for finishing a basement in canada: moisture, code and costs" },
  "debt-consolidation-canada": { src: "/images/guides/debt-consolidation-canada.svg", alt: "Canadian personal borrowing and repayment planning editorial illustration for debt consolidation in canada: options, costs and risks" },
  "closing-costs-buying-house-canada": { src: "/images/guides/closing-costs-buying-house-canada.svg", alt: "Canadian homeownership and property care editorial illustration for closing costs when buying a house in canada: a complete guide" },
  "mortgage-renewal-canada": { src: "/images/guides/mortgage-renewal-canada.svg", alt: "Canadian home purchase and mortgage planning editorial illustration for mortgage renewal in canada: a complete guide for homeowners" },
  "heloc-canada": { src: "/images/guides/heloc-canada.svg", alt: "Canadian home purchase and mortgage planning editorial illustration for home equity line of credit in canada: a complete guide for homeowners" },
  "property-taxes-canada": { src: "/images/guides/property-taxes-canada.svg", alt: "Canadian home purchase and mortgage planning editorial illustration for property taxes in canada explained: how they are calculated and what homeowners pay" },
  "buying-a-condo-canada": { src: "/images/guides/buying-a-condo-canada.svg", alt: "Canadian homeownership and property care editorial illustration for buying a condo in canada: condo fees, reserve funds and hidden costs to check" },
  "property-line-disputes-canada": { src: "/images/guides/property-line-disputes-canada.svg", alt: "Canadian homeownership and property care editorial illustration for property line disputes in canada: boundary issues, fences and neighbour disagreements" },
  "heat-pump-rebates-canada-2026-2027": { src: "/images/guides/heat-pump-rebates-canada-2026-2027.svg", alt: "Canadian home energy efficiency and heating editorial illustration for heat pump rebates in canada: 2026-2027 programs and deadlines" },
  "cmhc-eco-plus-eco-improvement-canada": { src: "/images/guides/cmhc-eco-plus-eco-improvement-canada.svg", alt: "Canadian home purchase and mortgage planning editorial illustration for cmhc eco plus and eco improvement: who may qualify for a 25% refund" },
  "heloc-vs-refinance-canada": { src: "/images/guides/heloc-vs-refinance-canada.svg", alt: "Canadian home purchase and mortgage planning editorial illustration for heloc vs. mortgage refinance in canada: compare costs, access and risk" },
  "land-transfer-tax-rebates-canada": { src: "/images/guides/land-transfer-tax-rebates-canada.svg", alt: "Canadian homeownership and property care editorial illustration for land transfer tax in canada: provincial rates and first-time buyer relief" },
  "home-insurance-coverage-canada": { src: "/images/guides/home-insurance-coverage-canada.svg", alt: "Canadian home protection and insurance coverage editorial illustration for home insurance coverage in canada: water, roofs, deductibles and claims" },
  "winterize-canadian-home-before-freeze-up": { src: "/images/guides/winterize-canadian-home-before-freeze-up.svg", alt: "Canadian homeownership and property care editorial illustration for winterize a canadian home before freeze-up: a practical checklist" },
};

const searchMetaOverrides: Record<string, { seoTitle: string; metaDescription: string }> = {
  "first-time-home-buyer-guide-canada": { seoTitle: "First-Time Home Buyer Guide Canada: Steps & Checklist", metaDescription: "Follow Canadian home-buying steps, organize mortgage documents, compare pre-approval and closing costs, and use a practical first-home checklist." },
  "home-insurance-canada": { seoTitle: 'What Does Home Insurance Cover in Canada? Water & Mold (2026)', metaDescription: 'See what home insurance may cover in Canada, including sudden water damage, and how gradual leaks, mold exclusions, limits and endorsements affect claims.' },
  "car-insurance-canada": { seoTitle: "Car Insurance in Canada: Mandatory Cover & Options", metaDescription: "Compare mandatory auto insurance by province, understand collision and comprehensive options, and check current policy terms before you drive." },
  "tenant-insurance-guide-canada": { seoTitle: "Tenant Insurance Canada: Contents, Liability & Costs", metaDescription: "See what renters insurance can cover, including belongings, liability and additional living expenses, and compare limits, deductibles and exclusions." },
  "personal-loans-canada": { seoTitle: 'How to Get a Personal Loan in Canada: Steps, Timing & Fees (2026)', metaDescription: 'Compare Canadian personal loans, lender credit and income checks, typical origination and NSF fees, prepayment terms, and realistic funding timelines.' },
  "debt-consolidation-canada": { seoTitle: "Best Debt Consolidation Options in Canada (2026): Loans, HELOCs & Rates", metaDescription: "Compare debt consolidation options in Canada—bank loans, HELOCs, 0% balance transfers, debt management plans and consumer proposals—by cost and credit impact." },
  "heloc-canada": { seoTitle: 'What Is a HELOC in Canada? How It Works, Limits & Tax Rules (2026)', metaDescription: 'Learn what a HELOC is, how a home equity line of credit works in Canada (65% LTV limit), how to get approved, and when HELOC interest is CRA tax-deductible.' },
  "understanding-mortgages-canada": { seoTitle: "How Mortgages Work in Canada: Rates, Terms & Stress Test Rules (2026)", metaDescription: "Understand Canadian mortgages in plain English: fixed vs. variable rates, amortization (25 vs. 30 years), minimum down payments, and OSFI stress test rules." },
  "home-insulation-guide": { seoTitle: 'How to Insulate a House in Canada: R-Values & Fire Code Rules (2026)', metaDescription: 'How do I insulate my house in Canada? Learn National Building Code R-values, fire-protection thermal barriers for new builds, and clear answers to top questions.' },
  "home-heating-guide": { seoTitle: "Home Heating in Canada: Furnaces & Heat Pumps", metaDescription: "Compare Canadian heating systems, fuel and operating costs, maintenance, ventilation and upgrade questions for your climate and home." },
  "window-roof-replacement": { seoTitle: "Roof & Window Replacement in Canada: Costs, Timing & Permits", metaDescription: "Compare roof and window repair vs. replacement, Canadian cost drivers, seasonal timing, permits, contractor checks and quote details before hiring." },
  "home-inspection-guide-canada": { seoTitle: 'First-Time Buyer Steps to Buying a House in Canada: Inspection & Process (2026)', metaDescription: 'Follow the step-by-step process to buying a house in Canada for first-time buyers, from pre-approval and home inspection to closing, with clear Q&As.' },
  "mortgage-renewal-canada": { seoTitle: 'Mortgage Renewal in Canada: Timing, Terms & Amortization (2026)', metaDescription: 'Learn when renewal offers usually arrive, how early to compare mortgage terms, and what term length or amortization changes mean at renewal in Canada.' },
  "property-taxes-canada": { seoTitle: "How to Calculate Property Tax in Canada: Mill Rates & City Examples (2026)", metaDescription: "Learn how to compute property tax in Canada using assessed value and local tax rates, with worked 2026 examples for Toronto, Calgary and Vancouver." },
  "smart-water-leak-shutoff-canada": { seoTitle: 'Automatic Water Leak Shut-Off Valve in Canada: How It Works & Costs (2026)', metaDescription: 'Looking for a water leak shut-off valve or automatic shut-off system in Canada? See how smart valves detect leaks, cut water flow, and help prevent water damage.' },
  "home-maintenance-checklist-canada": { seoTitle: "Canadian Home Maintenance Checklist by Season", metaDescription: "Use a practical seasonal home maintenance checklist for water, heating, alarms and exterior upkeep, and know when to call a qualified pro." },
  "smart-home-repair": { seoTitle: "Smart Home Troubleshooting in Canada: Setup & Security", metaDescription: "Troubleshoot Canadian smart-home connection, compatibility and power problems, update device security, and check safe reset and repair steps." },
  "property-line-disputes-canada": { seoTitle: 'Property Boundary Disputes in Canada: Rural & Urban Survey Guide (2026)', metaDescription: 'Resolve a Canadian property line dispute with survey stakes, reference plans and a licensed land survey. Learn when rural, ranch or urban fence projects need a survey.' },
};

export const publishedEntries: EditorialEntry[] = publishedRows.map(([slug, title, categorySlug, summary, keywords]) => {
  const category = categories.find((entry) => entry.slug === categorySlug)!;
  const publishedAt = slug === "first-time-home-buyer-closing-costs-canada" ? "2026-12-08" : ["land-transfer-tax-rebates-canada", "home-insurance-coverage-canada", "winterize-canadian-home-before-freeze-up"].includes(slug) ? "2026-12-05" : ["heat-pump-rebates-canada-2026-2027", "cmhc-eco-plus-eco-improvement-canada", "heloc-vs-refinance-canada"].includes(slug) ? "2026-12-05" : ["winter-tire-insurance-rules-canada", "basement-finishing-waterproofing-canada", "ice-damming-window-ratings-canada", "smart-water-leak-shutoff-canada"].includes(slug) ? "2026-12-03" : ["buying-a-condo-canada", "property-line-disputes-canada"].includes(slug) ? "2026-12-02" : slug === "property-taxes-canada" ? "2026-12-02" : ["mortgage-renewal-canada", "heloc-canada"].includes(slug) ? "2026-12-01" : slug === "closing-costs-buying-house-canada" ? "2026-11-30" : ["home-maintenance-checklist-canada", "bathroom-renovation-planning-canada", "debt-consolidation-canada"].includes(slug) ? "2026-11-27" : ["first-time-home-buyer-guide-canada", "home-inspection-guide-canada", "tenant-insurance-guide-canada"].includes(slug) ? "2026-11-17" : ["understanding-mortgages-canada", "personal-loans-canada", "home-insurance-canada", "car-insurance-canada"].includes(slug) ? "2026-11-13" : "2026-11-12";
  const updatedAt = slug === "first-time-home-buyer-closing-costs-canada" ? "2026-12-08" : ["land-transfer-tax-rebates-canada", "home-insurance-coverage-canada", "winterize-canadian-home-before-freeze-up", "closing-costs-buying-house-canada", "heat-pump-rebates-canada-2026-2027", "cmhc-eco-plus-eco-improvement-canada", "heloc-vs-refinance-canada"].includes(slug) ? "2026-12-05" : "2026-12-03";
  const brief = buildBrief(title, category, keywords[0], keywords.slice(1));
  if (slug === "heat-pump-rebates-canada-2026-2027") {
    brief.seoTitle = "Heat Pump Rebates in Canada (2026-2027): Programs and Deadlines";
    brief.metaDescription = "Check Canada's announced 2027 National Heat Pump Rebate, Greener Homes program closures, provincial supports and required records before booking work.";
    brief.questions = ["Is the National Heat Pump Rebate open yet?", "Can a heat pump installed in late 2026 qualify retroactively?", "Are Canada Greener Homes grants or loans still open?", "What is the Canada Greener Homes Affordability Program?"];
    brief.internalLinks = ["/search/article/home-heating-guide", "/search/article/home-insulation-guide", "/search/article/cmhc-eco-plus-eco-improvement-canada"];
    brief.sources = ["https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits/supplemental-eligibility-program-details.html", "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/closed-canada-greener-homes-grant-0.html", "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-loan.html", "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-affordability-program.html"];
  } else if (slug === "cmhc-eco-plus-eco-improvement-canada") {
    brief.seoTitle = "CMHC Eco Plus and Eco Improvement Refund Guide";
    brief.metaDescription = "Compare CMHC Eco Plus and Eco Improvement, the 25% premium refund, eligibility evidence and the two-year application window.";
    brief.questions = ["What is the difference between CMHC Eco Plus and Eco Improvement?", "How much is the CMHC eco refund?", "Does Eco Improvement require $20,000 in upgrades?", "How long do I have to apply?"];
    brief.internalLinks = ["/search/article/heat-pump-rebates-canada-2026-2027", "/search/article/understanding-mortgages-canada", "/search/article/heloc-vs-refinance-canada"];
    brief.sources = ["https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-eco-products/cmhc-eco-plus", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/eco-products-for-lenders", "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-eco-products/cmhc-eco-plus/cmhc-eco-plus-partial-premium-refund-application"];
  } else if (slug === "heloc-vs-refinance-canada") {
    brief.seoTitle = "HELOC vs. Mortgage Refinance in Canada: Costs and Trade-offs";
    brief.metaDescription = "Compare a Canadian HELOC with mortgage refinancing by access, rates, qualification, penalties, fees and repayment risk.";
    brief.questions = ["Is a HELOC cheaper than refinancing?", "What is the difference between a HELOC and refinancing?", "Will refinancing trigger a mortgage penalty?", "How should I compare home-equity borrowing?"];
    brief.internalLinks = ["/search/article/heloc-canada", "/search/article/mortgage-renewal-canada", "/search/article/debt-consolidation-canada"];
    brief.sources = ["https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html"];
  } else if (slug === "land-transfer-tax-rebates-canada") {
    brief.seoTitle = "Land Transfer Tax in Canada: Provincial Buyer Rebates and Exemptions";
    brief.metaDescription = "See where Canadian provinces charge transfer tax or registry fees and compare current first-time homebuyer relief, including Quebec's 2026 credit.";
    brief.questions = ["Which Canadian provinces charge land transfer tax?", "What first-time homebuyer land transfer tax rebates are available?", "Does Toronto charge an extra land transfer tax?", "What is Quebec's 2026 homeownership credit?", "Which provinces charge only title registration fees?"];
    brief.internalLinks = ["/search/article/closing-costs-buying-house-canada", "/search/article/first-time-home-buyer-guide-canada", "/search/article/cmhc-eco-plus-eco-improvement-canada"];
    brief.sources = ["https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/first-time-home-buyers", "https://www.gov.mb.ca/finance/other/landtransfertax.html", "https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers", "https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rebate-opportunities/", "https://www.revenuquebec.ca/en/citizens/tax-credits/tax-credit-for-access-to-homeownership/are-you-eligible-for-the-tax-credit-for-access-to-homeownership/", "https://www.gnb.ca/en/topic/laws-safety/real-property-transfer-tax.html", "https://www.novascotia.ca/municipal-deed-transfer-and-property-tax", "https://www.princeedwardisland.ca/en/information/finance-and-affordability/real-property-transfer-tax-introduction", "https://www.princeedwardisland.ca/en/information/finance/real-property-transfer-tax-first-time-home-buyers-exemption", "https://www.alberta.ca/register-land-title-document-plan", "https://www.saskregistries.ca/Fees/LandTitlesFees", "https://www.gov.nl.ca/gs/registries/deeds/deed-reg/", "https://yukon.ca/en/find-out-about-land-titles-fees", "https://www.justice.gov.nt.ca/en/services/enforcement-and-legal-services/land-titles/", "https://www.gov.nu.ca/en/media/7749"];
  } else if (slug === "home-insurance-coverage-canada") {
    brief.seoTitle = "Home Insurance Coverage in Canada: Water, Mold and Claims";
    brief.metaDescription = "Understand sudden water damage, gradual mold exclusions, water endorsements, roof limits, deductibles and home insurance claims in Canada.";
    brief.questions = ["Does home insurance cover sewer backup in Canada?", "Does home insurance cover mold in Canada?", "Is sudden water damage covered while gradual mold is excluded?", "Is overland water covered by standard home insurance?", "How can roof age affect home insurance?", "What deductible applies to a water claim?", "What should I save when filing a claim?"];
    brief.internalLinks = ["/search/article/home-insurance-canada", "/search/article/tenant-insurance-guide-canada", "/search/article/land-transfer-tax-rebates-canada", "/search/article/heloc-vs-refinance-canada", "/category/home-insurance"];
    brief.sources = ["https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage", "https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water", "https://www.ibc.ca/insurance-basics/home/how-home-insurance-rates-are-set", "https://www.ibc.ca/insurance-basics/home/how-to-file-a-home-insurance-claim", "https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance"];
  }
  if (slug === "window-roof-replacement") {
    brief.seoTitle = "Roof and Window Replacement in Canada: Costs, Timing and Permits";
    brief.metaDescription = "Compare roof and window repair vs. replacement, Canadian cost drivers, seasonal timing, permits, contractor checks and quote details before hiring.";
    brief.questions = ["When should I repair or replace a roof or window?", "When is the best season for roof and window replacement in Canada?", "What permits and contractor checks should I make before replacing a roof or windows?", "What drives roof and window replacement costs in Canada?", "What should a roof or window replacement quote include?"];
    brief.outline = ["Assess the existing roof, windows and skylights", "Compare materials, ratings and installation scope", "Review contractor quotes, permits and project terms", "Compare renovation-financing costs and risks", "Document completed work and warranties"];
    brief.internalLinks = ["/search/article/home-inspection-guide-canada", "/search/article/home-insulation-guide", "/search/article/heloc-canada", "/search/article/personal-loans-canada", "/category/home-renovation"];
    brief.sources = [...sourceSets["roofing-windows"], "https://www.canada.ca/en/financial-consumer-agency/services/loans/personal-loans.html", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html", "https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/home-renovations"];
  }
  if (slug === "ice-damming-window-ratings-canada") {
    brief.seoTitle = "Ice Dams and Window Ratings in Canada";
    brief.metaDescription = "Learn what drives ice dams, how attic air sealing helps, what ER, U-factor and SHGC mean, and what to confirm with your insurer before repairs.";
    brief.questions = ["What causes an ice dam on a Canadian roof?", "Will new shingles stop ice dams from returning?", "What is the difference between window ER, U-factor and SHGC?", "How should window orientation affect solar-gain choices?", "Can an ice dam or gradual roof leak be covered by home insurance?"];
    brief.outline = ["Trace ice dams to attic heat loss and roof-edge refreezing", "Air-seal the attic plane and preserve the designed ventilation path", "Manage snow and ice without unsafe roof access", "Compare ER, U-factor and SHGC for the window and orientation", "Check manufacturer warranty and insurance wording before work"];
    brief.internalLinks = ["/search/article/window-roof-replacement", "/search/article/home-insulation-guide", "/search/article/home-insurance-canada", "/category/roofing-windows"];
    brief.sources = [
      "https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-5-roofs-attics",
      "https://natural-resources.canada.ca/energy-efficiency/product-energy-ratings/ratings-certification",
      "https://natural-resources.canada.ca/energy-efficiency/energy-star/products/list-certified-products/windows-doors-skylights",
      "https://nrc.canada.ca/en/certifications-evaluations-standards/codes-canada/model-code-adoption-across-canada",
      "https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water",
    ];
  }
  if (slug === "smart-water-leak-shutoff-canada") {
    brief.seoTitle = "Smart Water Shutoff Valves in Canada";
    brief.metaDescription = "Compare whole-home shutoff valves with leak sensors, check plumbing and backup needs, and verify winter and insurance requirements.";
    brief.questions = ["What is the difference between a leak sensor and an automatic shutoff valve?", "Can a whole-home water monitor detect every leak?", "What should a plumber check before installing a shutoff valve?", "What should I check before leaving a Canadian home vacant in winter?", "Will an insurer discount a smart water shutoff system?"];
    brief.outline = ["Understand common sources of water escape and policy limits", "Compare point-of-use sensors with whole-home flow monitoring and shutoff", "Check valve access, plumbing compatibility, power and manual operation", "Plan winter temperature alerts, vacancy checks and outage readiness", "Confirm device eligibility and coverage terms with the insurer"];
    brief.internalLinks = ["/search/article/smart-home-repair", "/search/article/home-insurance-canada", "/search/article/home-maintenance-checklist-canada", "/category/smart-home"];
    brief.sources = [
      "https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water",
      "https://www.ibc.ca/news-insights/in-focus/does-my-insurance-cover-damage-caused-by-extreme-cold",
      "https://www.ibc.ca/insurance-basics/home/how-to-drive-down-your-home-insurance-rates",
      "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/extreme-cold/how-prepare.html",
      "https://www.csagroup.org/store/product/ASME%20A112.4.14-2022-CSA%20B125.14%3A22/",
      "https://ised-isde.canada.ca/site/office-consumer-affairs/en/connected-consumer/internet-things-iot-checklist-consumers",
    ];
  }
  if (slug === "closing-costs-buying-house-canada") {
    brief.seoTitle = "Closing Costs When Buying a House in Canada: 2026 Guide";
    brief.metaDescription = "Plan Canadian home-buying closing costs, from provincial transfer taxes and legal fees to tax adjustments, new-home GST/HST and buyer rebates.";
    brief.questions = ["How much money do I need for closing costs in Canada?", "Are closing costs included in a down payment?", "Which transfer taxes apply in each province?", "Can first-time homebuyer rebates reduce closing costs?", "When must a buyer provide closing funds?"];
    brief.outline = ["Define cash-to-close and budget with a property-specific estimate", "Compare provincial and municipal transfer taxes", "Plan legal, inspection, appraisal and title costs", "Understand tax adjustments and new-home GST/HST", "Check first-time buyer rebates and funding programs", "Prepare for closing day with a buyer checklist"];
    brief.internalLinks = ["/search/article/land-transfer-tax-rebates-canada", "/search/article/home-insurance-coverage-canada", "/search/article/heat-pump-rebates-canada-2026-2027", "/search/article/cmhc-eco-plus-eco-improvement-canada", "/search/article/heloc-vs-refinance-canada"];
    brief.sources = [
      "https://www.canada.ca/en/financial-consumer-agency/services/buying-home.html",
      "https://www.cmhc-schl.gc.ca/consumers/home-buying/buying-guides/home-buying",
      "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html",
      "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/19-3-10/first-time-home-buyers-gst-hst-rebate.html",
      "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-mortgage-loan-insurance-cost",
      "https://www.ontario.ca/document/land-transfer-tax/calculating-land-transfer-tax",
      "https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers",
      "https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rates-and-fees/",
      "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96378_01",
      "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/first-time-home-buyers",
      "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/newly-built-home-exemption",
      "https://www.bcbudget.gov.bc.ca/2026/pdf/2026_Budget_and_Fiscal_Plan.pdf",
      "https://www.alberta.ca/register-land-title-document-plan",
      "https://www.gov.mb.ca/finance/other/landtransfertax.html",
      "https://www.quebec.ca/gouvernement/gestion-municipale/finances-fiscalite-municipales/fiscalite/droits-mutations-immobilieres",
      "https://www.saskregistries.ca/Fees/LandTitlesFees",
      "https://www.novascotia.ca/municipal-deed-transfer-and-property-tax",
      "https://laws.gnb.ca/en/document/cs/r-2.1",
      "https://www.princeedwardisland.ca/en/information/finance-and-affordability/real-property-transfer-tax-introduction",
      "https://www.princeedwardisland.ca/en/information/finance/real-property-transfer-tax-first-time-home-buyers-exemption",
      "https://www.gov.nl.ca/gs/files/forms-files-fees-deed.pdf",
      "https://yukon.ca/en/find-out-land-titles-fees",
      "https://www.justice.gov.nt.ca/en/files/land-titles/Notices%20and%20Practice%20Directions/2025%20User%20Guide%20-%20Land%20Titles%20Office%20Fee%20Schedule.pdf",
      "https://www.nunavutlegislation.ca/in/file-download/download/public/376",
      "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/19-3-10/first-time-home-buyers-gst-hst-rebate.html",
      "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-rebates/first-time-home-buyers-gst-hst-rebate/how-apply/home-purchased-from-builder.html",
      "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-rebates/new-housing-rebate.html",
      "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/notice346/ontario-enhanced-new-housing-rebate.html"
    ];
  }
  if (slug === "first-time-home-buyer-closing-costs-canada") {
    brief.seoTitle = "First-Time Home Buyer Closing Costs Canada: Province Guide (2026)";
    brief.metaDescription = "Estimate first-home closing costs in Canada for 2026, compare provincial land transfer taxes and rebates, and plan legal fees, adjustments and mortgage insurance tax.";
    brief.questions = ["How much should a first-time home buyer budget for closing costs in Canada?", "Which Canadian provinces have land transfer tax rebates for first-time buyers?", "Do Ontario, Quebec and Saskatchewan tax mortgage default insurance?", "Can I use FHSA or Home Buyers' Plan funds for closing costs?", "What federal tax credits and new-home rebates are available to first-time buyers?", "When does my lawyer need the cash to close?"];
    brief.outline = ["Use the 1.5% to 4% planning range, then get a property-specific estimate", "Compare legal, inspection, appraisal, title and adjustment costs", "Check transfer taxes and first-time buyer relief in each province", "Budget for cash sales tax on mortgage default insurance", "Separate federal tax relief from money due on closing day", "Use a pre-closing cash checklist and verify your statement of adjustments"];
    brief.internalLinks = ["/search/article/first-time-home-buyer-guide-canada", "/search/article/understanding-mortgages-canada", "/search/article/home-insurance-canada", "/search/article/home-inspection-guide-canada", "/category/mortgages-home-loans"];
    brief.sources = ["https://www.canada.ca/en/financial-consumer-agency/services/buying-home.html", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/19-3-10/first-time-home-buyers-gst-hst-rebate.html", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html", "https://www.canada.ca/en/revenue-agency/services/benefits/home-buyers-amount.html", "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-mortgage-loan-insurance-cost", "https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers", "https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rebate-opportunities/", "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/first-time-home-buyers", "https://www.quebec.ca/gouvernement/gestion-municipale/finances-fiscalite-municipales/fiscalite/droits-mutations-immobilieres", "https://www.gov.mb.ca/finance/other/landtransfertax.html", "https://www.novascotia.ca/municipal-deed-transfer-and-property-tax", "https://www.princeedwardisland.ca/en/information/finance-and-affordability/real-property-transfer-tax-introduction", "https://www.revenuquebec.ca/en/citizens/tax-credits/tax-credit-for-access-to-homeownership/"];
  }
  if (slug === "winterize-canadian-home-before-freeze-up") {
    brief.seoTitle = "Winterize a Canadian Home Before Freeze-Up: Checklist";
    brief.metaDescription = "Use a Canadian winterizing checklist for hose bibs, vulnerable pipes, heating, smoke and CO alarms, drainage and seasonal insurance conditions.";
    brief.questions = ["How do I prepare a Canadian home before freeze-up?", "Should I disconnect garden hoses before winter?", "How can I help prevent frozen pipes?", "What heating and carbon monoxide checks should I make?", "What insurance conditions should I check before leaving home in winter?"];
    brief.outline = ["Disconnect and drain exterior water lines", "Insulate exposed pipes and reduce drafts safely", "Service heating systems and test alarms", "Clear drainage and prepare rooflines safely", "Review winter insurance conditions and claim records"];
    brief.internalLinks = ["/search/article/home-insurance-coverage-canada", "/search/article/heat-pump-rebates-canada-2026-2027", "/search/article/cmhc-eco-plus-eco-improvement-canada", "/search/article/heloc-vs-refinance-canada", "/search/article/closing-costs-buying-house-canada"];
    brief.sources = ["https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/extreme-cold/how-prepare.html", "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/keeping-heat.html", "https://www.canada.ca/en/health-canada/services/air-quality/pollutants/carbon-monoxide.html", "https://www.ibc.ca/news-insights/in-focus/does-my-insurance-cover-damage-caused-by-extreme-cold", "https://www.ibc.ca/news-insights/in-focus/what-to-know-about-seasonal-property-insurance", "https://www.ibc.ca/news-insights/in-focus/stay-protected-understanding-and-helping-prevent-ice-dams", "https://www.ibc.ca/insurance-basics/home/how-to-file-a-home-insurance-claim"];
  }
  if (slug === "mortgage-renewal-canada") {
    brief.seoTitle = "Mortgage Renewal Canada: 120-Day Plan & Checklist";
    brief.metaDescription = "Renewing your Canadian mortgage? Use a 120-day plan to review your renewal statement, hold a rate, compare lenders, and check switch rules and costs.";
    brief.questions = ["My mortgage is up for renewal—what should I do?", "How do I renew my mortgage in Canada?", "When should I start preparing for mortgage renewal?", "What must a federally regulated lender disclose before renewal?", "How do I compare a renewal with a lender switch?"];
    brief.outline = ["Understand mortgage term, amortization and maturity", "Follow a concrete 120-day renewal action plan", "Review the renewal statement and request a rate hold", "Compare lender offers, fees and contract features", "Understand lender-switch rules at renewal", "Use a practical checklist before signing"];
    brief.internalLinks = ["/search/article/understanding-mortgages-canada", "/search/article/closing-costs-buying-house-canada", "/search/article/personal-loans-canada", "/search/article/debt-consolidation-canada", "/search/article/first-time-home-buyer-guide-canada"];
    brief.sources = [
      "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renew-mortgage.html",
      "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html",
      "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html",
      "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/applying-for-mortgage.html",
      "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/financial-difficulties.html",
      "https://www.osfi-bsif.gc.ca/en/news/backgrounder-minimum-qualifying-rate-mqr",
      "https://www.canada.ca/en/department-finance/news/2024/12/straight-switches-and-portfolio-insurance.html",
      "https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-consolidation.html"
    ];
  }
  if (slug === "heloc-canada") {
    brief.seoTitle = "What Is a HELOC in Canada? How It Works, Limits & Tax Rules (2026)";
    brief.metaDescription = "Learn what a HELOC is, how a home equity line of credit works in Canada (65% LTV limit), how to get approved, and when HELOC interest is CRA tax-deductible.";
    brief.questions = ["What is a HELOC and how does it work in Canada?", "How do I get a HELOC in Canada?", "What are the home equity line of credit limits in Canada?", "Is HELOC interest tax deductible in Canada?", "How much equity do I need for a HELOC?", "Do I pay interest on unused HELOC room?"];
    brief.outline = ["Understand revolving borrowing secured by home equity", "Check eligibility, equity and stress-test requirements", "Separate the 65% revolving limit from 80% total secured borrowing", "Compare variable interest, payments, fees and risks", "Assess alternatives such as a home equity loan, second mortgage or refinance", "Use tax records and a borrower checklist before applying"];
    brief.internalLinks = ["/search/article/understanding-mortgages-canada", "/search/article/heloc-vs-refinance-canada", "/search/article/mortgage-renewal-canada", "/search/article/debt-consolidation-canada", "/category/mortgages-home-loans"];
    brief.sources = [
      "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html",
      "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/borrow-home-equity.html",
      "https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages",
      "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-3-property-investments-savings-plans/series-3-property-investments-savings-plan-folio-6-interest/income-tax-folio-s3-f6-c1-interest-deductibility.html",
      "https://www.canada.ca/en/financial-consumer-agency/programs/research/home-equity-lines-credit-consumer-knowledge-behaviour.html",
      "https://www.canada.ca/en/financial-consumer-agency/programs/research/home-equity-lines-credit-trends-issues.html"
    ];
  }
  if (slug === "property-taxes-canada") {
    brief.seoTitle = "Property Taxes in Canada: How They Are Calculated";
    brief.metaDescription = "Learn how property taxes work in Canada, how municipalities calculate your bill, how assessments and tax rates differ, and what homeowners should know.";
    brief.questions = ["How are property taxes calculated in Canada?", "Are property taxes based on current market value?", "Do property taxes vary by province and municipality?", "Can I pay property taxes monthly?", "Can property taxes increase every year?", "Can I appeal my property-tax assessment?", "What happens if I do not pay property taxes?", "Are property taxes included in mortgage payments?"];
    brief.outline = ["Explain the roles of assessment authorities, municipalities and provinces", "Distinguish market value, assessed value and taxable assessment", "Calculate a hypothetical bill using a tax rate or mill rate", "Compare local bills, due dates and mortgage collection", "Understand arrears, assessment reviews and closing adjustments", "Check jurisdiction-specific tax grants, credits and deferrals"];
    brief.internalLinks = ["/search/article/closing-costs-buying-house-canada", "/search/article/mortgage-renewal-canada", "/search/article/first-time-home-buyer-guide-canada", "/search/article/home-inspection-guide-canada", "/search/article/heloc-canada"];
    brief.sources = [
      "https://www.ontario.ca/page/property-tax-0",
      "https://www.mpac.ca/en/UnderstandingYourAssessment/HowSalesAffectYourPropertyAssessment",
      "https://www.mpac.ca/en/MakingChangesUpdates/DisagreeingYourAssessedValue/RfR",
      "https://info.bcassessment.ca/Services-products/Understanding-the-assessment-process",
      "https://www2.gov.bc.ca/gov/content/housing-tenancy/owning-a-home/property-assessment-review-panels2",
      "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/property-tax-rates-and-fees/",
      "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html",
      "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/late-tax-bill-payments/",
      "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/home-owner-grant",
      "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/eligibility",
      "https://www.ontario.ca/page/senior-homeowners-property-tax-grant",
      "https://www.gov.mb.ca/finance/tao/hatc.html",
    ];
  }
  if (slug === "buying-a-condo-canada") {
    brief.seoTitle = "Buying a Condo in Canada: Fees, Reserve Funds and Hidden Costs";
    brief.metaDescription = "Buying a condo in Canada? Learn how fees, reserve funds, special assessments, status documents and hidden ownership costs vary by province.";
    brief.questions = ["What do condo fees usually cover in Canada?", "How can I tell whether condo fees are too high or too low?", "What should I look for in a condo reserve fund study?", "What is a special assessment, and can it happen after I buy?", "What documents should I review before buying a resale condo?", "What is the difference between an Ontario status certificate and a B.C. Form B?", "What extra costs should I budget for when buying a condo?", "Is buying a pre-construction condo different from buying a resale condo?"];
    brief.outline = ["Understand shared ownership, common elements and owner responsibilities", "Compare monthly fees with the services and utilities they include", "Review reserve-fund studies, depreciation reports and planned repairs", "Check for special assessments, insurance gaps and building risks", "Read the right resale or pre-construction documents for your province", "Budget for closing costs and the full monthly cost of ownership"];
    brief.internalLinks = ["/search/article/closing-costs-buying-house-canada", "/search/article/property-taxes-canada", "/search/article/first-time-home-buyer-guide-canada", "/search/article/home-inspection-guide-canada", "/search/article/home-insurance-canada", "/search/article/understanding-mortgages-canada"];
    brief.sources = [
      "https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/buying-a-condo/",
      "https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/how-condos-work/",
      "https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/fees-and-finances/common-expenses/",
      "https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/how-condos-work/condo-operations/reserve-funds/",
      "https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/fees-and-finances/special-assessments/",
      "https://www.condoauthorityontario.ca/condo-living/corporate-records/status-certificates/",
      "https://www.condoauthorityontario.ca/condo-living/corporate-records/meeting-minutes/",
      "https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/fees-and-finances/insurance/",
      "https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/finances-and-insurance/budgeting-and-strata-fees",
      "https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/finances-and-insurance/special-levies",
      "https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/renting-buying-selling/buying-and-selling-strata/paperwork-for-buyers-and-sellers/form-b-information-certificate",
      "https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/repairs-and-maintenance/depreciation-reports",
      "https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/finances-and-insurance/strata-corporation-insurance",
      "https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/finances-and-insurance/strata-owner-and-tenant-insurance",
      "https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/renting-buying-selling/buying-and-selling-strata/new-strata-developments",
      "https://www.condoauthorityontario.ca/resource/condo-buyers-guide/",
    ];
  }
  if (slug === "property-line-disputes-canada") {
    brief.seoTitle = "Property Line Disputes in Canada: Boundaries and Fences";
    brief.metaDescription = "Learn how Canadian property line disputes are handled, when to hire a land surveyor, how fence rules differ by province, and what homeowners can do.";
    brief.questions = ["How can I find the exact property line in Canada?", "Does an existing fence prove where the boundary is?", "Can my municipality decide a property boundary dispute?", "Should I hire a surveyor before speaking to my neighbour?", "What should I do if a neighbour’s structure appears to cross the line?", "Does title insurance cover a property line dispute?", "Do fence and boundary rules work the same way across Canada?", "What should I check before buying a home with a boundary concern?"];
    brief.outline = ["Distinguish a boundary question from a fence-maintenance dispute", "Review title records and existing survey plans", "Choose a qualified surveyor and understand the limits of survey evidence", "Approach neighbours and municipalities without escalating the issue", "Compare provincial examples and local fence requirements", "Plan property-boundary due diligence when buying or selling"];
    brief.internalLinks = ["/search/article/home-inspection-guide-canada", "/search/article/closing-costs-buying-house-canada", "/search/article/home-maintenance-checklist-canada"];
    brief.sources = [
      "https://www.ontario.ca/page/line-fences-act",
      "https://www.ontario.ca/land-registration/boundaries-act-client-guide",
      "https://www.aols.org/resources/public-resources/survey-plans",
      "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96377_01#section36",
      "https://ltsa.ca/property-owners/about-land-records/land-survey-plans/",
      "https://www.quebec.ca/en/housing-territory/being-a-good-neighbour/property-limits-and-boundary-determination",
      "https://web2.gov.mb.ca/laws/statutes/ccsm/b070.php",
      "https://kings-printer.alberta.ca/documents/Acts/L13.pdf",
      "https://www.edmonton.ca/residential_neighbourhoods/fence-permit",
      "https://www.fsrao.ca/consumers/property-and-other-insurance/understanding-title-insurance",
    ];
  }
  if (slug === "home-insulation-guide") {
    brief.seoTitle = "House Insulation in Canada: R-Values and Types";
    brief.metaDescription = "Compare house insulation types and R-values for attics, walls and foundations. Learn how climate, air sealing and moisture affect an upgrade in Canada.";
    brief.questions = ["What type of insulation is used in a house?", "Where should I start with attic, wall or foundation insulation?", "How do R-value and RSI help compare insulation?", "How do air sealing, moisture and ventilation affect an insulation upgrade?", "Do insulation requirements vary across Canada?", "how do building codes in canada address fire safety and insulation requirements for new builds"];
    brief.outline = ["Choose an insulation approach based on the location and existing assembly", "Compare materials, R-values and installation details", "Consider air sealing, moisture control and ventilation together", "Check climate guidance, local codes and current programs", "Plan and document a safe retrofit"];
    brief.internalLinks = ["/search/article/home-heating-guide", "/search/article/window-roof-replacement", "/search/article/ice-damming-window-ratings-canada", "/search/article/home-maintenance-checklist-canada", "/search/article/home-inspection-guide-canada", "/category/heating-cooling"];
    brief.sources = ["https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/keeping-heat.html", "https://nrc.canada.ca/en/certifications-evaluations-standards/codes-canada/how-nrc-supports-codes-development-system", "https://publications.gc.ca/site/eng/9.950265/publication.html", "https://www2.gov.bc.ca/gov/content/industry/construction-industry/building-codes-standards/building-code-appeal-board/building-code-appeal-board-decisions/bcab-1433", "https://www.canada.ca/en/services/environment/energy/fuel-energy-efficiency/homes.html", "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html", "https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/health-risks-asbestos.html", "https://www.canada.ca/en/health-canada/services/home-safety/lead-based-paint.html"];
  }
  if (slug === "smart-home-repair") {
    brief.seoTitle = "Smart Home Troubleshooting Guide: Safe Fixes";
    brief.metaDescription = "Troubleshoot smart home devices and hubs: check Wi-Fi, Zigbee, Thread, Matter, power and batteries, and know when to call a qualified professional.";
    brief.questions = ["How do I troubleshoot a smart home device or hub that keeps disconnecting?", "How can I check Wi-Fi, Zigbee, Thread or Matter connection problems?", "When should I call an electrician or HVAC professional about a smart home device?", "fix my smart home", "smart home system troubleshooting"];
    brief.sources = [...sourceSets["smart-home"], "https://esasafe.com/doing-electrical-work/", "https://www.threadgroup.org/Newsroom/Blog/thread-border-router-the-simple-component-to-get-your-thread-network-started"];
  }
  if (slug === "first-time-home-buyer-guide-canada") {
    brief.seoTitle = "First-Time Home Buyer Guide in Canada: Steps";
    brief.metaDescription = "Follow the steps to buy your first home in Canada: plan a budget and down payment, compare mortgages, review a property and offer, and prepare for closing.";
    brief.questions = ["What are the steps to buy a first home in Canada?", "How should I budget for a down payment and closing costs?", "What does mortgage pre-approval confirm?", "What should I review before making an offer?", "Which federal and provincial first-time buyer programs may apply?", "What documents are needed to buy a house and finalize a mortgage in Canada?", "steps to buying a house for the first-time canada", "first step to buying a home for the first time", "documents needed to buy a house"];
    brief.outline = ["Decide whether homeownership fits your plans", "Budget for monthly ownership and cash to close", "Plan the down payment and financing", "Review federal and provincial programs", "Evaluate a property and offer", "Complete due diligence, closing and move-in"];
    brief.internalLinks = ["/search/article/understanding-mortgages-canada", "/search/article/closing-costs-buying-house-canada", "/search/article/buying-a-condo-canada", "/search/article/property-taxes-canada", "/search/article/property-line-disputes-canada", "/search/article/home-inspection-guide-canada"];
    brief.sources = ["https://www.cmhc-schl.gc.ca/consumers/home-buying/buying-guides/home-buying", "https://www.canada.ca/en/financial-consumer-agency/services/buying-home.html", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-rebates/first-time-home-buyers-gst-hst-rebate.html", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-rebates/first-time-home-buyers-gst-hst-rebate/who-can-apply.html"];
  }
  if (slug === "understanding-mortgages-canada") {
    brief.seoTitle = "Understanding Mortgages in Canada: Repayment and Amortization";
    brief.metaDescription = "Compare Canadian mortgage payment schedules, amortization and prepayment privileges, and learn what lenders may review before final approval.";
    brief.questions = ["What is the difference between a mortgage term and amortization?", "What do lenders consider for mortgage eligibility in Canada?", "Does mortgage pre-approval guarantee final approval?", "How do fixed and variable mortgage payments differ?", "What mortgage costs and contract terms should I compare?", "How do mortgage repayment schedules and amortization work in Canada?", "how do mortgage repayment plans work"];
    brief.outline = ["Understand mortgage terms, amortization and payment structure", "Compare fixed and variable rates using contract details", "Review pre-approval and lender qualification", "Compare costs, fees, prepayment terms and renewal conditions", "Set a household budget beyond the lender's approval amount"];
    brief.internalLinks = ["/search/article/first-time-home-buyer-guide-canada", "/search/article/mortgage-renewal-canada", "/search/article/closing-costs-buying-house-canada", "/category/mortgages-home-loans"];
    brief.sources = [...sourceSets["mortgages-home-loans"], "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/pay-mortgage-faster.html"];
  }
  if (slug === "personal-loans-canada") {
    brief.seoTitle = "Personal Loans in Canada: Eligibility, Terms and Costs";
    brief.metaDescription = "Compare personal-loan eligibility, rates, fees, repayment terms and secured borrowing in Canada. Learn what lenders may assess and how to compare total cost.";
    brief.questions = ["What may a Canadian lender assess for personal-loan eligibility?", "What is the difference between a personal loan and a line of credit?", "How do I compare personal-loan costs and terms?", "How does a longer loan term affect total repayment?", "Which lender rules and complaint routes apply?", "what are the typical fees for a personal loan in canada", "what are the steps to getting a personal loan in canada"];
    brief.outline = ["Identify the exact credit product and whether it is secured", "Understand what lenders may review without assuming a universal approval threshold", "Compare interest, fees, payment schedule and total repayment", "Check lender disclosures and applicable protections", "Compare alternatives and plan repayment"];
    brief.internalLinks = ["/search/article/heloc-canada", "/search/article/understanding-mortgages-canada", "/search/article/debt-consolidation-canada", "/category/personal-loans"];
    brief.sources = [...sourceSets["personal-loans"], "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html", "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-personal-loans.html"];
  }
  if (slug === "home-insurance-canada") {
    brief.seoTitle = "Home Insurance in Canada: Coverage and Requirements";
    brief.metaDescription = "Learn when home insurance is required by a lender, how dwelling limits and deductibles work, and what to check for accidental damage and water coverage.";
    brief.questions = ["What does home and contents insurance cover in Canada?", "How is dwelling coverage different from contents and market value?", "How do deductibles, limits and exclusions affect a claim?", "What should condo owners check about corporation and unit insurance?", "How can I review water coverage and contents limits?", "how to compare home insurance policy terms in canada", "is home insurance mandatory in canada", "accidental damage home insurance", "home insurance dwelling coverage", "deductible in home insurance", "Is home insurance mandatory in Canada, and how do dwelling coverage and deductibles work?"];
    brief.outline = ["Identify the policy type, insured people and property use", "Separate dwelling, contents, liability and additional living expense coverage", "Compare covered causes, limits, exclusions and deductibles", "Review condo or strata responsibilities and water endorsements", "Prepare a policy, inventory and claims checklist"];
    brief.internalLinks = ["/search/article/buying-a-condo-canada", "/search/article/first-time-home-buyer-guide-canada", "/search/article/smart-water-leak-shutoff-canada", "/category/home-insurance"];
    brief.sources = [...sourceSets["home-insurance"], "https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html", "https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage", "https://www.ibc.ca/insurance-basics/home/how-to-buy-home-insurance", "https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/fees-and-finances/insurance/", "https://www.canada.ca/en/financial-consumer-agency/services/insurance/determining-insurance-needs.html"];
  }
  if (slug === "car-insurance-canada") {
    brief.seoTitle = "Car Insurance in Canada: Mandatory and Optional Coverage";
    brief.metaDescription = "See which auto coverages are mandatory by province, how public and private systems differ, and when collision or comprehensive may be optional.";
    brief.questions = ["How does car insurance work in Canada?", "What auto insurance is mandatory in my province or territory?", "What is a car insurance deductible?", "How do deductibles affect a covered claim?", "What should I compare between auto insurance quotes?", "how much property damage car insurance do i need", "is car insurance mandatory in canada", "is comprehensive car insurance compulsory", "Is car insurance mandatory in Canada, and is comprehensive coverage compulsory?"];
    brief.outline = ["Check mandatory coverage and the local insurance system", "Understand common coverages and deductibles", "Follow the claim process after an incident", "Compare quotes using accurate driver and vehicle details", "Verify current local rules with the regulator or public insurer"];
    brief.internalLinks = ["/category/auto-insurance", "/search/article/home-insurance-canada"];
    brief.sources = [...sourceSets["auto-insurance"], "https://www.canada.ca/en/financial-consumer-agency/services/insurance/determining-insurance-needs.html", "https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/customize-your-liability-and-accident-benefits-coverage", "https://www.icbc.com/insurance/products-coverage/basic-insurance", "https://www.mpi.mb.ca/basic-all-perils-coverage/", "https://sgi.sk.ca/basic-auto-damage-insurance", "https://saaq.gouv.qc.ca/en/traffic-accident/public-automobile-insurance-plan/in-brief"];
  }
  if (slug === "winter-tire-insurance-rules-canada") {
    brief.seoTitle = "Winter Tire Rules in Canada: Insurance Discounts";
    brief.metaDescription = "Compare Québec winter-tire law, B.C. highway rules and Ontario insurance discounts. Check tire markings, insurer terms and seasonal dates before changing tires.";
    brief.questions = ["Are winter tires required by law across Canada?", "Does Ontario require drivers to use winter tires?", "Do all-weather tires qualify for an Ontario insurance discount?", "Do I need winter tires on all four wheels?", "Can removing winter tires affect an insurance claim or discount?"];
    brief.outline = ["Separate provincial road rules from insurance discounts", "Understand M+S, 3PMSF, all-weather and dedicated winter tire labels", "Confirm the insurer's tire, wheel and calendar requirements", "Keep records and avoid assumptions after a winter collision"];
    brief.internalLinks = ["/search/article/car-insurance-canada", "/category/auto-insurance", "/search/article/home-maintenance-checklist-canada"];
    brief.sources = [
      "https://www.fsrao.ca/consumers/auto-insurance",
      "https://www.ontario.ca/laws/regulation/r15222",
      "https://saaq.gouv.qc.ca/en/road-safety/modes-transportation/automobile/maintenance-safety/winter-preparation",
      "https://gov.bc.ca/gov/content/transportation/driving-and-cycling/traveller-information/seasonal/winter-driving/about-winter-tires",
      "https://www.ibc.ca/insurance-basics/auto",
    ];
  }
  if (slug === "home-inspection-guide-canada") {
    brief.seoTitle = "Home Inspection Checklist in Canada: What Buyers Should Check";
    brief.metaDescription = "Use a Canadian home inspection checklist for the exterior, roof, rooms, plumbing, electrical, HVAC and safety, and understand visual-inspection limits.";
    brief.questions = ["What does a home inspection include in Canada?", "What does a visual home inspection not cover?", "How do I choose a qualified home inspector?", "Should I attend a home inspection?", "What should I do after receiving the inspection report?", "What should a Canadian home inspection checklist include?", "home inspection checklist canada"];
    brief.outline = ["What a home inspection can and cannot tell you", "Choose an inspector and agree on scope", "Prepare for inspection day", "Understand common systems and warning signs", "Know when specialist assessments may help", "Review findings and plan next steps", "Condominiums, new homes and rural properties", "Buyer checklists and FAQs"];
    brief.internalLinks = ["/search/article/first-time-home-buyer-guide-canada", "/search/article/window-roof-replacement", "/search/article/home-insulation-guide", "/search/article/home-heating-guide", "/search/article/smart-home-repair", "/category/property"];
    brief.sources = ["https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/home-inspections", "https://www.cmhc-schl.gc.ca/consumers/home-buying/buying-guides/home-buying", "https://www.cmhc-schl.gc.ca/consumers/home-buying/buying-guides/condominium/chapter-4-buying-a-condominium", "https://www.alberta.ca/hiring-home-inspector", "https://www.consumerprotectionbc.ca/get-keep-licence/home-inspections/", "https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/health-risks-asbestos.html", "https://www.canada.ca/en/health-canada/services/health-risks-safety/radiation/radon/testing-your-home.html"];
  }
  if (slug === "tenant-insurance-guide-canada") {
    brief.seoTitle = "Tenant Insurance in Canada: Costs and Contents Coverage";
    brief.metaDescription = "Learn what affects renters insurance costs in Canada, how to estimate contents coverage and what to compare in written quotes and policy terms.";
    brief.questions = ["What does tenant insurance cover in Canada?", "Does landlord insurance cover a tenant's belongings?", "How do renters compare coverage and deductibles?", "Can a landlord require tenant insurance?", "What should renters do after a loss?", "can i add tenant insurance to my existing policy", "renters insurance cost", "content insurance for renters", "home rental insurance canada", "What determines tenant insurance cost in Canada, and how much contents coverage do renters need?"];
    brief.outline = ["Understand tenant insurance and landlord coverage", "Compare belongings, liability and additional living expense protection", "Review limits, exclusions, water coverage and deductibles", "Estimate belongings and compare quotes", "Understand leases, roommates, students and rental types", "Make a claim and update coverage when moving"];
    brief.internalLinks = ["/search/article/home-insurance-canada", "/search/article/first-time-home-buyer-guide-canada", "/category/home-insurance", "/contact"];
    brief.sources = ["https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html", "https://www.canada.ca/en/financial-consumer-agency/services/renting-first-apartment.html", "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/floods/flood-risk/be-a-flood-ready-renter.html", "https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage", "https://www.ibc.ca/insurance-basics/home/how-home-insurance-rates-are-set", "https://www.ibc.ca/stay-protected/severe-weather-centre/severe-weather-insurance-faqs", "https://www.ontario.ca/page/guide-ontarios-standard-lease"];
  }
  if (slug === "home-maintenance-checklist-canada") {
    brief.seoTitle = "Home Maintenance Checklist for Canadian Homeowners";
    brief.metaDescription = "Create a home-specific maintenance plan for a Canadian property, with practical checks for moisture, exterior water, equipment records and repair priorities.";
    brief.questions = ["How do I create a home maintenance plan in Canada?", "Which home maintenance issues should I address first?", "How should Canadian homeowners plan seasonal checks?", "When should I call a qualified home repair professional?"];
    brief.outline = ["Build a property-specific maintenance record", "Prioritize safety, water and damage risks", "Walk through the main home systems", "Adapt checks to local seasons and equipment", "Compare repair scopes and keep records"];
    brief.internalLinks = ["/search/article/home-inspection-guide-canada", "/search/article/window-roof-replacement", "/search/article/home-heating-guide", "/category/property"];
    brief.sources = ["https://natural-resources.canada.ca/stories/spotlight-energy-efficiency/guide-maintaining-your-home-heating-cooling-system", "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html", "https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/home-renovations"];
  }
  if (slug === "bathroom-renovation-planning-canada") {
    brief.seoTitle = "Bathroom Renovation Planning in Canada";
    brief.metaDescription = "Plan a Canadian bathroom renovation with a clear scope, moisture and ventilation questions, accessibility choices and a comparable written contractor quote.";
    brief.questions = ["How should I plan a bathroom renovation in Canada?", "What should I ask about bathroom ventilation and moisture?", "How do I compare bathroom renovation quotes?", "Do bathroom renovations need local permits or inspections?"];
    brief.outline = ["Define the problem and renovation scope", "Check moisture, ventilation and existing conditions", "Plan layout, materials and future access", "Confirm local permits, trades and contract terms", "Document changes and close out the work"];
    brief.internalLinks = ["/search/article/home-maintenance-checklist-canada", "/search/article/home-heating-guide", "/search/article/home-insulation-guide", "/category/home-renovation"];
    brief.sources = ["https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/home-renovations", "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html", "https://assets.cmhc-schl.gc.ca/sites/cmhc/professional/industry-innovation-and-leadership/industry-expertise/accessible-adaptable-housing/renovating-for-accessibility/bathrooms-en.pdf?rev=8b29be3c-4008-4cf9-b183-d50e6c8acedc"];
  }
  if (slug === "basement-finishing-waterproofing-canada") {
    brief.seoTitle = "Finishing a Basement in Canada: Moisture and Code";
    brief.metaDescription = "Plan a Canadian basement finish by screening slab moisture, checking drainage, comparing wall assemblies, confirming permits and code, and notifying your insurer.";
    brief.questions = ["How can I check a basement slab for moisture before finishing it?", "Can fiberglass batts and polyethylene be installed against a concrete basement wall?", "What egress window and ceiling rules apply to a basement bedroom?", "Do I need a permit to finish a basement in Canada?", "Can a finished basement affect insurance or Ontario property assessment?"];
    brief.outline = ["Screen for slab and foundation moisture before framing", "Compare basement wall assemblies and drying paths", "Check local permits, bedroom egress, headroom and alarms", "Review insurance, water endorsements and Ontario assessment questions", "Compare written scopes and project costs without relying on generic estimates"];
    brief.internalLinks = [
      "/search/article/bathroom-renovation-planning-canada",
      "/search/article/home-insulation-guide",
      "/search/article/home-insurance-canada",
      "/search/article/property-taxes-canada",
      "/category/home-renovation",
    ];
    brief.sources = [
      "https://assets.cmhc-schl.gc.ca/sf/project/archive/publications/rht-penrt/63741.pdf",
      "https://nrc.canada.ca/en/certifications-evaluations-standards/codes-canada",
      "https://www.ontario.ca/document/2024-building-code-compendium/part-9-housing-and-small-buildings",
      "https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water",
      "https://www.mpac.ca/en/PropertyTypes/ResidentialPropertyAssessments/Howweassessresidentialproperties",
      "https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/home-renovations",
      "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html",
    ];
  }
  if (slug === "debt-consolidation-canada") {
    brief.seoTitle = "Debt Consolidation in Canada: Options, Costs and Risks";
    brief.metaDescription = "Compare Canadian consolidation loans, home-secured borrowing, balance transfers and credit counselling by eligibility, total cost and risk.";
    brief.questions = ["How does debt consolidation work in Canada?", "How do I compare the total cost of debt consolidation?", "Can I consolidate debt with poor credit?", "What can I do if I do not qualify for a consolidation loan?", "How do I consolidate debt in Canada, and what should I watch for with bad credit?", "how to consolidate my debt", "debt consolidation loan canada", "best debt consolidation canada", "bad credit consolidation loan canada"];
    brief.outline = ["List debts and define the problem to solve", "Compare consolidation products and a debt management plan", "Calculate total repayment and understand security", "Consider options when credit is poor", "Seek qualified help when payments are not manageable"];
    brief.internalLinks = ["/search/article/personal-loans-canada", "/search/article/understanding-mortgages-canada", "/category/personal-loans"];
    brief.sources = ["https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-consolidation.html", "https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-help.html", "https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score.html", "https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/your-debts-are-getting-out-control", "https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/you-owe-money/compare-debt-solutions"];
  }
  const searchMeta = searchMetaOverrides[slug];
  if (searchMeta) {
    brief.seoTitle = searchMeta.seoTitle;
    brief.metaDescription = searchMeta.metaDescription;
  }
  return { slug, title, category: categorySlug, summary, image: publishedImages[slug], keywords, status: "published", publishedAt, updatedAt, readTime: publishedReadTimes[slug], brief };
});

export const roadmapEntries: EditorialEntry[] = topicRows.filter(([title]) => !publishedEntries.some((entry) => entry.title.toLocaleLowerCase() === title.toLocaleLowerCase())).map(([title, categorySlug, primary, related]) => {
  const category = categories.find((entry) => entry.slug === categorySlug)!;
  const slug = title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return { slug, title, category: categorySlug, summary: category.description, keywords: [primary, ...related], status: "planned", brief: buildBrief(title, category, primary, related) };
});

export const editorialEntries = [...publishedEntries, ...roadmapEntries];
export const getCategory = (slug: string) => categories.find((category) => category.slug === slug);
export const getPublishedInCategory = (slug: string) => publishedEntries.filter((entry) => entry.category === slug);

export const seoKeywordPlan = editorialEntries.map((entry) => ({
  articleUrl: entry.status === "published" ? `/search/article/${entry.slug}` : null,
  suggestedUrlSlug: entry.slug,
  category: entry.category,
  primaryKeyword: entry.brief.primaryKeyword,
  secondaryKeywords: entry.brief.secondaryKeywords,
  intent: entry.brief.intent,
  ahrefsSearchVolumeCanada: entry.brief.ahrefs.searchVolume,
  ahrefsKeywordDifficulty: entry.brief.ahrefs.keywordDifficulty,
  ahrefsTrafficPotential: entry.brief.ahrefs.trafficPotential,
  parentTopic: entry.brief.ahrefs.parentTopic,
  publicationDate: entry.publishedAt ?? null,
  lastUpdatedDate: entry.updatedAt ?? null,
  status: entry.status,
}));

