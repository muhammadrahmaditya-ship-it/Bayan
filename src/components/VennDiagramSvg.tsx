import { useId } from 'react';
import type { SetOperation } from '../types/bayanset';

interface VennDiagramSvgProps {
  highlightOp: SetOperation | 'subset' | 'basic';
  labelA: string;
  labelB: string;
  aOnlyLines: string[];
  interLines: string[];
  bOnlyLines: string[];
  outsideText?: string;
  compact?: boolean;
  ariaLabel?: string;
}

export function VennDiagramSvg({
  highlightOp,
  labelA,
  labelB,
  aOnlyLines,
  interLines,
  bOnlyLines,
  outsideText,
  compact = false,
  ariaLabel = 'Diagram Venn dua himpunan A dan B dalam semesta S',
}: VennDiagramSvgProps) {
  const uid = useId().replace(/:/g, '');

  const showAOnly =
    highlightOp === 'union' ||
    highlightOp === 'diffAB' ||
    highlightOp === 'compB' ||
    highlightOp === 'basic' ||
    highlightOp === 'subset';
  const showBOnly = highlightOp === 'union' || highlightOp === 'diffBA' || highlightOp === 'compA';
  const showInter = highlightOp === 'union' || highlightOp === 'inter' || highlightOp === 'subset';
  const showCompA = highlightOp === 'compA';
  const showCompB = highlightOp === 'compB';
  const showHatch = highlightOp !== 'basic';

  const renderLines = (lines: string[], x: number, baseY: number, isCardinality: boolean) => {
    const visible = lines.slice(0, 4);
    const total = visible.length + (lines.length > 4 ? 1 : 0);
    const step = isCardinality ? 0 : 21;
    const startY = total <= 1 ? 180 : baseY - ((total - 1) * step) / 2;

    return (
      <>
        {visible.map((txt, idx) => (
          <text
            key={`${txt}-${idx}`}
            x={x}
            y={startY + idx * step}
            fontSize={isCardinality ? 22 : 13}
            fontWeight={isCardinality ? 900 : 700}
            fontFamily={isCardinality ? 'Source Code Pro, monospace' : 'Open Sans, sans-serif'}
          >
            {txt}
          </text>
        ))}
        {lines.length > 4 && (
          <text x={x} y={startY + 4 * step} fontSize={12} fontWeight={700} fill="#000000">
            +{lines.length - 4} lainnya
          </text>
        )}
      </>
    );
  };

  const isCardinalityMode =
    aOnlyLines.length === 1 &&
    interLines.length === 1 &&
    bOnlyLines.length === 1 &&
    /^\d+$/.test(aOnlyLines[0]) &&
    /^\d+$/.test(interLines[0]) &&
    /^\d+$/.test(bOnlyLines[0]);

  return (
    <svg
      viewBox="0 0 600 344"
      className={`w-full h-auto ${compact ? 'max-h-[260px]' : ''}`}
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <pattern
          id={`hatch-${uid}`}
          width="10"
          height="10"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="10" stroke="#000000" strokeWidth="2.2" strokeOpacity="0.28" />
        </pattern>
        <clipPath id={`clip-a-${uid}`}>
          <circle cx="235" cy="175" r="108" />
        </clipPath>
        <mask id={`mask-only-a-${uid}`}>
          <rect x="0" y="0" width="600" height="340" fill="white" />
          <circle cx="365" cy="175" r="108" fill="black" />
        </mask>
        <mask id={`mask-only-b-${uid}`}>
          <rect x="0" y="0" width="600" height="340" fill="white" />
          <circle cx="235" cy="175" r="108" fill="black" />
        </mask>
        <mask id={`mask-comp-a-${uid}`}>
          <rect x="0" y="0" width="600" height="340" fill="white" />
          <circle cx="235" cy="175" r="108" fill="black" />
        </mask>
        <mask id={`mask-comp-b-${uid}`}>
          <rect x="0" y="0" width="600" height="340" fill="white" />
          <circle cx="365" cy="175" r="108" fill="black" />
        </mask>
      </defs>

      {/* Hard Neo-Brutalist Offset Shadow */}
      <rect x="18" y="18" width="574" height="314" rx="8" fill="#000000" />

      {/* Universal Set S Frame */}
      <rect x="10" y="10" width="574" height="314" rx="8" fill="#FFFFFF" stroke="#000000" strokeWidth="3.5" />

      {/* Complement Highlight Overlays */}
      <rect
        x="10"
        y="10"
        width="574"
        height="314"
        rx="8"
        fill="#A3E635"
        fillOpacity="0.55"
        mask={`url(#mask-comp-a-${uid})`}
        opacity={showCompA ? 1 : 0}
        className="transition-opacity duration-diagram-highlight ease-diagram-highlight"
      />
      <rect
        x="10"
        y="10"
        width="574"
        height="314"
        rx="8"
        fill={`url(#hatch-${uid})`}
        mask={`url(#mask-comp-a-${uid})`}
        opacity={showCompA ? 1 : 0}
        className="transition-opacity duration-diagram-highlight ease-diagram-highlight"
      />
      <rect
        x="10"
        y="10"
        width="574"
        height="314"
        rx="8"
        fill="#A3E635"
        fillOpacity="0.55"
        mask={`url(#mask-comp-b-${uid})`}
        opacity={showCompB ? 1 : 0}
        className="transition-opacity duration-diagram-highlight ease-diagram-highlight"
      />
      <rect
        x="10"
        y="10"
        width="574"
        height="314"
        rx="8"
        fill={`url(#hatch-${uid})`}
        mask={`url(#mask-comp-b-${uid})`}
        opacity={showCompB ? 1 : 0}
        className="transition-opacity duration-diagram-highlight ease-diagram-highlight"
      />

      {/* Label S */}
      <rect x="20" y="20" width="28" height="26" rx="4" fill="#FFEE32" stroke="#000000" strokeWidth="2.5" />
      <text x="34" y="38" textAnchor="middle" fill="#000000" fontFamily="Nunito Sans, sans-serif" fontSize="15" fontWeight="900">
        S
      </text>

      {/* Region A Only */}
      <circle
        cx="235"
        cy="175"
        r="108"
        fill="#60A5FA"
        fillOpacity={showAOnly ? 0.62 : 0.14}
        mask={`url(#mask-only-a-${uid})`}
        className="transition-all duration-diagram-highlight ease-diagram-highlight"
      />
      <circle
        cx="235"
        cy="175"
        r="108"
        fill={`url(#hatch-${uid})`}
        mask={`url(#mask-only-a-${uid})`}
        opacity={showHatch && showAOnly ? 1 : 0}
        className="transition-opacity duration-diagram-highlight ease-diagram-highlight"
      />

      {/* Region B Only */}
      <circle
        cx="365"
        cy="175"
        r="108"
        fill="#FFEE32"
        fillOpacity={showBOnly ? 0.72 : 0.18}
        mask={`url(#mask-only-b-${uid})`}
        className="transition-all duration-diagram-highlight ease-diagram-highlight"
      />
      <circle
        cx="365"
        cy="175"
        r="108"
        fill={`url(#hatch-${uid})`}
        mask={`url(#mask-only-b-${uid})`}
        opacity={showHatch && showBOnly ? 1 : 0}
        className="transition-opacity duration-diagram-highlight ease-diagram-highlight"
      />

      {/* Region Intersection (A ∩ B) */}
      <g clipPath={`url(#clip-a-${uid})`}>
        <circle
          cx="365"
          cy="175"
          r="108"
          fill="#F472B6"
          fillOpacity={showInter ? 0.78 : 0.18}
          className="transition-all duration-diagram-highlight ease-diagram-highlight"
        />
        <circle
          cx="365"
          cy="175"
          r="108"
          fill={`url(#hatch-${uid})`}
          opacity={showHatch && showInter ? 1 : 0}
          className="transition-opacity duration-diagram-highlight ease-diagram-highlight"
        />
      </g>

      {/* Permanent Thick Black Circle Outlines */}
      <circle cx="235" cy="175" r="108" fill="none" stroke="#000000" strokeWidth="3.5" />
      <circle cx="365" cy="175" r="108" fill="none" stroke="#000000" strokeWidth="3.5" />

      {/* Set Titles */}
      <text
        x="175"
        y="52"
        textAnchor="middle"
        fill="#000000"
        fontFamily="Nunito Sans, sans-serif"
        fontSize="15"
        fontWeight="900"
      >
        {labelA}
      </text>
      <text
        x="425"
        y="52"
        textAnchor="middle"
        fill="#000000"
        fontFamily="Nunito Sans, sans-serif"
        fontSize="15"
        fontWeight="900"
      >
        {labelB}
      </text>

      {/* Members or Cardinalities */}
      <g fill="#000000" textAnchor="middle">
        {renderLines(aOnlyLines, 170, 175, isCardinalityMode)}
      </g>
      <g fill="#000000" textAnchor="middle" fontWeight="800">
        {renderLines(interLines, 300, 175, isCardinalityMode)}
      </g>
      <g fill="#000000" textAnchor="middle">
        {renderLines(bOnlyLines, 430, 175, isCardinalityMode)}
      </g>

      {outsideText && (
        <text
          x="566"
          y="306"
          textAnchor="end"
          fill="#000000"
          fontFamily="Open Sans, sans-serif"
          fontSize="12"
          fontWeight="700"
        >
          {outsideText}
        </text>
      )}
    </svg>
  );
}
