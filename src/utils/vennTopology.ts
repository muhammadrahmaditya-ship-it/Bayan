import type { SetOperation } from '../types/bayanset';

export type SetId = 'A' | 'B' | 'C';

export interface CircleGeometry {
  cx: number;
  cy: number;
  r: number;
}

export interface VisualCircle extends CircleGeometry {
  key: string;
  members: SetId[];
  label: string;
  labelX: number;
  labelY: number;
  labelAnchor: 'start' | 'middle' | 'end';
  emphasize: boolean;
}

export interface RegionTextSlot {
  key: string;
  lines: string[];
  x: number;
  y: number;
  maxVisible: number;
  bold: boolean;
  small?: boolean;
}

export interface EmptyStateBadge {
  text: string;
}

export interface VennLayoutResult {
  circleA: CircleGeometry | null;
  circleB: CircleGeometry | null;
  circleC: CircleGeometry | null;
  visualCircles: VisualCircle[];
  textSlots: RegionTextSlot[];
  emptyBadge: EmptyStateBadge | null;
  allEmptyLabel: string | null;
  hasOverlap: boolean;
  isCardinalityDisplay: boolean;
}

export function isRegionEmpty(lines: string[], mode: 'anggota' | 'kardinalitas'): boolean {
  if (lines.length === 0) return true;
  if (mode === 'kardinalitas') {
    return lines.length === 1 && lines[0].trim() === '0';
  }
  return false;
}

function getNumericLines(lines: string[]): boolean {
  return lines.length === 1 && /^\d+$/.test(lines[0].trim());
}

function shortSetTitle(fullLabel: string, fallbackId: SetId): string {
  const trimmed = fullLabel.trim();
  return trimmed || fallbackId;
}

function formatGroupLabel(members: SetId[], labels: Record<SetId, string>): string {
  if (members.length === 1) {
    return shortSetTitle(labels[members[0]], members[0]);
  }
  return members.join(' = ');
}

interface TwoGroupSpec {
  id: string;
  members: SetId[];
  label: string;
  emphasize: boolean;
}

function buildTwoGroupGeometry(
  g0: TwoGroupSpec,
  g1: TwoGroupSpec,
  hasOnly0: boolean,
  hasBoth: boolean,
  hasOnly1: boolean,
  linesOnly0: string[],
  linesBoth: string[],
  linesOnly1: string[],
  frameCenterY: number,
  maxLinesStandard: number
): {
  geom0: CircleGeometry;
  geom1: CircleGeometry;
  visualCircles: VisualCircle[];
  textSlots: RegionTextSlot[];
  hasOverlap: boolean;
} {
  // 1. Disjoint
  if (!hasBoth) {
    const geom0: CircleGeometry = { cx: 172, cy: frameCenterY, r: 94 };
    const geom1: CircleGeometry = { cx: 428, cy: frameCenterY, r: 94 };
    const textSlots: RegionTextSlot[] = [];
    if (hasOnly0) {
      textSlots.push({
        key: `${g0.id}-only`,
        lines: linesOnly0,
        x: 172,
        y: frameCenterY,
        maxVisible: maxLinesStandard,
        bold: false,
      });
    }
    if (hasOnly1) {
      textSlots.push({
        key: `${g1.id}-only`,
        lines: linesOnly1,
        x: 428,
        y: frameCenterY,
        maxVisible: maxLinesStandard,
        bold: false,
      });
    }
    return {
      geom0,
      geom1,
      visualCircles: [
        {
          key: g0.id,
          members: g0.members,
          label: g0.label,
          ...geom0,
          labelX: 172,
          labelY: frameCenterY - 110,
          labelAnchor: 'middle',
          emphasize: g0.emphasize,
        },
        {
          key: g1.id,
          members: g1.members,
          label: g1.label,
          ...geom1,
          labelX: 428,
          labelY: frameCenterY - 110,
          labelAnchor: 'middle',
          emphasize: g1.emphasize,
        },
      ],
      textSlots,
      hasOverlap: false,
    };
  }

  // 2. Proper subset: g0 ⊂ g1
  if (!hasOnly0 && hasOnly1) {
    const geom1: CircleGeometry = { cx: 300, cy: frameCenterY + 4, r: 116 };
    const geom0: CircleGeometry = { cx: 248, cy: frameCenterY + 12, r: 58 };
    return {
      geom0,
      geom1,
      visualCircles: [
        {
          key: g1.id,
          members: g1.members,
          label: g1.label,
          ...geom1,
          labelX: 300,
          labelY: frameCenterY - 128,
          labelAnchor: 'middle',
          emphasize: g1.emphasize,
        },
        {
          key: g0.id,
          members: g0.members,
          label: g0.label,
          ...geom0,
          labelX: 248,
          labelY: frameCenterY - 56,
          labelAnchor: 'middle',
          emphasize: g0.emphasize,
        },
      ],
      textSlots: [
        {
          key: `${g0.id}-in-${g1.id}`,
          lines: linesBoth,
          x: 248,
          y: frameCenterY + 14,
          maxVisible: 4,
          bold: true,
          small: true,
        },
        {
          key: `${g1.id}-outer`,
          lines: linesOnly1,
          x: 362,
          y: frameCenterY + 10,
          maxVisible: 4,
          bold: false,
        },
      ],
      hasOverlap: false,
    };
  }

  // 3. Proper subset: g1 ⊂ g0
  if (hasOnly0 && !hasOnly1) {
    const geom0: CircleGeometry = { cx: 300, cy: frameCenterY + 4, r: 116 };
    const geom1: CircleGeometry = { cx: 352, cy: frameCenterY + 12, r: 58 };
    return {
      geom0,
      geom1,
      visualCircles: [
        {
          key: g0.id,
          members: g0.members,
          label: g0.label,
          ...geom0,
          labelX: 300,
          labelY: frameCenterY - 128,
          labelAnchor: 'middle',
          emphasize: g0.emphasize,
        },
        {
          key: g1.id,
          members: g1.members,
          label: g1.label,
          ...geom1,
          labelX: 352,
          labelY: frameCenterY - 56,
          labelAnchor: 'middle',
          emphasize: g1.emphasize,
        },
      ],
      textSlots: [
        {
          key: `${g0.id}-outer`,
          lines: linesOnly0,
          x: 238,
          y: frameCenterY + 10,
          maxVisible: 4,
          bold: false,
        },
        {
          key: `${g1.id}-in-${g0.id}`,
          lines: linesBoth,
          x: 352,
          y: frameCenterY + 14,
          maxVisible: 4,
          bold: true,
          small: true,
        },
      ],
      hasOverlap: false,
    };
  }

  // 4. Overlapping / intersecting
  const geom0: CircleGeometry = { cx: 235, cy: frameCenterY, r: 108 };
  const geom1: CircleGeometry = { cx: 365, cy: frameCenterY, r: 108 };
  return {
    geom0,
    geom1,
    visualCircles: [
      {
        key: g0.id,
        members: g0.members,
        label: g0.label,
        ...geom0,
        labelX: 175,
        labelY: frameCenterY - 124,
        labelAnchor: 'middle',
        emphasize: g0.emphasize,
      },
      {
        key: g1.id,
        members: g1.members,
        label: g1.label,
        ...geom1,
        labelX: 425,
        labelY: frameCenterY - 124,
        labelAnchor: 'middle',
        emphasize: g1.emphasize,
      },
    ],
    textSlots: [
      {
        key: `${g0.id}-only`,
        lines: linesOnly0,
        x: 170,
        y: frameCenterY,
        maxVisible: maxLinesStandard,
        bold: false,
      },
      {
        key: `${g0.id}-inter-${g1.id}`,
        lines: linesBoth,
        x: 300,
        y: frameCenterY,
        maxVisible: maxLinesStandard,
        bold: true,
      },
      {
        key: `${g1.id}-only`,
        lines: linesOnly1,
        x: 430,
        y: frameCenterY,
        maxVisible: maxLinesStandard,
        bold: false,
      },
    ],
    hasOverlap: true,
  };
}

