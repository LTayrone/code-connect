export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="8" fill="#22c55e" />
        <path
          d="M8 12C8 9.79086 9.79086 8 12 8H14C16.2091 8 18 9.79086 18 12V20C18 22.2091 16.2091 24 14 24H12C9.79086 24 8 22.2091 8 20V12Z"
          fill="white"
          fillOpacity="0.9"
        />
        <path
          d="M20 12C20 9.79086 21.7909 8 24 8H24C24 8 24 8 24 8V24C24 24 24 24 24 24H24C21.7909 24 20 22.2091 20 20V12Z"
          fill="white"
          fillOpacity="0.5"
        />
      </svg>
      <span className="text-white font-semibold text-lg leading-tight">
        code<span className="text-brand-500">|</span>connect
      </span>
    </div>
  )
}
