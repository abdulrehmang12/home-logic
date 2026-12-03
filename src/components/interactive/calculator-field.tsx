type CalculatorFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  min?: number;
  max?: number;
  step?: number | "any";
};

export function CalculatorField({
  id,
  label,
  value,
  onChange,
  hint,
  min = 0,
  max,
  step = "any",
}: CalculatorFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-[#34485b]">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full rounded-lg border border-[#8793a0] bg-white px-3 py-2 text-base text-[#172b46] focus:border-[#172b46]"
      />
      {hint && <p className="mt-1 text-xs leading-5 text-[#536170]">{hint}</p>}
    </div>
  );
}
