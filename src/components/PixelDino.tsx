interface PixelDinoProps {
  width?: number;
  withGrass?: boolean;
  className?: string;
}

export function PixelDino({ width = 72, withGrass = false, className = '' }: PixelDinoProps) {
  return (
    <div className={className} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg
        width={width}
        viewBox="0 0 88 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="32" y="0" width="48" height="32" fill="#172D43" />
        <rect x="24" y="8" width="56" height="40" fill="#172D43" />
        <rect x="40" y="16" width="8" height="8" fill="#FAF9F2" />
        <rect x="56" y="32" width="24" height="8" fill="#FAF9F2" />
        <rect x="16" y="48" width="40" height="48" fill="#172D43" />
        <rect x="0" y="56" width="16" height="24" fill="#172D43" />
        <rect x="8" y="72" width="8" height="16" fill="#172D43" />
        <rect x="56" y="60" width="16" height="8" fill="#172D43" />
        <rect x="20" y="96" width="12" height="16" fill="#172D43" />
        <rect x="44" y="96" width="12" height="16" fill="#172D43" />
      </svg>
      {withGrass && (
        <div
          style={{
            width: Math.round(width * 1.15),
            height: 6,
            background: '#a3c585',
            marginTop: -2,
          }}
        />
      )}
    </div>
  );
}
