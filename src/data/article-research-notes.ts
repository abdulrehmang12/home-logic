export type ArticleResearchNoteData = {
  keyTakeaways: string[];
  canadianRealityCheck: string;
  holdWhen: string;
  actWhen: string;
};

export const articleResearchNotes: Record<string, ArticleResearchNoteData> = {
  "window-roof-replacement": {
    keyTakeaways: [
      "A leak, draft, or condensation issue does not by itself identify which component needs repair; assess the window, roof covering, flashing and surrounding assembly.",
      "Compare repair and replacement using the same written scope, including installation details, permits, concealed-damage terms and warranty coverage.",
      "Treat a roof window or skylight as part of the roof assembly, not as an ordinary wall window.",
    ],
    canadianRealityCheck: "Product ratings, permits, installation requirements, and weather exposure depend on the exact product, building, and location.",
    holdWhen: "The source of the problem or the proposed work scope is still unclear and there is no immediate safety concern.",
    actWhen: "Water entry is active or a qualified assessment identifies a safety, structural, or building-envelope concern.",
  },
  "smart-home-repair": {
    keyTakeaways: [
      "Check device compatibility with the existing hub, network, and other equipment before replacing or expanding a system.",
      "Review the manufacturer's privacy information, update support, and account-security options.",
      "A device feature or protocol name alone does not establish that it will work with a particular setup.",
    ],
    canadianRealityCheck: "Support periods, privacy terms, and device functions vary by manufacturer and model; verify them in current product documentation.",
    holdWhen: "Compatibility, continuing software support, or the handling of personal data has not been confirmed.",
    actWhen: "A device is unsupported, cannot receive needed security updates, or is creating a reliability or privacy concern.",
  },
  "home-heating-guide": {
    keyTakeaways: [
      "Heating-system suitability depends on the home's heat loss, distribution system, local climate, and available energy sources.",
      "Compare the complete installation and operating assumptions, not just equipment labels.",
      "Ask for model-specific performance information and a written scope from a qualified contractor.",
    ],
    canadianRealityCheck: "Climate, utility rates, fuel availability, building conditions, and current programs differ by location and can change.",
    holdWhen: "The home's heat-loss conditions, electrical capacity, or installation scope have not been assessed.",
    actWhen: "The current system presents a safety concern or cannot maintain safe indoor conditions; contact a qualified professional.",
  },
  "home-insulation-guide": {
    keyTakeaways: [
      "Choose insulation for the specific attic, wall or foundation assembly; a product R-value alone does not describe whole-assembly performance.",
      "Assess air leakage, moisture, vapour control and required ventilation together before enclosing an assembly.",
      "Check locally adopted code and permit requirements, product instructions and current program terms before work.",
    ],
    canadianRealityCheck: "Climate zones, adopted code provisions, existing assemblies, and incentive eligibility vary; confirm the rules for the property.",
    holdWhen: "There is unresolved moisture, mould, or air-quality concern in the assembly being considered.",
    actWhen: "The moisture source and assembly have been assessed and the proposed scope addresses air sealing, ventilation, and safe installation.",
  },
  "first-time-home-buyer-guide-canada": {
    keyTakeaways: [
      "Use a step-by-step plan from budget and financing to property review, offer conditions, closing and move-in.",
      "Budget for the down payment, locally verified cash-to-close costs and ongoing ownership expenses separately.",
      "A pre-approval is an early assessment; complete financing, inspection, legal and property due diligence before changing offer conditions.",
    ],
    canadianRealityCheck: "Transfer taxes, municipal charges, buyer programs, and transaction requirements depend on the province, municipality, property, and buyer.",
    holdWhen: "The budget, financing conditions, property information, or local closing costs remain uncertain.",
    actWhen: "The financing and due diligence are complete, local costs are understood, and the agreement fits the buyer's plans.",
  },
  "understanding-mortgages-canada": {
    keyTakeaways: [
      "Separate contract term from amortization, then compare rate and payment structure, fees, prepayment privileges and renewal conditions.",
      "Lender qualification may consider borrower, debt, down-payment and property details; pre-approval does not guarantee final funding.",
      "A lender's approval amount is not necessarily a comfortable household budget; account for ownership costs beyond principal and interest.",
    ],
    canadianRealityCheck: "Qualification and contract terms depend on the transaction, lender, borrower, and current federal or provincial requirements.",
    holdWhen: "The offer's payment-change rules, penalties, or total cost are not clear in the written documents.",
    actWhen: "The borrower has compared equivalent offers and tested payments against their own budget and risk tolerance.",
  },
  "home-inspection-guide-canada": {
    keyTakeaways: [
      "An inspection is a visual assessment within an agreed scope, not a guarantee or a substitute for specialist investigation.",
      "Read the report for limitations, safety concerns, and recommended follow-up—not only the summary.",
      "Confirm inspection scope, access, timing, and any offer-condition deadlines in advance.",
    ],
    canadianRealityCheck: "Inspection practices, applicable standards, licensing, and legal requirements can differ by province and service provider.",
    holdWhen: "A material finding needs specialist assessment or the report's scope and limitations are not understood.",
    actWhen: "The findings and any follow-up assessments are understood before a purchase condition or repair decision is finalized.",
  },
  "personal-loans-canada": {
    keyTakeaways: [
      "Eligibility criteria vary by lender and product; there is no universal score or income threshold that guarantees personal-loan approval.",
      "Compare amount advanced, interest, fees, payment schedule, term and total repayment—not just the monthly payment.",
      "Check whether borrowing is secured, what disclosures and complaint route apply, and whether the payment fits your budget.",
    ],
    canadianRealityCheck: "Lender oversight and consumer protections depend on the lender, product, and province or territory.",
    holdWhen: "The lender, complete cost, collateral terms, or complaint route has not been verified.",
    actWhen: "The written terms are understood and the payment fits a realistic budget without relying on an unverified claim.",
  },
  "home-insurance-canada": {
    keyTakeaways: [
      "Review the declarations, wording and endorsements for insured people, dwelling, contents, liability, limits and exclusions.",
      "Dwelling replacement cost, market value and contents coverage are different measures; inventory belongings and check special-item limits.",
      "Ask specifically about water endorsements, deductibles, additional living expenses and any conditions tied to occupancy or property use.",
    ],
    canadianRealityCheck: "Available coverage and policy terms vary by insurer, property, location, and the facts of a claim.",
    holdWhen: "A coverage summary leaves an important exclusion, limit, or endorsement unclear.",
    actWhen: "The insurer or licensed representative has explained the applicable wording and the policy reflects the home's current use and features.",
  },
  "car-insurance-canada": {
    keyTakeaways: [
      "Mandatory coverage and insurance systems differ across provinces and territories.",
      "A deductible is only one part of a policy comparison; limits, exclusions, and optional coverages matter too.",
      "Compare quotes using the same accurate driver, vehicle, and coverage details.",
    ],
    canadianRealityCheck: "Confirm current mandatory coverage, regulator information, and claim procedures for the province or territory where the vehicle is registered.",
    holdWhen: "The quote uses different coverage or driver details, making a comparison unreliable.",
    actWhen: "The local mandatory requirements and written policy terms have been checked before coverage starts or changes.",
  },
  "winter-tire-insurance-rules-canada": {
    keyTakeaways: [
      "Québec's four-tire winter requirement, B.C.'s designated-highway rules, and Ontario's insurer discount requirement are different rules.",
      "M+S and the Three-Peak Mountain Snowflake symbol are not interchangeable, and an insurer may set its own discount eligibility terms.",
      "Confirm wheel fitment, approved tire types, dates, and documentation with the insurer; a tire change does not automatically decide a claim.",
    ],
    canadianRealityCheck: "Winter-driving rules depend on the province and route; insurance discount conditions are policy-specific and can differ from road-law requirements.",
    holdWhen: "The tire's sidewall marking, the relevant highway rule, or the insurer's written discount conditions have not been confirmed.",
    actWhen: "The vehicle's registration jurisdiction, planned routes, tire fitment, and insurer requirements have been checked before winter conditions arrive.",
  },
  "tenant-insurance-guide-canada": {
    keyTakeaways: [
      "A landlord's building policy does not automatically insure a tenant's belongings or personal liability.",
      "Review contents limits, deductibles, exclusions, and additional living expense terms.",
      "Tell the insurer about relevant household, occupancy, or business-use details.",
    ],
    canadianRealityCheck: "Tenant-policy terms and legal obligations depend on the contract and provincial or territorial rules.",
    holdWhen: "The tenant is unsure what the landlord's policy covers or what their own policy would pay for.",
    actWhen: "The policy reflects the actual household and the tenant understands its limits and claim requirements.",
  },
  "home-maintenance-checklist-canada": {
    keyTakeaways: [
      "Use a checklist as a prompt to inspect the home, not as a substitute for product manuals or professional advice.",
      "Prioritize active leaks, safety issues, and conditions that can cause further damage.",
      "Record what was checked, what needs follow-up, and who is qualified to do the work.",
    ],
    canadianRealityCheck: "Seasonal timing and maintenance needs vary with climate, property design, equipment, and local conditions.",
    holdWhen: "A task involves an unfamiliar system, hazardous material, electrical or structural work, or unsafe access.",
    actWhen: "A condition is worsening or safety-critical; use a qualified professional when the work is outside the homeowner's competence.",
  },
  "bathroom-renovation-planning-canada": {
    keyTakeaways: [
      "Define the work scope, materials, schedule, exclusions, and payment milestones in writing.",
      "Moisture management, ventilation, plumbing, and electrical work can affect durability and safety.",
      "Check permit and contractor requirements with the municipality before work begins.",
    ],
    canadianRealityCheck: "Permits, code adoption, licensing, and project requirements vary by province and municipality.",
    holdWhen: "The quote omits critical scope, the source of moisture is unresolved, or required approvals are unknown.",
    actWhen: "The scope, approvals, qualified trades, and written terms are clear and any underlying moisture issue has been addressed.",
  },
  "basement-finishing-waterproofing-canada": {
    keyTakeaways: [
      "Treat a polyethylene patch as an initial slab-moisture screen, not proof that the whole basement is dry or ready to close in.",
      "Resolve exterior water, foundation, drainage, and sump concerns before installing insulation and finishes.",
      "Basement wall assemblies, bedroom egress, ceiling heights, alarms, permits, insurance, and assessment rules depend on the assembly and local jurisdiction.",
    ],
    canadianRealityCheck: "The National Building Code is a model code; provinces and territories adopt or amend it. Ontario's 2024 Building Code examples are not nationwide requirements.",
    holdWhen: "Moisture indicators remain, drainage has not been checked, or the proposed wall assembly and local permit requirements are unclear.",
    actWhen: "Water sources are addressed, the assembly has a documented moisture strategy, and the municipality and insurer have confirmed relevant project requirements.",
  },
  "ice-damming-window-ratings-canada": {
    keyTakeaways: [
      "Ice dams are often linked to heat and air leakage warming the roof deck; re-shingling alone may leave that cause untouched.",
      "NRCan's Canadian Energy Rating combines U-factor, solar heat gain and air leakage; check each rating and window orientation for the intended use.",
      "Roof warranties and insurance coverage depend on their specific wording, installation conditions and whether damage is sudden or repeated.",
    ],
    canadianRealityCheck: "Attic assemblies, adopted code requirements, window ratings and insurance terms vary by product, building and jurisdiction; verify the exact installation and policy.",
    holdWhen: "Ice returns after roof work but attic air leakage, insulation and the designed ventilation path have not been assessed, or a proposed window lacks comparable rating details.",
    actWhen: "Water is actively entering or roof access is unsafe; arrange qualified assessment, then compare the envelope repair and window options against written specifications.",
  },
  "smart-water-leak-shutoff-canada": {
    keyTakeaways: [
      "A point-of-use sensor alerts only when water reaches its location; whole-home flow monitoring and a motorized valve can detect or limit some other leaks, but neither approach catches every failure.",
      "Confirm pipe compatibility, manual shutoff access, offline behaviour, backup power and maintenance before installing a connected valve.",
      "A temperature alert and automatic shutoff do not replace freeze prevention or the vacancy and heating conditions in the insurance policy.",
    ],
    canadianRealityCheck: "There is no universal insurer discount or one-size-fits-all device requirement. Coverage, installation, plumbing standards and vacancy conditions depend on the exact product, property and policy.",
    holdWhen: "The valve's compatibility, power-outage behaviour, manual operation or insurer eligibility is unclear, or closing the main supply could affect another required system.",
    actWhen: "A licensed plumber has confirmed the installation details and the household has tested the device, alert path, backup plan and insurer's written requirements.",
  },
  "debt-consolidation-canada": {
    keyTakeaways: [
      "Compare total repayment, fees, term, and interest—not only a lower monthly payment.",
      "Consolidation does not erase debt and can cost more if repayment is extended or new balances are added.",
      "Securing previously unsecured debt against a home or other asset changes the consequences of missed payments.",
    ],
    canadianRealityCheck: "Available options and protections depend on the lender, debt type, agreement, and applicable regulator.",
    holdWhen: "The proposal's fees, total cost, collateral, or effect on the existing accounts is unclear.",
    actWhen: "The written comparison shows an affordable repayment plan and the borrower understands the risks and alternatives.",
  },
  "closing-costs-buying-house-canada": {
    keyTakeaways: [
      "Cash to close includes more than the down payment; the exact items depend on the property and transaction.",
      "Transfer taxes, exemptions, and local charges must be checked for the property's jurisdiction.",
      "Use a current written estimate and confirm final adjustments with the closing professional.",
    ],
    canadianRealityCheck: "Provincial and municipal taxes, rebates, deadlines, and exemptions vary and may change; verify them with the responsible authority.",
    holdWhen: "The buyer is relying on a national estimate instead of costs confirmed for the property's location and transaction.",
    actWhen: "The closing statement and required funds have been reviewed with the relevant legal or transaction professional.",
  },
  "mortgage-renewal-canada": {
    keyTakeaways: [
      "Compare the renewal offer with equivalent written offers before the current term ends.",
      "A lender switch may involve qualification, legal, appraisal, discharge, or registration costs.",
      "Check payment, flexibility, penalties, and renewal terms as well as the interest rate.",
    ],
    canadianRealityCheck: "Qualification rules depend on the transaction and lender; confirm current OSFI guidance and lender requirements.",
    holdWhen: "The renewal terms or the costs and qualification requirements for switching are still unclear.",
    actWhen: "The borrower has compared the full contract, confirmed timing, and chosen a payment and term that fit their budget.",
  },
  "heloc-canada": {
    keyTakeaways: [
      "A HELOC is borrowing secured by a home; the lender's agreement controls access and repayment.",
      "A variable rate can change borrowing costs, and an interest-only minimum may not repay principal.",
      "Track each draw and its purpose; tax treatment depends on use and applicable CRA rules.",
    ],
    canadianRealityCheck: "Equity limits, qualification, lender terms, and tax treatment depend on current rules and the borrower's circumstances.",
    holdWhen: "There is no principal repayment plan or the borrower is depending on unused credit as emergency savings.",
    actWhen: "The amount, repayment plan, rate risk, fees, and consequences of default are understood before borrowing.",
  },
  "property-taxes-canada": {
    keyTakeaways: [
      "A property-tax bill can include an assessment, local rates, levies, credits, and adjustments.",
      "Assessment and billing processes are local; a neighbour's bill may not be comparable.",
      "Check the notice for the responsible authority, deadlines, payment options, and review process.",
    ],
    canadianRealityCheck: "Assessment dates, property classes, tax rates, relief programs, and appeal routes vary by province and municipality.",
    holdWhen: "A bill or assessment appears wrong but the valuation period, property class, or responsible authority has not been checked.",
    actWhen: "A payment or review deadline is approaching; contact the authority named on the notice promptly.",
  },
  "buying-a-condo-canada": {
    keyTakeaways: [
      "Condo fees alone do not show whether the building is financially prepared for future repairs.",
      "Review the applicable status or strata documents, budgets, meeting records, insurance, and repair plans.",
      "Add property tax, utilities, unit insurance, closing costs, and possible future changes to the ownership budget.",
    ],
    canadianRealityCheck: "Condominium and strata documents, disclosure rules, and owner obligations differ by province.",
    holdWhen: "Important corporation documents, upcoming work, insurance exposure, or legal obligations have not been reviewed.",
    actWhen: "The buyer has reviewed the applicable records and understands both current costs and material future risks.",
  },
  "property-line-disputes-canada": {
    keyTakeaways: [
      "A fence or online map does not by itself establish the legal property boundary.",
      "Registered plans and a surveyor can help assess the physical evidence; legal remedies are a separate question.",
      "Keep records and check the local process before moving or altering a disputed structure.",
    ],
    canadianRealityCheck: "Boundary, fence, notice, and dispute procedures differ by province and may involve municipal rules.",
    holdWhen: "The evidence is limited to a fence, informal map, or assumption about who owns or must pay for a structure.",
    actWhen: "Construction, a formal notice, or a deadline is imminent; obtain timely advice from the appropriate local professional.",
  },
};

export const articleResearchMethodology =
  "This guide summarizes the Canadian government, regulator, professional, or other primary-source references linked here. Source links are provided so readers can check current requirements and product terms directly. No individual professional reviewer or hands-on product testing is claimed.";
