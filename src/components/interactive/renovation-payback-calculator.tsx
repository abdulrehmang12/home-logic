"use client";

import { useState } from "react";
import { CalculatorField } from "@/components/interactive/calculator-field";
import {
  calculateRenovationPayback,
  parseCalculatorInput,
} from "@/lib/financial-calculations";

const currency = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 2,
});

export function RenovationPaybackCalculator() {
  const [values, setValues] = useState({
    projectCost: "",
    confirmedIncentive: "",
    annualEnergySavings: "",
    annualMaintenanceIncrease: "",
  });

  const update = (field: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const projectCost = parseCalculatorInput(values.projectCost);
  const confirmedIncentive = values.confirmedIncentive
    ? parseCalculatorInput(values.confirmedIncentive)
    : 0;
  const annualEnergySavings = parseCalculatorInput(values.annualEnergySavings);
  const annualMaintenanceIncrease = values.annualMaintenanceIncrease
    ? parseCalculatorInput(values.annualMaintenanceIncrease)
    : 0;
  const result =
    projectCost !== null &&
    confirmedIncentive !== null &&
    annualEnergySavings !== null &&
    annualMaintenanceIncrease !== null
      ? calculateRenovationPayback({
          projectCost,
          confirmedIncentive,
          annualEnergySavings,
          annualMaintenanceIncrease,
        })
      : null;

  return (
    <section
      aria-labelledby="renovation-payback-title"
      className="my-8 rounded-xl border border-[#e5e0d7] bg-white p-6 md:p-8"
    >
      <p className="text-sm font-semibold text-[#765a33]">Planning calculator</p>
      <h2 id="renovation-payback-title" className="mt-2 text-2xl font-bold">
        Estimate simple renovation payback
      </h2>
      <p className="mt-2 text-sm leading-7 text-[#536170]">
        Use your own project quote and savings estimate. Do not include an
        incentive unless you have confirmed eligibility and amount.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <CalculatorField
          id="renovation-project-cost"
          label="Project cost (CAD)"
          value={values.projectCost}
          onChange={(value) => update("projectCost", value)}
        />
        <CalculatorField
          id="renovation-incentive"
          label="Confirmed incentive (CAD)"
          value={values.confirmedIncentive}
          onChange={(value) => update("confirmedIncentive", value)}
          hint="Optional; blank is treated as zero."
        />
        <CalculatorField
          id="renovation-energy-savings"
          label="Estimated annual energy-cost savings (CAD)"
          value={values.annualEnergySavings}
          onChange={(value) => update("annualEnergySavings", value)}
          hint="Use a documented estimate for your home and energy prices."
        />
        <CalculatorField
          id="renovation-maintenance"
          label="Estimated annual maintenance increase (CAD)"
          value={values.annualMaintenanceIncrease}
          onChange={(value) => update("annualMaintenanceIncrease", value)}
          hint="Optional; blank is treated as zero."
        />
      </div>

      <div className="mt-6 border-t border-[#e5e0d7] pt-5" aria-live="polite">
        {result ? (
          <>
            <h3 className="text-lg font-bold">Payback breakdown</h3>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div><dt className="text-[#536170]">Net upfront cost</dt><dd className="font-semibold">{currency.format(result.netUpfrontCost)}</dd></div>
              <div><dt className="text-[#536170]">Net annual savings</dt><dd className="font-semibold">{currency.format(result.netAnnualSavings)}</dd></div>
            </dl>
            <p className="mt-4 text-xl font-bold">
              {result.simplePaybackYears === null
                ? "No simple payback from the entered annual figures"
                : `${result.simplePaybackYears.toFixed(1)} years`}
            </p>
            <p className="mt-2 text-sm leading-6 text-[#536170]">
              Math: (project cost − confirmed incentive) ÷ (annual energy
              savings − annual maintenance increase).
            </p>
          </>
        ) : (
          <p className="text-sm leading-6 text-[#536170]">
            Enter the project cost and annual energy-savings estimate to see a
            simple payback scenario.
          </p>
        )}
      </div>
      <p className="mt-4 text-xs leading-5 text-[#536170]">
        Assumption: simple payback ignores financing, discounting, changing
        energy prices, equipment performance variation, taxes, and costs or
        savings not entered above. It is not a forecast or investment advice.
      </p>
    </section>
  );
}
