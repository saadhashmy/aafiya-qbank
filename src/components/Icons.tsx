import React from 'react';
import type { QuestionMedia } from '../types/qbank';

export const AmbossLogoMark: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 2.5L21 19.5H3L12 2.5Z"
      stroke="#0aa6b8"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path d="M12 8.2L16.2 16.5H7.8L12 8.2Z" stroke="#0aa6b8" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const HammerRating: React.FC<{ difficulty: number; size?: number }> = ({
  difficulty,
  size = 13,
}) => {
  return (
    <span
      style={{ display: 'inline-flex', alignItems: 'center', gap: 1.5 }}
      title={`Difficulty: ${difficulty} of 5 hammers`}
      aria-label={`Difficulty ${difficulty} of 5`}
    >
      {[1, 2, 3, 4, 5].map((idx) => {
        const filled = idx <= difficulty;
        return (
          <svg
            key={idx}
            width={size}
            height={size}
            viewBox="0 0 16 16"
            fill="none"
            style={{ transform: 'rotate(-20deg)' }}
          >
            <path
              d="M3.2 4.2L6.8 1.8L9.2 4.4L7.7 5.7L13.5 11.8L12.1 13.1L6.3 7L4.7 8.3L3.2 4.2Z"
              fill={filled ? 'var(--color-text-secondary)' : 'var(--color-text-quaternary)'}
              opacity={filled ? 0.95 : 0.45}
            />
          </svg>
        );
      })}
    </span>
  );
};

