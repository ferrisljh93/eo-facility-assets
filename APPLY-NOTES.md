# Map Hub v2 COPY — v4 Apply Notes (centring + compartment audit + combined cards)

**Date:** 7 Dec 2026 · **Target:** "AM102 — Map Hub v2 — COPY" (uid `fe6tjhp`), Business Charts Map panel only. **COPY only — LIVE is not touched by this pack.**
**Companion file:** `floors-v4.js` (the complete v4 label table, syntax-checked with node). Source of truth: `centred-placements.json`.

## What v4 changes, in one paragraph

Every label moves to its audited, centred position at its audited scale (bigger where the room has space). Five labels were in the **wrong compartment** and move into their real rooms (Tempering Room, DMG Area, QA Area, QA Office, General Office). The 23 Coating sensors stop being individual/missing labels and become **8 combined cards** (average of their member sensors), exactly the areas the previous hub combined. **23 name-only labels** are added for named rooms that have no sensor. Temperature and humidity lines render at the **same font size**. The image transform (fit-whole-plan, v9) and queries A/B/C do **not** change; queries D/E/F are widened to all 23 Coating sensors.

Entry counts: **61 total** — L4: 29 Facility sensor cards + 8 combined cards + 22 name-only = 59 · L6: 1 sensor card (Compressor Room) + 1 name-only (Storage Room) = 2.

---

## 1. The new label table (`floors-v4.js`)

Transplant the `FLOORS_V4` tables in place of the live function's current label table. Formats:

| Array | Entry format | Data source |
|---|---|---|
| `sensors` | `[n, name, u, v, scale, wrap, tLo, tHi, rhLo, rhHi]` — `n` = the number in `Facility_AM102_<n>` (same as the live format) | Queries A/B/C |
| `combined` | `[name, u, v, scale, wrap, tLo, tHi, rhLo, rhHi, [member sensor_names]]` | Queries D/E/F |
| `nameOnly` | `[name, u, v, scale, wrap]` | none (text only) |

Keep the live function's shell (data/context plumbing, image transform, `IMG`) exactly as it is. The render loop becomes three loops: `sensors` → the existing `card()` path; `combined` → the new averaging path (§3a); `nameOnly` → the text-only path (§3b). If the live code names the table `FLOORS`, keep that name and paste the v4 contents into it — what matters is the data and the three render paths.

## 2. Queries D/E/F — widen to all 23 Coating sensors

Replace the sensor_name regex in D, E and F with this exact string (identical in all three):

```
^(Spectrophotometer|Preparation Room 1|Preparation Room 2|In front Machine J|In front Machine A3|In front Machine L1|Fine Cementing 1|Fine Cementing 2|Fine Cementing 3|Pad Printing|Behind Machine A1 & A2|Behind Machine A3|Behind Machine H|Behind Machine L3|Behind Machine M|Behind Machine L1|Behind Machine L2|Spraying Room|Behind Machine J|Behind Pre-melting Machine|Tooling Room 1|Tooling Room 2|USC Room)$
```

Full queries (keep every other setting of the existing D/E/F — Range, Time series, legend `{{sensor_name}}`):

- **D:** `last_over_time(am102_temperature_c{sensor_name=~"^(…)$"}[2h])` (regex above in place of `…`)
- **E:** `last_over_time(am102_humidity_rh{sensor_name=~"^(…)$"}[2h])`
- **F:** `timestamp(am102_temperature_c{sensor_name=~"^(…)$"})`

