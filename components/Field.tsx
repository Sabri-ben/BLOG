import type { InputHTMLAttributes } from "react";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  inputClassName?: string;
};

export default function Field({
  label,
  className = "",
  inputClassName = "",
  ...props
}: FieldProps) {
  return (
    <label
      className={`flex flex-col gap-2
      text-sm font-medium ${className}`}
    >
      <span>{label}</span>

      <input
        {...props}
        className={`w-full bg-slate-950 text-white
          border border-slate-700 rounded-xl px-4 py-3
          placeholder:text-slate-500
          focus:border-blue-500 focus:ring-2
          focus:ring-blue-500/20 outline-none
          transition-all ${inputClassName}`}
      />
    </label>
  );
}
