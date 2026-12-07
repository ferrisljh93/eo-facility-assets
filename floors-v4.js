/**
 * AM102 — Map Hub v2 — COPY (uid fe6tjhp) — FLOORS table v4 (2026-12-07).
 * Source: centred-placements.json (compartment audit + centring + sizing pass).
 *
 * TRANSPLANT: replace the live function's label tables with the tables below.
 * Entry formats:
 *   sensors : [n, name, u, v, scale, wrap, tLo, tHi, rhLo, rhHi]
 *             n = Facility_AM102_<n> (queries A/B/C), as in the live function.
 *   combined: [name, u, v, scale, wrap, tLo, tHi, rhLo, rhHi, [member sensor_names]]
 *             readings = AVERAGE of member series from queries D (temp) / E (RH);
 *             STALE when the OLDEST member timestamp (query F) exceeds the live
 *             panel's STALE threshold (1800 s). A member missing from F = stale.
 *   nameOnly: [name, u, v, scale, wrap] — name text only, no readings, no STALE.
 * u,v = label centre as a fraction of the DRAWING. scale = per-label text scale.
 * See APPLY-NOTES.md in this folder for the D/E/F query regex and code changes.
 */
const FLOORS_V4 = {
  '4': {
    sensors: [
      [1, 'Asphere Area', 0.4767, 0.0990, 1.60, 14, 22, 26, 50, 80],
      [2, 'Lens FAI Passageway Area', 0.3614, 0.3328, 0.60, 10, 22, 26, 50, 80],
      [3, 'FW Polishing (Zygo)', 0.0970, 0.2574, 1.00, 14, 22, 26, 50, 80],
      [4, 'Changing Room', 0.4192, 0.3721, 0.67, 14, 22, 26, 50, 80],
      [5, 'Canteen Area', 0.7708, 0.2889, 1.35, 14, 22, 26, 50, 80],
      [6, 'Metrology Area', 0.5417, 0.3013, 1.50, 14, 22, 26, 50, 80],
      [7, 'Packing Room', 0.4312, 0.2914, 1.15, 14, 22, 26, 50, 80],
      [8, 'General Office', 0.7961, 0.7900, 1.05, 14, 22, 26, 50, 80],
      [9, 'Alignment Turning Room (Entrance)', 0.6335, 0.3980, 0.60, 14, 22, 26, 50, 80],
      [10, 'Alignment Turning Room', 0.6326, 0.2787, 0.65, 14, 22, 26, 50, 80],
      [11, 'FW Polishing Area', 0.0972, 0.3300, 0.82, 14, 22, 26, 50, 80],
      [12, 'Machine Room (W)', 0.3029, 0.6017, 0.48, 12, 22, 26, 50, 80],
      [14, 'Server Room', 0.7040, 0.8156, 0.48, 14, 22, 26, 50, 80],
      [15, 'Water Dispenser Passageway Area', 0.3450, 0.4155, 0.58, 10, 22, 26, 50, 80],
      [16, 'USC Area 1', 0.1875, 0.7831, 1.05, 14, 22, 26, 50, 80],
      [17, 'USC Area 2', 0.1980, 0.6760, 0.65, 14, 22, 26, 50, 80],
      [18, 'DMG Area', 0.1720, 0.6220, 1.00, 14, 22, 26, 50, 80],
      [19, 'PC & Logistic Room', 0.4213, 0.4998, 1.35, 14, 22, 26, 50, 80],
      [20, 'QA Area', 0.7101, 0.6063, 0.58, 14, 22, 26, 50, 80],
      [21, 'QA Office', 0.7969, 0.4460, 0.90, 14, 22, 26, 50, 80],
      [22, 'FW Milling Area', 0.1784, 0.3958, 0.60, 14, 22, 26, 50, 80],
      [23, 'FW IPQC Room (zygo)', 0.1532, 0.4736, 1.10, 14, 22, 26, 50, 80],
      [24, 'FW Chamfering Area', 0.1688, 0.5474, 0.61, 20, 22, 26, 50, 80],
      [25, 'Slicing & Glass Shop', 0.1778, 0.2465, 1.00, 14, 22, 26, 50, 80],
      [26, 'Contacting Room', 0.0324, 0.3239, 0.78, 14, 22, 26, 50, 80],
      [27, 'Outside Spraying Room', 0.0975, 0.3934, 0.69, 14, 22, 26, 50, 80],
      [28, 'Tempering Room', 0.0300, 0.6837, 0.50, 14, 22, 26, 50, 80],
      [29, 'FW Polishing Decontact Area', 0.1725, 0.3241, 0.78, 14, 22, 26, 50, 80],
      [30, 'Service Room', 0.0975, 0.1452, 0.81, 14, 22, 26, 50, 80],
    ],
    combined: [
      ['Cleanroom Area', 0.4800, 0.7480, 1.50, 14, 20, 24, 50, 65, ['Spectrophotometer', 'Preparation Room 1', 'Preparation Room 2', 'In front Machine J', 'In front Machine A3', 'In front Machine L1']],
      ['Cementing Area', 0.5633, 0.5346, 1.10, 14, 20, 24, 50, 65, ['Fine Cementing 1', 'Fine Cementing 2', 'Fine Cementing 3', 'Pad Printing']],
      ['USC Room', 0.4512, 0.6210, 1.20, 14, 20, 24, 50, 65, ['USC Room']],
      ['Machine Room (W)', 0.3579, 0.6906, 0.60, 14, 20, 24, 50, 65, ['Behind Machine J', 'Behind Pre-melting Machine']],
      ['Machine Room (E)', 0.6574, 0.7198, 0.65, 14, 20, 24, 50, 65, ['Behind Machine L1', 'Behind Machine L2', 'Spraying Room']],
      ['Machine Room (S)', 0.6078, 0.9331, 1.35, 14, 20, 24, 50, 65, ['Behind Machine A1 & A2', 'Behind Machine A3', 'Behind Machine H', 'Behind Machine L3', 'Behind Machine M']],
      ['Coating Tool Room', 0.7031, 0.9570, 0.55, 14, 20, 24, 50, 65, ['Tooling Room 1', 'Tooling Room 2']],
      ['Coating Area', 0.4923, 0.8427, 0.65, 14, 20, 24, 50, 65, ['Spectrophotometer', 'Preparation Room 1', 'Preparation Room 2', 'In front Machine J', 'In front Machine A3', 'In front Machine L1', 'Fine Cementing 1', 'Fine Cementing 2', 'Fine Cementing 3', 'Pad Printing', 'Behind Machine A1 & A2', 'Behind Machine A3', 'Behind Machine H', 'Behind Machine L3', 'Behind Machine M', 'Behind Machine L1', 'Behind Machine L2', 'Spraying Room', 'Behind Machine J', 'Behind Pre-melting Machine', 'Tooling Room 1', 'Tooling Room 2', 'USC Room']],
    ],
    nameOnly: [
      ['Maintenance Room', 0.0834, 0.0366, 1.60, 14],  // Maintenance Room
      ['Locker Area', 0.1325, 0.1850, 1.00, 14],  // Locker Area
      ['Chemical Storage Room', 0.1706, 0.0451, 0.80, 14],  // Chemical Storage Room
      ['Spraying Room', 0.0330, 0.4321, 0.60, 14],  // Spraying Room
      ['Protected Passage Way', 0.1027, 0.7962, 0.80, 14],  // Protected Passage Way
      ['Facility Spare Part Room', 0.1397, 0.8699, 1.60, 14],  // Facility Spare Part Room
      ['Air-Compressor / Sand.B', 0.1090, 0.9670, 1.00, 14],  // Air-Compressor/Sand.B
      ['Coating Machine Spare Part Room', 0.7103, 0.7093, 0.55, 14],  // Coating Machine Spare Part Room
      ['Office', 0.7790, 0.5180, 0.55, 14],  // Office (middle row)
      ['Meeting Room', 0.8110, 0.5085, 0.39, 14],  // Meeting Room (middle row)
      ['Female Prayer Room', 0.8460, 0.5085, 0.33, 14],  // Female Prayer Room
      ['Male Prayer Room', 0.8815, 0.5225, 0.42, 14],  // Male Prayer Room
      ['Office', 0.9510, 0.7180, 1.36, 14],  // Office (SE row, north)
      ['Office', 0.9480, 0.7830, 1.36, 14],  // Office (SE row, south)
      ['Meeting Room', 0.9430, 0.8990, 0.58, 14],  // Meeting Room (SE row)
      ['Store Room', 0.9025, 0.9155, 0.44, 14],  // Store Room (SE)
      ['Store Room (E)', 0.9589, 0.3496, 0.30, 14],  // Store Room (E)
      ['Toilet (M)', 0.8460, 0.9510, 0.60, 14],  // Toilet (M)
      ['Toilet (F)', 0.8950, 0.9730, 0.78, 14],  // Toilet (F)
      ['Office', 0.9540, 0.4800, 1.36, 14],  // Office (E, upper)
      ['Office', 0.9540, 0.5380, 1.36, 14],  // Office (E, middle)
      ['Office', 0.9550, 0.6070, 1.36, 14],  // Office (E, lower)
    ]
  },
  '6': {
    sensors: [
      [13, 'Compressor Room', 0.5990, 0.6930, 1.60, 14, 22, 26, 50, 80],
    ],
    combined: [
    ],
    nameOnly: [
      ['Storage Room', 0.1050, 0.6820, 1.60, 14],  // Storage Room (L6)
    ]
  }
};
