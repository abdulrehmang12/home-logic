"use client";

import { useState } from "react";
import { CalculatorField } from "@/components/interactive/calculator-field";
import {
  calculateCanadianMortgagePayment,
  calculateOsfiStyleQualifyingRate,
  parseCalculatorInput,
} from "@/lib/financial-calculations";

const currency = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 2,
});

export function MortgageScenarioCalculator() {
  const [values, setValues] = useState({
    principal: "",
    contractRate: "",
    minimumQualifyingRate: "",
    amortizationYears: "",
  });

  const update = (field: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const principal = parseCalculatorInput(values.principal);
  const contractRate = parseCalculatorInput(values.contractRate);
  const minimumQualifyingRate = parseCalculatorInput(values.minimumQualifyingRate);
  const amortizationYears = parseCalculatorInput(values.amortizationYears);
  const amortizationMonths =
    amortizationYears !== null ? amortizationYears * 12 : null;
  const qualifyingRate =
    contractRate !== null && minimumQualifyingRate !== null
      ? calculateOsfiStyleQualifyingRate(contractRate, minimumQualifyingRate)
      : null;
  const contract = principal !== null && contractRate !== null && amortizationMonths !== null
    ? calculateCanadianMortgagePayment(principal, contractRate, amortizationMonths)
    : null;
  const qualifying = principal !== null && qualifyingRate !== null && amortizationMonths !== null
    ? calculateCanadianMortgagePayment(principal, qualifyingRate, amortizationMonths)
    : null;

  return (
    <section
      aria-labelledby="mortgage-scenario-title"
      className="my-8 rounded-xl border border-[#e5e0d7] bg-white p-6 md:p-8"
    >
      <p className="text-sm font-semibold text-[#765a33]">Planning calculator</p>
      <h2 id="mortgage-scenario-title" className="mt-2 text-2xl font-bold">
        Compare mortgage payment scenarios
      </h2>
      <p className="mt-2 text-sm leading-7 text-[#536170]">
        Compare a payment at your contract rate with a payment at a qualifying
        rate you confirm with your lender. This is not a mortgage approval or a
        determination of which stress-test rules apply.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <CalculatorField
          id="mortgage-principal"
          label="Mortgage amount (CAD)"
          value={values.principal}
          onChange={(value) => update("principal", value)}
        />
        <CalculatorField
          id="mortgage-contract-rate"
          label="Contract annual rate (%)"
          value={values.contractRate}
          onChange={(value) => update("contractRate", value)}
          max={100}
          step="any"
        />
        <CalculatorField
          id="mortgage-minimum-qualifying-rate"
          label="Current minimum qualifying rate (%)"
          value={values.minimumQualifyingRate}
          onChange={(value) => update("minimumQualifyingRate", value)}
          hint="Enter the current floor after checking the official source or lender."
          max={100}
          step="any"
        />
        <CalculatorField
          id="mortgage-amortization"
          label="Amortization (years)"
          value={values.amortizationYears}
          onChange={(value) => update("amortizationYears", value)}
          min={1}
          max={50}
          step={1}
        />
      </div>

      <div className="mt-6 border-t border-[#e5e0d7] pt-5" aria-live="polite">
        {contract && qualifying ? (
          <>
            <h3 className="text-lg font-bold">Monthly payment comparison</h3>
            <div
              className="mt-3 overflow-x-auto"
              role="region"
              aria-label="Mortgage payment scenario comparison"
              tabIndex={0}
            >
              <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                <caption className="sr-only">Illustrative mortgage payment scenarios</caption>
                <thead>
                  <tr className="border-y border-[#e5e0d7] bg-[#f2f0eb]">
                    <th scope="col" className="px-3 py-2">Scenario</th>
                    <th scope="col" className="px-3 py-2">Monthly payment</th>
                    <th scope="col" className="px-3 py-2">Total interest over amortization</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#e5e0d7]">
                    <th scope="row" className="px-3 py-3 font-medium">Contract rate</th>
                    <td className="px-3 py-3">{currency.format(contract.monthlyPayment)}</td>
                    <td className="px-3 py-3">{currency.format(contract.totalInterest)}</td>
                  </tr>
                  <tr className="border-b border-[#e5e0d7]">
                    <th scope="row" className="px-3 py-3 font-medium">OSFI-style scenario ({qualifyingRate?.toFixed(2)}%)</th>
                    <td className="px-3 py-3">{currency.format(qualifying.monthlyPayment)}</td>
                    <td className="px-3 py-3">{currency.format(qualifying.totalInterest)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ol className="mt-4 list-decimal space-y-1 pl-5 text-sm leading-6 text-[#536170]">
              <li>Set the scenario rate to the higher of contract rate + 2 percentage points or the entered minimum qualifying rate.</li>
              <li>Convert each annual rate using the Canadian semi-annual compounding convention.</li>
              <li>Calculate the monthly payment across {amortizationMonths} payments.</li>
              <li>Estimate total interest as all scheduled payments minus the entered principal.</li>
            </ol>
            <p className="mt-3 text-sm font-semibold">
              Difference between scenarios:{" "}
              {currency.format(qualifying.monthlyPayment - contract.monthlyPayment)} per month.
            </p>
          </>
        ) : (
          <p className="text-sm leading-6 text-[#536170]">
            Enter the mortgage amount, both annual rates, and amortization to
            compare scenarios.
          </p>
        )}
      </div>
      <p className="mt-4 text-xs leading-5 text-[#536170]">
        Assumptions: level monthly payments, unchanged rates for the full
        amortization, and no fees, insurance, taxes, or prepayments. This
        OSFI-style scenario is not a lender&apos;s qualifying result and may not
        apply to a straight switch or every transaction. Confirm the current
        rule and minimum rate with{" "}
        <a
          href="https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#315c80] underline underline-offset-2"
        >
          OSFI
        </a>{" "}
        and your lender.
      </p>
    </section>
  );
}
