import * as XLSXModule from 'xlsx-js-style';

const XLSX = ((XLSXModule as unknown as { default?: typeof XLSXModule }).default ??
  XLSXModule) as typeof XLSXModule;
declare namespace XLSX {
  export type CellStyle = XLSXModule.CellStyle;
  export type WorkSheet = XLSXModule.WorkSheet;
  export type RowInfo = XLSXModule.RowInfo;
  export type Range = XLSXModule.Range;
}

export interface SorExcavationPit {
  id: number;
  label: string;
  count: number;
  length: number;
  width: number;
  depth: number;
  extra: number;
}

export interface SorFooting {
  id: number;
  label: string;
  count: number;
  length: number;
  width: number;
  thickness: number;
}

export interface SorColumn {
  id: number;
  label: string;
  count: number;
  width: number;
  depth: number;
  height: number;
}

export interface SorSlab {
  id: number;
  label: string;
  count: number;
  length: number;
  width: number;
  thickness: number;
}

export interface SorOpening {
  id: number;
  label: string;
  count: number;
  width: number;
  height: number;
}

export interface CgPwdSorInput {
  projectName: string;
  buildingType: string;
  floors: number;
  plotL: number;
  plotW: number;
  builtAreaPerFloor: number;
  excavationPits: SorExcavationPit[];
  trenchLength: number;
  trenchWidth: number;
  trenchDepth: number;
  footings: SorFooting[];
  columns: SorColumn[];
  plinthBeamLength: number;
  plinthBeamW: number;
  plinthBeamD: number;
  beamLength: number;
  beamW: number;
  beamD: number;
  slabs: SorSlab[];
  mixC: number;
  mixS: number;
  mixA: number;
  steelFactor: number;
  miscRcc: number;
  wallLength: number;
  wallHeight: number;
  wallThick: number;
  mortarC: number;
  mortarS: number;
  doorsList: SorOpening[];
  windowsList: SorOpening[];
  ventsList: SorOpening[];
  floorArea: number;
  wallTilesArea: number;
  plasterThick: number;
  paintCoats: number;
  electricalPoints: number;
  plumbingFixtures: number;
  waterproofArea: number;
  contingencyPct: number;
  sorRates?: Record<string, number>;
}

export interface SorCatalogMeta {
  sorNo: string;
  chapter: string;
  title: string;
  unit: string;
  defaultRate: number;
}

export const CG_PWD_SOR_CATALOG: SorCatalogMeta[] = [
  {
    sorNo: '1.1.1',
    chapter: 'Ch. 1: Earth Work',
    title: 'Earth work in excavation for foundations, trenches & pits in all types of soils up to 1.5m lift & 50m lead incl. dressing',
    unit: 'Cum',
    defaultRate: 157,
  },
  {
    sorNo: '2.1.1',
    chapter: 'Ch. 2: Formwork',
    title: 'Centering & shuttering (formwork) for foundations, footings & plinth beams incl. strutting & removal',
    unit: 'Sqm',
    defaultRate: 185,
  },
  {
    sorNo: '2.1.2',
    chapter: 'Ch. 2: Formwork',
    title: 'Centering & shuttering (formwork) for RCC columns incl. propping & de-shuttering',
    unit: 'Sqm',
    defaultRate: 345,
  },
  {
    sorNo: '2.1.3',
    chapter: 'Ch. 2: Formwork',
    title: 'Centering & shuttering (formwork) for RCC slab beams & suspended floor/roof slabs',
    unit: 'Sqm',
    defaultRate: 295,
  },
  {
    sorNo: '3.2.1',
    chapter: 'Ch. 3: Cement Concrete',
    title: 'Providing & laying RCC M-20 grade concrete in footings & foundations (excl. formwork & steel)',
    unit: 'Cum',
    defaultRate: 4685,
  },
  {
    sorNo: '3.2.2',
    chapter: 'Ch. 3: Cement Concrete',
    title: 'Providing & laying RCC M-20 grade concrete in plinth beams at ground level (excl. formwork & steel)',
    unit: 'Cum',
    defaultRate: 4790,
  },
  {
    sorNo: '3.2.3',
    chapter: 'Ch. 3: Cement Concrete',
    title: 'Providing & laying RCC M-20 grade concrete in RCC columns up to roof level (excl. formwork & steel)',
    unit: 'Cum',
    defaultRate: 5180,
  },
  {
    sorNo: '3.2.4',
    chapter: 'Ch. 3: Cement Concrete',
    title: 'Providing & laying RCC M-20 grade concrete in slab beams, lintels & suspended slabs (excl. formwork & steel)',
    unit: 'Cum',
    defaultRate: 4960,
  },
  {
    sorNo: '4.1.1',
    chapter: 'Ch. 4: Steel Reinforcement',
    title: 'Providing, cutting, bending, placing & binding TMT Fe-500D reinforcement bars in RCC work',
    unit: 'Kg',
    defaultRate: 68.5,
  },
  {
    sorNo: '6.1.1',
    chapter: 'Ch. 6: Brick Work',
    title: 'Brick work with burnt clay / fly-ash bricks in Cement Mortar 1:6 in foundation, plinth & superstructure',
    unit: 'Cum',
    defaultRate: 4450,
  },
  {
    sorNo: '8.1.1',
    chapter: 'Ch. 8: Doors & Windows',
    title: 'Providing & fixing Door frames with 35mm flush/panelled shutters, hinges, aldrops & hardware complete',
    unit: 'Sqm',
    defaultRate: 2650,
  },
  {
    sorNo: '8.2.1',
    chapter: 'Ch. 8: Doors & Windows',
    title: 'Providing & fixing glazed Aluminium / MS Windows with 4mm glass panes & safety grills complete',
    unit: 'Sqm',
    defaultRate: 2480,
  },
  {
    sorNo: '8.3.1',
    chapter: 'Ch. 8: Doors & Windows',
    title: 'Providing & fixing Ventilators with adjustable glass louvers, MS grill & exhaust opening complete',
    unit: 'Sqm',
    defaultRate: 1950,
  },
  {
    sorNo: '11.1.1',
    chapter: 'Ch. 11: Plastering',
    title: 'Providing & making 12mm-15mm thick cement plaster in CM 1:4 / 1:5 on brick walls (2×L×H − Openings)',
    unit: 'Sqm',
    defaultRate: 178,
  },
  {
    sorNo: '12.1.1',
    chapter: 'Ch. 12: Flooring & Tiles',
    title: 'Providing & laying Vitrified Floor Tiles (600×600mm) over 20mm CM 1:4 bed & cement slurry with grouting',
    unit: 'Sqm',
    defaultRate: 920,
  },
  {
    sorNo: '12.2.1',
    chapter: 'Ch. 12: Flooring & Tiles',
    title: 'Providing & laying Ceramic Glazed Wall Dado Tiles in bathrooms & kitchens over 12mm CM 1:3 bed',
    unit: 'Sqm',
    defaultRate: 780,
  },
  {
    sorNo: '13.1.1',
    chapter: 'Ch. 13: Painting',
    title: 'Providing & applying acrylic emulsion wall paint (per coat over primer & putty) on plastered walls',
    unit: 'Sqm',
    defaultRate: 65,
  },
  {
    sorNo: '14.1.1',
    chapter: 'Ch. 14: Waterproofing',
    title: 'Providing & laying integral cement-based Waterproofing treatment for sunken toilets & terrace slab',
    unit: 'Sqm',
    defaultRate: 440,
  },
  {
    sorNo: '15.1.1',
    chapter: 'Ch. 15: Electrification',
    title: 'Internal point wiring in concealed PVC conduit with copper FRLS wire & modular switches',
    unit: 'Point',
    defaultRate: 720,
  },
  {
    sorNo: '16.1.1',
    chapter: 'Ch. 16: Plumbing',
    title: 'Providing & fixing CPVC/PVC plumbing lines, traps, bib cocks, WC & wash basin sanitary fixtures',
    unit: 'Each',
    defaultRate: 1350,
  },
];

export const DEFAULT_CG_PWD_SOR_RATES: Record<string, number> = CG_PWD_SOR_CATALOG.reduce(
  (acc, item) => {
    acc[item.sorNo] = item.defaultRate;
    return acc;
  },
  {} as Record<string, number>
);

export interface SorMeasurementRow {
  rowType: 'header' | 'sub' | 'subtotal' | 'single';
  sn: number | string;
  sorNo: string;
  description: string;
  nos: number | '';
  l: number | '';
  w: number | '';
  hd: number | '';
  qty: number | '';
  rate: number | '';
  unit: string;
  amount: number | '';
  clampNonNegative?: boolean;
}

export interface SorItemGroup {
  sn: number;
  sorNo: string;
  description: string;
  unit: string;
  rate: number;
  totalQty: number;
  totalAmount: number;
  subRows: {
    label: string;
    nos: number;
    l: number | '';
    w: number | '';
    hd: number | '';
    qty: number;
  }[];
  clampNonNegative?: boolean;
}

export interface CgPwdSorSheetData {
  groups: SorItemGroup[];
  rows: SorMeasurementRow[];
  sorSubtotal: number;
  contingencyPct: number;
  contingencyAmt: number;
  sorGrandTotal: number;
}