Escaping check: **no name needs escaping.** None of the 23 names contains a regex metacharacter (`. * + ? ( ) [ ] { } ^ $ | \`); the `&` in "Behind Machine A1 & A2", the hyphen in "Behind Pre-melting Machine" and the spaces are all literal in PromQL/RE2 outside a character class. The `^(…)$` anchors are deliberate — `=~` is unanchored in PromQL, and the anchors force exact full-name matches so no name can shadow another (e.g. "Tooling Room 1" vs a future "Tooling Room 12").

## 3. Code changes in the live function

### (a) Combined cards — average of member series (queries D/E/F)

For each `combined` entry:

1. Collect the member series from D (temperature) and E (humidity), keyed by the `sensor_name` label, restricted to the entry's member list.
2. Card temperature = **average of the member temperatures that have data**, rounded to 1 decimal (same rounding as single-sensor cards). Humidity likewise from E. If **no** member has data, show `-` (the panel's existing missing-reading style).
3. Colour both lines with the existing 5-step ladder against the **card's own limits** (from the entry: all Coating cards are 20–24 °C / 50–65 %RH).
4. **STALE:** take the **oldest** member timestamp from F. The card shows the STALE line when `now − oldest member timestamp` exceeds the panel's existing stale threshold — the live constant (`STALE_AFTER_S`), **1800 s on the live panel. Do not change the constant**; just apply the same one the single-sensor cards use. A member that is **missing from F entirely counts as stale** (fail-safe: a dead member must not hide behind the others' fresh data).
5. **No drill-down link** on combined cards — the member sensors have no `am102-sensor-*` detail dashboards (same as the Coating labels in the v3 transplant).
6. The "USC Room" card has exactly 1 member — it goes through this same code path (average of one = the sensor's own reading).
7. The "Coating Area" card's member list is all 23 names — it is the summary card for the printed COATING AREA strip; its members duplicate the 7 zone cards by design (see §5).

### (b) Name-only labels — name text only

For each `nameOnly` entry: render the (wrapped, per `wrap`) name text only, at the entry's `scale`, in a **neutral dark colour** (the same dark grey the cards use for in-range text). **No** temperature line, **no** humidity line, **no** STALE line, **no** `-` placeholders, **no** drill-down link. The audit fitted these blocks as name-lines only, so do not reserve reading lines for them.

### (c) Temperature and humidity at the SAME font size

In `card()`, the temperature line currently renders larger than the humidity line. Set both reading lines to the **same font size** (Ferris's instruction). Keep the name line as it is, and keep the per-entry `scale` multiplying all lines as it does now.

### (d) Per-entry scale

Use the 5th element (`scale`) of every v4 entry. The live renderer already passes a per-entry scale into `card()` (fixed in the v3 transplant) — make sure the combined and name-only paths honour it too, and that no hard-coded Coating shrink (0.63 from the v3 transplant) survives anywhere.

## 4. Verification checklist (after saving, on the COPY)

**The 5 compartment corrections** — zoom in and confirm each block sits inside its named room:

- [ ] **Tempering Room** (_28) at **(0.030, 0.684)**, scale 0.50 — inside the small west-strip TEMPERING ROOM (u 0.004–0.057, v 0.64–0.755). It must **no longer** sit in the open production area west of USC Area 2.
- [ ] **DMG Area** (_18) at **(0.172, 0.622)** — inside the DMG room **west** of the walkway (u 0.120–0.224, v 0.585–0.700), not east of the walkway in the Machine Room (W) zone.
- [ ] **QA Area** (_20) at **(0.710, 0.606)** — inside the printed QC AREA, east of its west wall (u ≈ 0.683).
- [ ] **QA Office** (_21) at **(0.797, 0.446)** — inside the QA Office, east of its west wall (u ≈ 0.765).
- [ ] **General Office** (_8) at **(0.796, 0.790)** — in the middle of the General Office open floor, clear of the Meeting Room row above it.

**Parity correction (expect a big move):**

- [ ] **FW Milling Area** (_22) at **(0.178, 0.396)** — the previous hub's position, in the open strip south of Slicing & Glass Shop, north of FW IPQC. (It sat at (0.058, 0.513) in v3 — the register position disagreed with the live v1 hub; v1 wins.)

**The 8 combined cards** — each shows exactly ONE temperature + ONE humidity (the member average), coloured vs 20–24 °C / 50–65 %RH:

- [ ] Cleanroom Area (0.480, 0.748) — **6** members · Cementing Area (0.563, 0.535) — **4** · Machine Room (S) (0.608, 0.933) — **5** · Machine Room (E) (0.657, 0.720) — **3** · Machine Room (W) (0.358, 0.691) — **2** · Coating Tool Room (0.703, 0.957) — **2** · USC Room (0.451, 0.621) — **1** · Coating Area (0.492, 0.843) — **23** (summary).
- [ ] The six old individual Cleanroom labels and the old single USC Room label are **gone** — replaced by the cards. Total L4 blocks = **59**.
- [ ] Spot-check one average by hand against the Coating zone dashboard (e.g. compare the Cleanroom card against its 6 sensors' current readings).
- [ ] Two blocks legitimately share the name **"Machine Room (W)"**: the Facility sensor _12 at (0.303, 0.602) and the Coating combined card at (0.358, 0.691). Both must be present — do not "deduplicate" them.

**Name-only labels — 23** (name text only; no readings, no `-`, no STALE):

- [ ] L4 (22): Maintenance Room, Locker Area, Chemical Storage Room ⚠ (see §5), Spraying Room, Protected Passage Way, Facility Spare Part Room, Air-Compressor / Sand.B, Coating Machine Spare Part Room, Office ×3 in the middle/SE rows, Meeting Room ×2, Female Prayer Room, Male Prayer Room, Office ×3 in the east strip, Store Room (SE), Store Room (E), Toilet (M), Toilet (F).
- [ ] L6 (1): Storage Room at (0.105, 0.682), scale 1.6.

**Level 6:**

- [ ] **Compressor Room** (_13) centred at **(0.599, 0.693)**, scale **1.6** — much bigger and much lower than its v3 position (0.570, 0.470); that jump is intended (v3 sat outside the room's measured centre).
- [ ] Storage Room name-only present; the L4/L6 dropdown still switches both ways.

**General (both floors):**

- [ ] Temperature and humidity digits are the **same size** on every reading card.
- [ ] Every block sits inside its room's walls, with two by-design exceptions: the two corridor labels (Lens FAI, Water Dispenser) sit centred **on** the yellow walkway leg (the passageway is the leg), and the "Air-Compressor / Sand.B" name spans the internal wall between the two sliver rooms (as on the previous hub).
- [ ] No two blocks overlap; no block is cut off by the panel edge; the **whole plan is visible with no missing parts** (the v9 fit transform is unchanged — do not touch it).
- [ ] Readings are live (values differ between refreshes); a sensor older than 1800 s shows STALE; a combined card shows STALE if **any** member is stale or missing.

## 5. Reconciliation + judgement calls (read before applying)

**Sensor reconciliation — 53 previous sensors, all carried over:**

- **30 Facility sensors** → 30 individual cards (sensor numbers 1–30, all present in `floors-v4.js`).
- **23 Coating sensors** → inside the **8 combined cards**. The 7 zone cards hold 6 + 4 + 5 + 3 + 2 + 2 + 1 = **23 unique sensors**; the 8th card, **Coating Area**, re-averages all 23 as an area summary — that duplication is deliberate, exactly as the previous hub did it.
- 30 + 23 = **53 ✓**. Table entries: 30 sensor + 8 combined + 23 name-only = **61**.

**Judgement call 1 — combined cards: MAX → AVERAGE.** The previous hub's combined cards displayed the **maximum** member reading (with an out-of-range count). V4 displays the **average**, per Ferris's explicit instruction for the Cleanroom ("combine into 1 reading"), applied to all combined cards. Be aware of the consequence: one hot member sensor no longer pulls the card value up, and the colour ladder judges the average. Reverting to MAX is a one-line change in the aggregation if Ferris asks.

**Judgement call 2 — Chemical Storage Room name-only label is LOW CONFIDENCE.** There is **no printed name on the drawing** for this room. The name and position come only from the previous hub's v1 label, which sat at the north-east corner of the unnamed two-room complex at u 0.144–0.225, v 0.006–0.180; the v4 label sits in that complex's north room at (0.171, 0.045), scale 0.8. Ferris still has to confirm which room is actually the chemical store. It is name-only, so if it's the wrong room the fix is cosmetic (move one label).

**Minor caveat carried from the audit:** the FW Polishing Area sensor (_11) location was **not confirmed** on Ferris's walk-around; its position is carried from the tile layout, as before. Everything else traces to the confirmed register, the previous hub, or the drawing.
