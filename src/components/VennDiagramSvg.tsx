import { useId } from 'react';
import type { SetOperation } from '../types/bayanset';

interface VennDiagramSvgProps {
  setCount?: 2 | 3;
  highlightOp: SetOperation | 'subset' | 'basic' | 'none';
  labelA: string;
  labelB: string;
  labelC?: string;
  aOnlyLines: string[];
  interLines: string[];
  bOnlyLines: string[];
  cOnlyLines?: string[];
  acOnlyLines?: string[];
  bcOnlyLines?: string[];
  abcLines?: string[];
  outsideText?: string;
  semestaCount?: number;
  compact?: boolean;
  ariaLabel?: string;
}

export function VennDiagramSvg({
  setCount = 2,
  highlightOp,
  labelA,
  labelB,
  labelC = 'C',
  aOnlyLines,
  interLines,
  bOnlyLines,
  cOnlyLines = [],
  acOnlyLines = [],
  bcOnlyLines = [],
  abcLines = [],
  outsideText,
  semestaCount,
  compact = false,
  ariaLabel,
}: VennDiagramSvgProps) {
  const uid = useId().replace(/:/g, '');
  const isThreeSets = setCount === 3;

  const viewBox = isThreeSets ? '0 0 600 414' : '0 0 600 344';
  const frameHeight = isThreeSets ? 384 : 314;

  const defaultAriaLabel = isThreeSets
    ? 'Diagram Venn tiga himpunan A, B, dan C dalam semesta S'
    : 'Diagram Venn dua himpunan A dan B dalam semesta S';

  const semestaLabel = semestaCount !== undefined ? `S = ${semestaCount}` : 'S';
  const semestaBadgeWidth = Math.max(36, semestaLabel.length * 10 + 18);

  const hasHighlight = highlightOp !== 'none' && highlightOp !== 'basic';

  const renderLines = (
    lines: string[],
    x: number,
    baseY: number,
    isCardinality: boolean,
    maxVisible: number
  ) => {
    const visible = lines.slice(0, maxVisible);
    const total = visible.length + (lines.length > maxVisible ? 1 : 0);
    const step = isCardinality ? 0 : isThreeSets ? 17 : 21;
    const startY = total <= 1 ? baseY : baseY - ((total - 1) * step) / 2;

    return (
      <>
        {visible.map((txt, idx) => (
          <text
            key={`${txt}-${idx}`}
            x={x}
            y={startY + idx * step}
            fontSize={isCardinality ? (isThreeSets ? 19 : 22) : isThreeSets ? 11.5 : 13}
            fontWeight={isCardinality ? 900 : 700}
            fontFamily={isCardinality ? 'Source Code Pro, monospace' : 'Open Sans, sans-serif'}
          >
            {txt}
          </text>
        ))}
        {lines.length > maxVisible && (
          <text
            x={x}
            y={startY + maxVisible * step}
            fontSize={isThreeSets ? 10.5 : 12}
            fontWeight={700}
            fill="var(--venn-text)"
          >
            +{lines.length - maxVisible} lainnya
          </text>
        )}
      </>
    );
  };

  const isCardinalityMode = isThreeSets
    ? aOnlyLines.length === 1 &&
      bOnlyLines.length === 1 &&
      cOnlyLines.length === 1 &&
      interLines.length === 1 &&
      acOnlyLines.length === 1 &&
      bcOnlyLines.length === 1 &&
      abcLines.length === 1 &&
      /^\d+$/.test(aOnlyLines[0]) &&
      /^\d+$/.test(abcLines[0])
    : aOnlyLines.length === 1 &&
      interLines.length === 1 &&
      bOnlyLines.length === 1 &&
      /^\d+$/.test(aOnlyLines[0]) &&
      /^\d+$/.test(interLines[0]) &&
      /^\d+$/.test(bOnlyLines[0]);

  const aCx = isThreeSets ? 236 : 235;
  const aCy = isThreeSets ? 156 : 175;
  const bCx = isThreeSets ? 364 : 365;
  const bCy = isThreeSets ? 156 : 175;
  const cCx = 300;
  const cCy = 260;
  const radius = isThreeSets ? 96 : 108;

  return (
    <svg
      viewBox={viewBox}
      className={`w-full h-auto ${compact ? 'max-h-[260px]' : ''}`}
      role="img"
      aria-label={ariaLabel ?? defaultAriaLabel}
    >
      <defs>
        <pattern
          id={`hatch-${uid}`}
          width="10"
          height="10"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="10" stroke="var(--venn-hatch-stroke)" strokeWidth="2.2" />
        </pattern>

        <clipPath id={`clip-a-${uid}`}>
          <circle cx={aCx} cy={aCy} r={radius} />
        </clipPath>
        <clipPath id={`clip-b-${uid}`}>
          <circle cx={bCx} cy={bCy} r={radius} />
        </clipPath>

        {/* Single unified mask ensuring identical uniform fill + hatch across ALL selected regions */}
        <mask id={`active-mask-${uid}`}>
          <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />

          {!isThreeSets && (
            <>
              {(highlightOp === 'union' || highlightOp === 'subset') && (
                <>
                  <circle cx={aCx} cy={aCy} r={radius} fill="white" />
                  <circle cx={bCx} cy={bCy} r={radius} fill="white" />
                </>
              )}
              {highlightOp === 'inter' && (
                <g clipPath={`url(#clip-a-${uid})`}>
                  <circle cx={bCx} cy={bCy} r={radius} fill="white" />
                </g>
              )}
              {highlightOp === 'diffAB' && (
                <>
                  <circle cx={aCx} cy={aCy} r={radius} fill="white" />
                  <circle cx={bCx} cy={bCy} r={radius} fill="black" />
                </>
              )}
              {highlightOp === 'diffBA' && (
                <>
                  <circle cx={bCx} cy={bCy} r={radius} fill="white" />
                  <circle cx={aCx} cy={aCy} r={radius} fill="black" />
                </>
              )}
              {highlightOp === 'compA' && (
                <>
                  <rect x="10" y="10" width="574" height={frameHeight} rx="8" fill="white" />
                  <circle cx={aCx} cy={aCy} r={radius} fill="black" />
                </>
              )}
              {highlightOp === 'compB' && (
                <>
                  <rect x="10" y="10" width="574" height={frameHeight} rx="8" fill="white" />
                  <circle cx={bCx} cy={bCy} r={radius} fill="black" />
                </>
              )}
            </>
          )}

          {isThreeSets && (
            <>
              {(highlightOp === 'union' || highlightOp === 'subset') && (
                <>
                  <circle cx={aCx} cy={aCy} r={radius} fill="white" />
                  <circle cx={bCx} cy={bCy} r={radius} fill="white" />
                  <circle cx={cCx} cy={cCy} r={radius} fill="white" />
                </>
              )}
              {highlightOp === 'inter' && (
                <g clipPath={`url(#clip-a-${uid})`}>
                  <g clipPath={`url(#clip-b-${uid})`}>
                    <circle cx={cCx} cy={cCy} r={radius} fill="white" />
                  </g>
                </g>
              )}
              {highlightOp === 'diffAB' && (
                <>
                  <circle cx={aCx} cy={aCy} r={radius} fill="white" />
                  <circle cx={bCx} cy={bCy} r={radius} fill="black" />
                  <circle cx={cCx} cy={cCy} r={radius} fill="black" />
                </>
              )}
              {highlightOp === 'diffBA' && (
                <>
                  <circle cx={bCx} cy={bCy} r={radius} fill="white" />
                  <circle cx={aCx} cy={aCy} r={radius} fill="black" />
                  <circle cx={cCx} cy={cCy} r={radius} fill="black" />
                </>
              )}
              {highlightOp === 'diffCA' && (
                <>
                  <circle cx={cCx} cy={cCy} r={radius} fill="white" />
                  <circle cx={aCx} cy={aCy} r={radius} fill="black" />
                  <circle cx={bCx} cy={bCy} r={radius} fill="black" />
                </>
              )}
              {highlightOp === 'compA' && (
                <>
                  <rect x="10" y="10" width="574" height={frameHeight} rx="8" fill="white" />
                  <circle cx={aCx} cy={aCy} r={radius} fill="black" />
                </>
              )}
              {highlightOp === 'compB' && (
                <>
                  <rect x="10" y="10" width="574" height={frameHeight} rx="8" fill="white" />
                  <circle cx={bCx} cy={bCy} r={radius} fill="black" />
                </>
              )}
              {highlightOp === 'compC' && (
                <>
                  <rect x="10" y="10" width="574" height={frameHeight} rx="8" fill="white" />
                  <circle cx={cCx} cy={cCy} r={radius} fill="black" />
                </>
              )}
            </>
          )}
        </mask>
      </defs>

      {/* Hard Neo-Brutalist Offset Shadow */}
      <rect x="18" y="18" width="574" height={frameHeight} rx="8" fill="var(--venn-shadow)" />

      {/* Universal Set S Frame (pure white in light mode, obsidian in dark mode) */}
      <rect
        x="10"
        y="10"
        width="574"
        height={frameHeight}
        rx="8"
        fill="var(--venn-frame-bg)"
        stroke="var(--venn-stroke)"
        strokeWidth="3.5"
      />

      {/* Uniform Shading + Hatch ONLY on selected operation regions */}
      <rect
        x="10"
        y="10"
        width="574"
        height={frameHeight}
        rx="8"
        fill="var(--venn-shade-bg)"
        style={{ fillOpacity: hasHighlight ? 'var(--venn-shade-opacity)' : 0 }}
        mask={`url(#active-mask-${uid})`}
        className="transition-all duration-diagram-highlight ease-diagram-highlight"
      />
      <rect
        x="10"
        y="10"
        width="574"
        height={frameHeight}
        rx="8"
        fill={`url(#hatch-${uid})`}
        opacity={hasHighlight ? 1 : 0}
        mask={`url(#active-mask-${uid})`}
        className="transition-opacity duration-diagram-highlight ease-diagram-highlight"
      />

      {/* Dynamic Semesta Badge (S = count) */}
      <rect
        x="20"
        y="20"
        width={semestaBadgeWidth}
        height="28"
        rx="5"
        fill="#FFEE32"
        stroke="var(--venn-stroke)"
        strokeWidth="2.5"
      />
      <text
        x={20 + semestaBadgeWidth / 2}
        y="39"
        textAnchor="middle"
        fill="#000000"
        fontFamily="Nunito Sans, sans-serif"
        fontSize="14"
        fontWeight="900"
      >
        {semestaLabel}
      </text>

      {/* Permanent Thick Circle Outlines */}
      <circle cx={aCx} cy={aCy} r={radius} fill="none" stroke="var(--venn-stroke)" strokeWidth="3.5" />
      <circle cx={bCx} cy={bCy} r={radius} fill="none" stroke="var(--venn-stroke)" strokeWidth="3.5" />
      {isThreeSets && <circle cx={cCx} cy={cCy} r={radius} fill="none" stroke="var(--venn-stroke)" strokeWidth="3.5" />}

      {/* Set Titles */}
      <text
        x={isThreeSets ? 142 : 175}
        y={isThreeSets ? 52 : 52}
        textAnchor="middle"
        fill="var(--venn-text)"
        fontFamily="Nunito Sans, sans-serif"
        fontSize={isThreeSets ? 14 : 15}
        fontWeight="900"
      >
        {labelA}
      </text>
      <text
        x={isThreeSets ? 458 : 425}
        y={isThreeSets ? 52 : 52}
        textAnchor="middle"
        fill="var(--venn-text)"
        fontFamily="Nunito Sans, sans-serif"
        fontSize={isThreeSets ? 14 : 15}
        fontWeight="900"
      >
        {labelB}
      </text>
      {isThreeSets && (
        <text
          x="194"
          y="366"
          textAnchor="end"
          fill="var(--venn-text)"
          fontFamily="Nunito Sans, sans-serif"
          fontSize="14"
          fontWeight="900"
        >
          {labelC}
        </text>
      )}

      {/* Region Members / Cardinalities */}
      {!isThreeSets ? (
        <>
          <g fill="var(--venn-text)" textAnchor="middle">
            {renderLines(aOnlyLines, 170, 180, isCardinalityMode, 4)}
          </g>
          <g fill="var(--venn-text)" textAnchor="middle" fontWeight="800">
            {renderLines(interLines, 300, 180, isCardinalityMode, 4)}
          </g>
          <g fill="var(--venn-text)" textAnchor="middle">
            {renderLines(bOnlyLines, 430, 180, isCardinalityMode, 4)}
          </g>
        </>
      ) : (
        <>
          {/* A only */}
          <g fill="var(--venn-text)" textAnchor="middle">
            {renderLines(aOnlyLines, 192, 134, isCardinalityMode, 3)}
          </g>
          {/* B only */}
          <g fill="var(--venn-text)" textAnchor="middle">
            {renderLines(bOnlyLines, 408, 134, isCardinalityMode, 3)}
          </g>
          {/* C only */}
          <g fill="var(--venn-text)" textAnchor="middle">
            {renderLines(cOnlyLines, 300, 304, isCardinalityMode, 3)}
          </g>
          {/* A ∩ B only */}
          <g fill="var(--venn-text)" textAnchor="middle" fontWeight="800">
            {renderLines(interLines, 300, 114, isCardinalityMode, 2)}
          </g>
          {/* A ∩ C only */}
          <g fill="var(--venn-text)" textAnchor="middle" fontWeight="800">
            {renderLines(acOnlyLines, 232, 224, isCardinalityMode, 2)}
          </g>
          {/* B ∩ C only */}
          <g fill="var(--venn-text)" textAnchor="middle" fontWeight="800">
            {renderLines(bcOnlyLines, 368, 224, isCardinalityMode, 2)}
          </g>
          {/* A ∩ B ∩ C */}
          <g fill="var(--venn-text)" textAnchor="middle" fontWeight="900">
            {renderLines(abcLines, 300, 190, isCardinalityMode, 2)}
          </g>
        </>
      )}

      {outsideText && (
        <text
          x="566"
          y={isThreeSets ? 378 : 306}
          textAnchor="end"
          fill="var(--venn-text)"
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