function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function calcMeasureQty(nos: number, l: number | '', w: number | '', hd: number | ''): number {
  const lv = l === '' ? 1 : l;
  const wv = w === '' ? 1 : w;
  const hdv = hd === '' ? 1 : hd;
  return round3(nos * lv * wv * hdv);
}

export function buildCgPwdSorData(input: CgPwdSorInput): CgPwdSorSheetData {
  const rates = { ...DEFAULT_CG_PWD_SOR_RATES, ...(input.sorRates || {}) };
  const fCount = Math.max(1, Number(input.floors) || 1);
  const groups: SorItemGroup[] = [];
  let snCounter = 1;

  const addGroup = (
    sorNo: string,
    description: string,
    unit: string,
    subRows: SorItemGroup['subRows'],
    clampNonNegative = false
  ) => {
    const validSubs = subRows.filter((s) => s.nos !== 0);
    if (validSubs.length === 0) return;
    const rawSum = validSubs.reduce((acc, s) => acc + s.qty, 0);
    const totalQty = round3(clampNonNegative ? Math.max(0, rawSum) : rawSum);
    if (totalQty <= 0 && clampNonNegative === false && sorNo !== '1.1.1') {
      if (totalQty === 0) return;
    }
    const rate = Number(rates[sorNo] ?? 0);
    const totalAmount = round2(totalQty * rate);
    groups.push({
      sn: snCounter++,
      sorNo,
      description,
      unit,
      rate,
      totalQty,
      totalAmount,
      subRows: validSubs,
      clampNonNegative,
    });
  };

  // 1. Excavation (1.1.1)
  const excSubs: SorItemGroup['subRows'] = [];
  input.excavationPits.forEach((pit) => {
    const c = Math.max(0, Number(pit.count) || 0);
    const l = Math.max(0, Number(pit.length) || 0);
    const w = Math.max(0, Number(pit.width) || 0);
    const d = Math.max(0, Number(pit.depth) || 0);
    const ex = Math.max(0, Number(pit.extra) || 0);
    if (c > 0 && l > 0 && w > 0 && d > 0) {
      excSubs.push({
        label: `  ${pit.label || 'Foundation Pit'}`,
        nos: c,
        l,
        w,
        hd: d,
        qty: calcMeasureQty(c, l, w, d),
      });
      if (ex > 0) {
        const marginNos = round3(c * (ex / 100));
        excSubs.push({
          label: `  ${pit.label || 'Pit'} - Working Space Margin (+${ex}%)`,
          nos: marginNos,
          l,
          w,
          hd: d,
          qty: calcMeasureQty(marginNos, l, w, d),
        });
      }
    }
  });
  if ((Number(input.trenchLength) || 0) > 0 && (Number(input.trenchWidth) || 0) > 0 && (Number(input.trenchDepth) || 0) > 0) {
    const tl = Number(input.trenchLength);
    const tw = Number(input.trenchWidth);
    const td = Number(input.trenchDepth);
    excSubs.push({
      label: '  Continuous Foundation Trench',
      nos: 1,
      l: tl,
      w: tw,
      hd: td,
      qty: calcMeasureQty(1, tl, tw, td),
    });
  }
  addGroup(
    '1.1.1',
    'Earth work in excavation for foundations, trenches & pits in all types of soils up to 1.5m lift & 50m lead incl. dressing & leveling',
    'Cum',
    excSubs
  );

  // 2. Formwork for Footings & Plinth Beam (2.1.1)
  const fwFootingPlinthSubs: SorItemGroup['subRows'] = [];
  input.footings.forEach((ft) => {
    const c = Math.max(0, Number(ft.count) || 0);
    const l = Math.max(0, Number(ft.length) || 0);
    const w = Math.max(0, Number(ft.width) || 0);
    const t = Math.max(0, Number(ft.thickness) || 0);
    if (c > 0 && l > 0 && w > 0 && t > 0) {
      const perim = round3(l + w);
      const nos = 2 * c;
      fwFootingPlinthSubs.push({
        label: `  Side Shuttering: ${ft.label || 'Footing'} (2×(L+W)×t)`,
        nos,
        l: perim,
        w: '',
        hd: t,
        qty: calcMeasureQty(nos, perim, '', t),
      });
    }
  });
  if ((Number(input.plinthBeamLength) || 0) > 0 && (Number(input.plinthBeamD) || 0) > 0) {
    const pbl = Number(input.plinthBeamLength);
    const pbd = Number(input.plinthBeamD);
    fwFootingPlinthSubs.push({
      label: '  Plinth Beam Side Shuttering (2 sides)',
      nos: 2,
      l: pbl,
      w: '',
      hd: pbd,
      qty: calcMeasureQty(2, pbl, '', pbd),
    });
  }
  addGroup(
    '2.1.1',
    'Centering & shuttering (formwork) for foundations, footings & plinth beams incl. strutting, propping & removal',
    'Sqm',
    fwFootingPlinthSubs
  );

  // 3. Formwork for Columns (2.1.2)
  const fwColSubs: SorItemGroup['subRows'] = [];
  input.columns.forEach((col) => {
    const c = Math.max(0, Number(col.count) || 0);
    const w = Math.max(0, Number(col.width) || 0);
    const d = Math.max(0, Number(col.depth) || 0);
    const h = Math.max(0, Number(col.height) || 0);
    if (c > 0 && w > 0 && d > 0 && h > 0) {
      const perim = round3(w + d);
      const nos = 2 * c;
      fwColSubs.push({
        label: `  Column Shuttering: ${col.label || 'Column'} (2×(W+D)×H)`,
        nos,
        l: perim,
        w: '',
        hd: h,
        qty: calcMeasureQty(nos, perim, '', h),
      });
    }
  });
  addGroup(
    '2.1.2',
    'Centering & shuttering (formwork) for RCC columns incl. vertical propping & de-shuttering',
    'Sqm',
    fwColSubs
  );

  // 4. Formwork for Slab Beam & Slabs (2.1.3)
  const fwSlabSubs: SorItemGroup['subRows'] = [];
  if ((Number(input.beamLength) || 0) > 0 && ((Number(input.beamW) || 0) > 0 || (Number(input.beamD) || 0) > 0)) {
    const bl = Number(input.beamLength);
    const bw = Number(input.beamW) || 0;
    const bd = Number(input.beamD) || 0;
    const soffitAndSides = round3(bw + 2 * bd);
    fwSlabSubs.push({
      label: '  Slab Beam Soffit & Sides (W + 2D)',
      nos: 1,
      l: bl,
      w: soffitAndSides,
      hd: '',
      qty: calcMeasureQty(1, bl, soffitAndSides, ''),
    });
  }
  input.slabs.forEach((slab) => {
    const c = Math.max(0, Number(slab.count) || 0);
    const l = Math.max(0, Number(slab.length) || 0);
    const w = Math.max(0, Number(slab.width) || 0);
    if (c > 0 && l > 0 && w > 0) {
      fwSlabSubs.push({
        label: `  Slab Soffit Shuttering: ${slab.label || 'Slab'}`,
        nos: c,
        l,
        w,
        hd: '',
        qty: calcMeasureQty(c, l, w, ''),
      });
    }
  });
  addGroup(
    '2.1.3',
    'Centering & shuttering (formwork) for RCC slab beams & suspended floor/roof slabs complete',
    'Sqm',
    fwSlabSubs
  );

  // 5. RCC Footings (3.2.1)
  const footingSubs: SorItemGroup['subRows'] = [];
  let totalFootingVol = 0;
  input.footings.forEach((ft) => {
    const c = Math.max(0, Number(ft.count) || 0);
    const l = Math.max(0, Number(ft.length) || 0);
    const w = Math.max(0, Number(ft.width) || 0);
    const t = Math.max(0, Number(ft.thickness) || 0);
    if (c > 0 && l > 0 && w > 0 && t > 0) {
      const q = calcMeasureQty(c, l, w, t);
      totalFootingVol += q;
      footingSubs.push({
        label: `  ${ft.label || 'Footing'}`,
        nos: c,
        l,
        w,
        hd: t,
        qty: q,
      });
    }
  });
  addGroup(
    '3.2.1',
    `Providing & laying RCC M-20 grade concrete (1:${input.mixS}:${input.mixA}) in Footings & Foundations (excl. formwork & steel)`,
    'Cum',
    footingSubs
  );

  // 6. RCC Plinth Beam (3.2.2)
  const pbSubs: SorItemGroup['subRows'] = [];
  let totalPbVol = 0;
  if ((Number(input.plinthBeamLength) || 0) > 0 && (Number(input.plinthBeamW) || 0) > 0 && (Number(input.plinthBeamD) || 0) > 0) {
    const pbl = Number(input.plinthBeamLength);
    const pbw = Number(input.plinthBeamW);
    const pbd = Number(input.plinthBeamD);
    totalPbVol = calcMeasureQty(1, pbl, pbw, pbd);
    pbSubs.push({
      label: '  Plinth Beam (Ground Level Tie-Beams)',
      nos: 1,
      l: pbl,
      w: pbw,
      hd: pbd,
      qty: totalPbVol,
    });
  }
  addGroup(
    '3.2.2',
    `Providing & laying RCC M-20 grade concrete (1:${input.mixS}:${input.mixA}) in Plinth Beams (excl. formwork & steel)`,
    'Cum',
    pbSubs
  );

  // 7. RCC Columns (3.2.3)
  const colSubs: SorItemGroup['subRows'] = [];
  let totalColVol = 0;
  input.columns.forEach((col) => {
    const c = Math.max(0, Number(col.count) || 0);
    const w = Math.max(0, Number(col.width) || 0);
    const d = Math.max(0, Number(col.depth) || 0);
    const h = Math.max(0, Number(col.height) || 0);
    if (c > 0 && w > 0 && d > 0 && h > 0) {
      const q = calcMeasureQty(c, w, d, h);
      totalColVol += q;
      colSubs.push({
        label: `  ${col.label || 'Column'}`,
        nos: c,
        l: w,
        w: d,
        hd: h,
        qty: q,
      });
    }
  });
  addGroup(
    '3.2.3',
    `Providing & laying RCC M-20 grade concrete (1:${input.mixS}:${input.mixA}) in RCC Columns (excl. formwork & steel)`,
    'Cum',
    colSubs
  );

  // 8. RCC Slab Beam & Slabs (3.2.4)
  const slabBeamAndSlabSubs: SorItemGroup['subRows'] = [];
  let totalSlabBeamVol = 0;
  if ((Number(input.beamLength) || 0) > 0 && (Number(input.beamW) || 0) > 0 && (Number(input.beamD) || 0) > 0) {
    const bl = Number(input.beamLength);
    const bw = Number(input.beamW);
    const bd = Number(input.beamD);
    totalSlabBeamVol = calcMeasureQty(1, bl, bw, bd);
    slabBeamAndSlabSubs.push({
      label: '  Slab Beams (Floor & Roof Level)',
      nos: 1,
      l: bl,
      w: bw,
      hd: bd,
      qty: totalSlabBeamVol,
    });
  }
  let totalSlabVol = 0;
  let totalSlabArea = 0;
  input.slabs.forEach((slab) => {
    const c = Math.max(0, Number(slab.count) || 0);
    const l = Math.max(0, Number(slab.length) || 0);
    const w = Math.max(0, Number(slab.width) || 0);
    const t = Math.max(0, Number(slab.thickness) || 0);
    if (c > 0 && l > 0 && w > 0) {
      totalSlabArea += c * l * w;
      if (t > 0) {
        const q = calcMeasureQty(c, l, w, t);
        totalSlabVol += q;
        slabBeamAndSlabSubs.push({
          label: `  ${slab.label || 'Slab'}`,
          nos: c,
          l,
          w,
          hd: t,
          qty: q,
        });
      }
    }
  });
  if ((Number(input.miscRcc) || 0) > 0) {
    const mr = Number(input.miscRcc);
    totalSlabVol += mr;
    slabBeamAndSlabSubs.push({
      label: '  Staircase / Lintels / Chajjas (Misc RCC)',
      nos: 1,
      l: mr,
      w: '',
      hd: '',
      qty: round3(mr),
    });
  }
  addGroup(
    '3.2.4',
    `Providing & laying RCC M-20 grade concrete (1:${input.mixS}:${input.mixA}) in Slab Beams, Lintels & Suspended Slabs (excl. formwork & steel)`,
    'Cum',
    slabBeamAndSlabSubs
  );

  // 9. TMT Steel Reinforcement (4.1.1)
  const totalRccVol = round3(totalFootingVol + totalPbVol + totalColVol + totalSlabBeamVol + totalSlabVol);
  const sf = Math.max(0, Number(input.steelFactor) || 0);
  if (totalRccVol > 0 && sf > 0) {
    addGroup(
      '4.1.1',
      `Providing, cutting, bending, placing & binding TMT Fe-500D reinforcement steel @ ${sf} kg/Cum of RCC`,
      'Kg',
      [
        {
          label: `  Total RCC Volume (${totalRccVol} Cum) × ${sf} kg/Cum`,
          nos: 1,
          l: totalRccVol,
          w: sf,
          hd: '',
          qty: calcMeasureQty(1, totalRccVol, sf, ''),
        },
      ]
    );
  }

  // 10. Brick Work (6.1.1) with Door/Window/Vent Deductions
  const wallLen = Math.max(0, Number(input.wallLength) || 0);
  const wallHt = Math.max(0, Number(input.wallHeight) || 0);
  const wallTh = Math.max(0, Number(input.wallThick) || 0);
  if (wallLen > 0 && wallHt > 0 && wallTh > 0) {
    const bwSubs: SorItemGroup['subRows'] = [
      {
        label: `  Gross Masonry Walls (${fCount} Floor${fCount > 1 ? 's' : ''})`,
        nos: fCount,
        l: wallLen,
        w: wallTh,
        hd: wallHt,
        qty: calcMeasureQty(fCount, wallLen, wallTh, wallHt),
      },
    ];
    input.doorsList.forEach((d) => {
      const c = Math.max(0, Number(d.count) || 0);
      const w = Math.max(0, Number(d.width) || 0);
      const h = Math.max(0, Number(d.height) || 0);
      if (c > 0 && w > 0 && h > 0) {
        bwSubs.push({
          label: `  Deduction: ${d.label || 'Door'}`,
          nos: -c,
          l: w,
          w: wallTh,
          hd: h,
          qty: calcMeasureQty(-c, w, wallTh, h),
        });
      }
    });
    input.windowsList.forEach((win) => {
      const c = Math.max(0, Number(win.count) || 0);
      const w = Math.max(0, Number(win.width) || 0);
      const h = Math.max(0, Number(win.height) || 0);
      if (c > 0 && w > 0 && h > 0) {
        bwSubs.push({
          label: `  Deduction: ${win.label || 'Window'}`,
          nos: -c,
          l: w,
          w: wallTh,
          hd: h,
          qty: calcMeasureQty(-c, w, wallTh, h),
        });
      }
    });
    input.ventsList.forEach((v) => {
      const c = Math.max(0, Number(v.count) || 0);
      const w = Math.max(0, Number(v.width) || 0);
      const h = Math.max(0, Number(v.height) || 0);
      if (c > 0 && w > 0 && h > 0) {
        bwSubs.push({
          label: `  Deduction: ${v.label || 'Ventilator'}`,
          nos: -c,
          l: w,
          w: wallTh,
          hd: h,
          qty: calcMeasureQty(-c, w, wallTh, h),
        });
      }
    });
    addGroup(
      '6.1.1',
      `Brick work with well burnt clay / fly-ash bricks in Cement Mortar 1:${input.mortarS} in superstructure incl. scaffolding & curing`,
      'Cum',
      bwSubs,
      true
    );
  }

  // 11. Doors (8.1.1)
  const doorSubs: SorItemGroup['subRows'] = [];
  input.doorsList.forEach((d) => {
    const c = Math.max(0, Number(d.count) || 0);
    const w = Math.max(0, Number(d.width) || 0);
    const h = Math.max(0, Number(d.height) || 0);
    if (c > 0 && w > 0 && h > 0) {
      doorSubs.push({
        label: `  ${d.label || 'Door'}`,
        nos: c,
        l: w,
        w: '',
        hd: h,
        qty: calcMeasureQty(c, w, '', h),
      });
    }
  });
  addGroup(
    '8.1.1',
    'Providing & fixing Door frames with 35mm flush/panelled shutters, hinges, aldrops & hardware complete',
    'Sqm',
    doorSubs
  );

  // 12. Windows (8.2.1)
  const winSubs: SorItemGroup['subRows'] = [];
  input.windowsList.forEach((win) => {
    const c = Math.max(0, Number(win.count) || 0);
    const w = Math.max(0, Number(win.width) || 0);
    const h = Math.max(0, Number(win.height) || 0);
    if (c > 0 && w > 0 && h > 0) {
      winSubs.push({
        label: `  ${win.label || 'Window'}`,
        nos: c,
        l: w,
        w: '',
        hd: h,
        qty: calcMeasureQty(c, w, '', h),
      });
    }
  });
  addGroup(
    '8.2.1',
    'Providing & fixing glazed Aluminium / MS steel Windows with 4mm glass panes & safety grills complete',
    'Sqm',
    winSubs
  );

  // 13. Ventilators (8.3.1)
  const ventSubs: SorItemGroup['subRows'] = [];
  input.ventsList.forEach((v) => {
    const c = Math.max(0, Number(v.count) || 0);
    const w = Math.max(0, Number(v.width) || 0);
    const h = Math.max(0, Number(v.height) || 0);
    if (c > 0 && w > 0 && h > 0) {
      ventSubs.push({
        label: `  ${v.label || 'Ventilator'}`,
        nos: c,
        l: w,
        w: '',
        hd: h,
        qty: calcMeasureQty(c, w, '', h),
      });
    }
  });
  addGroup(
    '8.3.1',
    'Providing & fixing Ventilators with adjustable glass louvers, MS grill & exhaust provision complete',
    'Sqm',
    ventSubs
  );

  // 14. Plastering (11.1.1) : 2 * L * H * Floors - Openings
  let netPlasterArea = 0;
  if (wallLen > 0 && wallHt > 0) {
    const plasterSubs: SorItemGroup['subRows'] = [
      {
        label: `  Both Faces Wall Plaster (2 × L × H × ${fCount} Floor${fCount > 1 ? 's' : ''})`,
        nos: 2 * fCount,
        l: wallLen,
        w: '',
        hd: wallHt,
        qty: calcMeasureQty(2 * fCount, wallLen, '', wallHt),
      },
    ];
    let openingsTotal = 0;
    input.doorsList.forEach((d) => {
      const c = Math.max(0, Number(d.count) || 0);
      const w = Math.max(0, Number(d.width) || 0);
      const h = Math.max(0, Number(d.height) || 0);
      if (c > 0 && w > 0 && h > 0) {
        const q = calcMeasureQty(-c, w, '', h);
        openingsTotal += Math.abs(q);
        plasterSubs.push({
          label: `  Deduction: ${d.label || 'Door'}`,
          nos: -c,
          l: w,
          w: '',
          hd: h,
          qty: q,
        });
      }
    });
    input.windowsList.forEach((win) => {
      const c = Math.max(0, Number(win.count) || 0);
      const w = Math.max(0, Number(win.width) || 0);
      const h = Math.max(0, Number(win.height) || 0);
      if (c > 0 && w > 0 && h > 0) {
        const q = calcMeasureQty(-c, w, '', h);
        openingsTotal += Math.abs(q);
        plasterSubs.push({
          label: `  Deduction: ${win.label || 'Window'}`,
          nos: -c,
          l: w,
          w: '',
          hd: h,
          qty: q,
        });
      }
    });
    input.ventsList.forEach((v) => {
      const c = Math.max(0, Number(v.count) || 0);
      const w = Math.max(0, Number(v.width) || 0);
      const h = Math.max(0, Number(v.height) || 0);
      if (c > 0 && w > 0 && h > 0) {
        const q = calcMeasureQty(-c, w, '', h);
        openingsTotal += Math.abs(q);
        plasterSubs.push({
          label: `  Deduction: ${v.label || 'Ventilator'}`,
          nos: -c,
          l: w,
          w: '',
          hd: h,
          qty: q,
        });
      }
    });
    netPlasterArea = round3(Math.max(0, 2 * fCount * wallLen * wallHt - openingsTotal));
    addGroup(
      '11.1.1',
      `Providing & making ${Number(input.plasterThick) || 12}mm thick cement plaster in CM 1:4 / 1:5 on brick walls (2×L×H − Openings)`,
      'Sqm',
      plasterSubs,
      true
    );
  }

  // 15. Vitrified Floor Tiles (12.1.1)
  const floorSubs: SorItemGroup['subRows'] = [];
  if ((Number(input.floorArea) || 0) > 0) {
    const fa = Number(input.floorArea);
    floorSubs.push({
      label: '  Custom Floor Tiles Area',
      nos: 1,
      l: fa,
      w: '',
      hd: '',
      qty: round3(fa),
    });
  } else if (totalSlabArea > 0) {
    input.slabs.forEach((slab) => {
      const c = Math.max(0, Number(slab.count) || 0);
      const l = Math.max(0, Number(slab.length) || 0);
      const w = Math.max(0, Number(slab.width) || 0);
      if (c > 0 && l > 0 && w > 0) {
        floorSubs.push({
          label: `  Floor Area from ${slab.label || 'Slab'}`,
          nos: c,
          l,
          w,
          hd: '',
          qty: calcMeasureQty(c, l, w, ''),
        });
      }
    });
  } else if ((Number(input.builtAreaPerFloor) || 0) > 0) {
    const ba = Number(input.builtAreaPerFloor);
    floorSubs.push({
      label: `  Built-up Floor Area (${fCount} Floor${fCount > 1 ? 's' : ''})`,
      nos: fCount,
      l: ba,
      w: '',
      hd: '',
      qty: calcMeasureQty(fCount, ba, '', ''),
    });
  }
  addGroup(
    '12.1.1',
    'Providing & laying Vitrified Floor Tiles (600×600mm) over 20mm CM 1:4 bed & neat cement slurry with white cement grouting',
    'Sqm',
    floorSubs
  );

  // 16. Ceramic Wall Dado Tiles (12.2.1)
  if ((Number(input.wallTilesArea) || 0) > 0) {
    const wta = Number(input.wallTilesArea);
    addGroup(
      '12.2.1',
      'Providing & laying Ceramic Glazed Wall Dado Tiles in bathrooms & kitchens over 12mm CM 1:3 bed',
      'Sqm',
      [
        {
          label: '  Bathroom & Kitchen Wall Dado Tiles',
          nos: 1,
          l: wta,
          w: '',
          hd: '',
          qty: round3(wta),
        },
      ]
    );
  }

  // 17. Painting (13.1.1)
  const coats = Math.max(0, Number(input.paintCoats) || 0);
  if (netPlasterArea > 0 && coats > 0) {
    addGroup(
      '13.1.1',
      `Providing & applying acrylic emulsion wall paint (${coats} coat${coats > 1 ? 's' : ''} over primer & putty) on plastered walls`,
      'Sqm',
      [
        {
          label: `  Net Plastered Wall Area × ${coats} Coat(s)`,
          nos: coats,
          l: netPlasterArea,
          w: '',
          hd: '',
          qty: calcMeasureQty(coats, netPlasterArea, '', ''),
        },
      ]
    );
  }

  // 18. Waterproofing (14.1.1)
  if ((Number(input.waterproofArea) || 0) > 0) {
    const wpa = Number(input.waterproofArea);
    addGroup(
      '14.1.1',
      'Providing & laying integral cement-based Waterproofing treatment for sunken toilets & terrace slab',
      'Sqm',
      [
        {
          label: '  Bathrooms / Sunken & Terrace Waterproofing',
          nos: 1,
          l: wpa,
          w: '',
          hd: '',
          qty: round3(wpa),
        },
      ]
    );
  }

  // 19. Internal Electrification (15.1.1)
  if ((Number(input.electricalPoints) || 0) > 0) {
    const ep = Number(input.electricalPoints);
    addGroup(
      '15.1.1',
      'Internal point wiring in concealed PVC conduit with copper FRLS wire & modular switches (CG PWD E&M SOR)',
      'Point',
      [
        {
          label: '  Light, Fan & Power Socket Points',
          nos: ep,
          l: '',
          w: '',
          hd: '',
          qty: ep,
        },
      ]
    );
  }

  // 20. Plumbing & Sanitary (16.1.1)
  if ((Number(input.plumbingFixtures) || 0) > 0) {
    const pf = Number(input.plumbingFixtures);
    addGroup(
      '16.1.1',
      'Providing & fixing CPVC/PVC plumbing lines, traps, bib cocks, WC & wash basin sanitary fixtures',
      'Each',
      [
        {
          label: '  Sanitary & Plumbing Fixtures',
          nos: pf,
          l: '',
          w: '',
          hd: '',
          qty: pf,
        },
      ]
    );
  }

  // Flatten groups into display rows
  const rows: SorMeasurementRow[] = [];
  groups.forEach((grp) => {
    if (grp.subRows.length === 1) {
      const s = grp.subRows[0];
      rows.push({
        rowType: 'single',
        sn: grp.sn,
        sorNo: grp.sorNo,
        description: `${grp.description} [${s.label.trim()}]`,
        nos: s.nos,
        l: s.l,
        w: s.w,
        hd: s.hd,
        qty: grp.totalQty,
        rate: grp.rate,
        unit: grp.unit,
        amount: grp.totalAmount,
        clampNonNegative: grp.clampNonNegative,
      });
    } else {
      rows.push({
        rowType: 'header',
        sn: grp.sn,
        sorNo: grp.sorNo,
        description: grp.description,
        nos: '',
        l: '',
        w: '',
        hd: '',
        qty: '',
        rate: '',
        unit: grp.unit,
        amount: '',
      });
      grp.subRows.forEach((s) => {
        rows.push({
          rowType: 'sub',
          sn: '',
          sorNo: '',
          description: s.label,
          nos: s.nos,
          l: s.l,
          w: s.w,
          hd: s.hd,
          qty: s.qty,
          rate: '',
          unit: grp.unit,
          amount: '',
        });
      });
      rows.push({
        rowType: 'subtotal',
        sn: '',
        sorNo: '',
        description: `Total Quantity for SOR ${grp.sorNo}`,
        nos: '',
        l: '',
        w: '',
        hd: '',
        qty: grp.totalQty,
        rate: grp.rate,
        unit: grp.unit,
        amount: grp.totalAmount,
        clampNonNegative: grp.clampNonNegative,
      });
    }
  });

  const sorSubtotal = round2(groups.reduce((sum, g) => sum + g.totalAmount, 0));
  const contingencyPct = Math.max(0, Number(input.contingencyPct) || 0);
  const contingencyAmt = round2((sorSubtotal * contingencyPct) / 100);
  const sorGrandTotal = round2(sorSubtotal + contingencyAmt);

  return {
    groups,
    rows,
    sorSubtotal,
    contingencyPct,
    contingencyAmt,
    sorGrandTotal,
  };
}