export interface VennLayoutParams {
  setCount: 2 | 3;
  mode: 'anggota' | 'kardinalitas';
  highlightOp: SetOperation | 'subset' | 'basic' | 'none';
  labelA: string;
  labelB: string;
  labelC: string;
  aOnlyLines: string[];
  interLines: string[];
  bOnlyLines: string[];
  cOnlyLines: string[];
  acOnlyLines: string[];
  bcOnlyLines: string[];
  abcLines: string[];
}

export function computeVennLayout(params: VennLayoutParams): VennLayoutResult {
  const {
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
  } = params;

  const emphasizeA =
    highlightOp === 'union' ||
    highlightOp === 'subset' ||
    highlightOp === 'inter' ||
    highlightOp === 'diffAB' ||
    highlightOp === 'compA';
  const emphasizeB =
    highlightOp === 'union' ||
    highlightOp === 'subset' ||
    highlightOp === 'inter' ||
    highlightOp === 'diffBA' ||
    highlightOp === 'compB';
  const emphasizeC =
    setCount === 3 &&
    (highlightOp === 'union' ||
      highlightOp === 'subset' ||
      highlightOp === 'inter' ||
      highlightOp === 'diffCA' ||
      highlightOp === 'compC');

  const emphasizeMap: Record<SetId, boolean> = {
    A: emphasizeA,
    B: emphasizeB,
    C: emphasizeC,
  };
  const labels: Record<SetId, string> = { A: labelA, B: labelB, C: labelC };

  // -------------------- 2-SET MODE --------------------
  if (setCount === 2) {
    const hasAOnly = !isRegionEmpty(aOnlyLines, mode);
    const hasAB = !isRegionEmpty(interLines, mode);
    const hasBOnly = !isRegionEmpty(bOnlyLines, mode);
    const hasA = hasAOnly || hasAB;
    const hasB = hasBOnly || hasAB;

    const nonEmptyCount = [aOnlyLines, interLines, bOnlyLines].filter(
      (l) => !isRegionEmpty(l, mode)
    );
    const isCardinalityDisplay =
      mode === 'kardinalitas' ||
      (nonEmptyCount.length > 0 && nonEmptyCount.every((l) => getNumericLines(l)));

    // 1. Both empty
    if (!hasA && !hasB) {
      return {
        circleA: null,
        circleB: null,
        circleC: null,
        visualCircles: [],
        textSlots: [],
        emptyBadge: { text: 'A = ∅  ·  B = ∅' },
        allEmptyLabel: 'A = ∅ dan B = ∅',
        hasOverlap: false,
        isCardinalityDisplay,
      };
    }

    // 2. Single non-empty set A
    if (hasA && !hasB) {
      const geom: CircleGeometry = { cx: 280, cy: 178, r: 104 };
      return {
        circleA: geom,
        circleB: null,
        circleC: null,
        visualCircles: [
          {
            key: 'A',
            members: ['A'],
            label: shortSetTitle(labelA, 'A'),
            ...geom,
            labelX: 280,
            labelY: 58,
            labelAnchor: 'middle',
            emphasize: emphasizeA,
          },
        ],
        textSlots: [
          {
            key: 'onlyA',
            lines: aOnlyLines,
            x: 280,
            y: 178,
            maxVisible: 5,
            bold: false,
          },
        ],
        emptyBadge: { text: `${shortSetTitle(labelB, 'B')} = ∅` },
        allEmptyLabel: null,
        hasOverlap: false,
        isCardinalityDisplay,
      };
    }

    // 3. Single non-empty set B
    if (!hasA && hasB) {
      const geom: CircleGeometry = { cx: 320, cy: 178, r: 104 };
      return {
        circleA: null,
        circleB: geom,
        circleC: null,
        visualCircles: [
          {
            key: 'B',
            members: ['B'],
            label: shortSetTitle(labelB, 'B'),
            ...geom,
            labelX: 320,
            labelY: 58,
            labelAnchor: 'middle',
            emphasize: emphasizeB,
          },
        ],
        textSlots: [
          {
            key: 'onlyB',
            lines: bOnlyLines,
            x: 320,
            y: 178,
            maxVisible: 5,
            bold: false,
          },
        ],
        emptyBadge: { text: `${shortSetTitle(labelA, 'A')} = ∅` },
        allEmptyLabel: null,
        hasOverlap: false,
        isCardinalityDisplay,
      };
    }

    // 4. Equal sets (A = B ≠ ∅)
    if (!hasAOnly && hasAB && !hasBOnly) {
      const geom: CircleGeometry = { cx: 300, cy: 178, r: 104 };
      return {
        circleA: geom,
        circleB: geom,
        circleC: null,
        visualCircles: [
          {
            key: 'AB',
            members: ['A', 'B'],
            label: 'A = B',
            ...geom,
            labelX: 300,
            labelY: 58,
            labelAnchor: 'middle',
            emphasize: emphasizeA || emphasizeB,
          },
        ],
        textSlots: [
          {
            key: 'equal-AB',
            lines: interLines,
            x: 300,
            y: 178,
            maxVisible: 5,
            bold: true,
          },
        ],
        emptyBadge: null,
        allEmptyLabel: null,
        hasOverlap: false,
        isCardinalityDisplay,
      };
    }

    // 5–8. Disjoint, Subset (A ⊂ B or B ⊂ A), or Overlapping
    const built = buildTwoGroupGeometry(
      {
        id: 'A',
        members: ['A'],
        label: shortSetTitle(labelA, 'A'),
        emphasize: emphasizeA,
      },
      {
        id: 'B',
        members: ['B'],
        label: shortSetTitle(labelB, 'B'),
        emphasize: emphasizeB,
      },
      hasAOnly,
      hasAB,
      hasBOnly,
      aOnlyLines,
      interLines,
      bOnlyLines,
      176,
      5
    );

    return {
      circleA: built.geom0,
      circleB: built.geom1,
      circleC: null,
      visualCircles: built.visualCircles,
      textSlots: built.textSlots,
      emptyBadge: null,
      allEmptyLabel: null,
      hasOverlap: built.hasOverlap,
      isCardinalityDisplay,
    };
  }

  // -------------------- 3-SET MODE --------------------
  const atomicRegions: { key: string; inA: boolean; inB: boolean; inC: boolean; lines: string[] }[] = [
    { key: 'onlyA', inA: true, inB: false, inC: false, lines: aOnlyLines },
    { key: 'onlyB', inA: false, inB: true, inC: false, lines: bOnlyLines },
    { key: 'onlyC', inA: false, inB: false, inC: true, lines: cOnlyLines },
    { key: 'abOnly', inA: true, inB: true, inC: false, lines: interLines },
    { key: 'acOnly', inA: true, inB: false, inC: true, lines: acOnlyLines },
    { key: 'bcOnly', inA: false, inB: true, inC: true, lines: bcOnlyLines },
    { key: 'abc', inA: true, inB: true, inC: true, lines: abcLines },
  ];

  const nonEmptyRegions = atomicRegions.filter((r) => !isRegionEmpty(r.lines, mode));
  const isCardinalityDisplay =
    mode === 'kardinalitas' ||
    (nonEmptyRegions.length > 0 && nonEmptyRegions.every((r) => getNumericLines(r.lines)));

  const hasSet: Record<SetId, boolean> = {
    A: nonEmptyRegions.some((r) => r.inA),
    B: nonEmptyRegions.some((r) => r.inB),
    C: nonEmptyRegions.some((r) => r.inC),
  };

  const activeIds = (['A', 'B', 'C'] as SetId[]).filter((id) => hasSet[id]);
  const emptyIds = (['A', 'B', 'C'] as SetId[]).filter((id) => !hasSet[id]);
  const emptyBadge: EmptyStateBadge | null =
    emptyIds.length > 0
      ? { text: emptyIds.map((id) => `${id} = ∅`).join('  ·  ') }
      : null;

  // Helper: check if X ⊆ Y among non-empty sets
  const isSubsetOf = (x: SetId, y: SetId): boolean => {
    const checkIn = (r: { inA: boolean; inB: boolean; inC: boolean }, id: SetId) =>
      id === 'A' ? r.inA : id === 'B' ? r.inB : r.inC;
    return nonEmptyRegions.every((r) => !checkIn(r, x) || checkIn(r, y));
  };

  const isDisjoint = (x: SetId, y: SetId): boolean => {
    const checkIn = (r: { inA: boolean; inB: boolean; inC: boolean }, id: SetId) =>
      id === 'A' ? r.inA : id === 'B' ? r.inB : r.inC;
    return nonEmptyRegions.every((r) => !(checkIn(r, x) && checkIn(r, y)));
  };

  // Case 0: All 3 sets empty
  if (activeIds.length === 0) {
    return {
      circleA: null,
      circleB: null,
      circleC: null,
      visualCircles: [],
      textSlots: [],
      emptyBadge: { text: 'A = ∅  ·  B = ∅  ·  C = ∅' },
      allEmptyLabel: 'A = B = C = ∅',
      hasOverlap: false,
      isCardinalityDisplay,
    };
  }

  // Group equal non-empty sets into equivalence classes
  const groups: SetId[][] = [];
  for (const id of activeIds) {
    const existing = groups.find(
      (grp) => isSubsetOf(id, grp[0]) && isSubsetOf(grp[0], id)
    );
    if (existing) {
      existing.push(id);
    } else {
      groups.push([id]);
    }
  }

  // Helper to get lines belonging to a specific boolean membership signature over groups
  const getRegionLinesForSet = (predicate: (r: { inA: boolean; inB: boolean; inC: boolean }) => boolean): string[] => {
    const matched = nonEmptyRegions.filter(predicate);
    if (matched.length === 0) return [];
    if (isCardinalityDisplay) {
      const sum = matched.reduce((acc, r) => acc + (parseInt(r.lines[0], 10) || 0), 0);
      return sum > 0 ? [String(sum)] : [];
    }
    return matched.flatMap((r) => r.lines);
  };

  const assignCirclesFromGroups = (
    groupGeoms: { members: SetId[]; geom: CircleGeometry }[]
  ): { circleA: CircleGeometry | null; circleB: CircleGeometry | null; circleC: CircleGeometry | null } => {
    const map: Record<SetId, CircleGeometry | null> = { A: null, B: null, C: null };
    for (const item of groupGeoms) {
      for (const m of item.members) {
        map[m] = item.geom;
      }
    }
    return { circleA: map.A, circleB: map.B, circleC: map.C };
  };

  // Case 1: Only 1 distinct non-empty circle (either 1 active set or A = B = C or 2 equal + 1 empty)
  if (groups.length === 1) {
    const grp = groups[0];
    const geom: CircleGeometry = { cx: 300, cy: 204, r: 114 };
    const singleLabel = formatGroupLabel(grp, labels);
    const lines = getRegionLinesForSet(() => true);
    const { circleA, circleB, circleC } = assignCirclesFromGroups([{ members: grp, geom }]);

    return {
      circleA,
      circleB,
      circleC,
      visualCircles: [
        {
          key: grp.join(''),
          members: grp,
          label: singleLabel,
          ...geom,
          labelX: 300,
          labelY: 72,
          labelAnchor: 'middle',
          emphasize: grp.some((m) => emphasizeMap[m]),
        },
      ],
      textSlots: [
        {
          key: `single-${grp.join('')}`,
          lines,
          x: 300,
          y: 204,
          maxVisible: 4,
          bold: grp.length > 1,
        },
      ],
      emptyBadge,
      allEmptyLabel: null,
      hasOverlap: false,
      isCardinalityDisplay,
    };
  }

  // Case 2: Exactly 2 distinct non-empty circles (either 1 set empty OR two sets equal)
  if (groups.length === 2) {
    const [g0, g1] = groups;
    const rep0 = g0[0];
    const rep1 = g1[0];
    const inSet = (r: { inA: boolean; inB: boolean; inC: boolean }, id: SetId) =>
      id === 'A' ? r.inA : id === 'B' ? r.inB : r.inC;

    const linesOnly0 = getRegionLinesForSet((r) => inSet(r, rep0) && !inSet(r, rep1));
    const linesBoth = getRegionLinesForSet((r) => inSet(r, rep0) && inSet(r, rep1));
    const linesOnly1 = getRegionLinesForSet((r) => !inSet(r, rep0) && inSet(r, rep1));

    const built = buildTwoGroupGeometry(
      {
        id: g0.join(''),
        members: g0,
        label: formatGroupLabel(g0, labels),
        emphasize: g0.some((m) => emphasizeMap[m]),
      },
      {
        id: g1.join(''),
        members: g1,
        label: formatGroupLabel(g1, labels),
        emphasize: g1.some((m) => emphasizeMap[m]),
      },
      linesOnly0.length > 0,
      linesBoth.length > 0,
      linesOnly1.length > 0,
      linesOnly0,
      linesBoth,
      linesOnly1,
      204,
      4
    );

    const { circleA, circleB, circleC } = assignCirclesFromGroups([
      { members: g0, geom: built.geom0 },
      { members: g1, geom: built.geom1 },
    ]);

    return {
      circleA,
      circleB,
      circleC,
      visualCircles: built.visualCircles,
      textSlots: built.textSlots,
      emptyBadge,
      allEmptyLabel: null,
      hasOverlap: built.hasOverlap,
      isCardinalityDisplay,
    };
  }

  // Case 3: All 3 sets A, B, C are distinct and non-empty
  const inS = (r: { inA: boolean; inB: boolean; inC: boolean }, id: SetId) =>
    id === 'A' ? r.inA : id === 'B' ? r.inB : r.inC;

  const pairSubsets: { sub: SetId; sup: SetId }[] = [];
  const ids3: SetId[] = ['A', 'B', 'C'];
  for (const x of ids3) {
    for (const y of ids3) {
      if (x !== y && isSubsetOf(x, y)) {
        pairSubsets.push({ sub: x, sup: y });
      }
    }
  }

  // 3A: All 3 pairwise disjoint
  if (isDisjoint('A', 'B') && isDisjoint('A', 'C') && isDisjoint('B', 'C')) {
    const geoms: Record<SetId, CircleGeometry> = {
      A: { cx: 114, cy: 212, r: 74 },
      B: { cx: 297, cy: 212, r: 74 },
      C: { cx: 480, cy: 212, r: 74 },
    };
    return {
      circleA: geoms.A,
      circleB: geoms.B,
      circleC: geoms.C,
      visualCircles: ids3.map((id) => ({
        key: id,
        members: [id],
        label: shortSetTitle(labels[id], id),
        ...geoms[id],
        labelX: geoms[id].cx,
        labelY: 122,
        labelAnchor: 'middle',
        emphasize: emphasizeMap[id],
      })),
      textSlots: [
        { key: 'onlyA', lines: aOnlyLines, x: 114, y: 212, maxVisible: 4, bold: false },
        { key: 'onlyB', lines: bOnlyLines, x: 297, y: 212, maxVisible: 4, bold: false },
        { key: 'onlyC', lines: cOnlyLines, x: 480, y: 212, maxVisible: 4, bold: false },
      ],
      emptyBadge: null,
      allEmptyLabel: null,
      hasOverlap: false,
      isCardinalityDisplay,
    };
  }

  // 3B: Chain subset X ⊂ Y ⊂ Z (3 subset relations: X⊂Y, Y⊂Z, X⊂Z)
  if (pairSubsets.length === 3) {
    // Inner X is subset of 2 sets; middle Y is subset of 1 set; outer Z is subset of 0 sets
    const subCount = (id: SetId) => pairSubsets.filter((p) => p.sub === id).length;
    const x = ids3.find((id) => subCount(id) === 2)!;
    const y = ids3.find((id) => subCount(id) === 1)!;
    const z = ids3.find((id) => subCount(id) === 0)!;

    const geomZ: CircleGeometry = { cx: 300, cy: 208, r: 146 };
    const geomY: CircleGeometry = { cx: 280, cy: 222, r: 102 };
    const geomX: CircleGeometry = { cx: 262, cy: 236, r: 54 };

    const map: Record<SetId, CircleGeometry> = { [x]: geomX, [y]: geomY, [z]: geomZ } as Record<
      SetId,
      CircleGeometry
    >;

    const linesX = getRegionLinesForSet((r) => inS(r, x));
    const linesYonly = getRegionLinesForSet((r) => inS(r, y) && !inS(r, x));
    const linesZonly = getRegionLinesForSet((r) => inS(r, z) && !inS(r, y));

    return {
      circleA: map.A,
      circleB: map.B,
      circleC: map.C,
      visualCircles: [
        {
          key: z,
          members: [z],
          label: shortSetTitle(labels[z], z),
          ...geomZ,
          labelX: 300,
          labelY: 48,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[z],
        },
        {
          key: y,
          members: [y],
          label: shortSetTitle(labels[y], y),
          ...geomY,
          labelX: 300,
          labelY: 108,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[y],
        },
        {
          key: x,
          members: [x],
          label: shortSetTitle(labels[x], x),
          ...geomX,
          labelX: 262,
          labelY: 174,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[x],
        },
      ],
      textSlots: [
        { key: 'chain-x', lines: linesX, x: 262, y: 238, maxVisible: 3, bold: true, small: true },
        { key: 'chain-y', lines: linesYonly, x: 342, y: 224, maxVisible: 3, bold: false, small: true },
        { key: 'chain-z', lines: linesZonly, x: 408, y: 176, maxVisible: 3, bold: false, small: true },
      ],
      emptyBadge: null,
      allEmptyLabel: null,
      hasOverlap: false,
      isCardinalityDisplay,
    };
  }

  // 3C: Two subsets inside one superset (X ⊂ Z and Y ⊂ Z)
  const supCounts = ids3.map((id) => ({
    id,
    asSup: pairSubsets.filter((p) => p.sup === id).length,
    asSub: pairSubsets.filter((p) => p.sub === id).length,
  }));
  const twoInOne = supCounts.find((s) => s.asSup === 2);
  if (twoInOne) {
    const z = twoInOne.id;
    const others = ids3.filter((id) => id !== z);
    const [x, y] = others;
    const geomZ: CircleGeometry = { cx: 300, cy: 208, r: 148 };

    if (isDisjoint(x, y)) {
      const geomX: CircleGeometry = { cx: 222, cy: 228, r: 56 };
      const geomY: CircleGeometry = { cx: 378, cy: 228, r: 56 };
      const map = { [x]: geomX, [y]: geomY, [z]: geomZ } as Record<SetId, CircleGeometry>;
      const linesX = getRegionLinesForSet((r) => inS(r, x));
      const linesY = getRegionLinesForSet((r) => inS(r, y));
      const linesZonly = getRegionLinesForSet((r) => inS(r, z) && !inS(r, x) && !inS(r, y));

      return {
        circleA: map.A,
        circleB: map.B,
        circleC: map.C,
        visualCircles: [
          {
            key: z,
            members: [z],
            label: shortSetTitle(labels[z], z),
            ...geomZ,
            labelX: 300,
            labelY: 46,
            labelAnchor: 'middle',
            emphasize: emphasizeMap[z],
          },
          {
            key: x,
            members: [x],
            label: shortSetTitle(labels[x], x),
            ...geomX,
            labelX: 222,
            labelY: 162,
            labelAnchor: 'middle',
            emphasize: emphasizeMap[x],
          },
          {
            key: y,
            members: [y],
            label: shortSetTitle(labels[y], y),
            ...geomY,
            labelX: 378,
            labelY: 162,
            labelAnchor: 'middle',
            emphasize: emphasizeMap[y],
          },
        ],
        textSlots: [
          { key: '2in1-x', lines: linesX, x: 222, y: 228, maxVisible: 3, bold: false, small: true },
          { key: '2in1-y', lines: linesY, x: 378, y: 228, maxVisible: 3, bold: false, small: true },
          { key: '2in1-z', lines: linesZonly, x: 300, y: 118, maxVisible: 3, bold: false, small: true },
        ],
        emptyBadge: null,
        allEmptyLabel: null,
        hasOverlap: false,
        isCardinalityDisplay,
      };
    }

    // X and Y overlap inside Z
    const geomX: CircleGeometry = { cx: 262, cy: 228, r: 70 };
    const geomY: CircleGeometry = { cx: 338, cy: 228, r: 70 };
    const map = { [x]: geomX, [y]: geomY, [z]: geomZ } as Record<SetId, CircleGeometry>;
    const linesXonly = getRegionLinesForSet((r) => inS(r, x) && !inS(r, y));
    const linesXY = getRegionLinesForSet((r) => inS(r, x) && inS(r, y));
    const linesYonly = getRegionLinesForSet((r) => inS(r, y) && !inS(r, x));
    const linesZonly = getRegionLinesForSet((r) => inS(r, z) && !inS(r, x) && !inS(r, y));

    return {
      circleA: map.A,
      circleB: map.B,
      circleC: map.C,
      visualCircles: [
        {
          key: z,
          members: [z],
          label: shortSetTitle(labels[z], z),
          ...geomZ,
          labelX: 300,
          labelY: 46,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[z],
        },
        {
          key: x,
          members: [x],
          label: shortSetTitle(labels[x], x),
          ...geomX,
          labelX: 214,
          labelY: 146,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[x],
        },
        {
          key: y,
          members: [y],
          label: shortSetTitle(labels[y], y),
          ...geomY,
          labelX: 386,
          labelY: 146,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[y],
        },
      ],
      textSlots: [
        { key: '2in1-xo', lines: linesXonly, x: 222, y: 228, maxVisible: 3, bold: false, small: true },
        { key: '2in1-xy', lines: linesXY, x: 300, y: 228, maxVisible: 3, bold: true, small: true },
        { key: '2in1-yo', lines: linesYonly, x: 378, y: 228, maxVisible: 3, bold: false, small: true },
        { key: '2in1-zo', lines: linesZonly, x: 300, y: 112, maxVisible: 3, bold: false, small: true },
      ],
      emptyBadge: null,
      allEmptyLabel: null,
      hasOverlap: true,
      isCardinalityDisplay,
    };
  }

  // 3D: One subset inside two overlapping supersets (X ⊂ Y and X ⊂ Z)
  const oneInTwo = supCounts.find((s) => s.asSub === 2);
  if (oneInTwo) {
    const x = oneInTwo.id;
    const [y, z] = ids3.filter((id) => id !== x);
    const geomY: CircleGeometry = { cx: 234, cy: 206, r: 114 };
    const geomZ: CircleGeometry = { cx: 366, cy: 206, r: 114 };
    const geomX: CircleGeometry = { cx: 300, cy: 218, r: 44 };
    const map = { [x]: geomX, [y]: geomY, [z]: geomZ } as Record<SetId, CircleGeometry>;

    const linesX = getRegionLinesForSet((r) => inS(r, x));
    const linesYZ = getRegionLinesForSet((r) => inS(r, y) && inS(r, z) && !inS(r, x));
    const linesYonly = getRegionLinesForSet((r) => inS(r, y) && !inS(r, z));
    const linesZonly = getRegionLinesForSet((r) => inS(r, z) && !inS(r, y));

    return {
      circleA: map.A,
      circleB: map.B,
      circleC: map.C,
      visualCircles: [
        {
          key: y,
          members: [y],
          label: shortSetTitle(labels[y], y),
          ...geomY,
          labelX: 180,
          labelY: 78,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[y],
        },
        {
          key: z,
          members: [z],
          label: shortSetTitle(labels[z], z),
          ...geomZ,
          labelX: 420,
          labelY: 78,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[z],
        },
        {
          key: x,
          members: [x],
          label: shortSetTitle(labels[x], x),
          ...geomX,
          labelX: 300,
          labelY: 280,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[x],
        },
      ],
      textSlots: [
        { key: '1in2-yo', lines: linesYonly, x: 182, y: 206, maxVisible: 4, bold: false },
        { key: '1in2-yz', lines: linesYZ, x: 300, y: 142, maxVisible: 2, bold: true, small: true },
        { key: '1in2-x', lines: linesX, x: 300, y: 220, maxVisible: 2, bold: true, small: true },
        { key: '1in2-zo', lines: linesZonly, x: 418, y: 206, maxVisible: 4, bold: false },
      ],
      emptyBadge: null,
      allEmptyLabel: null,
      hasOverlap: true,
      isCardinalityDisplay,
    };
  }

  // 3E: Single subset pair (X ⊂ Y), with Z separate or overlapping
  if (pairSubsets.length === 1) {
    const { sub: x, sup: y } = pairSubsets[0];
    const z = ids3.find((id) => id !== x && id !== y)!;

    // 3E-1: Z disjoint from Y (and therefore from X)
    if (isDisjoint(z, y)) {
      const geomY: CircleGeometry = { cx: 204, cy: 206, r: 114 };
      const geomX: CircleGeometry = { cx: 174, cy: 214, r: 56 };
      const geomZ: CircleGeometry = { cx: 448, cy: 206, r: 86 };
      const map = { [x]: geomX, [y]: geomY, [z]: geomZ } as Record<SetId, CircleGeometry>;

      const linesX = getRegionLinesForSet((r) => inS(r, x));
      const linesYonly = getRegionLinesForSet((r) => inS(r, y) && !inS(r, x));
      const linesZ = getRegionLinesForSet((r) => inS(r, z));

      return {
        circleA: map.A,
        circleB: map.B,
        circleC: map.C,
        visualCircles: [
          {
            key: y,
            members: [y],
            label: shortSetTitle(labels[y], y),
            ...geomY,
            labelX: 204,
            labelY: 78,
            labelAnchor: 'middle',
            emphasize: emphasizeMap[y],
          },
          {
            key: x,
            members: [x],
            label: shortSetTitle(labels[x], x),
            ...geomX,
            labelX: 174,
            labelY: 150,
            labelAnchor: 'middle',
            emphasize: emphasizeMap[x],
          },
          {
            key: z,
            members: [z],
            label: shortSetTitle(labels[z], z),
            ...geomZ,
            labelX: 448,
            labelY: 106,
            labelAnchor: 'middle',
            emphasize: emphasizeMap[z],
          },
        ],
        textSlots: [
          { key: '1sub-x', lines: linesX, x: 174, y: 216, maxVisible: 3, bold: true, small: true },
          { key: '1sub-yo', lines: linesYonly, x: 272, y: 208, maxVisible: 3, bold: false, small: true },
          { key: '1sub-z', lines: linesZ, x: 448, y: 206, maxVisible: 4, bold: false },
        ],
        emptyBadge: null,
        allEmptyLabel: null,
        hasOverlap: false,
        isCardinalityDisplay,
      };
    }

    // 3E-2: Z overlaps Y, disjoint from X
    if (isDisjoint(z, x)) {
      const geomY: CircleGeometry = { cx: 240, cy: 206, r: 118 };
      const geomX: CircleGeometry = { cx: 194, cy: 216, r: 54 };
      const geomZ: CircleGeometry = { cx: 400, cy: 206, r: 96 };
      const map = { [x]: geomX, [y]: geomY, [z]: geomZ } as Record<SetId, CircleGeometry>;

      const linesX = getRegionLinesForSet((r) => inS(r, x));
      const linesYonly = getRegionLinesForSet((r) => inS(r, y) && !inS(r, x) && !inS(r, z));
      const linesYZ = getRegionLinesForSet((r) => inS(r, y) && inS(r, z) && !inS(r, x));
      const linesZonly = getRegionLinesForSet((r) => inS(r, z) && !inS(r, y));

      return {
        circleA: map.A,
        circleB: map.B,
        circleC: map.C,
        visualCircles: [
          {
            key: y,
            members: [y],
            label: shortSetTitle(labels[y], y),
            ...geomY,
            labelX: 240,
            labelY: 74,
            labelAnchor: 'middle',
            emphasize: emphasizeMap[y],
          },
          {
            key: x,
            members: [x],
            label: shortSetTitle(labels[x], x),
            ...geomX,
            labelX: 194,
            labelY: 152,
            labelAnchor: 'middle',
            emphasize: emphasizeMap[x],
          },
          {
            key: z,
            members: [z],
            label: shortSetTitle(labels[z], z),
            ...geomZ,
            labelX: 400,
            labelY: 96,
            labelAnchor: 'middle',
            emphasize: emphasizeMap[z],
          },
        ],
        textSlots: [
          { key: '1sub-dz-x', lines: linesX, x: 194, y: 218, maxVisible: 3, bold: true, small: true },
          { key: '1sub-dz-yo', lines: linesYonly, x: 266, y: 134, maxVisible: 2, bold: false, small: true },
          { key: '1sub-dz-yz', lines: linesYZ, x: 330, y: 208, maxVisible: 2, bold: true, small: true },
          { key: '1sub-dz-zo', lines: linesZonly, x: 430, y: 208, maxVisible: 3, bold: false },
        ],
        emptyBadge: null,
        allEmptyLabel: null,
        hasOverlap: true,
        isCardinalityDisplay,
      };
    }

    // 3E-3: Z overlaps both X and Y
    const geomY: CircleGeometry = { cx: 244, cy: 206, r: 122 };
    const geomX: CircleGeometry = { cx: 228, cy: 218, r: 62 };
    const geomZ: CircleGeometry = { cx: 356, cy: 206, r: 106 };
    const map = { [x]: geomX, [y]: geomY, [z]: geomZ } as Record<SetId, CircleGeometry>;

    const linesXonly = getRegionLinesForSet((r) => inS(r, x) && !inS(r, z));
    const linesXZ = getRegionLinesForSet((r) => inS(r, x) && inS(r, z));
    const linesYZ = getRegionLinesForSet((r) => inS(r, y) && inS(r, z) && !inS(r, x));
    const linesYonly = getRegionLinesForSet((r) => inS(r, y) && !inS(r, x) && !inS(r, z));
    const linesZonly = getRegionLinesForSet((r) => inS(r, z) && !inS(r, y));

    return {
      circleA: map.A,
      circleB: map.B,
      circleC: map.C,
      visualCircles: [
        {
          key: y,
          members: [y],
          label: shortSetTitle(labels[y], y),
          ...geomY,
          labelX: 218,
          labelY: 72,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[y],
        },
        {
          key: x,
          members: [x],
          label: shortSetTitle(labels[x], x),
          ...geomX,
          labelX: 204,
          labelY: 146,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[x],
        },
        {
          key: z,
          members: [z],
          label: shortSetTitle(labels[z], z),
          ...geomZ,
          labelX: 392,
          labelY: 86,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[z],
        },
      ],
      textSlots: [
        { key: '1sub-ov-xo', lines: linesXonly, x: 206, y: 220, maxVisible: 2, bold: false, small: true },
        { key: '1sub-ov-xz', lines: linesXZ, x: 270, y: 220, maxVisible: 2, bold: true, small: true },
        { key: '1sub-ov-yz', lines: linesYZ, x: 328, y: 148, maxVisible: 2, bold: true, small: true },
        { key: '1sub-ov-yo', lines: linesYonly, x: 190, y: 122, maxVisible: 2, bold: false, small: true },
        { key: '1sub-ov-zo', lines: linesZonly, x: 414, y: 208, maxVisible: 3, bold: false },
      ],
      emptyBadge: null,
      allEmptyLabel: null,
      hasOverlap: true,
      isCardinalityDisplay,
    };
  }

  // 3F: Disjoint pairs without subsets
  const dAB = isDisjoint('A', 'B');
  const dAC = isDisjoint('A', 'C');
  const dBC = isDisjoint('B', 'C');
  const disjointPairs = [
    dAB ? (['A', 'B'] as [SetId, SetId]) : null,
    dAC ? (['A', 'C'] as [SetId, SetId]) : null,
    dBC ? (['B', 'C'] as [SetId, SetId]) : null,
  ].filter((p): p is [SetId, SetId] => p !== null);

  // 3F-1: Exactly 2 pairs disjoint (e.g., X overlaps Y, Z is completely separate from both)
  if (disjointPairs.length === 2) {
    const z = ids3.find((id) => disjointPairs.every((p) => p.includes(id)))!;
    const [x, y] = ids3.filter((id) => id !== z);

    const geomX: CircleGeometry = { cx: 146, cy: 206, r: 86 };
    const geomY: CircleGeometry = { cx: 256, cy: 206, r: 86 };
    const geomZ: CircleGeometry = { cx: 458, cy: 206, r: 84 };
    const map = { [x]: geomX, [y]: geomY, [z]: geomZ } as Record<SetId, CircleGeometry>;

    const linesXonly = getRegionLinesForSet((r) => inS(r, x) && !inS(r, y));
    const linesXY = getRegionLinesForSet((r) => inS(r, x) && inS(r, y));
    const linesYonly = getRegionLinesForSet((r) => inS(r, y) && !inS(r, x));
    const linesZ = getRegionLinesForSet((r) => inS(r, z));

    return {
      circleA: map.A,
      circleB: map.B,
      circleC: map.C,
      visualCircles: [
        {
          key: x,
          members: [x],
          label: shortSetTitle(labels[x], x),
          ...geomX,
          labelX: 146,
          labelY: 106,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[x],
        },
        {
          key: y,
          members: [y],
          label: shortSetTitle(labels[y], y),
          ...geomY,
          labelX: 256,
          labelY: 106,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[y],
        },
        {
          key: z,
          members: [z],
          label: shortSetTitle(labels[z], z),
          ...geomZ,
          labelX: 458,
          labelY: 108,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[z],
        },
      ],
      textSlots: [
        { key: '2dis-xo', lines: linesXonly, x: 114, y: 206, maxVisible: 4, bold: false, small: true },
        { key: '2dis-xy', lines: linesXY, x: 201, y: 206, maxVisible: 3, bold: true, small: true },
        { key: '2dis-yo', lines: linesYonly, x: 288, y: 206, maxVisible: 4, bold: false, small: true },
        { key: '2dis-z', lines: linesZ, x: 458, y: 206, maxVisible: 4, bold: false },
      ],
      emptyBadge: null,
      allEmptyLabel: null,
      hasOverlap: true,
      isCardinalityDisplay,
    };
  }

  // 3F-2: Exactly 1 pair disjoint (linear chain X — Y — Z)
  if (disjointPairs.length === 1) {
    const [x, z] = disjointPairs[0];
    const y = ids3.find((id) => id !== x && id !== z)!;

    const geomX: CircleGeometry = { cx: 164, cy: 206, r: 92 };
    const geomY: CircleGeometry = { cx: 300, cy: 206, r: 92 };
    const geomZ: CircleGeometry = { cx: 436, cy: 206, r: 92 };
    const map = { [x]: geomX, [y]: geomY, [z]: geomZ } as Record<SetId, CircleGeometry>;

    const linesXonly = getRegionLinesForSet((r) => inS(r, x) && !inS(r, y));
    const linesXY = getRegionLinesForSet((r) => inS(r, x) && inS(r, y));
    const linesYonly = getRegionLinesForSet((r) => inS(r, y) && !inS(r, x) && !inS(r, z));
    const linesYZ = getRegionLinesForSet((r) => inS(r, y) && inS(r, z));
    const linesZonly = getRegionLinesForSet((r) => inS(r, z) && !inS(r, y));

    return {
      circleA: map.A,
      circleB: map.B,
      circleC: map.C,
      visualCircles: [
        {
          key: x,
          members: [x],
          label: shortSetTitle(labels[x], x),
          ...geomX,
          labelX: 164,
          labelY: 100,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[x],
        },
        {
          key: y,
          members: [y],
          label: shortSetTitle(labels[y], y),
          ...geomY,
          labelX: 300,
          labelY: 100,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[y],
        },
        {
          key: z,
          members: [z],
          label: shortSetTitle(labels[z], z),
          ...geomZ,
          labelX: 436,
          labelY: 100,
          labelAnchor: 'middle',
          emphasize: emphasizeMap[z],
        },
      ],
      textSlots: [
        { key: 'chain-xo', lines: linesXonly, x: 130, y: 206, maxVisible: 4, bold: false, small: true },
        { key: 'chain-xy', lines: linesXY, x: 232, y: 206, maxVisible: 3, bold: true, small: true },
        { key: 'chain-yo', lines: linesYonly, x: 300, y: 206, maxVisible: 4, bold: false, small: true },
        { key: 'chain-yz', lines: linesYZ, x: 368, y: 206, maxVisible: 3, bold: true, small: true },
        { key: 'chain-zo', lines: linesZonly, x: 470, y: 206, maxVisible: 4, bold: false, small: true },
      ],
      emptyBadge: null,
      allEmptyLabel: null,
      hasOverlap: true,
      isCardinalityDisplay,
    };
  }

  // 3G: Standard 3-circle triangular Venn
  const geomA: CircleGeometry = { cx: 236, cy: 156, r: 96 };
  const geomB: CircleGeometry = { cx: 364, cy: 156, r: 96 };
  const geomC: CircleGeometry = { cx: 300, cy: 260, r: 96 };

  return {
    circleA: geomA,
    circleB: geomB,
    circleC: geomC,
    visualCircles: [
      {
        key: 'A',
        members: ['A'],
        label: shortSetTitle(labelA, 'A'),
        ...geomA,
        labelX: 154,
        labelY: 52,
        labelAnchor: 'middle',
        emphasize: emphasizeA,
      },
      {
        key: 'B',
        members: ['B'],
        label: shortSetTitle(labelB, 'B'),
        ...geomB,
        labelX: 446,
        labelY: 52,
        labelAnchor: 'middle',
        emphasize: emphasizeB,
      },
      {
        key: 'C',
        members: ['C'],
        label: shortSetTitle(labelC, 'C'),
        ...geomC,
        labelX: 194,
        labelY: 366,
        labelAnchor: 'end',
        emphasize: emphasizeC,
      },
    ],
    textSlots: [
      { key: 'tri-a', lines: aOnlyLines, x: 192, y: 134, maxVisible: 3, bold: false },
      { key: 'tri-b', lines: bOnlyLines, x: 408, y: 134, maxVisible: 3, bold: false },
      { key: 'tri-c', lines: cOnlyLines, x: 300, y: 304, maxVisible: 3, bold: false },
      { key: 'tri-ab', lines: interLines, x: 300, y: 114, maxVisible: 2, bold: true },
      { key: 'tri-ac', lines: acOnlyLines, x: 232, y: 224, maxVisible: 2, bold: true },
      { key: 'tri-bc', lines: bcOnlyLines, x: 368, y: 224, maxVisible: 2, bold: true },
      { key: 'tri-abc', lines: abcLines, x: 300, y: 190, maxVisible: 2, bold: true },
    ],
    emptyBadge: null,
    allEmptyLabel: null,
    hasOverlap: true,
    isCardinalityDisplay,
  };
}
