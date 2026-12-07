/**
 * AM102 — Map Hub v2 — COPY (uid fe6tjhp) — Business Charts function
 * FIX 2026-12-07 (v3): label-in-box pass + Coating Cleanroom/USC labels.
 *
 * What changed vs the as-built v2 function (see fix-2026-12-07/CHANGE-REGISTER.md):
 *  - Every Facility label's anchor (u,v) and per-label `shrink` re-fitted so the whole
 *    text block (name + temperature + humidity + STALE line) sits inside its room's
 *    walls on the cleaned (no printed names) floor plans.
 *  - Two labels carry a per-label `wrap` override: Machine Room (W) wrap 12,
 *    FW Chamfering Area wrap 20 (name kept on one line so the block fits its strip).
 *  - Two corridor labels (Lens FAI Passageway, Water Dispenser Passageway) use wrap 10
 *    stacked format centred in the walkway leg — their "room" is the corridor itself.
 *  - NEW: 7 Coating labels on Level 4 (Cleanroom Area x6, USC Room x1), limits
 *    20–24 °C / 50–65 %RH, fed by NEW queries D/E/F (add them to the panel, copying
 *    the settings of A/B/C respectively, legend {{sensor_name}}):
 *      D: last_over_time(am102_temperature_c{sensor_name=~"Spectrophotometer|Preparation Room 1|Preparation Room 2|In front Machine J|In front Machine A3|In front Machine L1|USC Room"}[2h])
 *      E: last_over_time(am102_humidity_rh{sensor_name=~"Spectrophotometer|Preparation Room 1|Preparation Room 2|In front Machine J|In front Machine A3|In front Machine L1|USC Room"}[2h])
 *      F: timestamp(am102_temperature_c{sensor_name=~"Spectrophotometer|Preparation Room 1|Preparation Room 2|In front Machine J|In front Machine A3|In front Machine L1|USC Room"})
 *    Existing queries (unchanged):
 *      A: last_over_time(am102_temperature_c{sensor_name=~"Facility_AM102_.+"}[2h])
 *      B: last_over_time(am102_humidity_rh{sensor_name=~"Facility_AM102_.+"}[2h])
 *      C: timestamp(am102_temperature_c{sensor_name=~"Facility_AM102_.+"})
 *    Freshness comes from the series' own sample timestamps (queries C/F) — the hub
 *    deliberately does NOT use am102_last_seen (that series does not exist; AM-07).
 *
 * If the live function's shell (data/context plumbing) differs from this file, keep the
 * live shell and transplant only the FLOORS tables below plus the D/E/F wiring — the
 * tables are the fix.
 */

const IMG = {
  '4': { url: 'https://raw.githubusercontent.com/ferrisljh93/eo-facility-assets/main/floorplan-drawing.png', aspect: 1.25103 },
  '6': { url: 'https://raw.githubusercontent.com/ferrisljh93/eo-facility-assets/main/level6-floorplan.png', aspect: 1.74 }
};