export interface MaterialAbstractExport {
  brickQty: number;
  cementBags: number;
  sandCum: number;
  aggCum: number;
  steelKg: number;
  totalMaterialCost: number;
  totalLabourCost: number;
  wastagePct: number;
  cementBreakdown: {
    footingVol: number;
    footingBags: number;
    colVol: number;
    colBags: number;
    plinthBeamVol: number;
    plinthBeamBags: number;
    slabBeamVol: number;
    slabBeamBags: number;
    slabVol: number;
    slabBags: number;
    brickworkVol: number;
    brickworkBags: number;
    plasterArea: number;
    plasterBags: number;
    tilesArea: number;
    tilesBags: number;
    totalBagsBeforeWastage: number;
  };
}

// ---------- STYLING HELPERS FOR OFFICIAL PWD EXCEL SHEETS ----------
const BORDER_DARK = { style: 'thin', color: { rgb: '334155' } } as const;
const BORDER_MED_TEAL = { style: 'medium', color: { rgb: '0F766E' } } as const;
const BORDER_THICK_TEAL = { style: 'thick', color: { rgb: '0F766E' } } as const;
const BORDER_SUBTLE = { style: 'thin', color: { rgb: '94A3B8' } } as const;

type BorderDef = NonNullable<XLSX.CellStyle['border']>;

