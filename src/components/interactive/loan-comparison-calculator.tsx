"use client";

import { useState } from "react";
import { CalculatorField } from "@/components/interactive/calculator-field";
import {
  calculateLoanComparison,
  parseCalculatorInput,
} from "@/lib/financial-calculations";

const currency = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 2,
});

export function LoanComparisonCalculator() {
  const [values, setValues] = useState({
    principal: "",
    amortizationMonths: "",
    rateA: "",
    feesA: "",
    rateB: "",
    feesB: "",
  });

  const update = (field: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const principal = parseCalculatorInput(values.principal);
  const amortizationMonths = parseCalculatorInput(values.amortizationMonths);
  const rateA = parseCalculatorInput(values.rateA);
  const feesA = values.feesA ? parseCalculatorInput(values.feesA) : 0;
  const rateB = parseCalculatorInput(values.rateB);
  const feesB = values.feesB ? parseCalculatorInput(values.feesB) : 0;
  const offerA = principal !== null && amortizationMonths !== null && rateA !== null && feesA !== null
    ? calculateLoanComparison({ principal, amortizationMonths, annualRatePercent: rateA, fees: feesA })
    : null;
  const offerB = principal !== null && amortizationMonths !== null && rateB !== null && feesB !== null
    ? calculateLoanComparison({ principal, amortizationMonths, annualRatePercent: rateB, fees: feesB })
    : null;

  return (
    <section
      aria-labelledby="loan-comparison-title"
      className="my-8 rounded-xl border border-[#e5e0d7] bg-white p-6 md:p-8"
    >
      <p className="text-sm font-semibold text-[#765a33]">Planning calculator</p>
      <h2 id="loan-comparison-title" className="mt-2 text-2xl font-bold">
        Compare loan repayment scenarios
      </h2>
      <p className="mt-2 text-sm leading-7 text-[#536170]">
        Enter two offers using the same amount and repayment period. Compare the
        scheduled payments and fees, not just the advertised rate.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <CalculatorField
          id="loan-principal"
          label="Amount borrowed (CAD)"
          value={values.principal}
          onChange={(value) => update("principal", value)}
        />
        <CalculatorField
          id="loan-amortization-months"
          label="Repayment period (months)"
          value={values.amortizationMonths}
          onChange={(value) => update("amortizationMonths", value)}
          min={1}
          max={1200}
          step={1}
        />
        <CalculatorField
          id="loan-rate-a"
          label="Offer A annual rate (%)"
          value={values.rateA}
          onChange={(value) => update("rateA", value)}
          max={100}
          step="any"
        />
        <CalculatorField
          id="loan-fees-a"
          label="Offer A fees (CAD)"
          value={values.feesA}
          onChange={(value) => update("feesA", value)}
          hint="Optional; blank is treated as zero."
        />
        <CalculatorField
          id="loan-rate-b"
          label="Offer B annual rate (%)"
          value={values.rateB}
          onChange={(value) => update("rateB", value)}
          max={100}
          step="any"
        />
        <CalculatorField
          id="loan-fees-b"
          label="Offer B fees (CAD)"
          value={values.feesB}
          onChange={(value) => update("feesB", value)}
          hint="Optional; blank is treated as zero."
        />
      </div>

      <div className="mt-6 border-t border-[#e5e0d7] pt-5" aria-live="polite">
        {offerA && offerB && feesA !== null && feesB !== null ? (
          <>
            <h3 className="text-lg font-bold">Repayment comparison</h3>
            <div
              className="mt-3 overflow-x-auto"
              role="region"
              aria-label="Loan offer repayment comparison"
              tabIndex={0}
            >
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <caption className="sr-only">Loan offer payment and cost comparison</caption>
                <thead>
                  <tr className="border-y border-[#e5e0d7] bg-[#f2f0eb]">
                    <th scope="col" className="px-3 py-2">Measure</th>
                    <th scope="col" className="px-3 py-2">Offer A</th>
                    <th scope="col" className="px-3 py-2">Offer B</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#e5e0d7]"><th scope="row" className="px-3 py-3 font-medium">Monthly payment</th><td className="px-3 py-3">{currency.format(offerA.monthlyPayment)}</td><td className="px-3 py-3">{currency.format(offerB.monthlyPayment)}</td></tr>
                  <tr className="border-b border-[#e5e0d7]"><th scope="row" className="px-3 py-3 font-medium">Total interest</th><td className="px-3 py-3">{currency.format(offerA.totalInterest)}</td><td className="px-3 py-3">{currency.format(offerB.totalInterest)}</td></tr>
                  <tr className="border-b border-[#e5e0d7]"><th scope="row" className="px-3 py-3 font-medium">Fees entered</th><td className="px-3 py-3">{currency.format(feesA)}</td><td className="px-3 py-3">{currency.format(feesB)}</td></tr>
                  <tr className="border-b border-[#e5e0d7]"><th scope="row" className="px-3 py-3 font-medium">Payments plus fees</th><td className="px-3 py-3 font-semibold">{currency.format(offerA.totalCostIncludingFees)}</td><td className="px-3 py-3 font-semibold">{currency.format(offerB.totalCostIncludingFees)}</td></tr>
                </tbody>
              </table>
            </div>
            <ol className="mt-4 list-decimal space-y-1 pl-5 text-sm leading-6 text-[#536170]">
              <li>Calculate monthly payments using the entered annual rate divided by 12.</li>
              <li>Multiply each payment by the repayment months to estimate scheduled payments.</li>
              <li>Subtract principal for estimated interest, then add the entered fees.</li>
            </ol>
          </>
        ) : (
          <p className="text-sm leading-6 text-[#536170]">
            Enter the amount, repayment period, and rates for both offers to see
            the comparison.
          </p>
        )}
      </div>
      <p className="mt-4 text-xs leading-5 text-[#536170]">
        Assumptions: fixed rates, level monthly payments, monthly compounding,
        and no optional products or other charges. Lender disclosures and
        contracts may use different calculations; this is not a quote.
      </p>
    </section>
  );
}