// u,v = label centre as a fraction of the DRAWING (not the panel). shrink = per-label
// text scale (1.00 = standard). wrap = name wrap width in characters.
const FLOORS = {
  '4': [
    { id: 'Facility_AM102_1', name: 'Asphere Area', u: 0.5330, v: 0.1150, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_3', name: 'FW Polishing (Zygo)', u: 0.1010, v: 0.2527, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_4', name: 'Changing Room', u: 0.4157, v: 0.3763, shrink: 0.72, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_5', name: 'Canteen Area', u: 0.7570, v: 0.2570, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_6', name: 'Metrology Area', u: 0.5385, v: 0.3200, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_7', name: 'Packing Room', u: 0.4270, v: 0.2960, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_8', name: 'General Office', u: 0.7905, v: 0.6210, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_9', name: 'Alignment Turning Room (Entrance)', u: 0.6338, v: 0.4039, shrink: 0.60, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_10', name: 'Alignment Turning Room', u: 0.6338, v: 0.2922, shrink: 0.60, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_11', name: 'FW Polishing Area', u: 0.1042, v: 0.3257, shrink: 0.87, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_12', name: 'Machine Room (W)', u: 0.3026, v: 0.6015, shrink: 0.58, wrap: 12, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_14', name: 'Server Room', u: 0.7096, v: 0.8097, shrink: 0.78, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_16', name: 'USC Area 1', u: 0.1895, v: 0.7710, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_17', name: 'USC Area 2', u: 0.1714, v: 0.6684, shrink: 0.85, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_18', name: 'DMG Area', u: 0.2546, v: 0.5873, shrink: 0.80, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_19', name: 'PC & Logistic Room', u: 0.4298, v: 0.4708, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_20', name: 'QA Area', u: 0.6579, v: 0.5058, shrink: 0.93, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_21', name: 'QA Office', u: 0.7378, v: 0.4330, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_22', name: 'FW Milling Area', u: 0.0575, v: 0.5127, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_23', name: 'FW IPQC Room (zygo)', u: 0.1750, v: 0.4728, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_24', name: 'FW Chamfering Area', u: 0.1762, v: 0.5479, shrink: 0.61, wrap: 20, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_25', name: 'Slicing & Glass Shop', u: 0.1894, v: 0.2429, shrink: 0.85, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_26', name: 'Contacting Room', u: 0.0387, v: 0.3733, shrink: 0.68, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_27', name: 'Outside Spraying Room', u: 0.1162, v: 0.3967, shrink: 0.69, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_28', name: 'Tempering Room', u: 0.0725, v: 0.5950, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_29', name: 'FW Polishing Decontact Area', u: 0.1780, v: 0.3232, shrink: 0.78, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_30', name: 'Service Room', u: 0.0787, v: 0.1531, shrink: 0.81, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_2', name: 'Lens FAI Passageway Area', u: 0.3600, v: 0.2950, shrink: 0.60, wrap: 10, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Facility_AM102_15', name: 'Water Dispenser Passageway Area', u: 0.3520, v: 0.4275, shrink: 0.58, wrap: 10, tLo: 22, tHi: 26, rLo: 50, rHi: 80 },
    { id: 'Spectrophotometer', name: 'Spectrophotometer', u: 0.4192, v: 0.7145, shrink: 0.63, wrap: 14, tLo: 20, tHi: 24, rLo: 50, rHi: 65 },
    { id: 'Preparation Room 1', name: 'Preparation Room 1', u: 0.4775, v: 0.7145, shrink: 0.63, wrap: 14, tLo: 20, tHi: 24, rLo: 50, rHi: 65 },
    { id: 'Preparation Room 2', name: 'Preparation Room 2', u: 0.5358, v: 0.7145, shrink: 0.63, wrap: 14, tLo: 20, tHi: 24, rLo: 50, rHi: 65 },
    { id: 'In front Machine J', name: 'In front Machine J', u: 0.4192, v: 0.7665, shrink: 0.63, wrap: 14, tLo: 20, tHi: 24, rLo: 50, rHi: 65 },
    { id: 'In front Machine A3', name: 'In front Machine A3', u: 0.4775, v: 0.7665, shrink: 0.63, wrap: 14, tLo: 20, tHi: 24, rLo: 50, rHi: 65 },
    { id: 'In front Machine L1', name: 'In front Machine L1', u: 0.5358, v: 0.7665, shrink: 0.63, wrap: 14, tLo: 20, tHi: 24, rLo: 50, rHi: 65 },
    { id: 'USC Room', name: 'USC Room', u: 0.4350, v: 0.6190, shrink: 1.00, wrap: 14, tLo: 20, tHi: 24, rLo: 50, rHi: 65 }
  ],
  '6': [
    { id: 'Facility_AM102_13', name: 'Compressor Room', u: 0.5700, v: 0.4700, shrink: 1.00, wrap: 14, tLo: 22, tHi: 26, rLo: 50, rHi: 80 }
  ]
};

const STALE_AFTER_S = 900; // 15 min