const FULL_THIN_BORDER: BorderDef = {
  top: BORDER_DARK,
  bottom: BORDER_DARK,
  left: BORDER_DARK,
  right: BORDER_DARK,
};

const HEADER_CELL_BORDER: BorderDef = {
  top: BORDER_MED_TEAL,
  bottom: BORDER_MED_TEAL,
  left: { style: 'thin', color: { rgb: 'E2E8F0' } },
  right: { style: 'thin', color: { rgb: 'E2E8F0' } },
};

const ITEM_HEAD_BORDER: BorderDef = {
  top: BORDER_MED_TEAL,
  bottom: BORDER_SUBTLE,
  left: BORDER_DARK,
  right: BORDER_DARK,
};

const SUBTOTAL_CELL_BORDER: BorderDef = {
  top: BORDER_DARK,
  bottom: BORDER_MED_TEAL,
  left: BORDER_DARK,
  right: BORDER_DARK,
};

const GRAND_TOTAL_BORDER: BorderDef = {
  top: BORDER_MED_TEAL,
  bottom: BORDER_THICK_TEAL,
  left: BORDER_MED_TEAL,
  right: BORDER_MED_TEAL,
};

function applyStyleRange(
  ws: XLSX.WorkSheet,
  rStart: number,
  cStart: number,
  rEnd: number,
  cEnd: number,
  styleFactory: (r: number, c: number) => XLSX.CellStyle
) {
  for (let r = rStart; r <= rEnd; r++) {
    for (let c = cStart; c <= cEnd; c++) {
      const addr = XLSX.utils.encode_cell({ r, c });
      if (!ws[addr]) {
        ws[addr] = { t: 's', v: '' };
      }
      ws[addr].s = styleFactory(r, c);
    }
  }
}

