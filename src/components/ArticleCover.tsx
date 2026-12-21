export type CoverVariant =
  | 'caching'
  | 'usage'
  | 'compare'
  | 'open'
  | 'rag'
  | 'batch'
  | 'forecast';

interface ArticleCoverProps {
  image?: string;
  imageAlt: string;
  coverVariant?: CoverVariant;
  className?: string;
}

function GeometricCover({ variant }: { variant: CoverVariant }) {
  switch (variant) {
    case 'caching':
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="360" fill="#F1F4F8" />
          {/* Subtle grid */}
          <path d="M0 120H640M0 240H640M160 0V360M320 0V360M480 0V360" stroke="#E2E8F0" strokeWidth="1" />
          {/* Stacked reusable prefix slabs */}
          <rect x="110" y="92" width="420" height="36" rx="6" fill="#1D4ED8" fillOpacity="0.95" />
          <rect x="110" y="142" width="420" height="36" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="110" y="142" width="280" height="36" rx="6" fill="#1D4ED8" fillOpacity="0.16" />
          <rect x="110" y="192" width="420" height="36" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="110" y="192" width="280" height="36" rx="6" fill="#1D4ED8" fillOpacity="0.16" />
          <rect x="110" y="242" width="420" height="36" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="110" y="242" width="280" height="36" rx="6" fill="#1D4ED8" fillOpacity="0.16" />
          <line x1="390" y1="76" x2="390" y2="294" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="5 5" strokeOpacity="0.55" />
        </svg>
      );

    case 'usage':
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="360" fill="#F4F6F9" />
          <circle cx="320" cy="180" r="140" fill="none" stroke="#DCE3EC" strokeWidth="1.2" />
          <circle cx="320" cy="180" r="95" fill="none" stroke="#DCE3EC" strokeWidth="1.2" />
          {/* Distribution histogram bars */}
          <rect x="148" y="220" width="28" height="60" rx="4" fill="#CBD5E1" />
          <rect x="188" y="170" width="28" height="110" rx="4" fill="#CBD5E1" />
          <rect x="228" y="128" width="28" height="152" rx="4" fill="#94A3B8" />
          <rect x="268" y="96" width="28" height="184" rx="4" fill="#1D4ED8" />
          <rect x="308" y="138" width="28" height="142" rx="4" fill="#94A3B8" />
          <rect x="348" y="180" width="28" height="100" rx="4" fill="#CBD5E1" />
          <rect x="388" y="212" width="28" height="68" rx="4" fill="#CBD5E1" />
          <rect x="428" y="238" width="28" height="42" rx="4" fill="#DBEAFE" />
          <rect x="468" y="252" width="28" height="28" rx="4" fill="#1D4ED8" fillOpacity="0.65" />
          <line x1="120" y1="280" x2="520" y2="280" stroke="#0B0F19" strokeOpacity="0.16" strokeWidth="1.5" />
        </svg>
      );

    case 'compare':
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="360" fill="#EFF3F8" />
          {/* Three balanced architectural columns */}
          <rect x="116" y="72" width="116" height="216" rx="12" fill="#FFFFFF" stroke="#D1D9E6" strokeWidth="1.5" />
          <rect x="140" y="196" width="68" height="68" rx="6" fill="#0B0F19" fillOpacity="0.85" />
          <rect x="140" y="142" width="68" height="40" rx="6" fill="#CBD5E1" />

          <rect x="262" y="72" width="116" height="216" rx="12" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="286" y="156" width="68" height="108" rx="6" fill="#1D4ED8" />
          <rect x="286" y="114" width="68" height="28" rx="6" fill="#DBEAFE" />

          <rect x="408" y="72" width="116" height="216" rx="12" fill="#FFFFFF" stroke="#D1D9E6" strokeWidth="1.5" />
          <rect x="432" y="216" width="68" height="48" rx="6" fill="#64748B" />
          <rect x="432" y="168" width="68" height="34" rx="6" fill="#E2E8F0" />
        </svg>
      );

    case 'open':
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="360" fill="#F3F5F8" />
          {/* Open modular lattice vs solid monolith */}
          <g fill="none" stroke="#1D4ED8" strokeWidth="2.5">
            <rect x="118" y="102" width="76" height="76" rx="10" />
            <rect x="210" y="102" width="76" height="76" rx="10" strokeOpacity="0.55" />
            <rect x="118" y="194" width="76" height="76" rx="10" strokeOpacity="0.55" />
            <rect x="210" y="194" width="76" height="76" rx="10" fill="#1D4ED8" fillOpacity="0.14" />
          </g>
          <line x1="320" y1="70" x2="320" y2="290" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="358" y="102" width="168" height="168" rx="14" fill="#0B0F19" fillOpacity="0.9" />
          <rect x="386" y="130" width="112" height="112" rx="8" fill="#1D4ED8" fillOpacity="0.9" />
          <rect x="414" y="158" width="56" height="56" rx="4" fill="#FFFFFF" fillOpacity="0.9" />
        </svg>
      );

    case 'rag':
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="360" fill="#F4F6F9" />
          {/* Document chunks converging into model prompt */}
          <rect x="96" y="76" width="132" height="36" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="96" y="128" width="132" height="36" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="96" y="180" width="132" height="36" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="96" y="232" width="132" height="36" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          {/* Connector curves */}
          <path d="M228 146 C 296 146, 304 180, 368 180" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
          <path d="M228 250 C 296 250, 304 180, 368 180" fill="none" stroke="#1D4ED8" strokeWidth="2.5" strokeOpacity="0.7" />
          <path d="M228 94 C 296 94, 304 180, 368 180" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M228 198 C 296 198, 304 180, 368 180" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Consolidated context block */}
          <rect x="368" y="112" width="174" height="136" rx="14" fill="#FFFFFF" stroke="#0B0F19" strokeOpacity="0.16" strokeWidth="1.5" />
          <rect x="394" y="140" width="122" height="22" rx="4" fill="#1D4ED8" />
          <rect x="394" y="174" width="122" height="18" rx="4" fill="#DBEAFE" />
          <rect x="394" y="204" width="84" height="18" rx="4" fill="#CBD5E1" />
        </svg>
      );

    case 'batch':
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="360" fill="#F1F4F8" />
          {/* Queue lanes */}
          <g>
            {[0, 1, 2, 3].map((row) => (
              <g key={row} transform={`translate(0, ${row * 56})`}>
                <rect x="96" y="76" width="448" height="36" rx="18" fill="#FFFFFF" stroke="#DCE3EC" strokeWidth="1.5" />
                <rect x="108" y="84" width={88 + row * 16} height="20" rx="10" fill={row === 1 || row === 3 ? '#1D4ED8' : '#CBD5E1'} />
                <rect x={208 + row * 16} y="84" width="76" height="20" rx="10" fill={row === 0 || row === 2 ? '#1D4ED8' : '#DBEAFE'} fillOpacity={row === 2 ? 0.65 : 1} />
                <rect x={296 + row * 16} y="84" width="52" height="20" rx="10" fill="#E2E8F0" />
              </g>
            ))}
          </g>
        </svg>
      );

    case 'forecast':
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="360" fill="#F4F6F9" />
          <path d="M96 276H544M96 216H544M96 156H544M96 96H544" stroke="#E2E8F0" strokeWidth="1.2" />
          {/* Growth scenario fan */}
          <path
            d="M96 264 L 220 242 L 344 202 L 468 148 L 544 104 L 544 232 L 468 238 L 344 248 L 220 258 L 96 264 Z"
            fill="#1D4ED8"
            fillOpacity="0.1"
          />
          <path
            d="M96 264 L 220 242 L 344 202 L 468 148 L 544 104"
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M96 264 L 220 250 L 344 226 L 468 194 L 544 170"
            fill="none"
            stroke="#0B0F19"
            strokeOpacity="0.65"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <circle cx="344" cy="202" r="5" fill="#1D4ED8" />
          <circle cx="544" cy="104" r="6" fill="#1D4ED8" />
        </svg>
      );
  }
}

export function ArticleCover({
  image,
  imageAlt,
  coverVariant = 'compare',
  className = '',
}: ArticleCoverProps) {
  if (image) {
    return (
      <img
        src={image}
        alt={imageAlt}
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div className={`h-full w-full ${className}`} role="img" aria-label={imageAlt}>
      <GeometricCover variant={coverVariant} />
    </div>
  );
}