function sensorKey(field) {
  if (field.labels && field.labels.sensor_name) return field.labels.sensor_name;
  const n = field.name || '';
  const m = n.match(/sensor_name="([^"]+)"/);
  return m ? m[1] : n;
}
function lastValue(field) {
  const vals = field.values;
  if (!vals) return undefined;
  const arr = vals.toArray ? vals.toArray() : vals;
  for (let i = arr.length - 1; i >= 0; i--) {
    const v = arr[i];
    if (v !== null && v !== undefined && !Number.isNaN(v)) return v;
  }
  return undefined;
}
function frameMap(refId) {
  const map = {};
  const series = (data.series || []).filter((s) => s.refId === refId);
  series.forEach((frame) => {
    (frame.fields || []).forEach((f) => {
      if (f.type === 'number' || f.type === 'time') {
        const v = lastValue(f);
        if (v !== undefined) map[sensorKey(f)] = v;
      }
    });
  });
  return map;
}
function ladder(v, lo, hi) {
  if (v === undefined || v === null || Number.isNaN(v)) return '#9ca3af';
  if (v <= lo - 5) return '#3b82f6'; // dark blue
  if (v < lo) return '#7dd3fc';      // light blue
  if (v >= hi + 5) return '#ef4444'; // red
  if (v > hi) return '#f59e0b';      // orange
  return '#1f2937';                  // in range: dark grey
}
function wrapName(name, wrap) {
  const words = name.split(' ');
  const lines = [];
  let cur = '';
  words.forEach((w) => {
    while (w.length > wrap) {
      if (cur) { lines.push(cur); cur = ''; }
      lines.push(w.slice(0, wrap));
      w = w.slice(wrap);
    }
    const t = cur ? cur + ' ' + w : w;
    if (t.length <= wrap) { cur = t; } else { lines.push(cur); cur = w; }
  });
  if (cur) lines.push(cur);
  return lines;
}

// Floor selection: the dashboard's ${floor} variable (as built). Fallback '4'.
let floor = '4';
try {
  const fv = replaceVariables('${floor}');
  if (fv && IMG[fv]) floor = String(fv);
} catch (e) { /* keep default */ }

const tempF = Object.assign(frameMap('A'), frameMap('D'));
const humF = Object.assign(frameMap('B'), frameMap('E'));
const freshF = Object.assign(frameMap('C'), frameMap('F'));
const nowS = Date.now() / 1000;

let W = 1200, H = 900;
try { W = echartsInstance.getWidth(); H = echartsInstance.getHeight(); } catch (e) { /* defaults */ }
const img = IMG[floor];
let iw = W, ih = W / img.aspect;
if (ih > H) { ih = H; iw = H * img.aspect; }
const ox = (W - iw) / 2, oy = (H - ih) / 2;
const base = Math.min(Math.max(W / 1500, 0.5), 1.2); // text scale vs panel width

const elements = [{
  type: 'image',
  left: ox, top: oy,
  style: { image: img.url, width: iw, height: ih, opacity: 1 },
  silent: true
}];

FLOORS[floor].forEach((s) => {
  const cx = ox + s.u * iw, cy = oy + s.v * ih;
  const nameFs = 16 * base * s.shrink;
  const valFs = 15 * base * s.shrink;
  const staleFs = 10.5 * base * s.shrink;
  const nameLh = 19 * base * s.shrink;
  const valLh = 18 * base * s.shrink;
  const staleLh = 13 * base * s.shrink;
  const nameLines = wrapName(s.name, s.wrap);
  const t = tempF[s.id], r = humF[s.id], ts = freshF[s.id];
  const stale = ts !== undefined && (nowS - ts) > STALE_AFTER_S;
  const totalH = nameLines.length * nameLh + 2 * valLh + (stale ? staleLh : 0);
  let y = cy - totalH / 2;
  const pushText = (text, font, fill, lh) => {
    elements.push({
      type: 'text',
      left: cx, top: y,
      style: {
        text: text,
        font: font,
        fill: fill,
        textAlign: 'center',
        textVerticalAlign: 'top'
      },
      silent: true
    });
    y += lh;
  };
  pushText(nameLines.join('\n'), 'bold ' + nameFs + 'px Arial, sans-serif', '#111827',
    nameLines.length * nameLh);
  pushText(t === undefined ? '-' : t.toFixed(1) + ' °C',
    'bold ' + valFs + 'px Arial, sans-serif', ladder(t, s.tLo, s.tHi), valLh);
  pushText(r === undefined ? '-' : Math.round(r) + ' % RH',
    'bold ' + valFs + 'px Arial, sans-serif', ladder(r, s.rLo, s.rHi), valLh);
  if (stale) {
    pushText('STALE', 'bold ' + staleFs + 'px Arial, sans-serif', '#b45309', staleLh);
  }
});

return {
  graphic: { elements: elements },
  xAxis: { show: false, min: 0, max: W },
  yAxis: { show: false, min: 0, max: H, inverse: true },
  grid: { left: 0, right: 0, top: 0, bottom: 0 },
  series: []
};
