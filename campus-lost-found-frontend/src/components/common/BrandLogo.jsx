import './BrandLogo.css';

export default function BrandLogo({ size = 'md', showText = true, subtitle = false, compact = false }) {
  return (
    <div className={`brand-logo ${size} ${compact ? 'compact' : ''}`}>
      <span className="brand-mark" aria-hidden="true">
        <span className="brand-mark-core" />
        <span className="brand-mark-handle" />
        <span className="brand-mark-glow" />
      </span>
      {showText && (
        <div className="brand-copy">
          <p className="brand-title">
            Campus <span>Lost &amp; Found</span>
          </p>
          {subtitle && <p className="brand-subtitle">Find fast. Return securely.</p>}
        </div>
      )}
    </div>
  );
}
