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
      },
      {
        "heading": "Compare an installed quote before estimating a rebate",
        "body": [
          "Heat-pump proposals can describe different scopes, so compare the same work before applying any incentive. Ask whether the price includes the indoor and outdoor equipment, electrical service changes, duct or hydronic changes, removal of old equipment, permits, commissioning, taxes and warranty. Confirm who will size the system, whether backup heat is needed, which cold-weather performance figures apply, and what happens if the existing distribution system needs work. A written quote should name the model and installation conditions, not only a brand or capacity.",
          "The figures below are invented Canadian-dollar planning examples, not market averages, contractor quotes or rebate estimates. Suppose Quote A is $11,800 for a straightforward installation and Quote B is $15,200 because it includes a $2,000 electrical allowance and $1,400 of additional duct work. The $3,400 difference may reflect real scope rather than a more expensive version of the same job. Compare what is included and request itemized amounts before deciding.",
          "Only subtract an incentive after the program confirms that the household, product, contractor, installation date and expenses qualify. For example, a $2,000 confirmed incentive would reduce a qualifying $11,800 quote to $9,800 before other financing or project costs; it would not make the full $15,200 quote a $13,200 eligible project automatically. Keep the original invoice and check whether the program limits eligible expenses or requires approval before work begins."
        ],
        "table": {
          "caption": "Illustrative heat-pump quote comparison in CAD (not market pricing)",
          "headers": [
            "Quote item",
            "Quote A",
            "Quote B"
          ],
          "rows": [
            [
              "Installed amount before incentives",
              "$11,800",
              "$15,200"
            ],
            [
              "Electrical allowance",
              "Included in base scope",
              "$2,000 listed separately"
            ],
            [
              "Duct changes",
              "No additional duct work",
              "$1,400 listed separately"
            ],
            [
              "What to verify",
              "Equipment, tax, permits and commissioning",
              "Same items plus allowance limits and any excluded upgrades"
            ]
          ]
        },
        "sourceLinks": [
          {
            "label": "ECCC: National Heat Pump Rebate details",
            "url": "https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits/supplemental-eligibility-program-details.html"
          },
          {
            "label": "NRCan: financial incentives by location",
            "url": "https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/financial-incentives"
          }
        ]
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
      },
      {
        "heading": "Estimate the refund from the premium, not the renovation bill",
        "body": [
          "A simple calculation can help set expectations: multiply the eligible CMHC mortgage loan insurance premium actually paid by 25%, then treat that amount as a possible partial refund only if CMHC confirms the program criteria. The calculation does not use the home price, mortgage balance or renovation invoice. Eligibility depends on the program route, insured financing, property evidence, documents and current application rules.",
          "For example, if the premium shown in the mortgage documents was $10,000, 25% would be $2,500. If the premium paid was $16,000, 25% would be $4,000. These are arithmetic examples, not promised refunds or a way to predict the premium; the lender and CMHC determine the amount under the applicable program. If an application is incomplete or the home does not meet the criteria, the borrower should not budget around receiving the example amount.",
          "Before closing or starting improvements, ask the lender which CMHC insurance premium was charged and whether the property and planned work fit a current refund pathway. Keep the certificate or energy rating, work descriptions, itemized paid invoices and proof of payment. Check the current CMHC form for submission timing and accepted evidence, and save a copy of what was sent. Do not treat the refund as a general retrofit grant or assume that provincial incentives can be combined without checking each program."
        ],
        "table": {
          "caption": "Illustrative 25% partial-premium refund arithmetic (eligibility not implied)",
          "headers": [
            "CMHC premium paid in example",
            "25% calculation",
            "Illustrative amount only"
          ],
          "rows": [
            [
              "$10,000",
              "$10,000 x 0.25",
              "$2,500"
            ],
            [
              "$16,000",
              "$16,000 x 0.25",
              "$4,000"
            ]
          ]
        },
        "sourceLinks": [
          {
            "label": "CMHC: Eco Plus eligibility and refund application",
            "url": "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-eco-products/cmhc-eco-plus"
          },
          {
            "label": "CMHC: partial premium refund application",
            "url": "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-eco-products/cmhc-eco-plus/cmhc-eco-plus-partial-premium-refund-application"
          }
        ]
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
      },
      {
        "heading": "A same-amount comparison can reveal the effect of fees",
        "body": [
          "Compare the same amount borrowed over the same time horizon, then show one-time costs separately. The table is an invented $25,000 illustration with monthly payments over five years, no additional borrowing and no tax deduction. It assumes an 8% annual HELOC rate stays unchanged and the borrower chooses a payment that clears the balance in five years; actual HELOC minimum payments may be lower and rates are usually variable. The refinance example assumes a 6% annual rate for that period and $1,500 in hypothetical setup and transaction costs. These are not current rates or quotes.",
          "Under those assumptions, the HELOC payment is about $506.91 per month and scheduled payments total about $30,414.59. The refinance payment is about $483.32 per month and scheduled payments total about $28,999.20; adding the example $1,500 costs gives about $30,499.20. The simplified totals are close, but a rate change, actual prepayment penalty, legal costs, different term, remaining mortgage balance or repayment behaviour can materially change the result.",
          "Ask the lender to show the existing mortgage separately from new borrowing and list every penalty, discharge, appraisal, legal and registration charge. For the HELOC, stress-test your own plan at a higher rate and do not compare an interest-only minimum with a fully amortized refinance payment. For either option, calculate the balance still owed at the comparison date and keep a plan to repay principal; a lower required payment does not mean a lower total cost."
        ],
        "table": {
          "caption": "Illustrative $25,000 borrowing comparison over 60 months (not a quote)",
          "headers": [
            "Assumption",
            "HELOC example",
            "Mortgage refinance example"
          ],
          "rows": [
            [
              "Rate used for illustration",
              "8% variable rate assumed unchanged",
              "6% rate assumed unchanged"
            ],
            [
              "Repayment illustration",
              "Borrower pays enough to clear in 60 months",
              "60-month repayment schedule"
            ],
            [
              "Approximate monthly payment",
              "$506.91",
              "$483.32"
            ],
            [
              "Scheduled payments",
              "$30,414.59",
              "$28,999.20"
            ],
            [
              "Example one-time costs",
              "Not included",
              "$1,500"
            ],
            [
              "Simplified total",
              "$30,414.59",
              "$30,499.20"
            ]
          ]
        },
        "sourceLinks": [
          {
            "label": "FCAC: HELOC features and costs",
            "url": "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html"
          },
          {
            "label": "FCAC: breaking a mortgage contract",
            "url": "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html"
          },
          {
            "label": "FCAC: mortgage prepayment penalties",
            "url": "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html"
          }
        ]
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
  },
  "land-transfer-tax-rebates-canada": {
    title: "Land Transfer Tax in Canada: Provincial Rates and First-Time Buyer Relief",
    category: "CANADIAN PROPERTY & HOMEOWNERSHIP",
    description: "A province-by-province guide to property transfer taxes, title registration charges and first-time buyer relief checked against official 2026 sources.",
    published: checked,
    readTime: "13 min read",
    introduction: "Canada has no single national land transfer tax. A buyer's closing bill depends on the province, municipality, assessed value, title system, residency and buyer eligibility. Several provinces and some municipalities charge a tax when a deed or title transfers; other jurisdictions charge registration and assurance fees without a general property transfer tax. First-time buyer relief is not uniform and can take the form of an exemption, refund or income tax credit. Information below was checked December 5, 2026; rates, eligibility and local bylaws can change, so have the closing professional confirm the amount for the specific property and closing date.",
    sections: [
      {
        heading: "First identify whether the cost is a tax or a registry fee",
        body: "A transfer tax is imposed by a government on a property conveyance, usually using consideration, purchase price or fair market value. A land-title or registry fee pays to register a document or issue a title; some fees are also calculated by value, but that does not make them a transfer tax. A municipality can levy a separate deed tax even where the province has no broad provincial tax. Ask your lawyer or notary to itemize each amount by authority and legal basis.",
        table: { caption: "General property transfer charges by province or territory", headers: ["Jurisdiction", "General buyer charge to check"], rows: [["British Columbia", "Provincial Property Transfer Tax; exemptions may apply"], ["Alberta", "Land-title registration fees and the value-based registration levy; no general property transfer tax"], ["Saskatchewan", "ISC Land Registry transfer fees; no general provincial property transfer tax"], ["Manitoba", "Provincial Land Transfer Tax plus title registration fee"], ["Ontario", "Provincial Land Transfer Tax; Toronto also charges a municipal land transfer tax"], ["Quebec", "Municipal transfer duties, commonly called welcome tax"], ["New Brunswick", "Real Property Transfer Tax, generally 1% of the greater of consideration or assessed value"], ["Nova Scotia", "Municipal deed transfer tax where a municipality has enacted one; separate provincial rules can apply to non-resident purchasers"], ["Prince Edward Island", "Real Property Transfer Tax; check the rate and first-time exemption conditions"], ["Newfoundland and Labrador", "Deed registration fees; confirm current fee schedule"], ["Yukon", "Land Titles registration and assurance fund fees"], ["Northwest Territories", "Land Titles registration fees, including value-based transfer fees"], ["Nunavut", "Land registry fees; verify the current fee schedule"]] },
        sourceLinks: [
          { label: "Manitoba Finance: Land Transfer Tax", url: "https://www.gov.mb.ca/finance/other/landtransfertax.html" },
          { label: "Nova Scotia: Municipal Deed Transfer Tax", url: "https://www.novascotia.ca/municipal-deed-transfer-and-property-tax" },
          { label: "PEI: Real Property Transfer Tax", url: "https://www.princeedwardisland.ca/en/information/finance-and-affordability/real-property-transfer-tax-introduction" },
          { label: "Alberta: Land Titles registration fees", url: "https://www.alberta.ca/register-land-title-document-plan" },
          { label: "Saskatchewan ISC: Land Titles fees", url: "https://www.saskregistries.ca/Fees/LandTitlesFees" },
          { label: "Northwest Territories: Land Titles fee schedule", url: "https://www.justice.gov.nt.ca/en/files/land-titles/Notices%20and%20Practice%20Directions/2025%20User%20Guide%20-%20Land%20Titles%20Office%20Fee%20Schedule.pdf" },
          { label: "Yukon: Land Titles fees", url: "https://yukon.ca/en/find-out-about-land-titles-fees" }
        ]
      },
      {
        heading: "Where current first-time buyer relief is documented",
        body: "British Columbia provides a qualifying first-time buyer exemption: the current threshold is a fair market value up to $835,000, with the exemption applying to the first $500,000 and phasing out to $860,000. Occupancy, prior ownership, citizenship or permanent-resident status and other conditions apply. Ontario's provincial first-time buyer refund is up to $4,000. Toronto's separate municipal rebate can be up to $4,475 for eligible buyers, so an eligible Toronto purchase may involve both programs. Review the definitions carefully; prior ownership, a spouse's ownership and ownership shares can affect eligibility.",
        sourceLinks: [
          { label: "BC: First Time Home Buyers' Program", url: "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/first-time-home-buyers" },
          { label: "Ontario: First-time homebuyer refund", url: "https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers" },
          { label: "Toronto: Municipal Land Transfer Tax rebate", url: "https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rebate-opportunities/" }
        ]
      },
      {
        heading: "PEI, Nova Scotia and Quebec use distinct forms of relief",
        body: [
          "Prince Edward Island's Real Property Transfer Tax is generally 1% of the greater of purchase price or assessed value. Its published first-time home buyer exemption may waive the tax, subject to citizenship or permanent-resident status, age, principal-residence and prior-ownership tests, as well as the applicable value rules. PEI's 2026 Closing Cost Support Program is a separate assistance program, with its own residency and household-income criteria; do not treat it as automatic tax relief.",
          "Nova Scotia municipalities set their own deed transfer tax bylaws and rates. Separately, Nova Scotia offers a first-time home buyer rebate of up to $3,000 on qualifying newly built homes; the program calculates it from the provincial HST portion, so it is not a general deed-tax refund. In Quebec, municipalities charge transfer duties, or welcome tax. For qualifying homes acquired in 2026, Revenu Québec describes a new refundable access-to-homeownership credit of up to $5,875 for eligible first-home or accessibility situations, subject to residency, price and other rules."
        ],
        sourceLinks: [
          { label: "PEI: First-time home buyer transfer-tax exemption", url: "https://www.princeedwardisland.ca/en/information/finance/real-property-transfer-tax-first-time-home-buyers-exemption" },
          { label: "PEI: Closing Cost Support Program", url: "https://www.princeedwardisland.ca/en/service/closing-cost-support-program" },
          { label: "Nova Scotia: First-time buyer rebate for newly built homes", url: "https://www.novascotia.ca/apply-first-time-home-buyers-rebate-newly-built-home" },
          { label: "Revenu Québec: 2026 access-to-homeownership credit eligibility", url: "https://www.revenuquebec.ca/en/citizens/tax-credits/tax-credit-for-access-to-homeownership/are-you-eligible-for-the-tax-credit-for-access-to-homeownership/" },
          { label: "Revenu Québec: Credit amount and calculation", url: "https://www.revenuquebec.ca/en/press-room/tax-news/details/2026-04-21/introduction-of-a-refundable-tax-credit-for-access-to-homeownership/" }
        ]
      },
      {
        heading: "Other provincial relief and local rules need separate checks",
        body: [
          "Manitoba charges provincial Land Transfer Tax on a graduated scale and a registration fee. The current provincial tax page describes the tax and ordinary exceptions; it does not list a general first-time homebuyer refund. Budget for the tax unless the title professional confirms a specific statutory exemption or targeted assistance applies. New Brunswick's Real Property Transfer Tax Act sets a general rate of 1% of the greater of consideration or assessed value; check current legislation and closing advice for any specific exemption.",
          "Across Alberta, Saskatchewan and Newfoundland and Labrador, buyers still pay document, registration or title fees even though they do not have the same general provincial transfer-tax structure described above. The territories also have registration charges. Fees can be value-based and schedules can change, so 'no land transfer tax' does not mean 'no land-registration cost.'"
        ],
        sourceLinks: [
          { label: "New Brunswick: Real Property Transfer Tax Act", url: "https://laws.gnb.ca/en/ShowPdf/cs/R-2.1.pdf" },
          { label: "Newfoundland and Labrador: deed registration", url: "https://www.gov.nl.ca/gs/registries/deeds/deed-reg/" },
          { label: "Nunavut: registry fee schedule", url: "https://www.gov.nu.ca/en/media/7749" }
        ],
        internalLinks: [{ label: "Closing Costs When Buying a House in Canada", href: "/search/article/closing-costs-buying-house-canada" }, { label: "First-Time Home Buyer Guide", href: "/search/article/first-time-home-buyer-guide-canada" }]
      },
      {
        heading: "Build the tax and rebate into your closing checklist",
        body: "Before waiving conditions or finalizing a budget, ask the lawyer or notary for a written estimate that separates provincial tax, municipal tax, registry fees and application or legal costs. Confirm the taxable value, buyer eligibility, ownership shares, residency and occupancy rules, required forms, claim deadline and whether a rebate can be claimed at registration or only afterward. First-time homebuyer definitions differ among programs and do not automatically match federal tax-credit or savings-plan definitions. Keep the purchase agreement, statement of adjustments, registration statement and proof of occupancy for any claim.",
        internalLinks: [{ label: "CMHC Eco Plus and Eco Improvement", href: "/search/article/cmhc-eco-plus-eco-improvement-canada" }, { label: "Home Insurance Coverage in Canada", href: "/search/article/home-insurance-coverage-canada" }]
      }
    ],
    faqs: [
      { question: "Which provinces have a general property transfer tax?", answer: "Provincial transfer taxes apply in British Columbia, Manitoba, Ontario, New Brunswick and Prince Edward Island. Quebec municipalities impose transfer duties. Nova Scotia municipalities may impose deed transfer tax. Toronto charges an additional municipal land transfer tax. Other provinces and territories still charge land-title or deed registration fees." },
      { question: "Does every first-time buyer get a land transfer tax rebate?", answer: "No. Relief is program-specific. BC, Ontario, PEI and Toronto have defined programs, Quebec has a 2026 refundable credit for qualifying situations, and Nova Scotia has a rebate for some newly built homes. Eligibility, limits and application timing differ." },
      { question: "Is Quebec's 2026 homeownership credit an automatic exemption from welcome tax?", answer: "No. Municipal transfer duties are generally paid, then eligible individuals may claim a refundable provincial tax credit subject to the 2026 rules. Check Revenu Québec's current eligibility and application instructions." },
      { question: "Do Alberta and Saskatchewan have no closing fees when property changes hands?", answer: "No. Although they do not use the same general property transfer tax structure, land-title registration fees still apply and may depend on value or document type." }
    ],
    sources: [
      { name: "British Columbia: First Time Home Buyers' Program", url: "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/first-time-home-buyers" },
      { name: "Ontario: First-time homebuyer land transfer tax refund", url: "https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers" },
      { name: "City of Toronto: Municipal LTT rebate", url: "https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rebate-opportunities/" },
      { name: "Manitoba Finance: Land Transfer Tax", url: "https://www.gov.mb.ca/finance/other/landtransfertax.html" },
      { name: "New Brunswick: Real Property Transfer Tax Act", url: "https://laws.gnb.ca/en/ShowPdf/cs/R-2.1.pdf" },
      { name: "Nova Scotia: municipal deed tax", url: "https://www.novascotia.ca/municipal-deed-transfer-and-property-tax" },
      { name: "Nova Scotia: new-build first-time homebuyer rebate", url: "https://www.novascotia.ca/apply-first-time-home-buyers-rebate-newly-built-home" },
      { name: "Prince Edward Island: Real Property Transfer Tax", url: "https://www.princeedwardisland.ca/en/information/finance-and-affordability/real-property-transfer-tax-introduction" },
      { name: "Revenu Québec: access-to-homeownership credit", url: "https://www.revenuquebec.ca/en/press-room/tax-news/details/2026-04-21/introduction-of-a-refundable-tax-credit-for-access-to-homeownership/" },
      { name: "Alberta: Land Titles fees", url: "https://www.alberta.ca/register-land-title-document-plan" },
      { name: "Saskatchewan: Land Registry fees", url: "https://www.saskregistries.ca/Fees/LandTitlesFees" },
      { name: "Newfoundland and Labrador: deed registration fees", url: "https://www.gov.nl.ca/gs/registries/deeds/deed-reg/" },
      { name: "Yukon: Land Titles fees", url: "https://yukon.ca/en/find-out-about-land-titles-fees" }
    ],
    related: [{ title: "Closing Costs When Buying a House in Canada", slug: "closing-costs-buying-house-canada" }, { title: "First-Time Home Buyer Guide in Canada", slug: "first-time-home-buyer-guide-canada" }, { title: "CMHC Eco Plus and Eco Improvement", slug: "cmhc-eco-plus-eco-improvement-canada" }, { title: "Home Insurance Coverage in Canada", slug: "home-insurance-coverage-canada" }]
  },
  "home-insurance-coverage-canada": {
    title: "Home Insurance Coverage in Canada: Water, Roofs, Deductibles and Claims",
    category: "HOME INSURANCE",
    description: "Review Canadian home insurance essentials, water endorsements, roof-age questions, deductibles and practical claim records with official consumer guidance.",
    published: checked,
    readTime: "11 min read",
    introduction: "Home insurance is a contract with limits, exclusions, conditions and optional endorsements; the policy wording and facts of a loss determine coverage. A declarations page gives a useful summary, but it cannot answer every claim question. This guide explains key items Canadian homeowners can check with their insurer or licensed representative, with consumer sources reviewed December 5, 2026. It is general information, not a coverage opinion about a particular home or claim.",
    sections: [
      {
        heading: "Start with the main coverage blocks and policy form",
        body: "A homeowner policy commonly addresses the dwelling, detached structures, personal belongings and personal liability. Many policies also include additional living expenses when an insured loss makes the home temporarily unliveable, subject to conditions, limits and time periods. Coverage forms differ: named-perils coverage lists the covered causes of loss, while comprehensive or broad forms cover a wider set of risks subject to exclusions. Ask for the policy wording and a plain-language explanation of what is not covered.",
        table: { caption: "Coverage areas to review at purchase and renewal", headers: ["Area", "Questions for the insurer"], rows: [["Dwelling", "Does the limit reflect current rebuild cost, not resale value? What upgrades should be reported?"], ["Detached structures", "Are garages, sheds, fences and other structures included, and under what limit?"], ["Contents", "Are there special limits for jewellery, collections, tools or home-business equipment?"], ["Liability", "What limit applies and what activities or properties are excluded?"], ["Additional living expenses", "What expenses qualify, what limit applies, and how long can benefits continue?"], ["Policy form and exclusions", "Is this named perils, broad or comprehensive coverage? Which key exclusions and conditions apply?"]] },
        sourceLinks: [{ label: "IBC: types of home insurance coverage", url: "https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage" }, { label: "FSRA: questions to ask about property insurance", url: "https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance" }]
      },
      {
        heading: "Ask specifically about sewer backup and overland water",
        body: ["Sudden and accidental water escaping from indoor plumbing or an appliance is commonly covered, subject to the policy. Sewer or drain backup and overland flooding are typically not part of a standard policy and may require optional coverage. Many insurers offer optional overland water protection, sometimes combined with sewer-backup coverage, but availability, limits, deductibles and definitions vary by property and insurer.", "Do not assume that 'flood coverage' includes every kind of water entry. Ask whether the policy distinguishes sewer backup, groundwater, surface water from heavy rain or snowmelt, freshwater overflow, storm surge and roof leaks. Ask for the coverage limit and deductible for each endorsement, whether basement contents are covered, and whether an exclusion applies to your address or prior claims. Get the answer in writing and compare it with the actual policy wording."],
        sourceLinks: [{ label: "IBC: water damage and flood protection", url: "https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water" }, { label: "FSRA: overland water and sewer-backup questions", url: "https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance" }]
      },
      {
        heading: "Water damage and mold: sudden loss versus gradual moisture",
        body: ["A sudden, accidental escape of water from a pipe or appliance may be covered when it results from an insured cause and no exclusion applies. Long-term seepage, condensation, humidity, repeated leakage or neglected maintenance is commonly excluded or limited. Mold following a covered sudden water loss may be treated differently from mold caused by gradual moisture, but there is no blanket mold coverage. Report damage promptly, take reasonable steps to prevent further loss when safe, keep photos and invoices, and ask the insurer which clause, limit, deductible and notice requirement applies.", "Compare policies using the same water scenarios: a burst supply line, sewer backup, heavy rain or snowmelt entering at ground level, and a slow leak behind a wall. For each, record whether it is covered, excluded or available by endorsement; note the limit, deductible, waiting period, mitigation duties and claim steps. Ask for the wording and written answers rather than relying on labels such as 'water protection' or 'mold coverage'."],
        checklist: { heading: "Water and mold terms to compare", items: ["What does the policy say about sudden plumbing escape versus repeated seepage?", "How are mold, fungi, rot, humidity and condensation defined or excluded?", "Does mold following a covered water loss have a separate sub-limit?", "Which sewer-backup and overland-water endorsements are available for this address?", "What deductibles, notice deadlines and mitigation duties apply?"] },
        sourceLinks: [{ label: "IBC: water damage and flood protection", url: "https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water" }, { label: "FSRA: questions to ask about property insurance", url: "https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance" }]
      },
      {
        heading: "Report roof age and understand what a roof limitation means",
        body: ["Insurers may ask about roof age, materials, installation, leaks and maintenance because these affect risk and replacement cost. IBC says insurers generally prefer roofs updated within 20 years, but that is a broad industry observation, not a universal eligibility rule or guaranteed cutoff. An insurer may set different requirements based on the roof type, location and condition. Tell the insurer about a replacement and keep the invoice, permit or warranty documents when available.", "Coverage for a leak also depends on the cause. IBC notes that resulting interior water damage from a roof leak may be covered while roof damage from wear and tear or poor maintenance may not be. Some policies or endorsements may settle older roof damage at actual cash value or apply a separate roof or hail deductible. Ask whether depreciation, a roof-age limitation, matching restriction or separate wind/hail deductible applies before a storm or claim occurs."],
        sourceLinks: [{ label: "IBC: how home insurance rates are set, including roof age", url: "https://www.ibc.ca/insurance-basics/home/how-home-insurance-rates-are-set" }, { label: "IBC: replacement cost and actual cash value", url: "https://www.ibc.ca/news-insights/in-focus/actual-cash-value-vs-replacement-cost" }]
      },
      {
        heading: "Choose deductibles you can afford after a loss",
        body: ["A deductible is the part of an insured loss you pay under the policy before the insurer pays the covered amount. There may be separate deductibles for water, sewer backup, overland flood, wind or hail, and they may be fixed amounts or percentages. A higher deductible can lower premiums, but it also means keeping enough accessible savings to handle a covered claim. Compare premium savings with the deductible amount and ask which deductible applies to each major peril.", "Confirm whether the deductible applies once per occurrence, separately by coverage or as a percentage of an insured value. Ask how the claim limit interacts with the deductible and whether any special waiting period or minimum applies. FSRA recommends asking the broker or agent directly about deductible amounts, exclusions and coverage limits; review these again at renewal."],
        sourceLinks: [{ label: "FSRA: deductibles and property policy questions", url: "https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance" }]
      },
      {
        heading: "Keep a practical claim file before you need it",
        body: ["Maintain a home inventory with room-by-room photos, model or serial numbers for major items, receipts and appraisals for valuables. Store a copy somewhere separate from the home. After a loss, protect people first and take reasonable steps to prevent additional damage if it is safe. Contact the insurer promptly, photograph the damage before cleanup where possible, and keep receipts for emergency work, cleanup, temporary accommodation and other extra expenses.", "IBC advises keeping damaged items unless they are dangerous, documenting the damage, and checking with the insurer before disposal. Follow the adjuster's instructions, retain contractor estimates and invoices, and provide complete and accurate information in a proof-of-loss form. Ask the insurer what deadlines and documents apply to your specific policy; do not assume one province's guidance or a general deadline controls every claim."],
        checklist: { heading: "Claim records to save", items: ["Photos or video of rooms, damaged items and the cause if it is visible", "A dated inventory, receipts, warranties, serial numbers and appraisals", "The claim number and a log of insurer, adjuster and contractor conversations", "Emergency repair, cleanup, lodging and other additional-expense receipts", "Estimates, invoices, proof of payment and written insurer approvals"] },
        sourceLinks: [{ label: "IBC: how to file a home insurance claim", url: "https://www.ibc.ca/insurance-basics/home/how-to-file-a-home-insurance-claim" }]
      }
    ],
    faqs: [
      { question: "Does standard home insurance cover sewer backup?", answer: "Usually not. Sewer-backup coverage is commonly optional. Ask whether it is included, what limit and deductible apply, and whether groundwater or surface water is treated separately." },
      { question: "Does home insurance cover mold in Canada?", answer: "It depends on the cause and policy wording. Mold from gradual seepage, humidity, condensation or neglected maintenance is commonly excluded or limited. Mold following a sudden, accidental covered water loss may be treated differently, subject to limits, notice and mitigation conditions. Document the source and ask the insurer which clause applies." },
      { question: "Does home insurance cover sudden water damage but exclude gradual mold?", answer: "A sudden accidental plumbing or appliance leak may be covered if it is an insured cause and no exclusion applies. Repeated seepage, condensation, humidity and maintenance-related damage are commonly restricted. Mold following a covered event may still have conditions or sub-limits; check the exact wording." },
      { question: "Is overland water coverage standard in Canada?", answer: "It is generally an optional coverage, and availability and wording vary. Ask about heavy rain, snowmelt, river overflow and any address-specific restrictions." },
      { question: "Does a 20-year-old roof make a home uninsurable?", answer: "Not as a universal rule. IBC says insurers generally prefer roofs updated within 20 years, but underwriting depends on the insurer, material, condition, location and policy. Ask the insurer about the specific roof." },
      { question: "What should I document after damage?", answer: "When safe, photograph the damage, make an itemized list, contact the insurer, keep cleanup and emergency-repair receipts, and preserve damaged items unless they are hazardous. Follow the insurer's instructions and proof-of-loss deadline." },
      { question: "How does a home insurance deductible reduce a claim payout?", answer: "You pay the deductible amount on a covered claim and the insurer generally pays the eligible covered amount above it, subject to limits and policy terms. For example, an $8,000 covered loss with a $1,000 flat deductible would generally leave $7,000 before other limits or adjustments. Check whether a separate deductible applies to the peril." },
      { question: "What is the difference between a flat and percentage home insurance deductible?", answer: "A flat deductible is a stated dollar amount. A percentage deductible is calculated using the base named in the policy, often an insured amount, so it can be much larger than expected; ask the insurer to show the dollar amount for your home. Choose an amount you could pay after a loss." }
    ],
    sources: [
      { name: "Financial Consumer Agency of Canada: home insurance", url: "https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html" },
      { name: "Insurance Bureau of Canada: types of home insurance coverage", url: "https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage" },
      { name: "IBC: water damage and flood protection", url: "https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water" },
      { name: "IBC: home insurance rates and roof age", url: "https://www.ibc.ca/insurance-basics/home/how-home-insurance-rates-are-set" },
      { name: "IBC: filing a home insurance claim", url: "https://www.ibc.ca/insurance-basics/home/how-to-file-a-home-insurance-claim" },
      { name: "Financial Services Regulatory Authority of Ontario: navigating property insurance", url: "https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance" }
    ],
    related: [{ title: "Home Insurance in Canada: Complete Guide", slug: "home-insurance-canada" }, { title: "Tenant Insurance in Canada", slug: "tenant-insurance-guide-canada" }, { title: "Land Transfer Tax in Canada", slug: "land-transfer-tax-rebates-canada" }, { title: "HELOC vs. Mortgage Refinance", slug: "heloc-vs-refinance-canada" }]
  },
  "winterize-canadian-home-before-freeze-up": {
    title: "Winterize a Canadian Home Before Freeze-Up: A Practical Checklist",
    category: "CANADIAN PROPERTY & HOMEOWNERSHIP",
    description: "Prepare exterior plumbing, vulnerable pipes, heating, alarms, drainage and insurance records before freezing weather reaches your Canadian home.",
    published: checked,
    readTime: "12 min read",
    introduction: "Freeze-up preparation is a short sequence of checks that can reduce preventable water, heating and safety problems. Climate, building design and insurer requirements vary, so use this as a starting checklist and follow equipment instructions, local fire and building guidance, and your policy wording. Do outdoor work from stable ground where possible; use qualified trades for roof, fuel-burning equipment and electrical work.",
    sections: [
      {
        heading: "Disconnect and drain exterior hoses and fixtures",
        body: [
          "Before sustained freezing temperatures, remove garden hoses from outdoor taps, drain them and store them where they will not freeze. If the home has an interior shutoff for an exterior hose bib, close it and open the exterior tap to drain the section between the valve and the wall. Follow the fixture manufacturer's instructions: frost-free hose bibs can still freeze and split if a hose is left attached or the fixture cannot drain properly.",
          "If you cannot locate the shutoff or are unsure how a seasonal irrigation line, pool, outdoor kitchen or other water-fed fixture should be winterized, ask a plumber or service provider. Do not force a stuck valve. Label shutoffs and confirm which fixtures share a line so an emergency response is quicker."
        ],
        sourceLinks: [{ label: "Government of Canada: preparing for extreme cold", url: "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/extreme-cold/how-prepare.html" }],
        checklist: { heading: "Exterior water checklist", items: ["Disconnect and drain hoses; store them indoors or in a protected location.", "Close the indoor hose-bib shutoff if installed, then drain the exterior line as instructed.", "Follow manufacturer or contractor instructions for irrigation, pools and specialty fixtures.", "Locate and label the main water shutoff; keep access clear."] }
      },
      {
        heading: "Protect vulnerable pipes and reduce drafts",
        body: [
          "Check exposed plumbing in unheated basements, crawl spaces, garages, cabinets on exterior walls and other cold areas. Insulate pipes with products suitable for the location and keep insulation dry. Insulation slows heat loss; it does not replace a reliable heat source, air sealing or required access for inspection and service.",
          "Look for cold drafts at rim joists, utility penetrations, doors and windows, and seal appropriate gaps without blocking combustion-air openings, ventilation paths or drainage. Know how to shut off the water and where a plumber can reach vulnerable piping. If a line freezes, avoid open flames and contact a qualified plumber; a cracked pipe can leak as it thaws."
        ],
        internalLinks: [{ label: "Home Insulation Guide", href: "/search/article/home-insulation-guide" }, { label: "Smart Water Leak Shutoff Systems", href: "/search/article/smart-water-leak-shutoff-canada" }],
        sourceLinks: [{ label: "IBC: preventing frozen and burst pipes", url: "https://www.ibc.ca/news-insights/in-focus/does-my-insurance-cover-damage-caused-by-extreme-cold" }, { label: "NRCan: keeping heat in your home", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/keeping-heat.html" }]
      },
      {
        heading: "Service heating equipment and test alarms",
        body: [
          "Book recommended maintenance for a furnace, boiler, heat pump or other primary heating equipment before peak cold. Follow the manufacturer's maintenance schedule, replace or clean filters as directed, keep supply and return vents clear, and check that thermostats and backup heat work. A qualified technician should inspect fuel-burning equipment, venting and chimneys; never use an outdoor generator, barbecue or camping stove indoors or in an attached garage.",
          "Test smoke and carbon monoxide alarms, replace batteries or units according to their instructions, and confirm alarms are placed as required by your local code and fire service. Health Canada notes that CO risk rises in colder months because fuel-burning appliances operate more often. If a CO alarm sounds, leave the building and call emergency services from outside."
        ],
        sourceLinks: [{ label: "NRCan: homeowner heating-system maintenance and CO detectors", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/keeping-heat.html" }, { label: "Health Canada: carbon monoxide overview", url: "https://www.canada.ca/en/health-canada/services/air-quality/pollutants/carbon-monoxide.html" }, { label: "Government of Canada: power outage preparation and alarms", url: "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/power-outages/how-prepare.html" }],
        checklist: { heading: "Heating and alarm checks", items: ["Schedule qualified maintenance for fuel-burning equipment and verify vents are unobstructed.", "Replace or clean filters as the equipment maker directs.", "Test smoke and CO alarms and confirm placement with local requirements.", "Keep heating controls accessible and identify the backup plan for a power outage."] }
      },
      {
        heading: "Clear drainage routes and prepare the roofline safely",
        body: [
          "Remove leaves and debris from eavestroughs and downspouts where they can be reached safely from the ground or a stable platform. Confirm downspouts discharge away from the foundation and that surface grading, window wells and storm drains are not obstructed. Check for loose brackets or visible damage from the ground and arrange repairs before snow and ice make access harder.",
          "Do not climb onto a snowy, icy or wet roof to clear gutters or inspect a roof. Repeated ice dams can be associated with heat loss, ventilation and drainage conditions; an insulation or roofing professional can assess those issues. Avoid chipping ice or using chemicals that may damage roofing or drainage materials."
        ],
        internalLinks: [{ label: "Ice Dams and Window Ratings in Canada", href: "/search/article/ice-damming-window-ratings-canada" }, { label: "Home Maintenance Checklist", href: "/search/article/home-maintenance-checklist-canada" }],
        sourceLinks: [{ label: "IBC: understanding and helping prevent ice dams", url: "https://www.ibc.ca/news-insights/in-focus/stay-protected-understanding-and-helping-prevent-ice-dams" }]
      },
      {
        heading: "Review seasonal insurance conditions and claim readiness",
        body: [
          "Before travel or leaving a property vacant, read the policy's heating, inspection, vacancy and plumbing conditions and ask the insurer to explain any uncertainty. Some policies require heat to be maintained, water to be shut off or plumbing to be drained, or someone to inspect the home at stated intervals. Requirements vary by policy and property; do not assume a neighbour check or smart sensor satisfies the wording.",
          "Save current photos or video of rooms and major belongings, an inventory with receipts or serial numbers where available, heating-service records and the insurer's claims contact. After damage, protect people first, contact the insurer promptly, document the loss when safe and keep emergency-repair and accommodation receipts. Keep damaged items unless unsafe and follow the adjuster's instructions."
        ],
        internalLinks: [{ label: "Home Insurance Coverage in Canada", href: "/search/article/home-insurance-coverage-canada" }, { label: "Home Insurance in Canada", href: "/search/article/home-insurance-canada" }],
        sourceLinks: [{ label: "IBC: seasonal property insurance and winterization", url: "https://www.ibc.ca/news-insights/in-focus/what-to-know-about-seasonal-property-insurance" }, { label: "IBC: extreme cold and frozen pipe claims", url: "https://www.ibc.ca/news-insights/in-focus/does-my-insurance-cover-damage-caused-by-extreme-cold" }, { label: "IBC: filing a home insurance claim", url: "https://www.ibc.ca/insurance-basics/home/how-to-file-a-home-insurance-claim" }]
      }
    ],
    faqs: [
      { question: "Should I shut off the main water before winter?", answer: "Not automatically. Follow your plumbing setup and insurer's requirements; shutting water off may not suit every system, including some fire-sprinkler or hydronic arrangements. Ask a plumber and insurer for property-specific instructions." },
      { question: "Are frost-free outdoor taps safe if a hose is attached?", answer: "A hose can prevent proper drainage, so disconnect it before freezing weather and follow the fixture maker's instructions. A frost-free design can still freeze if installed or used incorrectly." },
      { question: "Does home insurance always cover frozen pipes?", answer: "Coverage depends on policy wording and whether required precautions were followed. IBC says many policies require heat to be maintained or the plumbing drained or checked during an absence; confirm your own policy conditions." },
      { question: "What should I do if a carbon monoxide alarm sounds?", answer: "Leave the building immediately and call emergency services from outside. Do not re-enter until responders say it is safe." }
    ],
    sources: [
      { name: "Government of Canada: preparing for extreme cold", url: "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/extreme-cold/how-prepare.html" },
      { name: "Natural Resources Canada: Keeping the Heat In", url: "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/keeping-heat.html" },
      { name: "Health Canada: carbon monoxide overview", url: "https://www.canada.ca/en/health-canada/services/air-quality/pollutants/carbon-monoxide.html" },
      { name: "Insurance Bureau of Canada: frozen pipes and extreme cold", url: "https://www.ibc.ca/news-insights/in-focus/does-my-insurance-cover-damage-caused-by-extreme-cold" },
      { name: "IBC: seasonal property insurance", url: "https://www.ibc.ca/news-insights/in-focus/what-to-know-about-seasonal-property-insurance" },
      { name: "IBC: preventing ice dams", url: "https://www.ibc.ca/news-insights/in-focus/stay-protected-understanding-and-helping-prevent-ice-dams" },
      { name: "IBC: filing a home insurance claim", url: "https://www.ibc.ca/insurance-basics/home/how-to-file-a-home-insurance-claim" }
    ],
    related: [{ title: "Home Insurance Coverage in Canada", slug: "home-insurance-coverage-canada" }, { title: "Heat Pump Rebates in Canada", slug: "heat-pump-rebates-canada-2026-2027" }, { title: "CMHC Eco Plus and Eco Improvement", slug: "cmhc-eco-plus-eco-improvement-canada" }, { title: "Home Maintenance Checklist", slug: "home-maintenance-checklist-canada" }]
  },
  "first-time-home-buyer-closing-costs-canada": {
    title: "First-Time Home Buyer Closing Costs in Canada by Province (2026)",
    category: "MORTGAGES & HOME LOANS",
    description: "A province-by-province 2026 guide to first-home closing costs in Canada, including legal fees, transfer taxes and rebates, mortgage insurance tax, federal credits and a cash checklist.",
    published: "December 8, 2026",
    readTime: "14 min read",
    introduction: "A useful Canadian rule of thumb is to set aside about 1.5% to 4% of the purchase price for closing costs, on top of your down payment. Your actual cash-to-close can fall outside that range: land transfer or property transfer taxes differ by province and city, first-time buyer relief has its own eligibility rules, and Ontario, Quebec and Saskatchewan charge provincial sales tax in cash on mortgage default insurance. Get a property-specific estimate from your closing lawyer or notary before waiving financing conditions or arranging the final funds.",
    sections: [
      {
        heading: "What counts as closing costs?",
        body: [
          "Closing costs are the transaction expenses and adjustments needed to complete the purchase. They are separate from the down payment and from recurring ownership costs such as mortgage payments, property tax, utilities, insurance and condo fees. A lender may require some costs to be paid from your own funds, and a rebate that arrives later may not reduce the amount due on closing day.",
          "The 1.5% to 4% range is only a starting budget. A modestly priced home in a province without a land transfer tax can land near the low end; a Toronto purchase, a higher-priced property, a new build or an insured mortgage with provincial tax can move well above it. Ask the lawyer or notary to estimate taxes using the property's location, price, occupancy, mortgage and buyer eligibility."
        ],
        internalLinks: [
          { label: "First-Time Home Buyer Guide in Canada", href: "/search/article/first-time-home-buyer-guide-canada" },
          { label: "Understanding Mortgages in Canada", href: "/search/article/understanding-mortgages-canada" }
        ]
      },
      {
        heading: "Standard closing cost line items",
        body: "These are planning ranges, not quotes. Local market, property type, transaction complexity and the professional's fee schedule change the amount; ask for a written estimate that includes taxes and disbursements.",
        table: {
          caption: "Common home-purchase closing costs in Canada",
          headers: ["Line item", "Typical planning amount", "What to confirm"],
          rows: [
            ["Lawyer or notary, outside Quebec", "Often about $1,000–$2,500 plus tax and disbursements", "Confirm title search, mortgage registration, transfer registration, lender work, courier and land-title charges are itemized."],
            ["Notary or lawyer in Quebec", "Often about $1,500–$3,000 plus tax and disbursements", "A notary commonly handles residential real-estate closings; ask whether the quote includes the deed, mortgage, searches and publication fees."],
            ["Title insurance", "Often about $150–$500; sometimes arranged by the lender or closing professional", "Check whether lender and owner coverage are included, the insured amount, exclusions and whether the one-time premium is in the legal quote."],
            ["Home inspection", "Often about $400–$800", "Price depends on size, age, location and scope. Specialist inspections may cost extra."],
            ["Mortgage appraisal", "Often about $300–$600 if the lender requires one", "Ask the lender whether it orders and pays for the appraisal or expects reimbursement."],
            ["Statement-of-adjustments items", "Varies with closing date and property", "Prorated property tax, utilities, fuel, condo fees or rent may be credited to the seller or buyer. Request the draft calculation."],
            ["Condo status / estoppel certificate", "Usually about $100–$500, depending on province and rush service", "Ontario calls it a status certificate; other provinces use different names and fees. Confirm who orders and pays, turnaround time and whether a rush fee applies."],
            ["Land-title, mortgage registration and tax certificate fees", "Varies by province, municipality and purchase price", "Ask the closing professional to include registration fees and any local searches or tax certificates in the estimate."]
          ]
        },
        sourceLinks: [
          { label: "FCAC: buying a home and closing costs", url: "https://www.canada.ca/en/financial-consumer-agency/services/buying-home.html" },
          { label: "CMHC: home-buying guide", url: "https://www.cmhc-schl.gc.ca/consumers/home-buying/buying-guides/home-buying" }
        ],
        internalLinks: [{ label: "Home Inspection Guide in Canada", href: "/search/article/home-inspection-guide-canada" }]
      },
      {
        heading: "Land transfer taxes and first-time buyer rebates by province",
        body: [
          "A land or property transfer tax is generally calculated at registration and is commonly due through the closing professional. Buyer programs do not share one national definition of first-time buyer. Check whether prior ownership by you or a spouse, age, citizenship or residency, principal-residence use, property value and application timing affect eligibility. Some rebates can be claimed at registration; others require an application after closing.",
          "The figures below describe the broad 2026 structure. Rates, thresholds, municipal bylaws and specific eligibility rules can change, so have the professional handling your closing confirm the amount for your address and closing date."
        ],
        table: {
          caption: "Province-by-province transfer tax and first-time buyer relief overview (2026)",
          headers: ["Province", "Tax or transfer charge", "First-time buyer relief and planning note"],
          rows: [
            ["British Columbia", "Property transfer tax (PTT), with tiered rates", "Qualifying first-time buyers receive an exemption on the first $500,000 of value for homes priced up to $835,000, saving up to $8,000; this does not exempt the full price above $500,000. A partial exemption applies in the phase-out band up to $860,000. Eligibility and occupancy conditions apply."],
            ["Alberta", "No provincial land transfer tax; land title and mortgage registration fees apply", "No provincial first-time buyer LTT rebate. Include title registration charges in the legal estimate."],
            ["Saskatchewan", "No provincial land transfer tax; title transfer and mortgage registration fees apply", "No provincial first-time buyer LTT rebate. Include registry fees and the separate cash PST on mortgage default insurance if applicable."],
            ["Manitoba", "Land transfer tax applies on a graduated basis", "No general provincial first-time buyer land transfer tax rebate. Estimate the tax from current provincial brackets and the purchase consideration."],
            ["Ontario", "Provincial land transfer tax; Toronto adds municipal land transfer tax", "Eligible first-time buyers may receive up to $4,000 provincial refund plus up to $4,475 in Toronto, or $8,475 combined. The Toronto amount only applies to qualifying Toronto purchases; ownership and occupancy rules apply."],
            ["Quebec", "Municipal transfer duties, commonly called welcome tax; municipalities set rates within provincial rules", "There is no uniform province-wide first-time buyer welcome-tax exemption. Some municipalities may provide relief, and a Quebec tax credit for access to homeownership may be available in 2026 if its conditions are met. Check the municipality and Revenu Québec."],
            ["New Brunswick", "Real property transfer tax generally applies at 1% of the greater of assessed value or consideration", "No general first-time buyer rebate. Budget the tax and confirm the applicable value with the closing professional."],
            ["Nova Scotia", "Municipal deed transfer tax where imposed; rates depend on municipality", "No general provincial first-time buyer rebate. Halifax and other municipalities may set different rates; check the property municipality."],
            ["Prince Edward Island", "Real property transfer tax applies, with statutory exemptions", "A first-time buyer exemption may apply if the statutory conditions are met. Confirm current qualifying price, residency and application rules before counting on it."],
            ["Newfoundland and Labrador", "No general percentage land transfer tax; deed registration fees apply", "No provincial first-time buyer LTT rebate. Include deed and mortgage registration charges in the closing estimate."]
          ]
        },
        sourceLinks: [
          { label: "Ontario: first-time homebuyer land transfer tax refund", url: "https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers" },
          { label: "City of Toronto: first-time buyer municipal rebate", url: "https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rebate-opportunities/" },
          { label: "British Columbia: first-time home buyers' exemption", url: "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/first-time-home-buyers" },
          { label: "Manitoba: land transfer tax", url: "https://www.gov.mb.ca/finance/other/landtransfertax.html" },
          { label: "Quebec: municipal transfer duties", url: "https://www.quebec.ca/gouvernement/gestion-municipale/finances-fiscalite-municipales/fiscalite/droits-mutations-immobilieres" },
          { label: "New Brunswick: Real Property Transfer Tax Act", url: "https://laws.gnb.ca/en/document/cs/r-2.1" },
          { label: "Nova Scotia: municipal deed transfer tax", url: "https://www.novascotia.ca/municipal-deed-transfer-and-property-tax" },
          { label: "Prince Edward Island: real property transfer tax", url: "https://www.princeedwardisland.ca/en/information/finance-and-affordability/real-property-transfer-tax-introduction" },
          { label: "Revenu Québec: tax credit for access to homeownership", url: "https://www.revenuquebec.ca/en/citizens/tax-credits/tax-credit-for-access-to-homeownership/" }
        ],
        internalLinks: [{ label: "Mortgage and home loan guides", href: "/category/mortgages-home-loans" }]
      },
      {
        heading: "Mortgage default insurance can add cash due at closing",
        body: [
          "If your down payment is below the lender-insurance threshold, the lender generally requires mortgage default insurance. The premium is usually added to the mortgage, so it increases the amount borrowed. In Ontario, Quebec and Saskatchewan, provincial sales tax applies to the premium and cannot be added to the mortgage; have cash available for this amount at closing. Tax rates and treatment should be confirmed for the insurer and closing date.",
          "CMHC identifies the provincial sales-tax jurisdictions. In 2026, the rates are Ontario 8%, Quebec 9% and Saskatchewan 6%. For example, a $10,000 insurance premium would mean $800, $900 or $600 in provincial tax respectively. The example excludes the premium itself and is only illustrative."
        ],
        table: {
          caption: "Provinces charging cash sales tax on mortgage default insurance premiums",
          headers: ["Province", "Tax rate in 2026", "Cash-to-close effect"],
          rows: [
            ["Ontario", "8% provincial sales tax", "Pay the tax on the premium in cash; it cannot be added to the insured mortgage."],
            ["Quebec", "9% provincial sales tax in 2026", "Pay the tax on the premium in cash; verify the rate for the closing date, as scheduled rate changes may apply in a later tax year."],
            ["Saskatchewan", "6% provincial sales tax", "Pay the tax on the premium in cash; it cannot be added to the insured mortgage."],
            ["All other provinces", "No provincial sales tax on the mortgage insurance premium under CMHC's listed jurisdictions", "The insurance premium may still apply and is commonly financed into the mortgage. Confirm your lender's treatment." ]
          ]
        },
        sourceLinks: [{ label: "CMHC: mortgage loan insurance costs", url: "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-mortgage-loan-insurance-cost" }]
      },
      {
        heading: "Federal programs can help, but they are not all closing-day discounts",
        body: [
          "First-Time Home Buyers' Tax Credit: the federal Home Buyers' Amount is a $10,000 non-refundable credit base, worth up to $1,500 in federal tax reduction at the 15% lowest federal rate. It is claimed on a tax return and does not ordinarily reduce the lawyer's closing-day funds. Eligibility generally uses a four-year lookback, with exceptions for certain disability-related purchases.",
          "First-time home buyers' GST/HST rebate: for eligible new or substantially renovated homes, the federal rebate can provide up to $50,000 and, combined with the applicable existing new-housing rebate, may return the federal GST or federal part of HST in full for qualifying homes valued at $1 million or less. It phases down for qualifying homes above $1 million and below $1.5 million; no first-time buyer rebate is available at or above $1.5 million. Ontario's provincial HST treatment has separate rules. A builder may credit an eligible rebate at closing with your agreement, otherwise the claim may come later. Resale homes generally do not include GST/HST.",
          "First Home Savings Account (FHSA): eligible contributions are generally deductible, qualifying withdrawals for a first home are tax-free, and the lifetime contribution limit is $40,000 (subject to annual room and account rules). FHSA savings can support a down payment or other home-purchase funds; confirm timing and qualifying withdrawal steps with the issuer.",
          "RRSP Home Buyers' Plan (HBP): an eligible buyer can withdraw up to $60,000 from their RRSP tax-free for a qualifying home purchase, subject to plan rules. Repayment is generally spread over 15 years. HBP funds are not a grant and missed repayments can become taxable income. FHSA and HBP may be used together if separate eligibility and withdrawal requirements are met."
        ],
        sourceLinks: [
          { label: "CRA: Home Buyers' Amount", url: "https://www.canada.ca/en/revenue-agency/services/benefits/home-buyers-amount.html" },
          { label: "CRA: First-time Home Buyers' GST/HST Rebate", url: "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/19-3-10/first-time-home-buyers-gst-hst-rebate.html" },
          { label: "CRA: First Home Savings Account", url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html" },
          { label: "CRA: Home Buyers' Plan", url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html" }
        ]
      },
      {
        heading: "Pre-closing cash checklist",
        body: "Use this checklist with your lender and closing professional. Ask for written amounts and due dates; do not rely on a generic percentage once you have an accepted offer.",
        checklist: {
          heading: "Before you send the final closing funds",
          items: [
            "Ask your lawyer or notary for an updated cash-to-close estimate, including the balance of the down payment, legal fees, disbursements, registration charges and applicable transfer taxes.",
            "Confirm which first-time buyer rebate or exemption is being claimed at registration, what documentation is needed and whether any portion will be refunded after closing.",
            "If the mortgage is insured, ask the lender for the premium and calculate any provincial sales tax that must be paid in cash.",
            "Review the draft statement of adjustments for property tax, utilities, fuel, rent, condo fees and other credits or prorations.",
            "For a condo, confirm the certificate or estoppel documents were ordered, reviewed and paid for, and ask about any disclosed special assessment or arrears.",
            "Confirm whether an appraisal, inspection, title insurance, tax certificate or other service remains unpaid and when the invoice is due.",
            "Tell the lender and closing professional how you will fund the purchase, and verify any FHSA or HBP withdrawal dates, forms and account transfer time well in advance.",
            "Keep a buffer for last-minute adjustments and ask the closing office for the exact trust-account payment method, payee and deadline; independently verify any changed wire instructions."
          ]
        },
        internalLinks: [
          { label: "Home Insurance in Canada", href: "/search/article/home-insurance-canada" },
          { label: "First-Time Home Buyer Guide in Canada", href: "/search/article/first-time-home-buyer-guide-canada" }
        ]
      },
      {
        heading: "Plan your next step around the actual property",
        body: [
          "Before your offer becomes firm, obtain a local estimate and leave room for costs not yet known. The municipal location, resale or new-build status, condo documents, closing date, mortgage-insurance premium and each buyer's eligibility can change the number. A lawyer or notary can explain legal work and registration; a tax authority can confirm a rebate; and your lender can confirm mortgage funding and insurance treatment.",
          "Use the provincial guide as a checklist, then compare the final written statement with your available cash and mortgage instructions. For the broader purchase sequence, review the first-home guide and prepare your inspection questions before deadlines arrive."
        ],
        internalLinks: [
          { label: "Home Inspection Guide in Canada", href: "/search/article/home-inspection-guide-canada" },
          { label: "Home Insurance in Canada", href: "/search/article/home-insurance-canada" },
          { label: "Mortgages & Home Loans", href: "/category/mortgages-home-loans" }
        ]
      }
    ],
    faqs: [
      { question: "How much should a first-time home buyer budget for closing costs in Canada?", answer: "A common planning range is 1.5% to 4% of the purchase price, separate from the down payment. Transfer taxes, municipality, property type, legal costs and mortgage insurance tax can put a particular transaction outside that range, so request a current written estimate." },
      { question: "Does Ontario's $8,475 first-time buyer rebate apply everywhere in Ontario?", answer: "No. The maximum combines an Ontario refund of up to $4,000 and a Toronto municipal rebate of up to $4,475. The Toronto part applies only to eligible purchases within Toronto, and both programs have eligibility requirements." },
      { question: "Which provinces charge sales tax on mortgage default insurance?", answer: "In 2026, Ontario charges 8%, Quebec 9% and Saskatchewan 6% provincial sales tax on the insurance premium. CMHC says the provincial tax cannot be added to the insured mortgage, so budget to pay it in cash at closing." },
      { question: "Can I use my FHSA or RRSP Home Buyers' Plan for closing costs?", answer: "Qualifying FHSA withdrawals and HBP withdrawals can help fund an eligible home purchase, subject to CRA rules and timing. The FHSA has a $40,000 lifetime contribution limit; the HBP permits up to $60,000 per eligible participant and generally requires repayment over 15 years. Coordinate withdrawals with your financial institution and closing professional." },
      { question: "Is the $1,500 First-Time Home Buyers' Tax Credit paid on closing day?", answer: "No. It is a non-refundable federal tax credit claimed on an income tax return, based on a $10,000 amount and worth up to $1,500 at the lowest federal rate. It normally does not reduce the cash the lawyer needs to complete the purchase." },
      { question: "Can I get the new-home GST/HST rebate as cash at closing?", answer: "Possibly. For an eligible new home, a builder may agree to credit an eligible first-time buyer rebate at closing; otherwise the buyer may need to pay the tax and claim the rebate afterward. Confirm eligibility, price thresholds, province-specific HST rules and the purchase agreement with CRA or a qualified tax professional." }
    ],
    sources: [
      { name: "Financial Consumer Agency of Canada: Buying a home", url: "https://www.canada.ca/en/financial-consumer-agency/services/buying-home.html" },
      { name: "CMHC: Mortgage loan insurance costs", url: "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/cmhc-mortgage-loan-insurance-cost" },
      { name: "CRA: First-Time Home Buyers' Tax Credit", url: "https://www.canada.ca/en/revenue-agency/services/benefits/home-buyers-amount.html" },
      { name: "CRA: First-Time Home Buyers' GST/HST Rebate", url: "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/19-3-10/first-time-home-buyers-gst-hst-rebate.html" },
      { name: "CRA: First Home Savings Account", url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html" },
      { name: "CRA: Home Buyers' Plan", url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html" },
      { name: "Ontario: first-time homebuyer refund", url: "https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers" },
      { name: "City of Toronto: municipal land transfer tax rebate", url: "https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rebate-opportunities/" },
      { name: "British Columbia: first-time home buyers' exemption", url: "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/first-time-home-buyers" },
      { name: "Revenu Québec: tax credit for access to homeownership", url: "https://www.revenuquebec.ca/en/citizens/tax-credits/tax-credit-for-access-to-homeownership/" }
    ],
    related: [
      { title: "First-Time Home Buyer Guide in Canada", slug: "first-time-home-buyer-guide-canada" },
      { title: "Understanding Mortgages in Canada", slug: "understanding-mortgages-canada" },
      { title: "Home Inspection Guide in Canada", slug: "home-inspection-guide-canada" },
      { title: "Home Insurance in Canada", slug: "home-insurance-canada" }
    ]
  }
};