export function downloadCgPwdSorExcel(
  input: CgPwdSorInput,
  sorData: CgPwdSorSheetData,
  materialAbstract?: MaterialAbstractExport
) {
  const wb = XLSX.utils.book_new();

  // =========================================================================
  // SHEET 1: PWD MEASUREMENT & ABSTRACT SHEET (CG PWD BUILDING SOR)
  // =========================================================================
  const wsData: any[][] = [
    ['GOVERNMENT OF CHHATTISGARH · PUBLIC WORKS DEPARTMENT (CG PWD) BUILDING SOR ESTIMATE'],
    ['DETAILED MEASUREMENT BOOK (M.B.) & ABSTRACT OF COST SHEET (METRIC UNITS)'],
    [
      `Name of Work / Project: ${input.projectName || 'Building Project'}`,
      '',
      `Building Type: ${input.buildingType} | Floors: ${input.floors}`,
      `Plot: ${input.plotL}m × ${input.plotW}m`,
      '',
      '',
      '',
      `Area/Floor: ${input.builtAreaPerFloor} Sqm`,
      '',
      `Date: ${new Date().toLocaleDateString('en-IN')}`,
      '',
    ],
    [],
    [
      'S.N.',
      'SOR NO',
      'DESCRIPTION OF ITEM (CG PWD BUILDING SOR)',
      'MEASUREMENT',
      '',
      '',
      '',
      'QUANTITY',
      'RATE (₹)',
      'UNIT',
      'AMOUNT (₹)',
    ],
    ['', '', '', 'NOS', 'L (m)', 'W (m)', 'H/D (m)', '', '', '', ''],
  ];

  const HEADER_ROW_COUNT = 6; // 0-indexed rows 0..5, data starts at row index 6 (Excel Row 7)
  let currentExcelRow = HEADER_ROW_COUNT + 1;
  let currentSubStartRow = 0;

  interface RowMeta {
    excelRow: number;
    kind: 'single' | 'header' | 'sub' | 'subtotal' | 'total' | 'contingency' | 'grand';
    isNegative?: boolean;
  }
  const rowMetas: RowMeta[] = [];
  const abstractLinks: {
    sn: number;
    sorNo: string;
    description: string;
    qtyCell: string;
    rateCell: string;
    unit: string;
    amtCell: string;
    qtyVal: number;
    rateVal: number;
    amtVal: number;
  }[] = [];

  let activeGroup: SorItemGroup | null = null;
  let groupCursor = 0;

  sorData.rows.forEach((r) => {
    const rowIdx = currentExcelRow;
    if (r.rowType === 'single') {
      const grp = sorData.groups[groupCursor++];
      const qtyFormula = `ROUND(D${rowIdx}*IF(E${rowIdx}="",1,E${rowIdx})*IF(F${rowIdx}="",1,F${rowIdx})*IF(G${rowIdx}="",1,G${rowIdx}),3)`;
      const amtFormula = `ROUND(H${rowIdx}*I${rowIdx},2)`;
      wsData.push([
        r.sn,
        r.sorNo,
        r.description,
        r.nos,
        r.l,
        r.w,
        r.hd,
        { t: 'n', f: qtyFormula, v: typeof r.qty === 'number' ? r.qty : 0 },
        r.rate,
        r.unit,
        { t: 'n', f: amtFormula, v: typeof r.amount === 'number' ? r.amount : 0 },
      ]);
      rowMetas.push({ excelRow: rowIdx, kind: 'single' });
      if (grp) {
        abstractLinks.push({
          sn: grp.sn,
          sorNo: grp.sorNo,
          description: grp.description,
          qtyCell: `H${rowIdx}`,
          rateCell: `I${rowIdx}`,
          unit: grp.unit,
          amtCell: `K${rowIdx}`,
          qtyVal: grp.totalQty,
          rateVal: grp.rate,
          amtVal: grp.totalAmount,
        });
      }
    } else if (r.rowType === 'header') {
      activeGroup = sorData.groups[groupCursor++] || null;
      currentSubStartRow = rowIdx + 1;
      wsData.push([
        r.sn,
        r.sorNo,
        r.description,
        '',
        '',
        '',
        '',
        '',
        '',
        r.unit,
        '',
      ]);
      rowMetas.push({ excelRow: rowIdx, kind: 'header' });
    } else if (r.rowType === 'sub') {
      const qtyFormula = `ROUND(D${rowIdx}*IF(E${rowIdx}="",1,E${rowIdx})*IF(F${rowIdx}="",1,F${rowIdx})*IF(G${rowIdx}="",1,G${rowIdx}),3)`;
      wsData.push([
        '',
        '',
        r.description,
        r.nos,
        r.l,
        r.w,
        r.hd,
        { t: 'n', f: qtyFormula, v: typeof r.qty === 'number' ? r.qty : 0 },
        '',
        r.unit,
        '',
      ]);
      rowMetas.push({
        excelRow: rowIdx,
        kind: 'sub',
        isNegative: typeof r.nos === 'number' && r.nos < 0,
      });
    } else if (r.rowType === 'subtotal') {
      const subEndRow = rowIdx - 1;
      const sumExpr = `SUM(H${currentSubStartRow}:H${subEndRow})`;
      const qtyFormula = r.clampNonNegative
        ? `ROUND(MAX(0,${sumExpr}),3)`
        : `ROUND(${sumExpr},3)`;
      const amtFormula = `ROUND(H${rowIdx}*I${rowIdx},2)`;
      wsData.push([
        '',
        '',
        r.description,
        '',
        '',
        '',
        '',
        { t: 'n', f: qtyFormula, v: typeof r.qty === 'number' ? r.qty : 0 },
        r.rate,
        r.unit,
        { t: 'n', f: amtFormula, v: typeof r.amount === 'number' ? r.amount : 0 },
      ]);
      rowMetas.push({ excelRow: rowIdx, kind: 'subtotal' });
      if (activeGroup) {
        abstractLinks.push({
          sn: activeGroup.sn,
          sorNo: activeGroup.sorNo,
          description: activeGroup.description,
          qtyCell: `H${rowIdx}`,
          rateCell: `I${rowIdx}`,
          unit: activeGroup.unit,
          amtCell: `K${rowIdx}`,
          qtyVal: activeGroup.totalQty,
          rateVal: activeGroup.rate,
          amtVal: activeGroup.totalAmount,
        });
      }
    }
    currentExcelRow++;
  });

  const dataEndRow = currentExcelRow - 1;
  const subtotalRow = currentExcelRow;
  const subtotalFormula =
    dataEndRow >= HEADER_ROW_COUNT + 1
      ? `ROUND(SUM(K${HEADER_ROW_COUNT + 1}:K${dataEndRow}),2)`
      : '0';

  wsData.push([
    '',
    '',
    'TOTAL ESTIMATED COST AS PER CG PWD BUILDING SOR (SUBTOTAL)',
    '',
    '',
    '',
    '',
    '',
    '',
    'INR',
    { t: 'n', f: subtotalFormula, v: sorData.sorSubtotal },
  ]);
  rowMetas.push({ excelRow: subtotalRow, kind: 'total' });
  currentExcelRow++;

  const contRow = currentExcelRow;
  wsData.push([
    '',
    '',
    `Add: Contingency & Work-Charged Margin (${sorData.contingencyPct}%)`,
    '',
    '',
    '',
    '',
    '',
    `${sorData.contingencyPct}%`,
    '%',
    {
      t: 'n',
      f: `ROUND(K${subtotalRow}*${sorData.contingencyPct}/100,2)`,
      v: sorData.contingencyAmt,
    },
  ]);
  rowMetas.push({ excelRow: contRow, kind: 'contingency' });
  currentExcelRow++;

  const grandRow = currentExcelRow;
  wsData.push([
    '',
    '',
    'GRAND TOTAL PROJECT ESTIMATE (CG PWD BUILDING SOR)',
    '',
    '',
    '',
    '',
    '',
    '',
    'INR',
    {
      t: 'n',
      f: `ROUND(K${subtotalRow}+K${contRow},2)`,
      v: sorData.sorGrandTotal,
    },
  ]);
  rowMetas.push({ excelRow: grandRow, kind: 'grand' });
  currentExcelRow++;

  // Blank spacer + PWD Signatory Footer
  wsData.push([]);
  wsData.push([
    'Prepared By (Site Engineer)',
    '',
    '',
    'Checked By (Sub-Engineer / S.D.O.)',
    '',
    '',
    '',
    'Approved By (Executive Engineer)',
    '',
    '',
    '',
  ]);

  const ws1 = XLSX.utils.aoa_to_sheet(wsData);

  // Merges for Sheet 1
  const merges1: XLSX.Range[] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 10 } }, // Main Title
    { s: { r: 1, c: 0 }, e: { r: 1, c: 10 } }, // Subtitle
    { s: { r: 2, c: 0 }, e: { r: 2, c: 1 } },  // Project name
    { s: { r: 2, c: 3 }, e: { r: 2, c: 6 } },  // Plot
    { s: { r: 2, c: 7 }, e: { r: 2, c: 8 } },  // Built-up area
    { s: { r: 2, c: 9 }, e: { r: 2, c: 10 } }, // Date
    // Table Header 2-Row Merges (rows 4 & 5, 0-indexed)
    { s: { r: 4, c: 0 }, e: { r: 5, c: 0 } },  // S.N.
    { s: { r: 4, c: 1 }, e: { r: 5, c: 1 } },  // SOR NO
    { s: { r: 4, c: 2 }, e: { r: 5, c: 2 } },  // DESCRIPTION
    { s: { r: 4, c: 3 }, e: { r: 4, c: 6 } },  // MEASUREMENT
    { s: { r: 4, c: 7 }, e: { r: 5, c: 7 } },  // QUANTITY
    { s: { r: 4, c: 8 }, e: { r: 5, c: 8 } },  // RATE
    { s: { r: 4, c: 9 }, e: { r: 5, c: 9 } },  // UNIT
    { s: { r: 4, c: 10 }, e: { r: 5, c: 10 } }, // AMOUNT
  ];

  // Merge label cells in Total / Contingency / Grand Total rows (cols A..I or A..H)
  merges1.push(
    { s: { r: subtotalRow - 1, c: 0 }, e: { r: subtotalRow - 1, c: 8 } },
    { s: { r: contRow - 1, c: 0 }, e: { r: contRow - 1, c: 7 } },
    { s: { r: grandRow - 1, c: 0 }, e: { r: grandRow - 1, c: 8 } },
    // Signatory row
    { s: { r: grandRow + 1, c: 0 }, e: { r: grandRow + 1, c: 2 } },
    { s: { r: grandRow + 1, c: 3 }, e: { r: grandRow + 1, c: 6 } },
    { s: { r: grandRow + 1, c: 7 }, e: { r: grandRow + 1, c: 10 } }
  );
  ws1['!merges'] = merges1;

  // Apply Professional Styling + Full Drawn Borders to Sheet 1
  // 1) Title Row (r=0)
  applyStyleRange(ws1, 0, 0, 0, 10, () => ({
    fill: { fgColor: { rgb: '0F4C5C' } },
    font: { name: 'Calibri', sz: 13, bold: true, color: { rgb: 'FFFFFF' } },
    alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
    border: { top: BORDER_MED_TEAL, bottom: BORDER_DARK, left: BORDER_MED_TEAL, right: BORDER_MED_TEAL },
  }));

  // 2) Subtitle Row (r=1)
  applyStyleRange(ws1, 1, 0, 1, 10, () => ({
    fill: { fgColor: { rgb: '136F63' } },
    font: { name: 'Calibri', sz: 11, bold: true, color: { rgb: 'FEF08A' } },
    alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
    border: { top: BORDER_DARK, bottom: BORDER_MED_TEAL, left: BORDER_MED_TEAL, right: BORDER_MED_TEAL },
  }));

  // 3) Project Info Bar (r=2)
  applyStyleRange(ws1, 2, 0, 2, 10, () => ({
    fill: { fgColor: { rgb: 'F0FDFA' } },
    font: { name: 'Calibri', sz: 10, bold: true, color: { rgb: '0F172A' } },
    alignment: { horizontal: 'left', vertical: 'center', wrapText: true },
    border: FULL_THIN_BORDER,
  }));

  // 4) Table Headers (r=4..5)
  applyStyleRange(ws1, 4, 0, 5, 10, (r, c) => {
    const isMeasureGroup = r === 4 && c >= 3 && c <= 6;
    const isMeasureSub = r === 5 && c >= 3 && c <= 6;
    return {
      fill: {
        fgColor: {
          rgb: isMeasureGroup ? '115E59' : isMeasureSub ? '134E4A' : '0F766E',
        },
      },
      font: {
        name: 'Calibri',
        sz: 10,
        bold: true,
        color: { rgb: isMeasureGroup ? 'FEF08A' : 'FFFFFF' },
      },
      alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
      border: HEADER_CELL_BORDER,
    };
  });

  // 5) Data & Total Rows
  const ws1RowsConfig: XLSX.RowInfo[] = [
    { hpt: 28 }, // r0 title
    { hpt: 22 }, // r1 subtitle
    { hpt: 24 }, // r2 project metadata
    { hpt: 8 },  // r3 spacer
    { hpt: 22 }, // r4 header top
    { hpt: 20 }, // r5 header sub
  ];

  rowMetas.forEach((meta) => {
    const r = meta.excelRow - 1; // 0-indexed

    if (meta.kind === 'header') {
      ws1RowsConfig[r] = { hpt: 30 };
      applyStyleRange(ws1, r, 0, r, 10, (_rr, c) => ({
        fill: { fgColor: { rgb: 'E6FFFA' } },
        font: {
          name: 'Calibri',
          sz: 10,
          bold: true,
          color: { rgb: c === 1 ? '0369A1' : '0F172A' },
        },
        alignment: {
          horizontal: c === 0 || c === 1 || c === 9 ? 'center' : 'left',
          vertical: 'center',
          wrapText: true,
        },
        border: ITEM_HEAD_BORDER,
      }));
    } else if (meta.kind === 'sub') {
      ws1RowsConfig[r] = { hpt: 20 };
      applyStyleRange(ws1, r, 0, r, 10, (_rr, c) => {
        const isNum = c >= 3 && c <= 7;
        const align =
          c === 0 || c === 1 || c === 9
            ? 'center'
            : c >= 3 && c <= 6
              ? 'center'
              : c === 7 || c === 8 || c === 10
                ? 'right'
                : 'left';
        return {
          fill: { fgColor: { rgb: meta.isNegative ? 'FEF2F2' : 'FFFFFF' } },
          font: {
            name: 'Calibri',
            sz: 10,
            bold: false,
            italic: !!meta.isNegative,
            color: { rgb: meta.isNegative ? 'B91C1C' : '1E293B' },
          },
          alignment: { horizontal: align, vertical: 'center', wrapText: true },
          numFmt: isNum ? (c === 3 ? '0.##' : c === 7 ? '#,##0.000' : '0.00') : undefined,
          border: FULL_THIN_BORDER,
        };
      });
    } else if (meta.kind === 'subtotal') {
      ws1RowsConfig[r] = { hpt: 22 };
      applyStyleRange(ws1, r, 0, r, 10, (_rr, c) => {
        const align =
          c === 0 || c === 1 || c === 9
            ? 'center'
            : c === 7 || c === 8 || c === 10
              ? 'right'
              : 'left';
        return {
          fill: { fgColor: { rgb: 'ECFDF5' } },
          font: {
            name: 'Calibri',
            sz: 10,
            bold: true,
            color: { rgb: c === 10 ? '065F46' : '0F172A' },
          },
          alignment: { horizontal: align, vertical: 'center', wrapText: true },
          numFmt: c === 7 ? '#,##0.000' : c === 8 ? '#,##0.00' : c === 10 ? '"₹"#,##0.00' : undefined,
          border: SUBTOTAL_CELL_BORDER,
        };
      });
    } else if (meta.kind === 'single') {
      ws1RowsConfig[r] = { hpt: 28 };
      applyStyleRange(ws1, r, 0, r, 10, (_rr, c) => {
        const align =
          c === 0 || c === 1 || c === 9 || (c >= 3 && c <= 6)
            ? 'center'
            : c === 7 || c === 8 || c === 10
              ? 'right'
              : 'left';
        return {
          fill: { fgColor: { rgb: 'FFFFFF' } },
          font: {
            name: 'Calibri',
            sz: 10,
            bold: c === 0 || c === 1 || c === 7 || c === 10,
            color: { rgb: c === 1 ? '0369A1' : c === 10 ? '065F46' : '0F172A' },
          },
          alignment: { horizontal: align, vertical: 'center', wrapText: true },
          numFmt:
            c === 3
              ? '0.##'
              : c >= 4 && c <= 6
                ? '0.00'
                : c === 7
                  ? '#,##0.000'
                  : c === 8
                    ? '#,##0.00'
                    : c === 10
                      ? '"₹"#,##0.00'
                      : undefined,
          border: {
            top: BORDER_MED_TEAL,
            bottom: BORDER_MED_TEAL,
            left: BORDER_DARK,
            right: BORDER_DARK,
          },
        };
      });
    } else if (meta.kind === 'total') {
      ws1RowsConfig[r] = { hpt: 24 };
      applyStyleRange(ws1, r, 0, r, 10, (_rr, c) => ({
        fill: { fgColor: { rgb: 'E0F2FE' } },
        font: { name: 'Calibri', sz: 11, bold: true, color: { rgb: '0C4A6E' } },
        alignment: { horizontal: c === 9 ? 'center' : 'right', vertical: 'center' },
        numFmt: c === 10 ? '"₹"#,##0.00' : undefined,
        border: SUBTOTAL_CELL_BORDER,
      }));
    } else if (meta.kind === 'contingency') {
      ws1RowsConfig[r] = { hpt: 21 };
      applyStyleRange(ws1, r, 0, r, 10, (_rr, c) => ({
        fill: { fgColor: { rgb: 'F8FAFC' } },
        font: { name: 'Calibri', sz: 10, bold: false, color: { rgb: '334155' } },
        alignment: { horizontal: c === 8 || c === 9 ? 'center' : 'right', vertical: 'center' },
        numFmt: c === 10 ? '"₹"#,##0.00' : undefined,
        border: FULL_THIN_BORDER,
      }));
    } else if (meta.kind === 'grand') {
      ws1RowsConfig[r] = { hpt: 28 };
      applyStyleRange(ws1, r, 0, r, 10, (_rr, c) => ({
        fill: { fgColor: { rgb: 'CCFBF1' } },
        font: { name: 'Calibri', sz: 12, bold: true, color: { rgb: '134E4A' } },
        alignment: { horizontal: c === 9 ? 'center' : 'right', vertical: 'center' },
        numFmt: c === 10 ? '"₹"#,##0.00' : undefined,
        border: GRAND_TOTAL_BORDER,
      }));
    }
  });

  // Signatory row styling
  ws1RowsConfig[grandRow] = { hpt: 24 };
  ws1RowsConfig[grandRow + 1] = { hpt: 28 };
  applyStyleRange(ws1, grandRow + 1, 0, grandRow + 1, 10, () => ({
    font: { name: 'Calibri', sz: 10, bold: true, color: { rgb: '334155' } },
    alignment: { horizontal: 'center', vertical: 'bottom' },
    border: { top: BORDER_DARK },
  }));

  ws1['!rows'] = ws1RowsConfig;
  ws1['!cols'] = [
    { wch: 7 },   // S.N.
    { wch: 11 },  // SOR NO
    { wch: 56 },  // Description
    { wch: 10 },  // NOS
    { wch: 10 },  // L
    { wch: 10 },  // W
    { wch: 10 },  // H/D
    { wch: 14 },  // QUANTITY
    { wch: 13 },  // RATE
    { wch: 9 },   // UNIT
    { wch: 18 },  // AMOUNT
  ];

  // Landscape Print Page Setup so columns fit cleanly on 1 page wide
  (ws1 as any)['!pageSetup'] = { orientation: 'landscape', paperSize: 9, fitToWidth: 1, fitToHeight: 0 };

  XLSX.utils.book_append_sheet(wb, ws1, 'CG PWD Measurement Sheet');

  // =========================================================================
  // SHEET 2: ABSTRACT OF COST (LINKED DIRECTLY TO MEASUREMENT SHEET)
  // =========================================================================
  const absData: any[][] = [
    ['CHHATTISGARH PWD (CG PWD) BUILDING SOR - ABSTRACT OF ESTIMATED COST'],
    [`Project: ${input.projectName || 'Building Project'} | ${input.buildingType} | ${input.floors} Floor(s)`],
    [],
    ['S.N.', 'SOR NO', 'DESCRIPTION OF ITEM (CG PWD BUILDING SOR)', 'QUANTITY', 'UNIT', 'RATE (₹)', 'AMOUNT (₹)'],
  ];

  const absStartRow = 5; // 1-based Excel row for first item
  abstractLinks.forEach((lnk) => {
    absData.push([
      lnk.sn,
      lnk.sorNo,
      lnk.description,
      { t: 'n', f: `'CG PWD Measurement Sheet'!${lnk.qtyCell}`, v: lnk.qtyVal },
      lnk.unit,
      { t: 'n', f: `'CG PWD Measurement Sheet'!${lnk.rateCell}`, v: lnk.rateVal },
      { t: 'n', f: `'CG PWD Measurement Sheet'!${lnk.amtCell}`, v: lnk.amtVal },
    ]);
  });

  const absEndRow = absStartRow + abstractLinks.length - 1;
  const absSubRow = absEndRow + 1;
  absData.push([
    '',
    '',
    'TOTAL ESTIMATED COST (CG PWD BUILDING SOR)',
    '',
    'INR',
    '',
    {
      t: 'n',
      f: absEndRow >= absStartRow ? `ROUND(SUM(G${absStartRow}:G${absEndRow}),2)` : '0',
      v: sorData.sorSubtotal,
    },
  ]);

  const absContRow = absSubRow + 1;
  absData.push([
    '',
    '',
    `Add: Contingency & Work-Charged Margin (${sorData.contingencyPct}%)`,
    '',
    '%',
    `${sorData.contingencyPct}%`,
    {
      t: 'n',
      f: `ROUND(G${absSubRow}*${sorData.contingencyPct}/100,2)`,
      v: sorData.contingencyAmt,
    },
  ]);

  const absGrandRow = absContRow + 1;
  absData.push([
    '',
    '',
    'GRAND TOTAL PROJECT ESTIMATE (CG PWD SOR)',
    '',
    'INR',
    '',
    {
      t: 'n',
      f: `ROUND(G${absSubRow}+G${absContRow},2)`,
      v: sorData.sorGrandTotal,
    },
  ]);

  const wsAbs = XLSX.utils.aoa_to_sheet(absData);
  wsAbs['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 6 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 6 } },
    { s: { r: absSubRow - 1, c: 0 }, e: { r: absSubRow - 1, c: 3 } },
    { s: { r: absContRow - 1, c: 0 }, e: { r: absContRow - 1, c: 3 } },
    { s: { r: absGrandRow - 1, c: 0 }, e: { r: absGrandRow - 1, c: 3 } },
  ];

  applyStyleRange(wsAbs, 0, 0, 0, 6, () => ({
    fill: { fgColor: { rgb: '0F4C5C' } },
    font: { name: 'Calibri', sz: 13, bold: true, color: { rgb: 'FFFFFF' } },
    alignment: { horizontal: 'center', vertical: 'center' },
    border: FULL_THIN_BORDER,
  }));
  applyStyleRange(wsAbs, 1, 0, 1, 6, () => ({
    fill: { fgColor: { rgb: 'F0FDFA' } },
    font: { name: 'Calibri', sz: 10, bold: true, color: { rgb: '134E4A' } },
    alignment: { horizontal: 'center', vertical: 'center' },
    border: FULL_THIN_BORDER,
  }));
  applyStyleRange(wsAbs, 3, 0, 3, 6, () => ({
    fill: { fgColor: { rgb: '0F766E' } },
    font: { name: 'Calibri', sz: 10, bold: true, color: { rgb: 'FFFFFF' } },
    alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
    border: HEADER_CELL_BORDER,
  }));

  for (let r = absStartRow - 1; r <= absEndRow - 1; r++) {
    const isEven = (r - (absStartRow - 1)) % 2 === 1;
    applyStyleRange(wsAbs, r, 0, r, 6, (_rr, c) => ({
      fill: { fgColor: { rgb: isEven ? 'F8FAFC' : 'FFFFFF' } },
      font: {
        name: 'Calibri',
        sz: 10,
        bold: c === 0 || c === 1 || c === 6,
        color: { rgb: c === 1 ? '0369A1' : c === 6 ? '065F46' : '0F172A' },
      },
      alignment: {
        horizontal: c === 0 || c === 1 || c === 4 ? 'center' : c >= 3 ? 'right' : 'left',
        vertical: 'center',
        wrapText: true,
      },
      numFmt: c === 3 ? '#,##0.000' : c === 5 ? '#,##0.00' : c === 6 ? '"₹"#,##0.00' : undefined,
      border: FULL_THIN_BORDER,
    }));
  }

  applyStyleRange(wsAbs, absSubRow - 1, 0, absSubRow - 1, 6, (_rr, c) => ({
    fill: { fgColor: { rgb: 'E0F2FE' } },
    font: { name: 'Calibri', sz: 11, bold: true, color: { rgb: '0C4A6E' } },
    alignment: { horizontal: c === 4 ? 'center' : 'right', vertical: 'center' },
    numFmt: c === 6 ? '"₹"#,##0.00' : undefined,
    border: SUBTOTAL_CELL_BORDER,
  }));
  applyStyleRange(wsAbs, absContRow - 1, 0, absContRow - 1, 6, (_rr, c) => ({
    fill: { fgColor: { rgb: 'F8FAFC' } },
    font: { name: 'Calibri', sz: 10, color: { rgb: '334155' } },
    alignment: { horizontal: c === 4 || c === 5 ? 'center' : 'right', vertical: 'center' },
    numFmt: c === 6 ? '"₹"#,##0.00' : undefined,
    border: FULL_THIN_BORDER,
  }));
  applyStyleRange(wsAbs, absGrandRow - 1, 0, absGrandRow - 1, 6, (_rr, c) => ({
    fill: { fgColor: { rgb: 'CCFBF1' } },
    font: { name: 'Calibri', sz: 12, bold: true, color: { rgb: '134E4A' } },
    alignment: { horizontal: c === 4 ? 'center' : 'right', vertical: 'center' },
    numFmt: c === 6 ? '"₹"#,##0.00' : undefined,
    border: GRAND_TOTAL_BORDER,
  }));

  wsAbs['!cols'] = [
    { wch: 7 },
    { wch: 11 },
    { wch: 62 },
    { wch: 14 },
    { wch: 9 },
    { wch: 14 },
    { wch: 18 },
  ];
  wsAbs['!rows'] = [{ hpt: 28 }, { hpt: 22 }, { hpt: 8 }, { hpt: 24 }];
  for (let i = 0; i < abstractLinks.length; i++) {
    wsAbs['!rows']!.push({ hpt: 26 });
  }
  wsAbs['!rows']!.push({ hpt: 24 }, { hpt: 22 }, { hpt: 28 });

  XLSX.utils.book_append_sheet(wb, wsAbs, 'Abstract of Cost');

  // =========================================================================
  // SHEET 3: MATERIAL & 8-COMPONENT CEMENT + 35% LABOUR ABSTRACT
  // =========================================================================
  if (materialAbstract) {
    const cb = materialAbstract.cementBreakdown;
    const matRows: any[][] = [
      ['MATERIAL & 8-COMPONENT CEMENT BREAKDOWN + 35% LABOUR ABSTRACT'],
      [`Project: ${input.projectName || 'Building Project'} | Floors: ${input.floors}`],
      [],
      ['S.N.', 'Material / Component', 'Dimension / Basis', 'Quantity', 'Unit'],
      [1, 'Bricks (Red Clay / Fly-Ash)', 'Net Masonry Volume + Wastage', round2(materialAbstract.brickQty), 'Nos'],
      [2, 'Cement (All 8 Components + Wastage)', 'Footing+Col+Plinth+SlabBeam+Slab+Brick+Plaster+Tiles', round2(materialAbstract.cementBags), 'Bags (50kg)'],
      [3, 'Sand (RCC + Mortar + Plaster + Tiles)', 'All Mortar & Concrete Mixes', round3(materialAbstract.sandCum), 'Cum'],
      [4, 'Coarse Aggregate (RCC)', 'Footings, Columns, Beams & Slabs', round3(materialAbstract.aggCum), 'Cum'],
      [5, 'Reinforcement Steel (TMT)', 'All RCC Structural Members', round2(materialAbstract.steelKg), 'Kg'],
      [],
      ['8-COMPONENT CEMENT CONSUMPTION BREAKDOWN', '', '', '', ''],
      ['S.N.', 'Civil Component', 'Volume / Area', 'Cement Bags (50kg)', 'Unit'],
      [1, 'Footings RCC', `${round3(cb.footingVol)} Cum`, round2(cb.footingBags), 'Bags'],
      [2, 'Columns RCC', `${round3(cb.colVol)} Cum`, round2(cb.colBags), 'Bags'],
      [3, 'Plinth Beam RCC', `${round3(cb.plinthBeamVol)} Cum`, round2(cb.plinthBeamBags), 'Bags'],
      [4, 'Slab Beam RCC', `${round3(cb.slabBeamVol)} Cum`, round2(cb.slabBeamBags), 'Bags'],
      [5, 'Slab RCC', `${round3(cb.slabVol)} Cum`, round2(cb.slabBags), 'Bags'],
      [6, 'Brick Work Mortar', `${round3(cb.brickworkVol)} Cum`, round2(cb.brickworkBags), 'Bags'],
      [7, 'Plastering (2×L×H − Openings)', `${round2(cb.plasterArea)} Sqm`, round2(cb.plasterBags), 'Bags'],
      [8, 'Tiles Bedding & Neat Slurry', `${round2(cb.tilesArea)} Sqm`, round2(cb.tilesBags), 'Bags'],
      ['', 'Subtotal Cement (Before Wastage)', '', round2(cb.totalBagsBeforeWastage), 'Bags'],
      ['', `Total Cement (incl. ${materialAbstract.wastagePct}% Wastage)`, '', round2(materialAbstract.cementBags), 'Bags'],
      [],
      ['MARKET MATERIAL & 35% LABOUR COST SUMMARY', '', '', '', ''],
      ['1', 'Total Material Cost (Market Basis)', 'All Core Materials + Finishes', round2(materialAbstract.totalMaterialCost), 'INR'],
      ['2', 'Total Labour Charge (Fixed @ 35% of Material Cost)', '35% Standard Workforce Norm', round2(materialAbstract.totalLabourCost), 'INR'],
    ];

    const ws2 = XLSX.utils.aoa_to_sheet(matRows);
    ws2['!merges'] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 4 } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: 4 } },
      { s: { r: 10, c: 0 }, e: { r: 10, c: 4 } },
      { s: { r: 23, c: 0 }, e: { r: 23, c: 4 } },
    ];

    applyStyleRange(ws2, 0, 0, 0, 4, () => ({
      fill: { fgColor: { rgb: '0F4C5C' } },
      font: { name: 'Calibri', sz: 12, bold: true, color: { rgb: 'FFFFFF' } },
      alignment: { horizontal: 'center', vertical: 'center' },
      border: FULL_THIN_BORDER,
    }));
    applyStyleRange(ws2, 1, 0, 1, 4, () => ({
      fill: { fgColor: { rgb: 'F0FDFA' } },
      font: { name: 'Calibri', sz: 10, bold: true, color: { rgb: '134E4A' } },
      alignment: { horizontal: 'center', vertical: 'center' },
      border: FULL_THIN_BORDER,
    }));

    [3, 11].forEach((hdrRow) => {
      applyStyleRange(ws2, hdrRow, 0, hdrRow, 4, () => ({
        fill: { fgColor: { rgb: '0F766E' } },
        font: { name: 'Calibri', sz: 10, bold: true, color: { rgb: 'FFFFFF' } },
        alignment: { horizontal: 'center', vertical: 'center' },
        border: HEADER_CELL_BORDER,
      }));
    });
    [10, 23].forEach((secRow) => {
      applyStyleRange(ws2, secRow, 0, secRow, 4, () => ({
        fill: { fgColor: { rgb: '115E59' } },
        font: { name: 'Calibri', sz: 11, bold: true, color: { rgb: 'FEF08A' } },
        alignment: { horizontal: 'center', vertical: 'center' },
        border: HEADER_CELL_BORDER,
      }));
    });

    const dataSlices: [number, number][] = [
      [4, 8],
      [12, 21],
      [24, 25],
    ];
    dataSlices.forEach(([sR, eR]) => {
      applyStyleRange(ws2, sR, 0, eR, 4, (r, c) => {
        const isTotal = r === 20 || r === 21 || r === 25;
        return {
          fill: { fgColor: { rgb: isTotal ? 'CCFBF1' : r % 2 === 0 ? 'FFFFFF' : 'F8FAFC' } },
          font: { name: 'Calibri', sz: 10, bold: isTotal || c === 3, color: { rgb: '0F172A' } },
          alignment: {
            horizontal: c === 0 || c === 4 ? 'center' : c === 3 ? 'right' : 'left',
            vertical: 'center',
          },
          numFmt: c === 3 ? (r >= 24 ? '"₹"#,##0.00' : '#,##0.00') : undefined,
          border: isTotal ? SUBTOTAL_CELL_BORDER : FULL_THIN_BORDER,
        };
      });
    });

    ws2['!cols'] = [
      { wch: 7 },
      { wch: 44 },
      { wch: 44 },
      { wch: 20 },
      { wch: 14 },
    ];
    XLSX.utils.book_append_sheet(wb, ws2, 'Material & 35% Labour');
  }

  const safeProject = (input.projectName || 'Building_Estimate')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  const filename = `${safeProject || 'Building'}_CG_PWD_SOR_Estimate.xlsx`;

  XLSX.writeFile(wb, filename);
}
