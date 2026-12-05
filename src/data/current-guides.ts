import type { Article } from "@/data/article-types";

const checked = "December 5, 2026";

export const currentGuides: Record<string, Article> = {
  "heat-pump-rebates-canada-2026-2027": {
    title: "Heat Pump Rebates in Canada: 2026-2027 Programs and Deadlines",
    category: "HEATING, COOLING & ENERGY EFFICIENCY",
    description: "A current guide to the announced National Heat Pump Rebate, closed Greener Homes programs and Canadian provincial supports.",
    published: checked,
    readTime: "10 min read",
    introduction: "Federal home-energy incentives have changed. As checked on December 5, 2026, the Canada Greener Homes Grant is closed, the Canada Greener Homes Loan is closed to new approvals, and the National Heat Pump Rebate has been announced but its application portal is expected to open in early 2027. Some households may qualify retroactively for a qualifying heat pump installed on or after November 1, 2026. Treat this as planning information, not an approval: verify current terms and eligibility before committing funds.",
    sections: [
      {
        heading: "National Heat Pump Rebate: announced, with an early 2027 portal",
        body: [
          "The federal National Heat Pump Rebate is intended to help eligible homeowners install an efficient heat pump. Published program details describe a $2,000 rebate for eligible households and up to $10,000 for eligible low- to median-income households, limited by eligible project costs. The higher amount depends on after-tax household income, household size and province or territory. The online portal is expected to open in early 2027; applications are not yet open as of this guide's check date.",
          "The federal details say qualifying systems installed on or after November 1, 2026 may be eligible retroactively after launch. Installations before that date do not qualify under this window. The date alone does not ensure eligibility: product, applicant, cost and other program conditions still apply. Before starting work, check the current product list and record the exact model and AHRI number. Keep itemized invoices, receipts, proof of payment and installation records."
        ],
        sourceLinks: [{ label: "Canada.ca: National Heat Pump Rebate details", url: "https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits/supplemental-eligibility-program-details.html" }],
        checklist: { heading: "If you install before the portal opens", items: ["Check the official eligible-products list and record the model and AHRI number.", "Get a written quote with equipment, electrical or duct changes, permits and commissioning itemized.", "Keep invoices, proof of payment and any required supporting-work receipts.", "Confirm whether federal, provincial or utility support can be combined for your address."] }
      },
      {
        heading: "The Canada Greener Homes Grant and Loan are closed",
        body: [
          "The Canada Greener Homes Grant stopped accepting new registrations in February 2024. December 31, 2025 was the final day for existing participants to submit required documents; the current federal program page says requests for payment are no longer accepted. It is not available for a new 2026 or 2027 retrofit.",
          "The Canada Greener Homes Loan is closed to new applicants and no further applications can be approved. This does not cancel funding for borrowers whose loans were already approved. Old articles, contractor advertisements and saved program screenshots can describe earlier terms, so check current official pages before including a past program in a project budget."
        ],
        sourceLinks: [
          { label: "NRCan: Canada Greener Homes Grant closure", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/closed-canada-greener-homes-grant-0.html" },
          { label: "NRCan: Canada Greener Homes Loan status", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-loan.html" }
        ]
      },
      {
        heading: "Check income-based and provincial programs separately",
        body: [
          "The Canada Greener Homes Affordability Program is being delivered through provincial and territorial partners and offers no-cost retrofits to eligible low- to median-income homeowners and tenants. Availability, intake, measures and application steps depend on the jurisdiction. Check the federal page and local delivery partner; do not assume applications are open everywhere.",
          "The Oil to Heat Pump Affordability program stopped accepting applications on July 31, 2026. Existing applicants still have deadlines, including January 31, 2027 to upload required final receipts and an attestation. Provincial, territorial, municipal and utility programs may have separate budgets, deadlines, contractor rules and stacking restrictions. Verify them directly before signing a contract."
        ],
        sourceLinks: [
          { label: "Canada.ca: Canada Greener Homes Affordability Program", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-affordability-program.html" },
          { label: "Canada.ca: Oil to Heat Pump Affordability program", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/oil-heat-pump-affordability-program.html" },
          { label: "NRCan: financial incentives by location", url: "https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/financial-incentives" }
        ],
        internalLinks: [{ label: "Home Heating Guide", href: "/search/article/home-heating-guide" }, { label: "Home Insulation Guide", href: "/search/article/home-insulation-guide" }]
      },
      {
        heading: "Compare the project cost without assuming an unapproved rebate",
        body: "Compare the installed price after only confirmed incentives. Ask contractors to itemize equipment, electrical or duct changes, old-equipment removal, permits, commissioning and taxes. Check sizing, cold-weather performance, backup heat, warranty and local service. Plan for an incentive to be delayed, reduced or unavailable. A qualified HVAC professional can assess whether a proposed system suits the home's heating load and climate.",
        internalLinks: [{ label: "CMHC Eco Plus and Eco Improvement", href: "/search/article/cmhc-eco-plus-eco-improvement-canada" }]
      }
    ],
    faqs: [
      { question: "Can I apply for the National Heat Pump Rebate now?", answer: "As of December 5, 2026, the federal page says the application portal is expected to open in early 2027. Check the official page for updated opening information and complete eligibility rules." },
      { question: "Can a late-2026 heat pump qualify?", answer: "Published federal details say qualifying systems installed on or after November 1, 2026 may be eligible retroactively after launch. The date alone does not guarantee a rebate." },
      { question: "Is the Canada Greener Homes Grant open?", answer: "No. It is closed. December 31, 2025 was the final document deadline for existing participants, and new applicants cannot use it for a 2026 or 2027 project." },
      { question: "Can I still get the Canada Greener Homes Loan?", answer: "No new applications can be approved. Previously approved loans are not affected, according to NRCan." }
    ],
    sources: [
      { name: "Environment and Climate Change Canada: National Heat Pump Rebate", url: "https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits/supplemental-eligibility-program-details.html" },
      { name: "NRCan: Canada Greener Homes Grant closure", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/closed-canada-greener-homes-grant-0.html" },
      { name: "NRCan: Canada Greener Homes Loan", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-loan.html" },
      { name: "NRCan: Canada Greener Homes Affordability Program", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-affordability-program.html" },
      { name: "NRCan: Oil to Heat Pump Affordability", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/oil-heat-pump-affordability-program.html" }
    ],
    related: [{ title: "Home Heating Guide for Canadian Homeowners", slug: "home-heating-guide" }, { title: "CMHC Eco Plus and Eco Improvement", slug: "cmhc-eco-plus-eco-improvement-canada" }, { title: "Home Insulation Guide", slug: "home-insulation-guide" }]
  },
  "cmhc-eco-plus-eco-improvement-canada": {
    title: "CMHC Eco Plus and Eco Improvement: Who May Qualify for a 25% Refund",
    category: "MORTGAGES & HOME LOANS",
    description: "Compare CMHC Eco Plus and Eco Improvement partial mortgage insurance premium refunds, criteria, documents and application timing.",
    published: checked,
    readTime: "8 min read",
    introduction: "CMHC's Eco Plus and Eco Improvement programs are partial refunds of a CMHC mortgage loan insurance premium. They are not general cash grants for every retrofit: each requires CMHC-insured financing and program-specific home and documentation criteria. CMHC currently describes a 25% partial premium refund for eligible borrowers. This guide reflects the linked CMHC information checked December 5, 2026; verify the current rules and application form before relying on a criterion or deadline.",
    sections: [
      {
        heading: "Two refund paths for different home situations",
        body: "Eco Plus is for eligible newly built, energy-efficient homes purchased with CMHC-insured financing. Eco Improvement is for borrowers who buy an existing home and complete qualifying energy-efficiency improvements. The refund applies to a portion of the CMHC mortgage insurance premium paid; it is not 25% of the home's price, mortgage balance or renovation invoice. The dollar amount therefore depends on the premium paid and CMHC's determination.",
        table: { caption: "CMHC eco refunds at a glance", headers: ["Program", "Home situation", "Key requirement"], rows: [["Eco Plus", "Eligible newly built energy-efficient home", "CMHC-insured mortgage plus eligible certification or energy-performance evidence"], ["Eco Improvement", "Purchase of an existing home followed by eligible upgrades", "CMHC-insured mortgage and an intended improvement budget with at least $20,000 allocated to qualifying energy upgrades under the existing-home pathway"]] },
        sourceLinks: [{ label: "CMHC: Eco Plus criteria", url: "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-eco-products/cmhc-eco-plus" }, { label: "CMHC: Eco products for lenders", url: "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/eco-products-for-lenders" }]
      },
      {
        heading: "Eco Plus: confirm the home's energy evidence",
        body: ["The property must be newly built and never previously occupied for residential purposes, subject to CMHC's stated condominium exception for interim occupancy. CMHC lists accepted certificates and energy-performance measures; one route is a rating at least 20% better than a typical new home under its criteria. The mortgage must be insured by CMHC.", "Ask the builder or seller for the exact certificate or rating before closing. Marketing language such as 'energy efficient' is not proof of eligibility. Match the home's evidence to CMHC's current list and application instructions."],
        sourceLinks: [{ label: "CMHC: Eco Plus eligibility and application steps", url: "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-eco-products/cmhc-eco-plus" }]
      },
      {
        heading: "Eco Improvement: budget eligible upgrades and keep invoices",
        body: ["For the existing-home purchase pathway, CMHC's lender reference describes at least $20,000 of intended improvements allocated to energy-efficiency work. Examples span the building envelope (insulation, windows, doors, roofs, attics, air tightness or foundations), mechanical systems such as HVAC and heat pumps, and renewable energy such as solar, wind or geothermal. Consult the current form to confirm how the criteria apply to a particular mortgage.", "Keep paid invoices showing the completed measures and amounts. CMHC identifies an EnerGuide Renovation Upgrade Report and label as supporting material where available. The upgrades may be funded through CMHC-insured financing, separate financing or the borrower's own funds, according to CMHC's fact sheet. Ask what evidence CMHC will accept, especially if work is phased."],
        sourceLinks: [{ label: "CMHC: Eco Improvement eligibility categories", url: "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/eco-products-for-lenders" }, { label: "CMHC: Eco Improvement fact sheet", url: "https://assets.cmhc-schl.gc.ca/sites/cmhc/consumers/home-buying/eco-programs/eco-improvement-fact-sheet-en.pdf" }]
      },
      {
        heading: "Apply within the stated window and check the document list",
        body: ["CMHC's application materials say to submit within 24 months of the mortgage closing date and that supporting documents must be no more than five years old as of that closing date. Confirm that the mortgage is CMHC-insured, obtain the loan number from the lender, and assemble the signed application plus the certificate, rating, invoices or reports required for the program path. The exact checklist depends on the route and may change.", "This is a partial premium refund, not guaranteed eligibility or instant rebate funding. CMHC's Eco Plus page currently estimates processing at about 8 to 10 weeks, but processing time can change. Follow the current CMHC application page for submission instructions."],
        sourceLinks: [{ label: "CMHC: partial premium refund application", url: "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-eco-products/cmhc-eco-plus/cmhc-eco-plus-partial-premium-refund-application" }],
        internalLinks: [{ label: "Heat Pump Rebates in Canada", href: "/search/article/heat-pump-rebates-canada-2026-2027" }, { label: "HELOC vs. Mortgage Refinance", href: "/search/article/heloc-vs-refinance-canada" }]
      }
    ],
    faqs: [
      { question: "Is Eco Plus a 25% grant for renovation costs?", answer: "No. It is a partial refund of 25% of the eligible CMHC mortgage insurance premium paid, subject to CMHC's criteria. It is not 25% of an invoice." },
      { question: "Does Eco Improvement have a minimum upgrade budget?", answer: "CMHC's lender reference describes at least $20,000 in intended energy-efficiency improvements for the existing-home purchase path. Check the current documents for your case." },
      { question: "How long do I have to apply?", answer: "CMHC's application materials state 24 months from the mortgage closing date. Confirm the current form and submit required supporting evidence." },
      { question: "Can any homeowner apply?", answer: "The programs require CMHC-insured financing and separate home criteria. Homeowners with other mortgage insurance or no mortgage insurance should not assume they qualify." }
    ],
    sources: [
      { name: "CMHC: Eco Plus eligibility and application", url: "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-eco-products/cmhc-eco-plus" },
      { name: "CMHC: Eco products for lenders", url: "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/eco-products-for-lenders" },
      { name: "CMHC: refund application and document requirements", url: "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-eco-products/cmhc-eco-plus/cmhc-eco-plus-partial-premium-refund-application" }
    ],
    related: [{ title: "Heat Pump Rebates in Canada", slug: "heat-pump-rebates-canada-2026-2027" }, { title: "Understanding Mortgages in Canada", slug: "understanding-mortgages-canada" }, { title: "HELOC vs. Mortgage Refinance", slug: "heloc-vs-refinance-canada" }]
  },
  "heloc-vs-refinance-canada": {
    title: "HELOC vs. Mortgage Refinance in Canada: Compare Costs, Access and Risk",
    category: "MORTGAGES & HOME LOANS",
    description: "Compare a home equity line of credit with refinancing a Canadian mortgage, including qualification, rates, fees, repayment and break costs.",
    published: checked,
    readTime: "10 min read",
    introduction: "A HELOC and a mortgage refinance can both make home equity available, but they work differently. A HELOC is revolving credit secured by the home; refinancing changes mortgage borrowing, often by increasing the mortgage balance. Compare when you need funds, rates, prepayment costs, repayment discipline and total interest over the same time period. A lender must assess eligibility, and the home is at risk if secured borrowing is not repaid.",
    sections: [
      {
        heading: "How the two borrowing structures differ",
        body: "A HELOC allows an approved borrower to draw, repay and draw again up to a limit. Its rate is commonly variable, and a minimum payment may not repay principal quickly. A refinance changes mortgage financing to borrow an additional amount, usually with scheduled payments under a new term and amortization. Product designs vary, so compare the actual agreements rather than the labels.",
        table: { caption: "Compare home-equity borrowing", headers: ["Feature", "HELOC", "Mortgage refinance"], rows: [["Access", "Draw as needed up to a credit limit", "Borrow a defined amount as arranged at closing"], ["Rate", "Often variable; charged on amount used", "New mortgage rate and term depend on the offer"], ["Repayment", "Revolving; minimum may not reduce principal quickly", "Scheduled payments under the mortgage agreement"], ["Existing mortgage", "Can be standalone or combined with a mortgage", "Existing mortgage is replaced or changed; breaking a closed term can cost money"]] },
        sourceLinks: [{ label: "FCAC: home equity lines of credit", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html" }, { label: "FCAC: breaking a mortgage contract", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html" }]
      },
      {
        heading: "Check equity, qualification and transaction fees",
        body: ["A HELOC is secured by the home. FCAC describes minimum equity of more than 35% for a standalone HELOC and 20% for a HELOC combined with a mortgage at a federally regulated bank, along with a stress test. A refinance also requires lender approval and an affordability assessment. An appraisal, legal or registration work and documentation may be required. Approved credit depends on the lender's product and the borrower's circumstances; available equity is not the same as an approved limit.", "Before changing a mortgage, request a written estimate of any prepayment charge, discharge or registration fee, appraisal, legal work and administration costs. FCAC notes that breaking a closed mortgage normally involves a penalty, calculated under the contract. Include these amounts in the comparison rather than focusing only on the new rate."],
        sourceLinks: [{ label: "FCAC: HELOC qualification", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html" }, { label: "FCAC: mortgage prepayment penalties", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html" }]
      },
      {
        heading: "Compare total cost and the principal repayment plan",
        body: ["Ask for comparable written scenarios for the amount and time horizon you need. Include the HELOC's rate and how it changes, the refinance rate and term, setup and discharge costs, required payments, and the date you expect to repay. A lower initial rate can still cost more if the balance stays outstanding or only minimum payments are made.", "For a refinance, show the existing mortgage penalty separately from interest and fees on the new loan. For a HELOC, model both the minimum payment and a realistic principal-repayment amount, then test whether payments remain manageable if rates rise. The home is collateral for both products. Avoid using long-term secured borrowing for spending that has no realistic repayment plan."],
        checklist: { heading: "Ask each lender for the same comparison", items: ["Net cash after fees and any prepayment penalty", "Rate type and how often a variable rate can change", "Required payment and an example showing principal reduction", "Total interest and fees over the same comparison period", "What happens at renewal or if rates, income or property value change"] }
      },
      {
        heading: "Timing may change the comparison",
        body: "A HELOC may suit staged expenses when flexible access is useful and the borrower has a repayment plan. A refinance may suit a defined lump sum and scheduled mortgage repayment if the costs of changing the existing contract are acceptable. Near mortgage renewal, compare options then and ask about switching, discharge and setup costs. These are comparison points, not personalized advice; a lender or qualified mortgage professional can explain the actual offer.",
        sourceLinks: [{ label: "FCAC: preparing to get a mortgage", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html" }, { label: "FCAC: renewing or switching a mortgage", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renew-mortgage.html" }],
        internalLinks: [{ label: "Home Equity Line of Credit in Canada", href: "/search/article/heloc-canada" }, { label: "Mortgage Renewal in Canada", href: "/search/article/mortgage-renewal-canada" }, { label: "Debt Consolidation in Canada", href: "/search/article/debt-consolidation-canada" }]
      }
    ],
    faqs: [
      { question: "Is a HELOC always cheaper than refinancing?", answer: "No. Compare interest, fees, a possible break penalty and how quickly principal will be repaid. A HELOC's variable rate can change, while refinancing can have significant transaction costs." },
      { question: "Can refinancing trigger a mortgage penalty?", answer: "It can if you break a closed mortgage before its term ends. Ask the lender for a written penalty and all related fees before deciding." },
      { question: "Does a HELOC require a stress test?", answer: "FCAC says federally regulated banks require a stress test for a HELOC. Confirm current qualification requirements with the lender." },
      { question: "Which option is safer?", answer: "Both use the home as security. Compare payment obligations, rate changes, fees and the plan to repay principal; missed obligations can put the home at risk." }
    ],
    sources: [
      { name: "FCAC: Home equity lines of credit", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html" },
      { name: "FCAC: Breaking a mortgage contract", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html" },
      { name: "FCAC: Mortgage prepayment penalties", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html" },
      { name: "FCAC: Preparing to get a mortgage", url: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html" }
    ],
    related: [{ title: "Home Equity Line of Credit in Canada", slug: "heloc-canada" }, { title: "Mortgage Renewal in Canada", slug: "mortgage-renewal-canada" }, { title: "Debt Consolidation in Canada", slug: "debt-consolidation-canada" }]
  }
};