export const DoctorAvatar: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="23" fill="#e7f6f8" stroke="#85d3dc" strokeWidth="1.2" />
    {/* Shoulders / Coat */}
    <path d="M10 43C11.5 34.5 17 31 24 31C31 31 36.5 34.5 38 43" fill="#ffffff" stroke="#5a7183" strokeWidth="1.5" />
    <path d="M19 31.5L24 39L29 31.5" fill="#0aa6b8" opacity="0.22" />
    {/* Stethoscope */}
    <path d="M17 33C17 38 20 40 24 40C28 40 31 38 31 33" stroke="#047a88" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="24" cy="40.5" r="2" fill="#047a88" />
    {/* Head */}
    <circle cx="24" cy="21" r="7.2" fill="#f7d3ba" stroke="#5a7183" strokeWidth="1.4" />
    {/* Hair */}
    <path
      d="M16.8 20C16.8 15.2 20 12.5 24 12.5C28 12.5 31.2 15.2 31.2 20C29.5 17.5 27 16.8 24 16.8C21 16.8 18.5 17.5 16.8 20Z"
      fill="#40515e"
    />
    {/* Eyes & Smile */}
    <circle cx="21.5" cy="21" r="0.9" fill="#1a1c1c" />
    <circle cx="26.5" cy="21" r="0.9" fill="#1a1c1c" />
    <path d="M21.8 24.2C22.8 25.1 25.2 25.1 26.2 24.2" stroke="#5a7183" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const ClinicalMediaGraphic: React.FC<{
  media: QuestionMedia;
  showLabels?: boolean;
  showOverlay?: boolean;
  compact?: boolean;
}> = ({ media, showLabels = false, showOverlay = false, compact = false }) => {
  if (media.type === 'ecg') {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          background: '#fff7f7',
          border: '1px solid #f0c2c2',
          borderRadius: 6,
          overflow: 'hidden',
          aspectRatio: compact ? '16 / 10' : '16 / 9',
        }}
      >
        <svg viewBox="0 0 600 320" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="ecgSmallGrid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#f6d5d5" strokeWidth="0.6" />
            </pattern>
            <pattern id="ecgBigGrid" width="50" height="50" patternUnits="userSpaceOnUse">
              <rect width="50" height="50" fill="url(#ecgSmallGrid)" />
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e9a9a9" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="600" height="320" fill="url(#ecgBigGrid)" />
          {/* Lead labels */}
          <text x="20" y="34" fontSize="13" fontWeight="700" fill="#40515e">I</text>
          <text x="170" y="34" fontSize="13" fontWeight="700" fill="#40515e">aVR</text>
          <text x="320" y="34" fontSize="13" fontWeight="700" fill="#047a88">V1</text>
          <text x="465" y="34" fontSize="13" fontWeight="700" fill="#047a88">V4</text>

          <text x="20" y="140" fontSize="13" fontWeight="700" fill="#40515e">II</text>
          <text x="170" y="140" fontSize="13" fontWeight="700" fill="#40515e">aVL</text>
          <text x="320" y="140" fontSize="13" fontWeight="700" fill="#047a88">V2</text>
          <text x="465" y="140" fontSize="13" fontWeight="700" fill="#40515e">V5</text>

          <text x="20" y="246" fontSize="13" fontWeight="700" fill="#40515e">III</text>
          <text x="170" y="246" fontSize="13" fontWeight="700" fill="#40515e">aVF</text>
          <text x="320" y="246" fontSize="13" fontWeight="700" fill="#047a88">V3</text>
          <text x="465" y="246" fontSize="13" fontWeight="700" fill="#40515e">V6</text>

          {/* Normal / mild reciprocal in inferior leads */}
          <path d="M 20 80 H 50 L 56 72 L 62 80 H 72 L 78 44 L 84 88 L 90 80 Q 102 74 115 80 H 145" fill="none" stroke="#1a1c1c" strokeWidth="2" />
          <path d="M 20 190 H 50 L 56 183 L 62 190 H 72 L 78 156 L 84 198 L 92 195 Q 104 198 118 190 H 145" fill="none" stroke="#1a1c1c" strokeWidth="2" />
          <path d="M 20 285 H 50 L 56 279 L 62 285 H 72 L 78 255 L 84 294 L 94 295 Q 108 296 122 285 H 145" fill="none" stroke="#1a1c1c" strokeWidth="2" />

          {/* Anterior V1-V4 convex ST-elevation */}
          <path d="M 320 80 H 350 L 356 73 L 362 80 H 370 L 375 45 L 380 86 L 386 64 Q 402 52 422 76 L 438 80" fill="none" stroke="#1a1c1c" strokeWidth="2.2" />
          <path d="M 320 190 H 350 L 356 183 L 362 190 H 370 L 375 150 L 380 195 L 386 164 Q 404 148 424 185 L 442 190" fill="none" stroke="#1a1c1c" strokeWidth="2.2" />
          <path d="M 320 285 H 350 L 356 278 L 362 285 H 370 L 375 245 L 380 290 L 386 258 Q 404 242 424 280 L 442 285" fill="none" stroke="#1a1c1c" strokeWidth="2.2" />
          <path d="M 465 80 H 495 L 501 74 L 507 80 H 515 L 520 42 L 525 85 L 532 62 Q 548 52 566 76 L 585 80" fill="none" stroke="#1a1c1c" strokeWidth="2.2" />

          {showOverlay && (
            <>
              <rect x="312" y="16" width="275" height="288" rx="8" fill="rgba(221, 54, 55, 0.12)" stroke="#dd3637" strokeWidth="2" strokeDasharray="6 4" />
              <rect x="14" y="218" width="136" height="86" rx="8" fill="rgba(4, 122, 136, 0.12)" stroke="#047a88" strokeWidth="2" strokeDasharray="6 4" />
            </>
          )}
        </svg>

        {showLabels &&
          media.overlayLabels.map((lbl, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: `${lbl.x}%`,
                top: `${lbl.y}%`,
                transform: 'translate(-50%, -50%)',
                background: 'rgba(10, 80, 88, 0.92)',
                color: '#fff',
                fontSize: 11,
                fontWeight: 700,
                padding: '4px 8px',
                borderRadius: 4,
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                whiteSpace: 'nowrap',
              }}
              title={lbl.detail}
            >
              {lbl.label}
            </div>
          ))}
      </div>
    );
  }

  // Mechanism diagram (Beta cell / Sulfonylurea)
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        background: '#f5f9fb',
        border: '1px solid var(--color-border-subtle)',
        borderRadius: 6,
        overflow: 'hidden',
        aspectRatio: compact ? '16 / 10' : '16 / 9',
      }}
    >
      <svg viewBox="0 0 600 320" width="100%" height="100%">
        <rect width="600" height="320" fill="#f5f9fb" />
        {/* Cell membrane */}
        <rect x="40" y="55" width="520" height="220" rx="28" fill="#ffffff" stroke="#85d3dc" strokeWidth="4" />
        <text x="65" y="88" fontSize="14" fontWeight="700" fill="#047a88">Pancreatic β-Cell</text>

        {/* K-ATP Channel */}
        <rect x="130" y="38" width="54" height="34" rx="6" fill="#0a5058" />
        <text x="157" y="59" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">K-ATP</text>
        <text x="157" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dd3637">Blocked by Sulfonylurea</text>

        {/* Depolarization arrow */}
        <path d="M 195 140 H 295" stroke="#df9411" strokeWidth="3" strokeDasharray="5 3" />
        <text x="245" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill="#314554">Depolarization (ΔV)</text>

        {/* Ca2+ Channel */}
        <rect x="330" y="38" width="60" height="34" rx="6" fill="#0b8363" />
        <text x="360" y="59" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">Ca²⁺ Ch.</text>
        <path d="M 360 76 V 130" stroke="#0b8363" strokeWidth="3" />
        <text x="360" y="150" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0b8363">Ca²⁺ Influx</text>

        {/* Insulin granules */}
        <circle cx="435" cy="195" r="22" fill="#e7f6f8" stroke="#047a88" strokeWidth="2" />
        <text x="435" y="199" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047a88">Insulin</text>
        <path d="M 465 195 L 535 195" stroke="#047a88" strokeWidth="3" />
        <text x="505" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047a88">Exocytosis</text>

        {showOverlay && (
          <circle cx="157" cy="55" r="38" fill="rgba(221, 54, 55, 0.14)" stroke="#dd3637" strokeWidth="2" />
        )}
      </svg>

      {showLabels &&
        media.overlayLabels.map((lbl, idx) => (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${lbl.x}%`,
              top: `${lbl.y}%`,
              transform: 'translate(-50%, -50%)',
              background: 'rgba(10, 80, 88, 0.92)',
              color: '#fff',
              fontSize: 11,
              fontWeight: 700,
              padding: '4px 8px',
              borderRadius: 4,
              whiteSpace: 'nowrap',
            }}
            title={lbl.detail}
          >
            {lbl.label}
          </div>
        ))}
    </div>
  );
};
