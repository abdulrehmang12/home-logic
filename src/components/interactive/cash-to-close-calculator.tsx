"use client";

import { useState } from "react";
import { CalculatorField } from "@/components/interactive/calculator-field";
import {
  calculateCashToClose,
  parseCalculatorInput,
} from "@/lib/financial-calculations";

const currency = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 2,
});

export function CashToCloseCalculator() {
  const [values, setValues] = useState({
    purchasePrice: "",
    downPayment: "",
    closingCosts: "",
    deposit: "",
    credits: "",
  });

  const update = (field: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const purchasePrice = parseCalculatorInput(values.purchasePrice);
  const downPayment = parseCalculatorInput(values.downPayment);
  const closingCosts = parseCalculatorInput(values.closingCosts);
  const deposit = values.deposit ? parseCalculatorInput(values.deposit) : 0;
  const credits = values.credits ? parseCalculatorInput(values.credits) : 0;
  const result =
    purchasePrice !== null &&
    downPayment !== null &&
    closingCosts !== null &&
    deposit !== null &&
    credits !== null
      ? calculateCashToClose({
          purchasePrice,
          downPayment,
          closingCosts,
          deposit,
          credits,
        })
      : null;

  return (
    <section
      aria-labelledby="cash-to-close-title"
      className="my-8 rounded-xl border border-[#e5e0d7] bg-white p-6 md:p-8"
    >
      <p className="text-sm font-semibold text-[#765a33]">Planning calculator</p>
      <h2 id="cash-to-close-title" className="mt-2 text-2xl font-bold">
        Estimate cash needed to close
      </h2>
      <p className="mt-2 text-sm leading-7 text-[#536170]">
        Enter your own transaction figures. This tool does not estimate local
        taxes, fees, or rebate eligibility.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <CalculatorField
          id="cash-purchase-price"
          label="Purchase price (CAD)"
          value={values.purchasePrice}
          onChange={(value) => update("purchasePrice", value)}
        />
        <CalculatorField
          id="cash-down-payment"
          label="Down payment (CAD)"
          value={values.downPayment}
          onChange={(value) => update("downPayment", value)}
        />
        <CalculatorField
          id="cash-closing-costs"
          label="Your closing-cost estimate (CAD)"
          value={values.closingCosts}
          onChange={(value) => update("closingCosts", value)}
          hint="Use a written estimate for your location and transaction."
        />
        <CalculatorField
          id="cash-deposit"
          label="Deposit already paid (CAD)"
          value={values.deposit}
          onChange={(value) => update("deposit", value)}
          hint="Optional; a blank field is treated as zero."
        />
        <CalculatorField
          id="cash-credits"
          label="Confirmed credits or rebates (CAD)"
          value={values.credits}
          onChange={(value) => update("credits", value)}
          hint="Optional; include only amounts confirmed for your purchase."
        />
      </div>

      <div className="mt-6 border-t border-[#e5e0d7] pt-5" aria-live="polite">
        {result ? (
          <>
            <h3 className="text-lg font-bold">Estimate breakdown</h3>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div><dt className="text-[#536170]">Down payment</dt><dd className="font-semibold">{currency.format(result.downPayment)}</dd></div>
              <div><dt className="text-[#536170]">Closing costs entered</dt><dd className="font-semibold">{currency.format(result.closingCosts)}</dd></div>
              <div><dt className="text-[#536170]">Less deposit already paid</dt><dd className="font-semibold">−{currency.format(result.deposit)}</dd></div>
              <div><dt className="text-[#536170]">Less confirmed credits</dt><dd className="font-semibold">−{currency.format(result.credits)}</dd></div>
            </dl>
            <p className="mt-4 text-xl font-bold text-[#172b46]">
              Estimated additional cash: {currency.format(result.estimatedCashRequired)}
            </p>
            {result.estimatedSurplus > 0 && (
              <p className="mt-2 text-sm text-[#536170]">
                Entered deposits and credits exceed the other amounts by{" "}
                {currency.format(result.estimatedSurplus)}. Confirm how any
                surplus is handled in your transaction.
              </p>
            )}
            <p className="mt-3 text-xs leading-5 text-[#536170]">
              Math: down payment + closing costs − deposit − confirmed credits,
              with a minimum cash-needed result of zero.
            </p>
          </>
        ) : (
          <p className="text-sm leading-6 text-[#536170]">
            Enter a purchase price, down payment, and closing-cost estimate to
            see the calculation.
          </p>
        )}
      </div>
      <p className="mt-4 text-xs leading-5 text-[#536170]">
        Assumption: all amounts are user-entered estimates. Actual adjustments,
        required funds, taxes, fees, and eligibility depend on the agreement,
        property, jurisdiction, and closing statement.
      </p>
    </section>
  );
}
