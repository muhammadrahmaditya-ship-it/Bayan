import { useId } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { SetOperation } from '../types/bayanset';
import { NB_DIAGRAM_TRANSITION, NB_EASE } from '../utils/motionPresets';
import {
  computeVennLayout,
  type CircleGeometry,
  type RegionTextSlot,
} from '../utils/vennTopology';

export type VennRegionHit = 'onlyA' | 'onlyB' | 'onlyC' | 'inter' | 'outside';

interface VennDiagramSvgProps {
  setCount?: 2 | 3;
  mode?: 'anggota' | 'kardinalitas';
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
  onRegionClick?: (region: VennRegionHit) => void;
  onRegionHover?: (region: VennRegionHit | null) => void;
}

const GEOM_TRANSITION = NB_DIAGRAM_TRANSITION;

function MaskCircle({
  circle,
  fill,
}: {
  circle: CircleGeometry | null;
  fill: 'white' | 'black';
}) {
  if (!circle) return null;
  return (
    <motion.circle
      initial={false}
      animate={{ cx: circle.cx, cy: circle.cy, r: circle.r }}
      transition={GEOM_TRANSITION}
      fill={fill}
    />
  );
}

export function VennDiagramSvg({
  setCount = 2,
  mode = 'anggota',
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
  onRegionClick,
  onRegionHover,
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

  const layout = computeVennLayout({
    setCount,
    mode,
    highlightOp,
    labelA,
    labelB,
    labelC,
    aOnlyLines,
    interLines,
    bOnlyLines,
    cOnlyLines,
    acOnlyLines,
    bcOnlyLines,
    abcLines,
  });

  const { circleA, circleB, circleC } = layout;

  type TwoSetRegion = 'onlyA' | 'bothAB' | 'onlyB' | 'outside';
  type ThreeSetRegion =
    | 'onlyA'
    | 'onlyB'
    | 'onlyC'
    | 'abOnly'
    | 'acOnly'
    | 'bcOnly'
    | 'abc'
    | 'outside';

  const active2Regions = new Set<TwoSetRegion>();
  if (!isThreeSets) {
    if (highlightOp === 'union' || highlightOp === 'subset') {
      active2Regions.add('onlyA');
      active2Regions.add('bothAB');
      active2Regions.add('onlyB');
    } else if (highlightOp === 'inter') {
      active2Regions.add('bothAB');
    } else if (highlightOp === 'diffAB') {
      active2Regions.add('onlyA');
    } else if (highlightOp === 'diffBA') {
      active2Regions.add('onlyB');
    } else if (highlightOp === 'compA') {
      active2Regions.add('onlyB');
      active2Regions.add('outside');
    } else if (highlightOp === 'compB') {
      active2Regions.add('onlyA');
      active2Regions.add('outside');
    }
  }

  const active3Regions = new Set<ThreeSetRegion>();
  if (isThreeSets) {
    if (highlightOp === 'union' || highlightOp === 'subset') {
      active3Regions.add('onlyA');
      active3Regions.add('abOnly');
      active3Regions.add('onlyB');
      active3Regions.add('acOnly');
      active3Regions.add('abc');
      active3Regions.add('bcOnly');
      active3Regions.add('onlyC');
    } else if (highlightOp === 'inter') {
      active3Regions.add('abc');
    } else if (highlightOp === 'diffAB') {
      active3Regions.add('onlyA');
    } else if (highlightOp === 'diffBA') {
      active3Regions.add('onlyB');
    } else if (highlightOp === 'diffCA') {
      active3Regions.add('onlyC');
    } else if (highlightOp === 'compA') {
      active3Regions.add('onlyB');
      active3Regions.add('bcOnly');
      active3Regions.add('onlyC');
      active3Regions.add('outside');
    } else if (highlightOp === 'compB') {
      active3Regions.add('onlyA');
      active3Regions.add('acOnly');
      active3Regions.add('onlyC');
      active3Regions.add('outside');
    } else if (highlightOp === 'compC') {
      active3Regions.add('onlyA');
      active3Regions.add('abOnly');
      active3Regions.add('onlyB');
      active3Regions.add('outside');
    }
  }

  const twoSetList: { key: TwoSetRegion; maskId: string }[] = [
    { key: 'onlyA', maskId: `mask-2-onlyA-${uid}` },
    { key: 'bothAB', maskId: `mask-2-bothAB-${uid}` },
    { key: 'onlyB', maskId: `mask-2-onlyB-${uid}` },
    { key: 'outside', maskId: `mask-2-outside-${uid}` },
  ];

  const threeSetList: { key: ThreeSetRegion; maskId: string }[] = [
    { key: 'onlyA', maskId: `mask-3-onlyA-${uid}` },
    { key: 'abOnly', maskId: `mask-3-abOnly-${uid}` },
    { key: 'onlyB', maskId: `mask-3-onlyB-${uid}` },
    { key: 'acOnly', maskId: `mask-3-acOnly-${uid}` },
    { key: 'abc', maskId: `mask-3-abc-${uid}` },
    { key: 'bcOnly', maskId: `mask-3-bcOnly-${uid}` },
    { key: 'onlyC', maskId: `mask-3-onlyC-${uid}` },
    { key: 'outside', maskId: `mask-3-outside-${uid}` },
  ];

  const showIdleOverlapTint = highlightOp === 'none' && layout.hasOverlap;

  const renderSlot = (slot: RegionTextSlot) => {
    const isNumeric = slot.lines.length === 1 && /^\d+$/.test(slot.lines[0].trim());
    const isCard = isNumeric && layout.isCardinalityDisplay;
    const visible = slot.lines.slice(0, slot.maxVisible);
    const total = visible.length + (slot.lines.length > slot.maxVisible ? 1 : 0);

    const step = isCard ? 0 : slot.small ? 15 : isThreeSets ? 17 : 20;
    const startY = total <= 1 ? slot.y : slot.y - ((total - 1) * step) / 2;
    const fontSize = isCard
      ? slot.small
        ? 16
        : isThreeSets
        ? 19
        : 22
      : slot.small
      ? 11
      : isThreeSets
      ? 11.5
      : 13;

    return (
      <motion.g
        key={slot.key}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16, ease: NB_EASE }}
        fill="var(--venn-text)"
        textAnchor="middle"
        fontWeight={slot.bold ? 800 : 700}
        className="pointer-events-none select-none"
      >
        {visible.map((txt, idx) => (
          <motion.text
            key={`${slot.key}-${txt}-${idx}`}
            initial={false}
            animate={{ x: slot.x, y: startY + idx * step }}
            transition={GEOM_TRANSITION}
            fontSize={fontSize}
            fontWeight={isCard ? 900 : slot.bold ? 800 : 700}
            fontFamily={isCard ? 'Source Code Pro, monospace' : 'Open Sans, sans-serif'}
          >
            {txt}
          </motion.text>
        ))}
        {slot.lines.length > slot.maxVisible && (
          <motion.text
            initial={false}
            animate={{ x: slot.x, y: startY + slot.maxVisible * step }}
            transition={GEOM_TRANSITION}
            fontSize={slot.small ? 10 : isThreeSets ? 10.5 : 12}
            fontWeight={700}
            fill="var(--venn-text)"
          >
            +{slot.lines.length - slot.maxVisible} lainnya
          </motion.text>
        )}
      </motion.g>
    );
  };

  const emptyBadgeWidth = layout.emptyBadge
    ? Math.max(82, layout.emptyBadge.text.length * 7.2 + 22)
    : 0;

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
          {circleA ? (
            <motion.circle
              initial={false}
              animate={{ cx: circleA.cx, cy: circleA.cy, r: circleA.r }}
              transition={GEOM_TRANSITION}
            />
          ) : (
            <circle cx={0} cy={0} r={0} />
          )}
        </clipPath>
        <clipPath id={`clip-b-${uid}`}>
          {circleB ? (
            <motion.circle
              initial={false}
              animate={{ cx: circleB.cx, cy: circleB.cy, r: circleB.r }}
              transition={GEOM_TRANSITION}
            />
          ) : (
            <circle cx={0} cy={0} r={0} />
          )}
        </clipPath>

        {/* Disjoint atomic region masks dynamically bound to active circle coordinates */}
        {!isThreeSets ? (
          <>
            <mask id={`mask-2-onlyA-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              <MaskCircle circle={circleA} fill="white" />
              <MaskCircle circle={circleB} fill="black" />
            </mask>
            <mask id={`mask-2-onlyB-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              <MaskCircle circle={circleB} fill="white" />
              <MaskCircle circle={circleA} fill="black" />
            </mask>
            <mask id={`mask-2-bothAB-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              {circleA && circleB && (
                <g clipPath={`url(#clip-a-${uid})`}>
                  <MaskCircle circle={circleB} fill="white" />
                </g>
              )}
            </mask>
            <mask id={`mask-2-outside-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              <rect x="10" y="10" width="574" height={frameHeight} rx="8" fill="white" />
              <MaskCircle circle={circleA} fill="black" />
              <MaskCircle circle={circleB} fill="black" />
            </mask>
          </>
        ) : (
          <>
            <mask id={`mask-3-onlyA-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              <MaskCircle circle={circleA} fill="white" />
              <MaskCircle circle={circleB} fill="black" />
              <MaskCircle circle={circleC} fill="black" />
            </mask>
            <mask id={`mask-3-onlyB-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              <MaskCircle circle={circleB} fill="white" />
              <MaskCircle circle={circleA} fill="black" />
              <MaskCircle circle={circleC} fill="black" />
            </mask>
            <mask id={`mask-3-onlyC-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              <MaskCircle circle={circleC} fill="white" />
              <MaskCircle circle={circleA} fill="black" />
              <MaskCircle circle={circleB} fill="black" />
            </mask>
            <mask id={`mask-3-abOnly-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              {circleA && circleB && (
                <g clipPath={`url(#clip-a-${uid})`}>
                  <MaskCircle circle={circleB} fill="white" />
                </g>
              )}
              <MaskCircle circle={circleC} fill="black" />
            </mask>
            <mask id={`mask-3-acOnly-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              {circleA && circleC && (
                <g clipPath={`url(#clip-a-${uid})`}>
                  <MaskCircle circle={circleC} fill="white" />
                </g>
              )}
              <MaskCircle circle={circleB} fill="black" />
            </mask>
            <mask id={`mask-3-bcOnly-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              {circleB && circleC && (
                <g clipPath={`url(#clip-b-${uid})`}>
                  <MaskCircle circle={circleC} fill="white" />
                </g>
              )}
              <MaskCircle circle={circleA} fill="black" />
            </mask>
            <mask id={`mask-3-abc-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              {circleA && circleB && circleC && (
                <g clipPath={`url(#clip-a-${uid})`}>
                  <g clipPath={`url(#clip-b-${uid})`}>
                    <MaskCircle circle={circleC} fill="white" />
                  </g>
                </g>
              )}
            </mask>
            <mask id={`mask-3-outside-${uid}`}>
              <rect x="0" y="0" width="600" height={frameHeight + 30} fill="black" />
              <rect x="10" y="10" width="574" height={frameHeight} rx="8" fill="white" />
              <MaskCircle circle={circleA} fill="black" />
              <MaskCircle circle={circleB} fill="black" />
              <MaskCircle circle={circleC} fill="black" />
            </mask>
          </>
        )}
      </defs>

      {/* Hard Neo-Brutalist Offset Shadow */}
      <rect x="18" y="18" width="574" height={frameHeight} rx="8" fill="var(--venn-shadow)" />

      {/* Universal Set S Frame */}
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

      {/* Distinct Intersection Highlight when overlapping & no operation is selected */}
      {!isThreeSets ? (
        <motion.g
          mask={`url(#mask-2-bothAB-${uid})`}
          initial={false}
          animate={{ opacity: showIdleOverlapTint ? 1 : 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
        >
          <rect
            x="10"
            y="10"
            width="574"
            height={frameHeight}
            rx="8"
            fill="var(--venn-inter-tint)"
          />
        </motion.g>
      ) : (
        <>
          {(['abOnly', 'acOnly', 'bcOnly'] as const).map((regionKey) => (
            <motion.g
              key={`idle-${regionKey}`}
              mask={`url(#mask-3-${regionKey}-${uid})`}
              initial={false}
              animate={{ opacity: showIdleOverlapTint ? 1 : 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
            >
              <rect
                x="10"
                y="10"
                width="574"
                height={frameHeight}
                rx="8"
                fill="var(--venn-inter-tint)"
              />
            </motion.g>
          ))}
          <motion.g
            mask={`url(#mask-3-abc-${uid})`}
            initial={false}
            animate={{ opacity: showIdleOverlapTint ? 1 : 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            <rect
              x="10"
              y="10"
              width="574"
              height={frameHeight}
              rx="8"
              fill="var(--venn-inter-triple-tint)"
            />
          </motion.g>
        </>
      )}

      {/* Animated Disjoint Operation Sections */}
      {!isThreeSets
        ? twoSetList.map(({ key, maskId }, idx) => {
            const isActive = active2Regions.has(key);
            return (
              <motion.g
                key={`2-${key}`}
                mask={`url(#${maskId})`}
                initial={false}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{
                  duration: 0.28,
                  delay: isActive ? idx * 0.03 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <rect
                  x="10"
                  y="10"
                  width="574"
                  height={frameHeight}
                  rx="8"
                  fill="var(--venn-shade-bg)"
                  style={{ fillOpacity: 'var(--venn-shade-opacity)' }}
                />
                <rect x="10" y="10" width="574" height={frameHeight} rx="8" fill={`url(#hatch-${uid})`} />
              </motion.g>
            );
          })
        : threeSetList.map(({ key, maskId }, idx) => {
            const isActive = active3Regions.has(key);
            return (
              <motion.g
                key={`3-${key}`}
                mask={`url(#${maskId})`}
                initial={false}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{
                  duration: 0.28,
                  delay: isActive ? idx * 0.022 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <rect
                  x="10"
                  y="10"
                  width="574"
                  height={frameHeight}
                  rx="8"
                  fill="var(--venn-shade-bg)"
                  style={{ fillOpacity: 'var(--venn-shade-opacity)' }}
                />
                <rect x="10" y="10" width="574" height={frameHeight} rx="8" fill={`url(#hatch-${uid})`} />
              </motion.g>
            );
          })}

      {/* Interactive Region Click & Hover Targets (enabled in Simulator) */}
      {onRegionClick &&
        (!isThreeSets ? (
          <g>
            {[
              { maskId: `mask-2-outside-${uid}`, hit: 'outside' as const, label: 'Wilayah luar himpunan' },
              { maskId: `mask-2-onlyA-${uid}`, hit: 'onlyA' as const, label: 'Wilayah A saja' },
              { maskId: `mask-2-onlyB-${uid}`, hit: 'onlyB' as const, label: 'Wilayah B saja' },
              { maskId: `mask-2-bothAB-${uid}`, hit: 'inter' as const, label: 'Wilayah irisan A dan B' },
            ].map((item) => (
              <g
                key={`hit-2-${item.hit}`}
                mask={`url(#${item.maskId})`}
                role="button"
                tabIndex={0}
                aria-label={item.label}
                onClick={() => onRegionClick(item.hit)}
                onMouseEnter={() => onRegionHover?.(item.hit)}
                onMouseLeave={() => onRegionHover?.(null)}
                onFocus={() => onRegionHover?.(item.hit)}
                onBlur={() => onRegionHover?.(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onRegionClick(item.hit);
                  }
                }}
                className="cursor-pointer opacity-0 hover:opacity-100 focus:opacity-100 focus:outline-none transition-opacity duration-150"
              >
                {!onRegionHover && <title>{item.label}</title>}
                <rect
                  x="10"
                  y="10"
                  width="574"
                  height={frameHeight}
                  rx="8"
                  fill="rgba(59, 130, 246, 0.16)"
                />
              </g>
            ))}
          </g>
        ) : (
          <g>
            {[
              { key: 'outside', maskId: `mask-3-outside-${uid}`, hit: 'outside' as const, label: 'Wilayah luar himpunan' },
              { key: 'onlyA', maskId: `mask-3-onlyA-${uid}`, hit: 'onlyA' as const, label: 'Wilayah A saja' },
              { key: 'onlyB', maskId: `mask-3-onlyB-${uid}`, hit: 'onlyB' as const, label: 'Wilayah B saja' },
              { key: 'onlyC', maskId: `mask-3-onlyC-${uid}`, hit: 'onlyC' as const, label: 'Wilayah C saja' },
              { key: 'abOnly', maskId: `mask-3-abOnly-${uid}`, hit: 'inter' as const, label: 'Wilayah irisan' },
              { key: 'acOnly', maskId: `mask-3-acOnly-${uid}`, hit: 'inter' as const, label: 'Wilayah irisan' },
              { key: 'bcOnly', maskId: `mask-3-bcOnly-${uid}`, hit: 'inter' as const, label: 'Wilayah irisan' },
              { key: 'abc', maskId: `mask-3-abc-${uid}`, hit: 'inter' as const, label: 'Wilayah irisan A, B, dan C' },
            ].map((item) => (
              <g
                key={`hit-3-${item.key}`}
                mask={`url(#${item.maskId})`}
                role="button"
                tabIndex={0}
                aria-label={item.label}
                onClick={() => onRegionClick(item.hit)}
                onMouseEnter={() => onRegionHover?.(item.hit)}
                onMouseLeave={() => onRegionHover?.(null)}
                onFocus={() => onRegionHover?.(item.hit)}
                onBlur={() => onRegionHover?.(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onRegionClick(item.hit);
                  }
                }}
                className="cursor-pointer opacity-0 hover:opacity-100 focus:opacity-100 focus:outline-none transition-opacity duration-150"
              >
                {!onRegionHover && <title>{item.label}</title>}
                <rect
                  x="10"
                  y="10"
                  width="574"
                  height={frameHeight}
                  rx="8"
                  fill="rgba(59, 130, 246, 0.16)"
                />
              </g>
            ))}
          </g>
        ))}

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

      {/* Empty Set Status Badge when one or more sets are ∅ */}
      <AnimatePresence>
        {layout.emptyBadge && !layout.allEmptyLabel && (
          <motion.g
            key="empty-badge"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: NB_EASE }}
          >
            <rect
              x={574 - emptyBadgeWidth}
              y="20"
              width={emptyBadgeWidth}
              height="28"
              rx="5"
              fill="#BAE6FD"
              stroke="var(--venn-stroke)"
              strokeWidth="2.5"
            />
            <text
              x={574 - emptyBadgeWidth / 2}
              y="38.5"
              textAnchor="middle"
              fill="#000000"
              fontFamily="Source Code Pro, monospace"
              fontSize="12"
              fontWeight="700"
            >
              {layout.emptyBadge.text}
            </text>
          </motion.g>
        )}
      </AnimatePresence>

      {/* All Sets Empty State */}
      <AnimatePresence>
        {layout.allEmptyLabel && (
          <motion.g
            key="all-empty-state"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18, ease: NB_EASE }}
          >
            <rect
              x="140"
              y={isThreeSets ? 150 : 128}
              width="320"
              height="86"
              rx="8"
              fill="var(--venn-frame-bg)"
              stroke="var(--venn-stroke)"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
            <text
              x="300"
              y={isThreeSets ? 186 : 164}
              textAnchor="middle"
              fill="var(--venn-text)"
              fontFamily="Source Code Pro, monospace"
              fontSize="16"
              fontWeight="900"
            >
              {layout.allEmptyLabel}
            </text>
            <text
              x="300"
              y={isThreeSets ? 210 : 188}
              textAnchor="middle"
              fill="var(--venn-text)"
              fontFamily="Open Sans, sans-serif"
              fontSize="12"
              fontWeight="600"
            >
              Semua himpunan sedang kosong (belum ada anggota).
            </text>
          </motion.g>
        )}
      </AnimatePresence>

      {/* Permanent Animated Circle Outlines */}
      {layout.visualCircles.map((circle) => (
        <motion.circle
          key={circle.key}
          fill="none"
          stroke="var(--venn-stroke)"
          className="pointer-events-none"
          initial={false}
          animate={{
            cx: circle.cx,
            cy: circle.cy,
            r: circle.r,
            strokeWidth: circle.emphasize ? 4.5 : 3.5,
          }}
          transition={GEOM_TRANSITION}
        />
      ))}

      {/* Dynamic Circle Labels */}
      {layout.visualCircles.map((circle) => (
        <motion.text
          key={`label-${circle.key}`}
          initial={false}
          animate={{ x: circle.labelX, y: circle.labelY }}
          transition={GEOM_TRANSITION}
          textAnchor={circle.labelAnchor}
          fill="var(--venn-text)"
          fontFamily="Nunito Sans, sans-serif"
          fontSize={circle.r < 75 ? 12.5 : isThreeSets ? 14 : 15}
          fontWeight="900"
          className="pointer-events-none select-none"
        >
          {circle.label}
        </motion.text>
      ))}

      {/* Region Members / Cardinalities */}
      <AnimatePresence initial={false}>
        {layout.textSlots.map(renderSlot)}
      </AnimatePresence>

      {outsideText && (
        <text
          x="566"
          y={isThreeSets ? 378 : 306}
          textAnchor="end"
          fill="var(--venn-text)"
          fontFamily="Open Sans, sans-serif"
          fontSize="12"
          fontWeight="700"
          className="pointer-events-none select-none"
        >
          {outsideText}
        </text>
      )}
    </svg>
  );
}
