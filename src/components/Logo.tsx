export default function Logo({ className = 'nav-logo' }: { className?: string }) {
  return (
    <a href="#/" className={className} aria-label="NOVA STREAM — Accueil">
      <span className="logo-symbol"><i className="logo-orbit" />N</span>
      <span className="logo-text">
        NOVA <span className="logo-light">STREAM</span>
      </span>
    </a>
  )
}
