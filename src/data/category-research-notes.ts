import type { ArticleResearchNoteData } from "@/data/article-research-notes";

export const categoryResearchNotes: Record<string, ArticleResearchNoteData> = {
  "mortgages-home-loans": {
    keyTakeaways: [
      "Compare contract features, qualification, payment structure, and total costs alongside the rate.",
      "A pre-approval is not final approval, and a lender's maximum is not a household budget.",
      "Ask for written examples of payment changes, penalties, and prepayment privileges.",
    ],
    canadianRealityCheck: "Mortgage products, qualification, and borrower protections depend on the lender, transaction, and current federal or provincial requirements.",
    holdWhen: "Payment-change rules, contract restrictions, or the costs of switching are not clear.",
    actWhen: "The complete written terms have been compared and fit the borrower's own budget and plans.",
  },
  "personal-loans": {
    keyTakeaways: [
      "Compare the amount advanced, interest, fees, repayment schedule, and total cost.",
      "A lower payment can extend repayment and increase the total amount paid.",
      "Check the lender's legal identity, applicable regulator, and any collateral terms.",
    ],
    canadianRealityCheck: "Oversight and consumer protections can depend on the credit product, lender, and province or territory.",
    holdWhen: "The total cost, lender, complaint route, or security in the agreement remains unclear.",
    actWhen: "The borrower understands the written terms and has checked repayment against a realistic budget.",
  },
  "home-insurance": {
    keyTakeaways: [
      "Policy wording, limits, exclusions, deductibles, and endorsements determine coverage.",
      "Owners, condo unit owners, and tenants insure different interests.",
      "Ask specific questions about water damage, rebuilding limits, and claim requirements.",
    ],
    canadianRealityCheck: "Coverage terms and available endorsements vary by insurer, property, province, and loss circumstances.",
    holdWhen: "A summary does not answer an important question about exclusions, limits, or deductibles.",
    actWhen: "The policy reflects the property's actual use and the representative has explained relevant wording.",
  },
  "auto-insurance": {
    keyTakeaways: [
      "Mandatory coverage and public or private insurance systems differ across Canada.",
      "A fair quote comparison uses the same driver, vehicle, limits, deductibles, and optional coverages.",
      "Check the local regulator or public insurer for current requirements and claims processes.",
    ],
    canadianRealityCheck: "Requirements and insurance systems vary by province or territory; national summaries are not a substitute for local rules.",
    holdWhen: "Quotes use different coverage assumptions or mandatory local requirements are unconfirmed.",
    actWhen: "The local requirements and written policy terms have been checked for the registered vehicle.",
  },
  "roofing-windows": {
    keyTakeaways: [
      "Diagnose the source of a leak, draft, or damage before deciding on a full replacement.",
      "Compare materials and installation scope for the existing building and local exposure.",
      "Request written details for permits, warranties, disposal, flashing, and excluded work.",
    ],
    canadianRealityCheck: "Weather exposure, product ratings, installation requirements, and permits depend on the home and local authority.",
    holdWhen: "The proposed work does not explain the underlying issue or leaves scope and exclusions unclear.",
    actWhen: "A qualified assessment and written scope address active damage, safety, and the building assembly.",
  },
  "heating-cooling": {
    keyTakeaways: [
      "System choice depends on the home's heat loss, distribution, climate, and available energy sources.",
      "Use model-specific performance data and compare installation and operating assumptions.",
      "Check current code, utility, and incentive requirements directly before making a decision.",
    ],
    canadianRealityCheck: "Climate, fuel availability, building conditions, utility rates, and program eligibility vary by location and time.",
    holdWhen: "System sizing, building conditions, or current program eligibility has not been verified.",
    actWhen: "A qualified assessment supports the proposed system and the household understands its operating assumptions.",
  },
  "home-renovation": {
    keyTakeaways: [
      "Set project scope, approvals, schedule, exclusions, and payment milestones in writing.",
      "Check permits and regulated work with the municipality and qualified trades.",
      "Compare complete quotes, including preparation, disposal, restoration, and closeout.",
    ],
    canadianRealityCheck: "Permits, construction requirements, and contractor rules may differ by province and municipality.",
    holdWhen: "The quote, approvals, or responsibility for safety-critical work is incomplete.",
    actWhen: "The scope and approvals are clear and qualified professionals are arranged for regulated or hazardous work.",
  },
  "smart-home": {
    keyTakeaways: [
      "Confirm device compatibility, update support, privacy terms, and account security before buying.",
      "Check the exact model and software documentation rather than relying on a protocol label alone.",
      "Plan for replacement or manual operation if a connected device or service becomes unavailable.",
    ],
    canadianRealityCheck: "Features, data practices, and software support vary by manufacturer, model, and service terms.",
    holdWhen: "Compatibility, continuing updates, or personal-data handling has not been confirmed.",
    actWhen: "The device fits the existing setup and its privacy and security settings are understood.",
  },
  property: {
    keyTakeaways: [
      "Property ownership connects recurring maintenance, taxes, insurance, financing, and local rules.",
      "Use property-specific records and local authorities instead of assuming a neighbour's situation applies.",
      "Keep written records of notices, inspections, agreements, and follow-up work.",
    ],
    canadianRealityCheck: "Municipal processes, property obligations, assessment systems, and legal requirements depend on the property's location and type.",
    holdWhen: "A decision depends on an unverified boundary, assessment, legal obligation, or condition of the property.",
    actWhen: "A safety issue, formal notice, or deadline requires timely contact with the responsible authority or qualified professional.",
  },
};
