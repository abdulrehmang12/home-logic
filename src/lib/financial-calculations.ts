export type CashToCloseInput = {
  purchasePrice: number;
  downPayment: number;
  closingCosts: number;
  deposit: number;
  credits: number;
};

export type CashToCloseResult = CashToCloseInput & {
  estimatedCashRequired: number;
  estimatedSurplus: number;
};

export type MortgagePaymentResult = {
  monthlyPayment: number;
  totalPayments: number;
  totalInterest: number;
};

export type LoanComparisonInput = {
  principal: number;
  annualRatePercent: number;
  amortizationMonths: number;
  fees: number;
};

export type LoanComparisonResult = {
  monthlyPayment: number;
  totalPayments: number;
  totalInterest: number;
  totalCostIncludingFees: number;
};

export type RenovationPaybackInput = {
  projectCost: number;
  confirmedIncentive: number;
  annualEnergySavings: number;
  annualMaintenanceIncrease: number;
};

export type RenovationPaybackResult = {
  netUpfrontCost: number;
  netAnnualSavings: number;
  simplePaybackYears: number | null;
};

export function parseCalculatorInput(value: string): number | null {
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function isFiniteNonNegative(value: number): boolean {
  return Number.isFinite(value) && value >= 0;
}

function isValidRate(value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}

function monthlyPayment(
  principal: number,
  monthlyRate: number,
  numberOfPayments: number,
): number {
  if (monthlyRate === 0) return principal / numberOfPayments;

  const growth = (1 + monthlyRate) ** numberOfPayments;
  return (principal * monthlyRate * growth) / (growth - 1);
}

export function calculateCashToClose(input: CashToCloseInput): CashToCloseResult | null {
  const { purchasePrice, downPayment, closingCosts, deposit, credits } = input;
  if (
    !isFiniteNonNegative(purchasePrice) ||
    purchasePrice === 0 ||
    !isFiniteNonNegative(downPayment) ||
    downPayment > purchasePrice ||
    !isFiniteNonNegative(closingCosts) ||
    !isFiniteNonNegative(deposit) ||
    !isFiniteNonNegative(credits)
  ) {
    return null;
  }

  const amountBeforeCredits = downPayment + closingCosts - deposit;
  const estimatedCashRequired = Math.max(0, amountBeforeCredits - credits);
  const estimatedSurplus = Math.max(0, credits - amountBeforeCredits);
  if (
    !Number.isFinite(amountBeforeCredits) ||
    !Number.isFinite(estimatedCashRequired) ||
    !Number.isFinite(estimatedSurplus)
  ) {
    return null;
  }

  return {
    ...input,
    estimatedCashRequired,
    estimatedSurplus,
  };
}

export function calculateCanadianMortgagePayment(
  principal: number,
  annualRatePercent: number,
  amortizationMonths: number,
): MortgagePaymentResult | null {
  if (
    !Number.isFinite(principal) ||
    principal <= 0 ||
    !isValidRate(annualRatePercent) ||
    !Number.isInteger(amortizationMonths) ||
    amortizationMonths <= 0
  ) {
    return null;
  }

  const nominalAnnualRate = annualRatePercent / 100;
  const monthlyRate = (1 + nominalAnnualRate / 2) ** (1 / 6) - 1;
  const payment = monthlyPayment(principal, monthlyRate, amortizationMonths);
  const totalPayments = payment * amortizationMonths;
  if (!Number.isFinite(payment) || !Number.isFinite(totalPayments)) return null;

  return {
    monthlyPayment: payment,
    totalPayments,
    totalInterest: Math.max(0, totalPayments - principal),
  };
}

export function calculateOsfiStyleQualifyingRate(
  contractRatePercent: number,
  enteredMinimumQualifyingRatePercent: number,
): number | null {
  if (!isValidRate(contractRatePercent) || !isValidRate(enteredMinimumQualifyingRatePercent)) {
    return null;
  }

  const qualifyingRate = Math.max(contractRatePercent + 2, enteredMinimumQualifyingRatePercent);
  return qualifyingRate <= 100 ? qualifyingRate : null;
}

export function calculateLoanComparison(
  input: LoanComparisonInput,
): LoanComparisonResult | null {
  const { principal, annualRatePercent, amortizationMonths, fees } = input;
  if (
    !Number.isFinite(principal) ||
    principal <= 0 ||
    !isValidRate(annualRatePercent) ||
    !Number.isInteger(amortizationMonths) ||
    amortizationMonths <= 0 ||
    !isFiniteNonNegative(fees)
  ) {
    return null;
  }

  const monthlyRate = annualRatePercent / 100 / 12;
  const payment = monthlyPayment(principal, monthlyRate, amortizationMonths);
  const totalPayments = payment * amortizationMonths;
  if (!Number.isFinite(payment) || !Number.isFinite(totalPayments)) return null;
  const totalInterest = Math.max(0, totalPayments - principal);

  return {
    monthlyPayment: payment,
    totalPayments,
    totalInterest,
    totalCostIncludingFees: totalPayments + fees,
  };
}

export function calculateRenovationPayback(
  input: RenovationPaybackInput,
): RenovationPaybackResult | null {
  const {
    projectCost,
    confirmedIncentive,
    annualEnergySavings,
    annualMaintenanceIncrease,
  } = input;
  if (
    !isFiniteNonNegative(projectCost) ||
    !isFiniteNonNegative(confirmedIncentive) ||
    confirmedIncentive > projectCost ||
    !isFiniteNonNegative(annualEnergySavings) ||
    !isFiniteNonNegative(annualMaintenanceIncrease)
  ) {
    return null;
  }

  const netUpfrontCost = projectCost - confirmedIncentive;
  const netAnnualSavings = annualEnergySavings - annualMaintenanceIncrease;
  const simplePaybackYears =
    netAnnualSavings > 0 ? netUpfrontCost / netAnnualSavings : null;
  if (simplePaybackYears !== null && !Number.isFinite(simplePaybackYears)) return null;

  return {
    netUpfrontCost,
    netAnnualSavings,
    simplePaybackYears,
  };
}
