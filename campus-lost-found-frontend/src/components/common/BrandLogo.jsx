import './BrandLogo.css';

export default function BrandLogo({ size = 'md', showText = true, compact = false }) {
  return (
    <div className={`brand-logo-custom ${size} ${compact ? 'compact' : ''}`}>
      <div className="custom-logo-core">
        <span className="c-letter">C</span>
        <span className="l-letter">L</span>
        <span className="f-letter">F</span>
        <span className="mag-glass">🔍</span>
      </div>
      {showText && (
        <div className="custom-logo-text-core">
          Campus<br/>Lost & Found
        </div>
      )}
    </div>
  );
}
