import type { ButtonHTMLAttributes } from "react"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export default function Button({
  children,
  className = "",
  ...props
}: ButtonProps) {

  return (
    <button
      {...props}
      className={`rounded-xl px-5 py-3 font-semibold
        transition-all active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className || "bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/20"}`}
    >

      {children}

    </button>
  )
}
