// O mesmo desenho do favicon (public/favicon.svg), com o cursor piscando.
function Logo({ className }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="0.5" y="0.5" width="31" height="31" rx="7" fill="#141414" stroke="#33332f" />
      <rect x="8" y="7" width="2.6" height="18" fill="#ececea" />
      <path d="M10.6 7H15.8A5.3 5.3 0 0 1 15.8 17.6H10.6V15H15.8A2.7 2.7 0 0 0 15.8 9.6H10.6Z" fill="#ececea" />
      <rect className="cursor-blink" x="22.6" y="7" width="2" height="18" fill="#ececea" />
    </svg>
  );
}

export default Logo;
