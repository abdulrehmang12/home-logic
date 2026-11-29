import { categoryGuides } from "@/data/category-content";
import { categories, getPublishedInCategory } from "@/data/editorial";

const resourceDescriptions: Record<string, string> = {
  "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html": "Explains mortgage terms, rates, payments, costs and contract features to compare when choosing a mortgage.",
  "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html": "Describes what a mortgage pre-approval can tell you, what lenders may review and why it is not a final financing guarantee.",
  "https://www.cmhc-schl.gc.ca/consumers/home-buying": "CMHC's home-buying hub includes planning information and tools for researching affordability and mortgage loan insurance.",
  "https://www.canada.ca/en/financial-consumer-agency/services/loans/personal-loans.html": "Covers personal-loan types, costs, repayment and questions to consider before borrowing.",
  "https://www.canada.ca/en/financial-consumer-agency/services/loans/loans-lines-credit.html": "Explains how lines of credit work, including limits, interest and potential fees.",
  "https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score.html": "Provides information about Canadian credit reports and scores, obtaining a report and correcting errors.",
  "https://www.canada.ca/en/financial-consumer-agency/corporate/federal-oversight-bodies-regulators.html": "Introduces Canadian organizations that coordinate or share oversight responsibilities in the financial system; check the named regulator for a specific institution or product.",
  "https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html": "Outlines common home-insurance protections and considerations for homeowners, condo owners and tenants.",
  "https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage": "Summarizes common home-insurance policy forms and coverage concepts from Canada's property and casualty insurance industry association.",
  "https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water": "Explains water and flood risks and preparedness considerations; policy coverage still depends on the insurer's contract.",
  "https://www.ibc.ca/insurance-basics/auto/types-of-auto-coverage/mandatory-auto-insurance-requirements": "Provides a province-by-province overview of mandatory auto-insurance requirements; confirm current details with the local regulator or public insurer.",
  "https://www.ibc.ca/insurance-basics/auto/types-of-auto-coverage": "Introduces common auto-insurance coverage types and the questions drivers can ask when comparing protection.",
  "https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/optional-and-extra-coverage": "Explains optional and extra auto coverage under Ontario's system. It applies to Ontario and should not be treated as a national rule.",
  "https://ised-isde.canada.ca/site/office-consumer-affairs/en/buying-and-leasing-big-ticket-items/home-renovations": "Offers consumer guidance on planning renovation work, choosing contractors and understanding written contracts.",
  "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/keeping-heat.html": "Natural Resources Canada's home-retrofit guide covers building science, insulation and air-sealing considerations.",
  "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/renovating-energy-efficiency.html": "Explains how a home's envelope, ventilation and heating or cooling equipment interact when planning efficiency improvements.",
  "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/heat-pumps/find-facts-about-electric-heat-pumps.html": "Answers common questions about electric heat pumps; equipment fit and performance depend on the home, climate and installation.",
  "https://ised-isde.canada.ca/site/office-consumer-affairs/en/connected-consumer/internet-things-iot-checklist-consumers": "A consumer checklist for connected devices, including privacy, security, expected lifespan and offline operation.",
  "https://www.cyber.gc.ca/en/guidance/routers-cyber-security-best-practices-itsap80019": "The Canadian Centre for Cyber Security's router guidance covers practical steps for securing a home network.",
  "https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-consolidation.html": "Explains Canadian debt consolidation options, how to prepare, product risks and questions to ask before accepting an offer.",
  "https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-help.html": "Describes credit counselling, debt management plans, fees, covered debts and other ways to seek help with debt.",
  "https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/your-debts-are-getting-out-control": "Outlines Canadian debt-help options and cautions about unlicensed debt advisors and unrealistic promises.",
  "https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/you-owe-money/compare-debt-solutions": "Compares debt management plans, consumer proposals and bankruptcy, including who can administer formal options.",
  "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html": "Health Canada's homeowner guidance covers moisture prevention, bathroom ventilation, mould and when to seek professional help.",
  "https://natural-resources.canada.ca/stories/spotlight-energy-efficiency/guide-maintaining-your-home-heating-cooling-system": "Natural Resources Canada explains how to maintain home heating and cooling equipment and follow its service instructions.",
  "https://assets.cmhc-schl.gc.ca/sites/cmhc/professional/industry-innovation-and-leadership/industry-expertise/accessible-adaptable-housing/renovating-for-accessibility/bathrooms-en.pdf?rev=8b29be3c-4008-4cf9-b183-d50e6c8acedc": "CMHC's accessible bathroom guidance discusses safety, access and design considerations for renovation planning.",
};

export const resourceDirectory = categories.map((category) => ({
  ...category,
  resources: categoryGuides[category.slug].sources.map((source) => ({
    ...source,
    description: resourceDescriptions[source.url],
  })),
  guides: getPublishedInCategory(category.slug),
}));
