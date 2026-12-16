import type { AnimalId, DrumPadId, XylophoneFaceId } from '../music/instruments';

interface FaceProps {
  face: XylophoneFaceId;
  active?: boolean;
}

export function XylophoneFaceSvg({ face, active = false }: FaceProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-9 w-9 sm:h-11 sm:w-11 drop-shadow-sm"
      aria-hidden="true"
    >
      {face === 'crown-star' && (
        <path
          d="M20 14 L25 5 L32 12 L39 5 L44 14 Z"
          fill="#fde047"
          stroke="#ca8a04"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}
      {face === 'cat' && (
        <>
          <path d="M16 24 L19 10 L29 19 Z" fill="#ffffff" fillOpacity="0.85" />
          <path d="M48 24 L45 10 L35 19 Z" fill="#ffffff" fillOpacity="0.85" />
        </>
      )}
      {face === 'rabbit' && (
        <>
          <ellipse cx="24" cy="14" rx="5" ry="11" fill="#ffffff" fillOpacity="0.88" />
          <ellipse cx="40" cy="14" rx="5" ry="11" fill="#ffffff" fillOpacity="0.88" />
        </>
      )}
      {face === 'bear' && (
        <>
          <circle cx="18" cy="18" r="7" fill="#ffffff" fillOpacity="0.85" />
          <circle cx="46" cy="18" r="7" fill="#ffffff" fillOpacity="0.85" />
        </>
      )}
      {face === 'frog' && (
        <>
          <circle cx="22" cy="20" r="8" fill="#ffffff" fillOpacity="0.92" />
          <circle cx="42" cy="20" r="8" fill="#ffffff" fillOpacity="0.92" />
        </>
      )}
      {face === 'dino' && (
        <path
          d="M22 14 L27 7 L32 13 L37 7 L42 14"
          fill="#fde047"
          stroke="#ca8a04"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}
      <circle cx="32" cy="35" r="19" fill="#ffffff" fillOpacity="0.92" />
      <circle cx="25" cy="32" r="3.2" fill="#1e293b" />
      <circle cx="39" cy="32" r="3.2" fill="#1e293b" />
      <circle cx="26" cy="31" r="1.1" fill="#ffffff" />
      <circle cx="40" cy="31" r="1.1" fill="#ffffff" />
      <circle cx="20" cy="38" r="3" fill="#fda4af" fillOpacity="0.8" />
      <circle cx="44" cy="38" r="3" fill="#fda4af" fillOpacity="0.8" />
      {face === 'duck' ? (
        <ellipse
          cx="32"
          cy="40"
          rx="6"
          ry={active ? 4.5 : 3}
          fill="#f97316"
        />
      ) : active ? (
        <ellipse cx="32" cy="41" rx="5" ry="5.5" fill="#f43f5e" />
      ) : (
        <path
          d="M25 39 Q32 45 39 39"
          fill="none"
          stroke="#1e293b"
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

interface AnimalSvgProps {
  animalId: AnimalId;
  singing?: boolean;
}

export function AnimalChoirSvg({ animalId, singing = false }: AnimalSvgProps) {
  const renderEyesAndCheeks = (eyeY = 36) => (
    <>
      <circle cx="30" cy={eyeY} r="4" fill="#0f172a" />
      <circle cx="50" cy={eyeY} r="4" fill="#0f172a" />
      <circle cx="31.3" cy={eyeY - 1.3} r="1.4" fill="#ffffff" />
      <circle cx="51.3" cy={eyeY - 1.3} r="1.4" fill="#ffffff" />
      <circle cx="23" cy={eyeY + 7} r="4.2" fill="#fda4af" fillOpacity="0.75" />
      <circle cx="57" cy={eyeY + 7} r="4.2" fill="#fda4af" fillOpacity="0.75" />
    </>
  );

  const renderMouth = (cx = 40, cy = 49) =>
    singing ? (
      <ellipse
        cx={cx}
        cy={cy + 2}
        rx="7.5"
        ry="9"
        fill="#e11d48"
        stroke="#881337"
        strokeWidth="2.5"
      />
    ) : (
      <path
        d={`M${cx - 7} ${cy} Q${cx} ${cy + 7} ${cx + 7} ${cy}`}
        fill="none"
        stroke="#334155"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    );

  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16 sm:h-20 sm:w-20" aria-hidden="true">
      {animalId === 'cat' && (
        <>
          <path d="M16 32 L18 11 L34 23 Z" fill="#fda4af" stroke="#e11d48" strokeWidth="3" strokeLinejoin="round" />
          <path d="M64 32 L62 11 L46 23 Z" fill="#fda4af" stroke="#e11d48" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="40" cy="44" r="24" fill="#ffe4e6" stroke="#e11d48" strokeWidth="3" />
          {renderEyesAndCheeks(39)}
          <polygon points="37,45 43,45 40,48" fill="#fb7185" />
          <line x1="12" y1="43" x2="23" y2="45" stroke="#9f1239" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="12" y1="49" x2="23" y2="49" stroke="#9f1239" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="68" y1="43" x2="57" y2="45" stroke="#9f1239" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="68" y1="49" x2="57" y2="49" stroke="#9f1239" strokeWidth="2.2" strokeLinecap="round" />
          {renderMouth(40, 52)}
        </>
      )}

      {animalId === 'dog' && (
        <>
          <ellipse cx="17" cy="40" rx="9" ry="18" transform="rotate(14 17 40)" fill="#ea580c" stroke="#9a3412" strokeWidth="3" />
          <ellipse cx="63" cy="40" rx="9" ry="18" transform="rotate(-14 63 40)" fill="#ea580c" stroke="#9a3412" strokeWidth="3" />
          <circle cx="40" cy="42" r="24" fill="#fed7aa" stroke="#c2410c" strokeWidth="3" />
          <ellipse cx="40" cy="49" rx="12" ry="9" fill="#fff7ed" />
          {renderEyesAndCheeks(36)}
          <ellipse cx="40" cy="45" rx="5" ry="3.6" fill="#1e293b" />
          {renderMouth(40, 51)}
        </>
      )}

      {animalId === 'duck' && (
        <>
          <path d="M36 16 Q40 8 46 15" fill="none" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="44" r="24" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
          {renderEyesAndCheeks(36)}
          <ellipse
            cx="40"
            cy="49"
            rx="11"
            ry={singing ? 8 : 5.5}
            fill="#f97316"
            stroke="#c2410c"
            strokeWidth="2.8"
          />
          {singing && <ellipse cx="40" cy="50" rx="6" ry="4" fill="#9f1239" />}
        </>
      )}

      {animalId === 'frog' && (
        <>
          <circle cx="25" cy="24" r="10" fill="#4ade80" stroke="#15803d" strokeWidth="3" />
          <circle cx="55" cy="24" r="10" fill="#4ade80" stroke="#15803d" strokeWidth="3" />
          <ellipse cx="40" cy="47" rx="26" ry="21" fill="#4ade80" stroke="#15803d" strokeWidth="3" />
          <circle cx="25" cy="24" r="5" fill="#ffffff" />
          <circle cx="55" cy="24" r="5" fill="#ffffff" />
          <circle cx="25.5" cy="24" r="2.8" fill="#0f172a" />
          <circle cx="55.5" cy="24" r="2.8" fill="#0f172a" />
          <circle cx="22" cy="46" r="4.5" fill="#fda4af" fillOpacity="0.8" />
          <circle cx="58" cy="46" r="4.5" fill="#fda4af" fillOpacity="0.8" />
          {renderMouth(40, 50)}
        </>
      )}

      {animalId === 'sheep' && (
        <>
          <circle cx="24" cy="24" r="11" fill="#ffffff" stroke="#0d9488" strokeWidth="2.5" />
          <circle cx="40" cy="19" r="12" fill="#ffffff" stroke="#0d9488" strokeWidth="2.5" />
          <circle cx="56" cy="24" r="11" fill="#ffffff" stroke="#0d9488" strokeWidth="2.5" />
          <circle cx="19" cy="40" r="11" fill="#ffffff" stroke="#0d9488" strokeWidth="2.5" />
          <circle cx="61" cy="40" r="11" fill="#ffffff" stroke="#0d9488" strokeWidth="2.5" />
          <circle cx="40" cy="46" r="21" fill="#fef3c7" stroke="#0d9488" strokeWidth="3" />
          <circle cx="40" cy="26" r="10" fill="#ffffff" />
          {renderEyesAndCheeks(41)}
          {renderMouth(40, 52)}
        </>
      )}

      {animalId === 'cow' && (
        <>
          <path d="M22 22 Q16 12 27 17" fill="#fef08a" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
          <path d="M58 22 Q64 12 53 17" fill="#fef08a" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="14" cy="34" rx="7" ry="4.5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
          <ellipse cx="66" cy="34" rx="7" ry="4.5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
          <circle cx="40" cy="43" r="23" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <path d="M47 22 A12 12 0 0 1 60 35 Q50 38 47 22 Z" fill="#334155" />
          {renderEyesAndCheeks(36)}
          <ellipse cx="40" cy="52" rx="15" ry="10" fill="#fbcfe8" stroke="#ec4899" strokeWidth="2.5" />
          <circle cx="34" cy="50" r="2" fill="#9d174d" />
          <circle cx="46" cy="50" r="2" fill="#9d174d" />
          {singing && <ellipse cx="40" cy="57" rx="5" ry="4.5" fill="#9f1239" />}
        </>
      )}

      {animalId === 'bird' && (
        <>
          <path d="M35 17 Q40 8 44 17 Q49 11 50 19" fill="#6366f1" />
          <circle cx="40" cy="43" r="23" fill="#c7d2fe" stroke="#4338ca" strokeWidth="3" />
          <ellipse cx="16" cy="46" rx="6" ry="10" transform="rotate(20 16 46)" fill="#818cf8" stroke="#4338ca" strokeWidth="2.5" />
          <ellipse cx="64" cy="46" rx="6" ry="10" transform="rotate(-20 64 46)" fill="#818cf8" stroke="#4338ca" strokeWidth="2.5" />
          {renderEyesAndCheeks(37)}
          <polygon
            points={singing ? '34,45 46,45 40,56' : '34,45 46,45 40,52'}
            fill="#f59e0b"
            stroke="#b45309"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </>
      )}

      {animalId === 'dino' && (
        <>
          <path d="M22 22 L27 11 L34 19 L40 9 L46 19 L53 11 L58 22" fill="#facc15" stroke="#ca8a04" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="40" cy="44" r="24" fill="#f5d0fe" stroke="#a21caf" strokeWidth="3" />
          {renderEyesAndCheeks(38)}
          {renderMouth(40, 51)}
        </>
      )}
    </svg>
  );
}

export function DrumPadSvg({ padId }: { padId: DrumPadId }) {
  return (
    <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-16 sm:w-16 drop-shadow-sm" aria-hidden="true">
      {padId === 'kick' && (
        <>
          <circle cx="40" cy="42" r="30" fill="#fff7ed" stroke="#9a3412" strokeWidth="4" />
          <circle cx="40" cy="42" r="22" fill="#fed7aa" stroke="#ea580c" strokeWidth="3" />
          {/* Cute mini dino silhouette */}
          <circle cx="40" cy="42" r="12" fill="#22c55e" stroke="#15803d" strokeWidth="2.5" />
          <circle cx="36" cy="40" r="2" fill="#0f172a" />
          <circle cx="44" cy="40" r="2" fill="#0f172a" />
          <path d="M35 46 Q40 50 45 46" fill="none" stroke="#14532d" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {padId === 'snare' && (
        <>
          <ellipse cx="40" cy="30" rx="28" ry="11" fill="#ffffff" stroke="#0369a1" strokeWidth="3.5" />
          <path d="M12 30 L12 52 A28 11 0 0 0 68 52 L68 30" fill="#38bdf8" stroke="#0369a1" strokeWidth="3.5" />
          <line x1="22" y1="38" x2="22" y2="57" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
          <line x1="40" y1="41" x2="40" y2="62" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
          <line x1="58" y1="38" x2="58" y2="57" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {padId === 'cymbal' && (
        <>
          <ellipse cx="40" cy="44" rx="31" ry="13" fill="#fde047" stroke="#a16207" strokeWidth="3.5" />
          <ellipse cx="40" cy="42" rx="22" ry="8" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
          <ellipse cx="40" cy="40" rx="8" ry="4" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <path d="M20 20 L23 26 M60 20 L57 26 M40 14 L40 22" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}
      {padId === 'woodblock' && (
        <>
          <rect x="14" y="24" width="52" height="34" rx="10" fill="#dcfce7" stroke="#15803d" strokeWidth="3.5" />
          <rect x="22" y="31" width="36" height="7" rx="3.5" fill="#166534" />
          <circle cx="30" cy="47" r="2.5" fill="#14532d" />
          <circle cx="50" cy="47" r="2.5" fill="#14532d" />
          <path d="M36 50 Q40 54 44 50" fill="none" stroke="#14532d" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {padId === 'shaker' && (
        <>
          <g transform="rotate(-24 40 40)">
            <ellipse cx="40" cy="29" rx="16" ry="19" fill="#f3e8ff" stroke="#7e22ce" strokeWidth="3.5" />
            <rect x="35" y="46" width="10" height="22" rx="5" fill="#a855f7" stroke="#6b21a8" strokeWidth="3" />
            <path d="M25 29 Q40 35 55 29" fill="none" stroke="#c084fc" strokeWidth="4" strokeLinecap="round" />
          </g>
          <circle cx="60" cy="24" r="3" fill="#fde047" />
          <circle cx="20" cy="20" r="2.5" fill="#fde047" />
        </>
      )}
    </svg>
  );
}
