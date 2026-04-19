import './Spinner.css';

export default function Spinner({ size = 32, color }) {
  return (
    <div className="spinner-container">
      <div
        className="spinner"
        style={{
          width: size,
          height: size,
          borderColor: `${color || 'var(--color-indigo)'} transparent transparent transparent`,
        }}
      />
    </div>
  );
}
