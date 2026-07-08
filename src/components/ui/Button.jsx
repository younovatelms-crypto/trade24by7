export function PrimaryButton({ children, className = "", ...props }) {
  return (
    <button
      className={`group relative px-7 py-3 rounded-full font-display font-bold text-white
        bg-gradient-to-r from-brand-red to-brand-crimson
        transition-all duration-300 ease-out
        hover:-translate-y-[3px] hover:shadow-[0_0_35px_rgba(255,46,85,0.55)]
        active:translate-y-0 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, className = "", ...props }) {
  return (
    <button
      className={`px-7 py-3 rounded-full font-display font-semibold
        bg-black/40 backdrop-blur border border-silver-border text-silver-light
        transition-all duration-300 ease-out
        hover:border-neon-cyan hover:shadow-[0_0_25px_rgba(0,232,255,0.35)] hover:-translate-y-[2px]
        ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
