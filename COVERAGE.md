# patch·ist Content Coverage Audit — 2026-08-27

> **STATUS 2026-08-28: PLAN COMPLETE.** All five waves shipped: Wave 0
> (corrections), Wave 1 (Beads/M32/Labyrinth/Subh/DFAM), Wave 2
> (Matriarch/Microcosm/Warps/XPO/EnOsc/SWN), Wave 3 (all remaining
> MI/Make Noise + Utilities), Wave 4 (Chase Bliss platform cluster +
> Chroma MIDI/calibration + combo items for all nine orphan devices).
> ~284 items added (~515 → ~799); six accuracy corrections landed
> (XPO sync, Beads bd4, Marbles mb1, Maths as1/ah2, plus wording
> fixes). The matrices below are the audit as of 2026-08-27 and no
> longer reflect current coverage — treat them as the historical
> yardstick, not a to-do list.

**What this is:** a completeness audit of every device's question set against its official
manual, prompted by the observation that finishing a device's items should deliver "the
whole loaf, not breadcrumbs." Each device's manual was read in full and grouped into
capability areas; each area was graded COVERED (the items teach it), PARTIAL (touched,
key facts missing), or ABSENT. Full per-device matrices with prioritized fill lists
follow the summary. Manuals used are the official manufacturer documents (Moog CDN,
Make Noise, Mutable Instruments archive, 4ms, Hologram, Death By Audio, Chase Bliss).

**The user has approved that filling these gaps may dilute existing mastery
percentages — mastery should represent the total picture.**

## Roll-up

| Device | Items | Areas | Covered | Partial | Absent | Est. fill |
|---|---|---|---|---|---|---|
| Moog Matriarch | 27 | 17 | 3 | 6 | 8 | 12 |
| Make Noise Maths | 28 | 15 | 8 | 6 | 1 | 8 |
| Hologram Microcosm | 21 | 14 | 4 | 6 | 4 | 12 |
| Moog Mother-32 | 17 | 15 | 1 | 10 | 4 | 16 |
| Moog DFAM | 14 | 14 | 4 | 6 | 4 | 14 |
| Moog Subharmonicon | 13 | 14 | 2 | 7 | 5 | 14 |
| Moog Labyrinth | 14 | 15 | 3 | 7 | 5 | 17 |
| MI Marbles | 12 | 13 | 6 | 3 | 4 | 8 |
| MI Plaits | 11 | 13 | 5 | 3 | 5 | 9 |
| MI Beads | 10 | 13 | 1 | 6 | 6 | 11 |
| MI Rings | 12 | 13 | 9 | 1 | 3 | 4 |
| MI Elements | 12 | 15 | 5 | 4 | 6 | 10 |
| Make Noise Mimeophon | 15 | 13 | 7 | 5 | 1 | 7 |
| Make Noise Morphagene | 15 | 14 | 6 | 4 | 4 | 8 |
| Make Noise Strega | 13 | 15 | 9 | 4 | 2 | 7 |
| Make Noise René | 14 | 15 | 6 | 7 | 2 | 9 |
| Make Noise DPO | 15 | 14 | 12 | 2 | 0 | 4 |
| MI Stages | 13 | 14 | 6 | 4 | 4 | 7 |
| Make Noise QPAS | 13 | 12 | 10 | 1 | 1 | 2 |
| Make Noise Erbe-Verb | 15 | 15 | 14 | 1 | 0 | 2 |
| Make Noise Tempi | 14 | 15 | 10 | 5 | 0 | 5 |
| MI Tides | 13 | 13 | 9 | 3 | 1 | 4 |
| Make Noise Echophon | 11 | 12 | 10 | 2 | 0 | 3 |
| The Utilities Row | 12 | 30 | 17 | 3 | 10 | 9 |
| Make Noise Wogglebug | 12 | 14 | 10 | 4 | 0 | 4 |
| MI Warps | 8 | 12 | 6 | 3 | 3 | 6 |
| Make Noise XPO | 8 | 14 | 7 | 5 | 2 | 7 |
| 4ms Ensemble Oscillator | 8 | 15 | 5 | 7 | 3 | 10 |
| 4ms SWN | 8 | 15 | 4 | 8 | 3 | 12 |
| Death By Audio Rooms | 10 | 8 | 8 | 0 | 0 | 0 |
| Hologram Chroma Console | 12 | 16 | 8 | 4 | 4 | 8 |
| Chase Bliss Mood MkII | 12 | 15 | 7 | 4 | 4 | 8 |
| Chase Bliss Bad Mood | 12 | 16 | 7 | 5 | 4 | 7 |
| Chase Bliss Lost + Found | 12 | 15 | 8 | 5 | 2 | 7 |
| Chase Bliss Reverse Mode C | 12 | 14 | 7 | 4 | 3 | 7 |
| **Total** | **~515** | | | | | **~278** |

## Cross-cutting findings

1. **The era effect.** Depth tracks recency, not device complexity. The recently added
   Make Noise wing audits nearly clean (Erbe-Verb 14/15 covered, DPO 12/14), while the
   founding devices — the Moog semis, the MI wing, Microcosm — carry the deepest holes
   (Mother-32: 1 of 15 areas covered; Beads: 1 of 13). The four 8-item devices from the
   final Eurorack batch (Warps, XPO, EnOsc, SWN) are mid-pack but thin.
2. **The CV-integration blind spot.** The single most consistent gap across ALL eras:
   module *outputs* and CV patch points go untaught. Matriarch's ARP/SEQ CV outs and its
   oscillator-decouple global, Mimeophon's RATE out, Morphagene's envelope-follower CV
   out, Strega's Agitation out, Beads' 1V/oct grain melodies, Mother-32/DFAM/Subharmonicon
   patchbay rows, SWN's repurposable gate jacks. For this rig, these are the
   highest-value fills in the whole audit.
3. **Shared-platform systems were skipped.** The Chase Bliss pedals all lack their common
   systems: ramping, CV/expression/MIDI external control, preset saving, and the dip
   suites. One well-designed cluster per pedal closes four gaps at once.
4. **Workflow > surface.** Devices audit as "performable but not operable": the
   Matriarch sequencer can be played but not safely recorded into (the destructive
   REC-overwrite warning is untaught); Tempi's Clock Edit and Bank Store, René's Select
   Bus grammar, Microcosm's global configuration and preset save are all absent.
5. **Correctness flags found during audit** (fix before or with the fills):
   - `loc-xp-sync` (XPO) calls the sync input "hard SYNC" — the manual documents a
     deliberate **medium sync**.
   - `bd4` (Beads) claims "TIME scrubs the wavetable set" in wavetable mode — not in the
     manual's control list for that mode; verify or reword.
6. **Combos orphans.** Eight devices never appear in Combinations & Genres: Elements,
   Stages, Echophon, Wogglebug, Warps, XPO, Ensemble Oscillator, SWN (and Reverse Mode C
   only via one recall). The combo section grew with the early rig and never caught up.

## Suggested fill order

1. **Wave 0 — correctness:** fix the XPO medium-sync item and verify the Beads
   wavetable claim. Small, do immediately.
2. **Wave 1 — the hollow five:** Beads, Mother-32, Labyrinth, Subharmonicon, DFAM
   (~72 items). These are the devices where finishing today's items leaves the least
   understanding.
3. **Wave 2 — the thin four + Microcosm + Matriarch:** Warps, XPO, EnOsc, SWN,
   Microcosm, Matriarch (~64 items). Includes the Matriarch sequencer REC workflow.
4. **Wave 3 — MI + Make Noise depth:** Plaits, Elements, Marbles, Rings, Stages, Tides,
   René, Morphagene, Mimeophon, Strega, Maths, Tempi, Wogglebug, DPO, QPAS, Erbe-Verb,
   Echophon, Utilities (~101 items).
5. **Wave 4 — pedal platform pass:** the Chase Bliss ramping/external-control/preset
   cluster + Chroma MIDI/calibration + combos orphans (~45 items incl. new combo items).

Every wave: source facts from the manuals in this audit (kept in session scratchpad;
re-download via the URLs in the matrices if needed), follow quiz-item-writing-standards
(answer-tell audit must stay at 0/0), rebuild + smoke test + commit per wave.

---

# Per-device matrices

---

# Moog Matriarch — coverage audit
Manual: matriarch-manual.txt (92 pages, Jan 2023) · Items audited: 27 (loc-m-osc, loc-m-filter, loc-m-env, loc-m-delay, loc-m-lfo, loc-m-arp, m1–m12, ms1–ms4, mh1–mh5)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Paraphony & voice modes (MONO/DUO/QUAD) | PARTIAL | MULTI TRIG button behavior; voice-mode interaction with sequencer notes-per-step |
| 2 | Oscillators (waveforms, footages, sync) | PARTIAL | Hard SYNC switch (osc 2/3/4 to osc 1), narrow pulse behavior, oscillator patch points |
| 3 | Mixer (levels, mix gates, noise) | COVERED | — (mh5 covers mix gates + NOISE IN replacement trick) |
| 4 | Dual filter & modes | PARTIAL | SPACING knob (cutoff offset between the two filters); ENV AMT IN patch point; KB tracking |
| 5 | Envelopes (two ADSR columns) | PARTIAL | Envelope patch points (gate ins, env outs); sustain/release edge behaviors |
| 6 | VCA modes | PARTIAL | Full VCA MODE position list; only SPLIT's cross-routing is taught (mh2) |
| 7 | Stereo delay | PARTIAL | SYNC/TAP for delay, PING PONG switch, per-side TIME, delay CV inputs, SPACING |
| 8 | Modulation section (LFO, S/H) | COVERED | — (m7, m10, mh3 cover S/H, jack override, sync trick) |
| 9 | Sequencer — performance surface | COVERED | — (capacity, transpose-on-play, DIRECTION incl. FW/BW quirk, synced RATE) |
| 10 | Sequencer — REC workflow | ABSENT | MODE's REC position; DESTRUCTIVE overwrite warning (REC while stopped + new note permanently overwrites the slot); live step-replace when REC engaged while running |
| 11 | Sequencer — addressing the 12 slots | ABSENT | OCT/BANK doubles as bank select (×3) and SEQUENCE knob picks slot (×4) |
| 12 | Sequencer — recording craft | ABSENT | SHIFT+TIE step-duplicate; mono-mode keyboard tie entry; 8-ratchet cap; notes-per-step gated by VOICE MODE |
| 13 | Arpeggiator | ABSENT | ARP mode, OCT/BANK as 1–3 octave range, PLAY arm semantics, TAP tempo enter/exit (hold ~1s), SHIFT for triplet AND dotted values |
| 14 | HOLD latch grammar | ABSENT | Notes add while held; new pattern after lifting all fingers; HOLD = sustain pedal when arp/seq stopped |
| 15 | ARP/SEQ CV integration | ABSENT | ARP RATE/DIV IN; CV OUT / GATE OUT / VELOCITY OUT (ranges selectable); Global Setting to DECOUPLE arp/seq from internal oscillators for independent Eurorack sequencing |
| 16 | Left-hand controller / glide | ABSENT | GLIDE module (rate, types, legato glide), pitch/mod wheels, octave transpose |
| 17 | Rear panel & Global Settings | ABSENT | Rear KB CV/gate/velocity/AT jacks, MIDI, CV range settings, notable globals |

## Verdict
A learner who masters the current 27 items can play the Matriarch fluently — paraphony, filters, the S/H tricks, delay texture, and the sequencer as a live instrument. They cannot record a sequence without risking the destructive-overwrite trap, cannot address the 12 memory slots, know almost nothing about the arpeggiator or HOLD, and are never told the ARP/SEQ can be decoupled to sequence the Eurorack — the single most rig-relevant fact in the manual.

## Fill list (prioritized)
- [P1] REC workflow + destructive overwrite warning — teaches: REC-while-stopped + new note permanently overwrites the saved slot; REC-while-running replaces per-step live
- [P1] ARP/SEQ CV outs + oscillator decouple global — teaches: CV/GATE/VELOCITY OUT, and the Global Setting that turns the Matriarch into a standalone Eurorack sequencer
- [P1] Bank/slot addressing — teaches: OCT/BANK = banks 1–3 in SEQ mode, SEQUENCE knob = slot 1–4
- [P1] HOLD latch grammar — teaches: add-while-held, new-pattern-after-lift, sustain-pedal fallback
- [P2] Arpeggiator octave ranges + TAP tempo — teaches: OCT 1/2/3 in ARP mode; TAP enter/exit; SHIFT = triplets and dotted
- [P2] SHIFT+TIE step duplicate + mono tie entry — teaches: chord-lengthening workflow; ratchet cap of 8
- [P2] Filter SPACING knob — teaches: cutoff offset between the two filters in stereo/parallel modes
- [P2] Delay SYNC + PING PONG — teaches: clock-synced delay divisions; ping-pong routing
- [P2] Glide module — teaches: glide types incl. legato glide
- [P3] Oscillator hard sync — teaches: SYNC switches and what syncing 2→1 does to timbre
- [P3] MULTI TRIG — teaches: retrigger behavior in paraphonic playing
- [P3] Rear panel tour — teaches: KB CV/GATE/VEL/AT jacks and MIDI basics
Estimated new items: 12

---

# Make Noise Maths — coverage audit
Manual: maths-manual.txt · Items audited: 28 (loc-a-ch1, loc-a-out, loc-a-in, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, as1, as2, as4, lf-a-trig, lf-a-sum, lf-a-cyc, lf-a-resp, lf-a-eoc, ah1, ah2, ah3, ah4, ah5)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Panel layout & signal flow (inputs top, controls mid, outputs bottom; ch1/ch4 symmetry) | COVERED | — |
| 2 | Channel roles (1 & 4 generate functions; 2 & 3 attenuvert/amplify/offset) | COVERED | — |
| 3 | SIGNAL vs TRIG inputs (slew/ASR vs full AD, no sustain on TRIG) | COVERED | — |
| 4 | Re-trigger rules & LFO reset | PARTIAL | Manual: Maths DOES re-trigger during the falling portion, only the rising portion is deaf; TRIG doubles as "LFO Reset (only during Falling portion)". Items as1/ah2 teach the blanket "a function in progress ignores new triggers", which overstates it. |
| 5 | Rise/Fall timing & range (25 min to 1 kHz, audio-rate VCO) | COVERED | — |
| 6 | Vari-Response curve (Log–Linear–Exp) | PARTIAL | Response goes past Exp to Hyper-Exponential; adjusting the curve also changes Rise/Fall times; longest cycles need Log, fastest/sharpest need extreme Exp; extended Log range = "East Coast portamento". |
| 7 | Timing CV inputs (Rise CV, Fall CV, BOTH) | PARTIAL | BOTH is exponential and INVERSE polarity (positive = shorter function) while Rise/Fall CVs are linear with positive = longer; all ±8 V; no onboard attenuation on these jacks — patch through ch 2/3 in series; offsets into timing CVs reach "slow-ver-drive" beyond panel range. |
| 8 | Cycle control (button + Cycle CV input, run/stop) | COVERED | — |
| 9 | Attenuverters & DC offsets (noon = zero; ch 2 ±10 V, ch 3 ±5 V normalled references) | COVERED | — |
| 10 | Output bus architecture (Variable outs, Unity outs, SUM/OR/INV normalling) | PARTIAL | Patching a cable into a Variable Out REMOVES that channel from the SUM/OR bus; ch 1/4 Unity Signal Outs are pre-attenuverter and NOT normalled to the bus (use them to tap a function while it stays in SUM); set unused ch 2/3 to 12:00 or insert dummy cable to avoid stray offsets. |
| 11 | EOR/EOC event outputs (gates at end of rise / end of cycle, 0/10 V) | PARTIAL | EOC rests HIGH (+10 V, LED lit when idle) while EOR rests LOW; EOC goes high at end of the Fall portion — matters when using them as clocks/logic. |
| 12 | Rhythm utilities (clock division with CV-able divisor, pulse delay, master clock, Fall = pulse width) | COVERED | — |
| 13 | Self-patching & complex functions (cross-modulation chaos, functions triggering each other) | COVERED | — |
| 14 | ADSR-type envelope construction | ABSENT | Manual patch: gate → ch1 SIGNAL, ch1 EOR → ch4 TRIG, take OR out; ch1 attenuverter sets Sustain (must be below ch4's level), ch4 Fall = Decay, ch1 Fall = Release. |
| 15 | Utility processing patches (envelope follower, comparator/gate extractor, peak detector, rectification, voltage mirror, flip-flop, pseudo-VCA) | PARTIAL | Only OR-as-rectifier is hinted (ah1). Missing: envelope follower (audio → SIGNAL, Fall = response, OR out); comparator/gate extraction (ch2/ch3 offset threshold → SUM → ch1 SIGNAL, gate from EOR); flip-flop (TRIG = Set, BOTH = Reset, ~3-minute memory); voltage mirror; pseudo-VCA with clipping. |

## Verdict
A learner who masters these items understands Maths' core identity thoroughly: which channels do what, the SIGNAL/TRIG articulation split, cycling, attenuverter behavior, SUM vs OR, EOR/EOC event sequencing, clock division/delay, and generative self-patching — genuinely the hard 80%. What they will not understand is the fine print that bites in a real patch: the BOTH CV's inverted exponential response, the bus normalling rule (why plugging into a channel out silently changes SUM), Unity vs Variable outputs, and EOC's rest-high default. They also leave with one slightly wrong fact (triggers are ignored only during Rise, not the whole function) and none of the manual's utility patches (ADSR, envelope follower, comparator).

## Fill list (prioritized)
- [P1] BOTH CV input behavior — teaches: BOTH is exponential and inverted (positive CV shortens the whole function), opposite of the linear Rise/Fall CVs (positive = longer), all ±8 V, attenuate via ch 2/3 in series.
- [P1] Bus normalling rule — teaches: patching a Variable Out removes that channel from SUM/OR; Unity outs are NOT normalled and are pre-attenuverter; unused ch 2/3 to noon (or dummy cable) to avoid stray offsets in SUM.
- [P1] Re-trigger window correction — teaches: Maths re-triggers during the Fall portion but not during Rise; TRIG works as LFO reset only while falling. (Also fix the overstated "ignores triggers mid-function" wording in as1/ah2.)
- [P2] EOR/EOC resting states — teaches: EOC idles HIGH at +10 V (LED lit at rest), EOR idles LOW; EOC fires at end of Fall — polarity matters when clocking or doing logic.
- [P2] ADSR construction — teaches: gate → ch1 SIGNAL, EOR → ch4 TRIG, output from OR; ch1 attenuverter = Sustain, ch4 Fall = Decay, ch1 Fall = Release.
- [P2] Envelope follower / comparator — teaches: external audio → SIGNAL in, Fall sets response, OR out for positive-only follower; ch2/ch3 offsets as threshold + EOR as extracted gate = comparator with delay (Rise) and width (Fall).
- [P3] Vari-Response fine print — teaches: curve reaches Hyper-Exponential, curve setting shifts Rise/Fall times, Log needed for the longest cycles.
- [P3] Named complex-LFO patches — teaches: 281 Mode (EOR↔TRIG cross-patch = 90°-shifted functions) and Bouncing Ball (EOR → ch4 Cycle in, ch1 out → ch4 Fall CV).
Estimated new items: 8

---

# Hologram Microcosm — coverage audit
Manual: microcosm-manual.txt · Items audited: 21 (loc-c-act, loc-c-tap, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, cs1, cs2, cs3, lf-c-time, lf-c-quant, lf-c-hold, chh1, chh2, chh3)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Macro knobs: Activity, Repeats, Filter, Mix, Space | COVERED | — |
| 2 | Post-effect chain: Shape knob, Pitch Modulation, 4 reverb modes, filter placement | PARTIAL | Shape's function (contours the effect's volume/filter characteristics) is never taught, only named; Pitch Mod's character (subtle chorus → detuned wobble via Mod Depth/Rate) untaught; the 4 reverb modes A–D (Bright Room, Dark Medium, Large Hall, Ambient, chosen via Shift+Space) unnamed; Filter is end-of-chain, bypassed at 100% CW, kills all effect fully CCW |
| 3 | Shift/secondary-control mechanic (hold SELECT, gray labels) | COVERED | — |
| 4 | Tempo system: tap tempo, TIME knob SUBDIV vs TEMPO modes | COVERED | — |
| 5 | Effect families and the 11 effects | COVERED | — |
| 6 | Per-effect A–D preset variations and per-preset Activity behaviors | ABSENT | What A–D change per effect (e.g. Mosaic A–D playback speeds spanning −1 to +2 octaves, Seq D's sustainer layer at full Activity, Tunnel's sub-octave/bandpass modifiers, Blocks/Interrupt bit-crush variants); Interrupt at Mix 100% truly mutes the dry signal |
| 7 | Hold Sampler behavior and configuration | PARTIAL | Held samples are continuously re-fed into the effects section and survive preset/parameter changes; activating the Phrase Looper clears the Hold Sampler and makes it inaccessible; Toggle vs Momentary hold style (Global Config, Repeats knob) |
| 8 | Phrase Looper core workflow (record/play/overdub/stop/erase) | PARTIAL | Hold left footswitch = undo/erase Overdub Layer only (initial phrase kept); indicator colors red/green/yellow for rec/play/dub; looper button blinks during last 5 seconds of the 60s record time; overdubs mix down to one layer when saved; reverse enabled during recording reverses on playback |
| 9 | Looper configuration options (Quantize, Pre/Post-FX, speed, Burst, Looper Only, operation order) | PARTIAL | Burst mode (record only while footswitch held, playback on release, no overdub, not saved to User Presets unless deselected); Looper Only mode (mutes effects but Pitch Mod/Reverb/Filter stay active); Rec>Overdub>Play alternative order; looper config entered by press-holding the Phrase Looper button; speed maxes at 4X with 1X = TAP interval; switching presets re-syncs a quantized loop's tempo |
| 10 | Preset Selector: navigation, effect reverse, saving/loading User Presets, copying loops | PARTIAL | Press Selector = reverse effect playback; press-hold = copy, hold again on a slot to save; 16 slots in 4 color banks (Red/Yellow/Green/Blue) storing settings AND loops; preview-before-overwrite; copying a loop from a User Preset back to the effect section; saved-preset caveat that knob positions don't reflect stored settings until moved |
| 11 | I/O, signal levels, routing, and bypass modes | ABSENT | Mono/Stereo TRS input jack and the four routing configs (stereo input must be enabled in Global Config; Output L alone sums to mono); Instrument vs Line input level setting; bypass styles — buffered no-trails (default), buffered with trails, true bypass (relays, no trails available); 9V center-negative isolated supply, 400 mA minimum |
| 12 | Expression pedal input | ABSENT | Plugging into EXP flashes lights blue, move a knob to assign (Activity/Shape/Filter/Mix/Repeats/Space/Loop Level); assignment persists across power cycles; plug in before power-on to skip re-assignment |
| 13 | MIDI integration | PARTIAL | MIDI Start switches to external clock, Stop reverts to internal, and Tap Tempo is unavailable while externally clocked; Microcosm can also transmit MIDI clock; Program Change 1–60 recalls all 44 variations + 16 User Presets; IN echoed to OUT/THRU, listens on channel 1 by default (changeable); firmware updates arrive via MIDI |
| 14 | Global Configuration mode | ABSENT | Entry: hold Shift + Phrase Looper 2 s; each of the 8 knobs opens a menu (Input Mode, Looper Shape/fade direction, MIDI Thru/Clock, Input Level, MIDI Channel, Hold Style, Bypass Style, Looper Operation); triple-press Selector to change scroll direction; global-settings reset (Looper+Reverse 3 s) vs complete factory reset (Shift+Looper+Reverse, wipes presets and loops) |

## Verdict
A learner who masters the current items will understand the Microcosm as a performance instrument: the macro-knob vocabulary, the shift layer, tap tempo and subdivision-vs-tempo logic, all eleven effects by family, quantized looping discipline, and the Hold freeze. They will not know how to wire it into a rig — stereo routing, line-vs-instrument level, bypass/trails behavior, and MIDI clock handover are all untaught — and they cannot save or recall anything, since the entire User Preset workflow and the Global Configuration menu that governs the pedal's plumbing are missing. For a Eurorack owner this is the wrong half to be missing: the sound-design layer is solid, the integration layer is absent.

## Fill list (prioritized)
- [P1] Input level and stereo routing — teaches: Global Config sets Instrument vs Line input level (Mix-knob menu) and Mono vs Stereo input (Activity-knob menu); stereo requires a TRS cable into the MONO/STEREO jack; Output L alone sums to mono
- [P1] Global Configuration mode itself — teaches: hold Shift + Phrase Looper 2 s to enter; each of the 8 knobs opens one menu (input mode, input level, MIDI channel, MIDI thru/clock, hold style, bypass style, looper shape, looper operation); settings persist and are NOT stored in User Presets
- [P1] MIDI clock handover — teaches: MIDI Start switches the pedal to external clock, Stop reverts to internal, Tap Tempo is disabled while externally clocked; the pedal can also transmit clock and echoes IN to OUT/THRU (default channel 1)
- [P1] Saving and loading User Presets — teaches: press-hold Selector to copy (lights flash blue), scroll to a slot, hold again to save; 16 slots in 4 color banks storing settings AND loops (overdubs mixed down); knob positions don't reflect a loaded preset until moved
- [P1] Bypass styles — teaches: buffered no-trails (default), buffered with trails (loops/effects fade out, no new audio processed), true bypass via relays — and trails is unavailable in true bypass mode
- [P2] Shape knob and Pitch Modulation — teaches: Shape contours the volume/filter envelope of the effect; Pitch Mod ranges subtle chorus to detuned wobble via Mod Depth (Shift+Repeats) and Mod Rate (Shift+Shape)
- [P2] The 4 reverb modes — teaches: Shift+Space selects Bright Room, Dark Medium, Large Hall, or Ambient; setting persists through power cycles
- [P2] Hold Sampler vs Phrase Looper — teaches: held audio is continuously re-fed through the effects and survives preset changes, but activating the Phrase Looper clears it and locks it out; Toggle vs Momentary hold style is a global setting
- [P2] Burst and Looper Only modes — teaches: Burst records only while the footswitch is held with instant playback on release (no overdubs, not saved unless deselected); Looper Only mutes effects while Pitch Mod, Reverb, and Filter stay active
- [P2] Overdub undo and looper telemetry — teaches: hold left footswitch to erase only the Overdub Layer; red/green/yellow indicator colors; the looper button blinks during the last 5 seconds of the 60 s record budget
- [P2] Effect reverse playback — teaches: pressing down the Preset Selector reverses effect playback, with the indicator lights animating the direction
- [P3] Per-effect A–D variation logic — teaches: A–D within an effect changes playback speeds/modifiers (e.g. Mosaic spans −1 to +2 octaves; Interrupt at 100% Mix mutes the dry signal entirely)
- [P3] Expression pedal assignment — teaches: plug into EXP, lights flash blue, move the target knob to map it (7 assignable parameters); persists, or plug in before power-on to keep the mapping
- [P3] MIDI Program Change recall — teaches: PC 1–60 selects any of the 44 effect variations or 16 User Presets remotely
Estimated new items: 12

---

# Moog Mother-32 — coverage audit
Manual: mother32-manual.txt · Items audited: 17 (loc-t-bay, loc-t-seq, loc-t-mix, lf-t-assign, lf-t-noise, t1, t2, t3, t4, t5, t6, t7, t8, t9, t10, th1, tr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | VCO: waveforms, pulse width, VCO MOD routing | PARTIAL | PULSE WIDTH range ~2–98% and the documented 0%/100% sound-cutout behavior; FREQUENCY knob = ±1 octave tune; VCO MOD SOURCE switch (LFO vs EG/VCO MOD) and the normalization override — a cable in VCO MOD input replaces the EG and turns VCO MOD AMOUNT into an attenuator; both-waves trick (VCO PULSE out → EXT AUDIO, MIX blends saw vs pulse) |
| 2 | LFO | ABSENT | Rate 0.1–350 Hz (to ~600 Hz with CV into LFO RATE), Triangle/Square shapes auto-fed to both MOD SOURCE switches, audio-rate FM use, dedicated LFO TRI / LFO SQ patch outs, KB→LFO RATE tip |
| 3 | Audio mixer, noise & EXT AUDIO | PARTIAL | EXT AUDIO expects Eurorack-level ~10 Vpp — line-level sources are "very weak" vs the VCO (needs preamp); MIX CV input sums with the MIX knob (±5 V full crossfade from center) |
| 4 | VCF: LP/HP modes, resonance, filter tricks | PARTIAL | HI PASS is NON-resonant, and manual warns raising RESONANCE in HP reintroduces bass; HP resonance trick (VCF out → EXT AUDIO, MIX becomes resonance, to self-oscillation); HP + CUTOFF min = filter bypass for raw VCO; self-oscillation threshold ~3 o'clock; sine-voice recipe detail (MIX max + dead cable in EXT AUDIO) |
| 5 | EG & VCA | PARTIAL | SUSTAIN ON = legato (overlapping notes don't retrigger), OFF = every note retriggers; VCA MODE ON = drone/no-gate operation; EG output is 0 to +7.5 V |
| 6 | Sequencer core: KB/STEP modes, record, 64 patterns × 32 steps | COVERED | — |
| 7 | Per-step expression: accent, gate length, tie, rest, glide, ratchet | PARTIAL | Max gate length = Tie (note held into next step); slide recipe = Tie on source step + Glide ON on target step; gate length range 1/8–8/8 and SUSTAIN must be ON for gate lengths to sound; LED feedback map (LEDs 5–8 = glide/ratchet/accent/rest) |
| 8 | Pattern memory: save modes, restore, initialize | ABSENT | Manual save = hold SHIFT+RUN/STOP ~1 s then confirm; Auto Save and Write Protect modes (Setup page 6); PATTERN+RESET restores from memory; SHIFT+RESET+PATTERN initializes; unsaved changes are lost on pattern change; Delay Pattern Change and Load Saved Timing options |
| 9 | Performance functions & playback order | PARTIAL | Playback direction: hold (KB)+(STEP) + steps 1–4 = Forward/Reverse/Pendulum/Random; rotate pattern via (KB)/(STEP) in Step mode; HOLD repeats current step; live accent (SHIFT+ACCENT) and live ratchet are momentary and never stored |
| 10 | Swing & clock divisions | PARTIAL | Swing Interval is separate from Swing Amount — eight note values × dotted/triplet/straight, selected with (KB)/(STEP) held + GLIDE knob; clock division set with (KB)/(STEP) held + TEMPO knob (24 values); both stored per pattern; -100% = only off-beats play |
| 11 | Patchbay jack specifics & VC MIX | PARTIAL | VCO 1V/OCT (exponential, 8 Hz–8 kHz over ±5 V) vs VCO LIN FM (linear, audio-rate) distinction; VCF CUTOFF CV sweeps 20 Hz–20 kHz, VCF RES CV exists; MULT warning — CV splitter ONLY, never use it to mix, one output per input; VC MIX normalizations (MIX 1 = 0 V, MIX 2 = +5 V) enabling voltage-source/attenuator/VCA uses |
| 12 | ASSIGN output sources | PARTIAL | STEP RAMP / STEP SAW / STEP TRIANGLE — ±5 V waves spanning the whole pattern length, reset at step 1 (pattern-synced LFO for the rig); MIDI CC 1/2/4/7 as CV sources |
| 13 | External clocking & transport CV inputs | ABSENT | TEMPO input's four modes: Tempo CV (summed, 20–300 BPM), Single Clock Advance (default; edge must exceed 1 V/ms), Analog Clock (PPQN set on Setup page 4; overrides MIDI and internal), Step Address CV (voltage selects the step directly); clock priority analog > MIDI > internal; RUN/STOP, RESET, HOLD gate inputs (trigger ≥ ~3.2 V, safe to +15 V); pre-arming with (KB)+(STEP)+RUN/STOP |
| 14 | Setup mode & MIDI implementation | PARTIAL | Entry combo SHIFT+RESET+SET END+STEP 8 and the 8-page layout; MIDI velocity ≥ 96 writes Accent when recording; Program Change 1–64 selects patterns, 71–86 selects ASSIGN modes; pitch bend defaults ±1 octave (settable 0–12 semitones via RPN); Follow MIDI Clock / Start-Stop toggles |
| 15 | Eurorack install & VCO calibration | ABSENT | 60HP module, 230 mA from +12 V only (no −12 V draw); removal/ribbon-cable procedure; four front-panel calibration trimpots (VCO Offset, Freq Gain, Ext 1V/Oct Gain, KB CV Gain) — calibrate only when necessary |

## Verdict
A learner who masters the current items understands the Mother-32's voice architecture (VCO/noise crossfade with the EXT AUDIO normalization, ladder-filter tricks, AD-vs-ASD envelope), the sequencer's capacity and its KB/STEP mode split, per-step groove tools, and the ASSIGN jack's role as a rig conductor. What they will not understand is most of what makes it a Eurorack citizen beyond ASSIGN: the TEMPO input's four clock modes (including Step Address CV), the RUN/STOP–RESET–HOLD transport inputs, the 1V/OCT-vs-LIN-FM distinction, and the MULT-is-not-a-mixer warning. They also can't save a pattern, don't know the LFO's actual ranges or outputs, and have never seen the VCF MOD polarity switch or the swing-interval half of the swing system.

## Fill list (prioritized)
- [P1] TEMPO input modes — teaches: four Setup-selectable modes — Tempo CV (summed with knob, 20–300 BPM), Single Clock Advance (default, rising edge > 1 V/ms advances one step, ratchets sync), Analog Clock (PPQN configurable, overrides MIDI + internal), Step Address CV (input voltage range divided across steps selects them directly)
- [P1] Transport gate inputs — teaches: RUN/STOP (+5 V plays, 0 V stops), RESET (holds step 1 while high), HOLD (repeats current step); all trigger at ~3.2 V and tolerate +15 V; pre-arm for external clock with (KB)+(STEP)+RUN/STOP
- [P1] MULT warning + 1V/OCT vs LIN FM — teaches: MULT is a buffered CV splitter ONLY, never mix two outputs into one input; VCO 1V/OCT is the exponential tracking input (8 Hz–8 kHz over ±5 V), VCO LIN FM is for audio-rate linear FM
- [P1] Saving patterns & save modes — teaches: hold SHIFT+RUN/STOP ~1 s, pick location/bank, confirm; Manual vs Auto Save vs Write Protect (Setup page 6); PATTERN+RESET restores; unsaved edits die on pattern change
- [P1] EXT AUDIO level expectation — teaches: unity-gain input designed for ~10 Vpp Eurorack levels; line-level/MP3 sources sound very weak against the VCO and need amplification
- [P2] VCF MOD polarity — teaches: (+) adds EG to a low CUTOFF setting, (−) subtracts from a high one; the manual's set-cutoff-to-the-opposite-extreme tip
- [P2] LFO deep dive — teaches: 0.1–350 Hz (600 Hz with CV), triangle/square with dedicated LFO TRI / LFO SQ outputs, audio-rate FM use, KB CV → LFO RATE tracking tip
- [P2] Tie & slide recipe — teaches: max GATE LENGTH = Tie; a 303-style slide needs Tie on the source step plus Glide ON on the target step; SUSTAIN ON required for gate lengths to be audible
- [P2] Playback order & rotate — teaches: hold (KB)+(STEP) + step 1–4 for Forward/Reverse/Pendulum/Random; (KB)/(STEP) arrows rotate the whole pattern to move the downbeat (Step mode)
- [P2] Swing Interval & clock division — teaches: swing interval = note value (8 values × dotted/triplet/straight) chosen with (KB)/(STEP) + GLIDE knob, independent of amount, stored per pattern; clock divisions via (KB)/(STEP) + TEMPO
- [P2] HI PASS mode fine print — teaches: HP is non-resonant and panel resonance reintroduces lows; VCF out → EXT AUDIO makes MIX an HP resonance control up to self-oscillation; HP + CUTOFF min bypasses the ladder for raw VCO
- [P2] VC MIX normalizations — teaches: MIX 1 normalled to 0 V, MIX 2 to +5 V, so unpatched it's a 0–5 V voltage source; attenuator and CV-VCA recipes from the manual
- [P3] ASSIGN step waves — teaches: STEP RAMP/SAW/TRIANGLE output ±5 V ramps spanning the whole pattern, resetting at step 1 — a pattern-length modulation source
- [P3] VCA ON drone mode + sustain retrigger rule — teaches: VCA MODE ON passes audio with no gate (drones); SUSTAIN ON = legato non-retriggering, OFF = retrigger every note
- [P3] MIDI niceties — teaches: velocity ≥ 96 records an Accent; Program Change 1–64 = pattern select, 71–86 = ASSIGN mode select; pitch-bend depth 0–12 semitones via RPN
- [P3] Eurorack installation — teaches: 60HP, 230 mA from +12 V only (no −12 V rail used); panel-removal and 10-pin ribbon procedure
Estimated new items: 16

---

# Moog DFAM — coverage audit
Manual: dfam-manual.txt · Items audited: 14 (loc-d-vel, loc-d-pitch, lf-d-adv, lf-d-pitchout, d1, d2, d3, d4, d5, d6, d7, d8, dh1, dr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Oscillator tuning & waveform selection | PARTIAL | VCO WAVE switches never taught: triangle (odd harmonics, warm — toms/marimbas/80s drums) vs square (no even harmonics, hollow/aggressive — kicks, metallic FM); square perceived louder is normal; 10-octave FREQUENCY range with accurate multi-octave tracking; center-position tuning convention; "no sound = pitch beyond hearing" troubleshooting order (patchbay → FREQUENCY center → EG AMOUNT center → SEQ PITCH MOD OFF) |
| 2 | Hard sync (behavior + below-master trap) | COVERED | — |
| 3 | 1→2 FM | ABSENT | 1→2 FM AMOUNT knob (linear FM, VCO 1 modulates VCO 2; complex/springy/bell-like timbres dependent on both pitches); FM much more noticeable with HARD SYNC OFF; 1→2 FM AMT CV input (0–8V, summed with knob) |
| 4 | SEQ PITCH MOD routing (VCO 1&2 / OFF / VCO 2) | COVERED | — |
| 5 | Mixer & noise/external source | PARTIAL | Analog gain-staging: low mixer levels = headroom/dynamics, high = aggressive clipping; EXT AUDIO is unity-gain expecting 10Vpp Eurorack level (line/MP3 sources need amplification, 3.5mm TS only); NOISE LEVEL CV input (0–8V, summed, can clip the noise VCA) |
| 6 | Filter modes, cutoff, resonance | ABSENT | VCF switch LP vs HP; 4-pole ladder, 24dB/oct; CUTOFF spans 20Hz–20kHz (no-sound warning + recovery steps); RESONANCE past 3 o'clock in LP self-oscillates into a usable sine source ("Filter As An Oscillator"); HP resonance scales differently (self-osc only at max res, ~1kHz cutoff); resonance exaggerates cutoff modulation ("squawk") and thins bass |
| 7 | Three envelope generators (decays, bipolar amounts, attack times, velocity coupling) | COVERED | — |
| 8 | VCF modulation path (NOISE/VCF MOD + VCF MOD input) | ABSENT | NOISE/VCF MOD knob: noise shakes cutoff for lo-fi/distorted/cymbal sizzle; patching VCF MOD input replaces noise, knob becomes the attenuator for the patched signal; VCF MOD is the ONLY direct CV route to cutoff — set knob to max for full CV control; documented VCO 2→VCF MOD patch (FM Toys / Talking Drum) |
| 9 | Step programming workflow (pitch/velocity rows, ADVANCE/TRIGGER, RUN/STOP) | COVERED | — |
| 10 | Tempo & external clocking | PARTIAL | TEMPO range .7Hz–700Hz (~10–10,000 BPM); TEMPO CV input is 1V/oct on the clock VCO up to audio rates; RUN/STOP gate input (+5V = run, 0V = stop; a clock here step-advances like button presses but does NOT sync the internal clock); external clock at ADV/CLOCK makes TEMPO knob ignored; slow rising edges ignored; "Swing Time" trick: PITCH or VELOCITY out → TEMPO in for per-step gate lengths |
| 11 | Patchbay CV inputs | PARTIAL | Voltage-controlled decay — a headline feature: VCA/VCF/VCO DECAY inputs (±5V) sum with the knobs, center knob = widest CV swing; TRIGGER input fires all three EGs at current step velocity without advancing (normalled to seq clock); VELOCITY input (0–5V, normalled to the knob row) sets EG amplitude; VCA CV (0–8V, summed with VCA EG, can clip); VCO 1/2 CV are 1V/oct with the exact calibration recipe (FREQUENCY + EG AMOUNT knobs centered, SEQ PITCH MOD OFF); one-output-per-input mult rule |
| 12 | Patchbay outputs | PARTIAL | Only PITCH out taught. Missing: TRIGGER out (+5V ~1ms pulse per note, doubles as clock for other gear), VELOCITY out (0–5V per step), the three EG copy outputs (VCA/VCF/VCO EG, 0–8V, velocity- and decay-scaled — envelopes for the rest of the rack), VCO 1/VCO 2 direct outs (±5V audio, usable as mod sources), VCA main out at Eurorack level |
| 13 | Multi-unit sync & documented preset patches | PARTIAL | Two-DFAM sync recipe (TRIGGER out → ADV/CLOCK in; start the secondary unit first); Mother-32 sync via ASSIGN out set to clock, with clock divisions for polyrhythm; preset self-patches beyond the two mentioned in why-text: Quick Hats (PITCH out → VCA DECAY in), Filter/Sequencer As An Oscillator, Talking Drum |
| 14 | Setup, output & Eurorack install facts | ABSENT | Documented warning: TS cable for line out — a TRS cable causes phase cancellation and a weak signal (TRS is for headphones only); no power switch, unit is on when plugged in; analog engine needs minutes of warm-up; Eurorack transplant: 60HP module, 230mA max from +12V only (no −12V rail) |

## Verdict
A learner who masters these items will genuinely understand the DFAM's voice architecture — the three-envelope percussion engine, bipolar EG amounts, hard sync, velocity's dual volume/decay role, SEQ PITCH MOD's three routings, and the step-audition workflow — and will already see the pitch row as a CV sequencer for a larger rack. What they will not understand is most of the patchbay itself: voltage-controlled decay, the VCF MOD input (the only CV path to the cutoff), the trigger/velocity/EG outputs, 1V/oct calibration, and every clocking behavior beyond ADV/CLOCK's existence. They also leave with no knowledge of the filter's LP/HP modes and self-oscillation, FM between the oscillators, or the TRS-cable output warning.

## Fill list (prioritized)
- [P1] VCF MOD input semantics — teaches: patching VCF MOD replaces noise as the filter's mod source and the NOISE/VCF MOD knob becomes its attenuator; it is the only direct CV route to cutoff, so set the knob to max for full external control; VCO 2→VCF MOD is the documented FM Toys/Talking Drum patch
- [P1] Voltage-controlled decay inputs — teaches: VCA/VCF/VCO DECAY CV inputs (−5 to +5V) sum with their knobs; knob at center gives the widest external range; PITCH out→VCA DECAY in is the documented Quick Hats hat-tightness patch
- [P1] Filter modes & self-oscillation — teaches: LP/HP switchable 4-pole ladder (24dB/oct, 20Hz–20kHz cutoff); resonance past 3 o'clock in LP self-oscillates into a playable sine; HP self-oscillates only at max resonance near 1kHz cutoff; the no-sound recovery checklist
- [P1] TRIGGER in and out — teaches: input fires all three EGs at current step velocity without advancing (normalled to the sequencer clock, 0–5V); output is a +5V ~1ms pulse per note that clocks other gear — TRIGGER out→ADV/CLOCK in syncs a second DFAM (start the secondary first)
- [P1] 1V/oct calibration recipe — teaches: VCO 1/2 CV inputs track 1V/oct only with FREQUENCY and EG AMOUNT knobs centered and SEQ PITCH MOD at OFF (VCO 2 CV also needs it off VCO 1&2); inputs sum with panel settings
- [P1] Tempo & clock control — teaches: TEMPO spans .7Hz–700Hz (~10–10,000 BPM); TEMPO CV is 1V/oct into audio rates; RUN/STOP jack is a +5V-run/0V-stop gate whose clock pulses advance steps without syncing the internal clock; external ADV/CLOCK makes the TEMPO knob ignored
- [P1] Output-cable warning — teaches: the 1/4" jack is TRS for headphones but line connections need a TS cable — TRS to a mixer causes phase cancellation and a very weak signal; no power switch, allow analog warm-up
- [P2] 1→2 FM — teaches: linear FM of VCO 2 by VCO 1, timbres from springy to bell-like depending on both pitches, far more audible with HARD SYNC OFF; FM AMT CV input (0–8V) sums with the knob
- [P2] Waveform switches — teaches: triangle = odd harmonics, weak overtones, organic toms/marimbas; square = no even harmonics, hollow/aggressive, deep kicks and metallic FM; square reads louder — normal
- [P2] EG copy outputs — teaches: VCA EG / VCF EG / VCO EG jacks output 0–8V copies of the internal envelopes, shaped by the velocity row and decay knobs — free decay envelopes for the rest of a Eurorack rig; VCO 1/2 direct outs (±5V) double as mod sources
- [P2] Mixer gain-staging & EXT AUDIO level — teaches: low mixer levels = headroom and dynamics, high levels = clipped aggression; EXT AUDIO is unity-gain expecting 10Vpp Eurorack signals (line-level sources need pre-amplification), and NOISE LEVEL CV can push the noise VCA into clipping
- [P2] VELOCITY and VCA CV inputs — teaches: VELOCITY in (0–5V, normalled to the knob row) sets the amplitude of all three EGs from outside; VCA CV (0–8V) sums with the VCA EG and can deliberately clip
- [P3] Eurorack transplant — teaches: DFAM drops into a case as a 60HP module drawing 230mA from +12V only (no −12V), via the 10-pin header behind the panel
- [P3] Filter/Sequencer As An Oscillator presets — teaches: self-oscillating filter pitched by the pitch row via VCF MOD, and audio-rate TEMPO turning the whole sequencer into a wave-shaping oscillator
Estimated new items: 14

---

# Moog Subharmonicon — coverage audit
Manual: subharmonicon-manual.txt · Items audited: 13 (loc-sh-rhythm, loc-sh-quant, lf-sh-clk, sh1, sh2, sh3, sh4, sh5, shh1, sh6, shr1, sh7, sh8)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Subharmonic oscillator architecture (2 VCOs × 2 subs, ÷1–16 undertone math) | COVERED | — |
| 2 | Polyrhythm engine & performance workflow (÷1–16 dividers, union advance, cyclic re-sync, live re-assignment) | COVERED | — |
| 3 | Quantize system | PARTIAL | The fifth state — all LEDs off = unquantized/continuous VCO FREQ; hold QUANTIZE until LED flashes to decouple SEQ 1/2 output jacks from quantization while oscillators stay quantized |
| 4 | WAVE switch positions & PWM normalling | PARTIAL | Middle position: VCO itself stays square with SUB 1's sawtooth normalled as its PWM source (string sounds); VCO PWM patchbay input overrides that normal; PWM audible only on square; UP = all square, DOWN = all saw; SUB 1 can add a phantom second pitch even at zero level |
| 5 | Sequencers: steps, assign, octave range | PARTIAL | STEP knobs are bipolar offsets (center = no change) summed with VCO FREQ; hold SEQ OCT until LED flashes to force SEQ jacks to ±5 V regardless of panel setting; cross-patch SEQ 1 out → VCO 2 in to re-route sequencers; ~10 kHz internal frequency ceiling on ±5 range |
| 6 | Mixer (six independent source levels) | ABSENT | VCO 1/2 + four SUB LEVEL knobs; pushing levels near max drives the mixer into warm distortion, moderate levels stay clean |
| 7 | Moog ladder filter | ABSENT | 4-pole (−24 dB/oct) low-pass ladder; CUTOFF 20 Hz–20 kHz; RESONANCE feeds output back to input, self-oscillates at max with low cutoff; "chirp" trick |
| 8 | Envelope generator behavior detail | PARTIAL | Documented quirk: neither EG will retrigger while still in its Attack stage; ranges 1 ms–10 s attack, 5 ms–10 s decay; trigger completes A then D, gate holds at max until it ends |
| 9 | Transport controls (PLAY, TRIGGER, RESET, NEXT, EG button) | PARTIAL | EG button's three states (Off/On/Held-blinking) and the Held+NEXT precision-tuning workflow; TRIGGER button = EG restart when EG on, gate-hold when EG off; holding RESET freezes on Step 1 while EGs keep firing, NEXT steps manually; NEXT does not retrigger EGs |
| 10 | Tempo & clock hierarchy | ABSENT | TEMPO 20–3,000 BPM (0.333–50 Hz); priority MIDI clock > analog CLOCK input > internal knob; internal clock is 1 PPQ, switches to 4 PPQ when MIDI clock detected; CLOCK output only runs while PLAY is lit |
| 11 | Patchbay CV inputs & normalling | ABSENT | RHYTHM 1–4 CV inputs (±5 V, knob centered) put the polyrhythm divisions under external CV; VCO 1/2 1 V/oct inputs summed with knob + steps; VCO 1 CV input normalled to VCO 2 until VCO 2 jack is patched; VCO SUB CV inputs (center the SUB FREQ knobs); CUTOFF input sweeps ±5 octaves with knob centered; VCA, PLAY (gate toggles transport), RESET (trigger = reset, gate = hold), TRIGGER inputs |
| 12 | Patchbay outputs beyond SEQ CV/CLK | PARTIAL | All six sound sources have individual 10 Vpp audio outs (filter subs externally); VCF EG and VCA EG CV outs (0–8 V); CLOCK out mirrors the active clock source; TRIGGER out emits a 1 ms 5 V pulse on every EG trigger |
| 13 | Moog ecosystem sync & Eurorack install | PARTIAL | CLOCK out → DFAM ADV/CLOCK (or TRIGGER / SEQ CLK outs for polyrhythmic DFAM clocking); Mother-32 ASSIGN out → Subharmonicon CLOCK in; removable as a 60HP Eurorack module drawing 360 mA from +12 V only (no −12 V) |
| 14 | Global settings & notable MIDI features | ABSENT | Fine Tune mode (hold OSC 1 + OSC 2, TEMPO knob = ±50 cents, persists across power); MIDI CC 113 switches rhythm-generator logic between OR and XOR sequencer advance; MIDI notes referenced from C4 with FREQ knob fully CCW |

## Verdict
A learner who masters the current items will genuinely understand the Subharmonicon's signature ideas: subharmonic integer division, the four-generator polyrhythm engine and its union-advance behavior, JI vs ET quantization, sequencer assignment and octave range, the dual-AD envelope layout with bipolar VCF ducking, and that the box exports quantized CV and polyrhythmic clock. What they will not understand is almost everything that makes it a semi-modular: the entire CV input side of the patchbay (rhythm CV, 1 V/oct with its VCO 1→2 normal, cutoff, transport gates), the clock hierarchy and PPQ behavior for syncing a rig, the per-oscillator audio outs, and the hidden panel modes (jack decoupling, Fine Tune, EG-Held tuning, OR/XOR logic). For a Eurorack owner, the patch-integration half of the instrument is currently untaught.

## Fill list (prioritized)
- [P1] Rhythm CV inputs — RHYTHM 1–4 patchbay inputs (±5 V, knob centered for best range) select the ÷1–16 division externally, putting the polyrhythm engine under sequencer/LFO control
- [P1] Pitch CV inputs and normalling — VCO 1/2 accept 1 V/oct summed with FREQ knob and STEP knobs; VCO 1's CV input is normalled to VCO 2 until a cable enters the VCO 2 jack; VCO SUB inputs shift the sub integer with knobs centered
- [P1] Clock hierarchy — MIDI clock overrides the analog CLOCK input, which overrides the internal TEMPO knob (20–3,000 BPM); internal clock is 1 PPQ but becomes 4 PPQ (16ths) once MIDI clock appears; CLOCK out only runs while PLAY is lit
- [P1] Jack decoupling modes — hold QUANTIZE until its LED flashes to send unquantized CV from the SEQ jacks; hold SEQ OCT to force the jacks to ±5 V — the panel stays quantized/ranged either way
- [P1] Individual oscillator outputs — all six sources (VCO 1/2, four subs) have their own 10 Vpp patchbay outs, so any sub can be filtered or mixed externally; VCF/VCA EG CV outs and the 1 ms TRIGGER pulse out round out the modulation exports
- [P1] EG attack-phase lockout — neither envelope retriggers while still in its Attack stage (documented behavior); attack 1 ms–10 s, decay 5 ms–10 s; gates hold at maximum until released
- [P2] WAVE middle position, full story — the VCO stays square while SUB 1's sawtooth is normalled in as its PWM source (string timbres); patching the VCO PWM input overrides this; PWM audible only on square
- [P2] Transport depth — EG button's Off/On/Held(blinking) states, the Held+NEXT workflow for precision tuning every oscillator and step; TRIGGER button restarts EGs (EG on) or acts as a gate-hold (EG off); holding RESET freezes Step 1 while EGs keep firing
- [P2] Filter facts — 4-pole −24 dB/oct ladder, cutoff 20 Hz–20 kHz, resonance to self-oscillation; CUTOFF CV input sweeps ±5 octaves with the knob centered
- [P2] OR/XOR rhythm logic — MIDI CC 113 flips sequencer advance from OR (any generator's pulse advances) to XOR (coinciding pulses cancel), reshaping every polyrhythm
- [P2] Moog family sync patches — CLOCK out → DFAM ADV/CLOCK, or clock DFAM polyrhythmically from SEQ CLK/TRIGGER outs; Mother-32 ASSIGN out → CLOCK in; as a Eurorack module it is 60HP drawing 360 mA from +12 V only
- [P3] Mixer character — six independent LEVEL knobs; near-max levels push the mixer into warm distortion, moderate levels stay clean
- [P3] Fine Tune mode — hold OSC 1 + OSC 2, TEMPO knob sets ±50 cents, value persists across power cycles
- [P3] Setup gotchas — no power switch (plugged in = on, allow warm-up for tuning), and never use a TRS cable on the line output (phase cancellation)
Estimated new items: 14

---

# Moog Labyrinth — coverage audit
Manual: labyrinth-manual.txt · Items audited: 14 (loc-l-seq, loc-l-folder, lf-l-order, l1, l2, l3, l4, l5, l6, l7, l8, lh1, l9, lr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Oscillators & FM | PARTIAL | MOD→VCO FM is thru-zero, so the VCO stays in tune at any FM AMT; each oscillator has its own bipolar EG1 AMT (kick drums ~1 o'clock, laser zaps full CW); root-tuning trick — CV RANGE fully CCW, tune VCO FREQUENCY to the root, sequence spreads bipolar around it |
| 2 | Mixer, ring mod & noise | ABSENT | Every mixer channel saturates/overdrives above 12 o'clock EXCEPT RING MOD; ring mod = sum & difference tones (metallic/inharmonic); variable-tone NOISE with NOISE TONE tilting low (CCW) to high (CW) |
| 3 | Wavefolder (VCW FOLD / BIAS) | COVERED | — |
| 4 | State-variable filter | PARTIAL | Resonance does NOT attenuate low frequencies (unlike the ladder — a documented note); cutoff range ~20 Hz–20 kHz; SEQ2 AMT routes SEQ2 to VCF CUTOFF (per-step timbre) while SEQ1 AMT feeds VCW FOLD |
| 5 | BLEND / ORDER / dual VCAs | COVERED | — |
| 6 | U MIX utility mixer | ABSENT | U MIX 1 in (normalled to RING MOD, level via U MIX 1 LVL), U MIX 2 in at unity, U MIX 1+2 out; DC-coupled so it mixes CV too; manual's suggested uses: submix to one path, duophonic split of the two oscillators |
| 7 | Envelopes & trigger routing | PARTIAL | Both EGs are decay-only, ~10 ms to >5 s; EG2 is normalled to BOTH path VCAs; TRIGGER button fires both EGs manually; between TRIG MIX extremes one SEQ's triggers arrive at lower velocity (equal only at noon) |
| 8 | Sequencer transport & bit editing | PARTIAL | LENGTH steps 8→1 then wraps to 8 (LENGTH+RESET restores 8); BIT SHIFT+RESET un-rotates; holding BIT FLIP while running inverts every bit; ADVANCE is disabled while running; RUN/STOP does not reset the play head; BIT SHIFT only rotates bits within the current LENGTH |
| 9 | CORRUPT mutation | COVERED | — |
| 10 | BUFFER memory details | PARTIAL | Only ONE memory slot, and it saves both SEQs plus quantization mode, write-head offsets, lengths, and CHAIN status; BUFFER+RESET held 1 s clears all sequence data |
| 11 | Quantizer & scale bank | PARTIAL | 16 modes (Unquantized + 15 scales: Chromatic, Major, Pentatonic, Melodic/Harmonic Minor, Whole Tone, Hirajoshi, chord scales like Maj7/Min11, Hang Drum, Quads); BIT SHIFT+BIT FLIP increments / BIT SHIFT+LENGTH decrements, red LED shows mode on the 16 bit LEDs; factory default Major (SEQ1 bit 3) |
| 12 | Chaining & polymetric clocking | PARTIAL | In chained mode BIT SHIFT 2 offsets the SEQ2 play head for round-robin (BIT SHIFT 2+RESET snaps back); the chained SEQs can still be clocked, scaled, and offset independently — "two 16-step sequencers that share steps" |
| 13 | Patch bay & normalling | ABSENT | 32 points, 20 in / 12 out; EG1 normalled to FOLD and CUTOFF CV inputs (EG1/CV AMT attenuverts patched CV), EG2 normalled to both VCA CV inputs, CLOCK 1 normalled to internal/MIDI clock and CLOCK 2 normalled to CLOCK 1; SEQ1/2 CV outs are post-RANGE and post-quantizer (±5 V), TRIG outs 0–5 V; BIT FLIP 1/2 gate inputs flip the bit at the write head (patch EG2 or MOD VCO in for self-generating rhythm); TRIGGER input fires both EGs unless EG2 TRIG is patched (then EG1 only); RESET input preserves write-head offset; VCW IN / VCF IN break the internal paths; VCA out is Eurorack level (10 Vpp) |
| 14 | MIDI operations | ABSENT | MIDI Note On transposes the quantizer root, and when stopped also triggers notes (play it like a keyboard); MIDI clock auto-takes-over and reverts to internal after 5 s of silence; patched CLOCK 1/2 overrides MIDI clock; clock division and channel select via BIT SHIFT 2 combos / CHAIN SEQ held on startup |
| 15 | Global settings & setup warnings | ABSENT | BUFFER+RESET held on boot enters Global Settings: (1) RESET jack can reset only, or reset AND recall the buffer; (2) CV outs bipolar ±5 V or unipolar 0–5 V; setup warnings — no power switch, analog warm-up needed, and do NOT use a TRS cable on the 1/4" out for line applications (phase cancellation kills the signal) |

## Verdict
A learner who masters the current items will genuinely understand Labyrinth's signature ideas: the parallel VCW/VCF architecture with ORDER and BLEND, the wavefolder-on-a-sine rationale, and the full generative loop (bit flip, quantized range, CORRUPT's noon boundary, BUFFER save/recall, chaining with write-head offset). What they will not understand is Labyrinth as a Eurorack citizen: the entire 32-point patch bay — its normalling scheme, the quantized SEQ CV outs, the BIT FLIP gate inputs, and per-SEQ external clocking — is untaught, as are MIDI behaviors, the global settings, the scale bank's contents, and the mixer's channel saturation. For this user's rig, the CV-integration half of the instrument is the missing half.

## Fill list (prioritized)
- [P1] Patch bay normalling scheme — teaches: EG1 is normalled to the FOLD and CUTOFF CV inputs (EG1/CV AMT attenuverts patched CV), EG2 to both VCA CV inputs, CLOCK 1 to the internal/MIDI clock and CLOCK 2 to CLOCK 1, RING MOD to U MIX 1; patching breaks the normal
- [P1] Sequencing external gear — teaches: SEQ1/SEQ2 CV outs are post-RANGE, post-quantizer ±5 V; TRIG outs fire 0–5 V on ON bits; VCA out is Eurorack-level 10 Vpp
- [P1] BIT FLIP 1/2 CV inputs — teaches: a high gate flips the bit at the write head, so external (or self-patched EG2/MOD VCO) signals mutate the pattern — the manual's own generative patch tip
- [P1] Polymetric external clocking — teaches: each SEQ has its own CLOCK input; patched clocks override MIDI clock; chained SEQs can still be clocked/scaled/offset independently
- [P1] TRIGGER / EG2 TRIG / RESET input behaviors — teaches: TRIGGER in fires both EGs unless EG2 TRIG is patched (then EG1 only); RESET in resets play head but preserves write-head offset
- [P1] Global Settings mode — teaches: BUFFER+RESET on boot; RESET jack can also recall the buffer (green setting); CV outs switchable bipolar/unipolar
- [P1] Output warning + power — teaches: never a TRS cable for line out (phase cancellation), no power switch, allow analog warm-up
- [P2] Quantizer scale bank — teaches: 16 modes on the bit LEDs (Unquantized through Hang Drum/Quads), BIT SHIFT+BIT FLIP / +LENGTH to step, Major default
- [P2] MIDI note behavior — teaches: Note On transposes the quantizer root; with sequencers stopped it also triggers, making Labyrinth keyboard-playable; clock auto-switch with 5 s revert
- [P2] Mixer saturation — teaches: every channel overdrives above 12 o'clock except RING MOD; NOISE TONE tilts the noise spectrum
- [P2] U MIX utility mixer — teaches: DC-coupled 2-in/1-out mixer, ch1 normalled to RING MOD with level knob, ch2 unity; submix and duophonic patch ideas
- [P2] Envelope specifics — teaches: both EGs decay-only, ~10 ms to >5 s; EG2 drives both path VCAs; off-center TRIG MIX lowers one SEQ's trigger velocity
- [P2] Transport combos — teaches: LENGTH wraps 8→1→8, LENGTH+RESET restores 8, BIT SHIFT+RESET un-rotates, hold BIT FLIP inverts all bits, ADVANCE disabled while running
- [P2] Thru-zero FM + root tuning — teaches: FM AMT keeps the VCO in tune (thru-zero); tune the root with CV RANGE down, sequence spreads bipolar around it
- [P3] Filter depth facts — teaches: resonance never attenuates lows; cutoff 20 Hz–20 kHz; SEQ2→CUTOFF vs SEQ1→FOLD routing pairing
- [P3] Buffer scope — teaches: single memory slot; saves quantization mode, offsets, lengths, chain status; BUFFER+RESET 1 s clears
- [P3] Chained play-head offset — teaches: BIT SHIFT 2 in chained mode offsets SEQ2's play head for round-robin; +RESET re-syncs
Estimated new items: 17

---

# MI Marbles — coverage audit
Manual: mi-marbles-manual.txt · Items audited: 12 (loc-mb-outs, loc-mb-dv, mb1, mb2, mb3, mb4, mb5, mb6, mb7, mb8, mb9, mbr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Architecture: t/X halves, seven-output row (t1–t3, Y, X1–X3) | COVERED | — |
| 2 | t clock: RATE (120 BPM at noon), range button (÷4/×4), external clock repurposing RATE as division/multiplication | ABSENT | 120 BPM at 12 o'clock; range button divides/multiplies by 4; with external clock patched, RATE knob + CV become div/mult control and jitter applies to the external clock |
| 3 | t BIAS gate-distribution modes + JITTER + gate-length combo | PARTIAL | The three t modes selected by button [E]: coin toss per t2 pulse, random mult/div ratios, kick/snare-style alternation; BIAS's primary job (odds of t1 vs t3) is never taught — mb1 instead teaches the hold-[E] gate-length behavior (1–99% via BIAS, randomization via JITTER) without saying it's a hold-button combo; t2's constant 50% duty cycle |
| 4 | DEJA VU knob mechanics (recycle probability 0→1 to noon; noon = sealed loop, buttons blink; past noon = random jumps up to pure permutation) | COVERED | — |
| 5 | DEJA VU scope buttons [F]/[G] + loop tricks | ABSENT | The two lit buttons apply DEJA VU to t and/or X independently (e.g. looping rhythm + never-repeating melody); rapid double-press reseeds a looping sequence; "virtual notch" at noon; LENGTH 1 + past-noon freezes outputs; ~11 o'clock = slowly mutating loop |
| 6 | LENGTH semantics & polyrhythms | PARTIAL | mb3 covers 1–16 plus hidden 5/7/10/14, but not that LENGTH is per-decision, not a global loop: unclocked X1–X3 each cycle their own N values at their own pace (polyrhythm; manual's t1/t3 9-beat example); self-patch t2 → X CLOCK to get a true global loop length |
| 7 | X distribution: SPREAD shape + X BIAS (probabilistic offset) | COVERED | — |
| 8 | STEPS sweep: smooth curves → S&H → quantizer → scale stripped to root | COVERED | — |
| 9 | Output range button [J] + scale selection/programming | ABSENT | Range choices 0–2V / 0–5V / ±5V; hold [J] 2s then press to select among 6 scale slots (factory scales rooted at C/0V); program a scale by patching keyboard CV/gate to SPREAD+CLOCK, holding [O] 2s, playing a ~50-note jam (note frequency determines carving order as STEPS strips notes); playing an ascending scale disables carving; hold [O] 2s again in record mode to restore factory scale |
| 10 | X MODE channel diversity [N] | COVERED | — (mb7 teaches the concept and the X2-vs-opposite mode; third mode — X3 follows panel, X1 opposite, X2 stays middle — is a minor omission) |
| 11 | External processing mode [O] — sampling external CV | ABSENT | Button [O] makes X sample the SPREAD CV input instead of internal randomness; BIAS becomes a transposition control and SPREAD its range; unclocked outputs 1/3 freeze/sustain notes at their own pace; easter egg: green diversity + external clock + external CV = shift-register mode (X2 = X1 delayed one tick, X3 = X2 delayed); 3ms gate/CV timing tolerance; range LED going off is normal in this mode |
| 12 | Y generator | PARTIAL | Taught only as "a free slow random voltage" (loc-mb-outs). Missing: -5V to +5V smooth source clocked at 1/16 of X2; hold [N] and turn RATE (1/64–1 division of X2)/SPREAD/BIAS/STEPS to reconfigure it; never affected by DEJA VU; manual's tip to self-patch Y into Marbles' own CV inputs |
| 13 | Clocking relationships (t clocks X by default; X CLOCK input decouples them) | COVERED | — |

## Verdict
A learner who masters the current items genuinely understands the module's philosophy and its right half: the seven-output architecture, the full DEJA VU loop ritual (lock, leak, shuffle), SPREAD/BIAS/STEPS as probability shapers, channel diversity, and the default t→X clocking marriage. What they will not know is almost everything reached through buttons: the three t-distribution modes, the DEJA VU t/X scope buttons, output range and the six scale slots, scale programming by jamming, Y's hidden configuration, and — most costly for a Eurorack rig — external processing mode, which turns Marbles into a quantizer/shift-register for outside sequences. One caution: mb1 presents the hold-button gate-length behavior as BIAS/JITTER's primary function, which contradicts the manual's description of BIAS as t1-vs-t3 odds.

## Fill list (prioritized)
- [P1] External processing mode — teaches: [O] samples the SPREAD CV input as X's random source; BIAS transposes, SPREAD sets transposition range; green-diversity + ext clock + ext CV = shift-register mode; range LED off is normal here
- [P1] DEJA VU scope buttons — teaches: [F]/[G] apply DEJA VU to t and/or X independently (locked rhythm with fresh melody, or vice versa); double-press reseeds a locked loop
- [P1] Scale selection & programming — teaches: hold [J] 2s to cycle 6 scale slots; hold [O] 2s + play ~50-note jam to program one; note frequency sets the STEPS carving order; hold [O] 2s again to factory-reset the slot
- [P2] t BIAS modes — teaches: button [E] picks coin-toss, random mult/div ratio, or kick/snare alternation; BIAS itself sets the t1-vs-t3 odds (also fixes mb1's conflation)
- [P2] LENGTH is per-decision — teaches: unclocked X outputs each loop N values at their own pace (polyrhythms); self-patch t2 → X CLOCK for a true global loop
- [P2] Y generator config — teaches: smooth ±5V at 1/16 of X2, hold [N] + RATE/SPREAD/BIAS/STEPS to reshape it, immune to DEJA VU, ideal for self-patching
- [P2] t clock rate/range & external clock — teaches: 120 BPM at noon, ÷4/×4 range button, external clock turns RATE into div/mult
- [P3] Loop micro-tricks — teaches: virtual notch at noon, LENGTH 1 + past-noon = frozen outputs, ~11 o'clock = slow mutation, SPREAD/BIAS still reshape a locked loop
Estimated new items: 8

---

# MI Plaits — coverage audit
Manual: mi-plaits-manual.txt · Items audited: 11 (loc-p-models, lf-p-aux, p1, p2, p3, p4, p5, p6, p7, p8, pr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Model banks & selection (2 banks of 8; second bank noise/percussion) | COVERED | — |
| 2 | FREQUENCY knob & hidden range setting | PARTIAL | p2 teaches 8-octave default and the 14-semitone narrow mode, but not how to set it: hold the second model button + turn HARMONICS; the 8 narrow settings are C0±7st through C7±7st, all-LEDs-lit = full C0–C8; symptom link: "odd clicking sounds" = module left on the lowest range |
| 3 | HARMONICS/TIMBRE/MORPH macro contract (model-dependent roles) | COVERED | — |
| 4 | TRIG's four percussive purposes | COVERED | — |
| 5 | Attenuverter / internal-envelope takeover trap | COVERED | — |
| 6 | LEVEL CV input | PARTIAL | p5 covers external LPG takeover; missing: for physical/percussive models (LPG disabled) LEVEL instead works as an accent control when TRIG is patched |
| 7 | MODEL CV input behavior | PARTIAL | p6 covers the steady-vs-blinking LED display; missing: when TRIG is patched, model changes only happen when a trigger is received (CV is sampled per-trigger) |
| 8 | V/OCT input range | ABSENT | −3 to +7 octaves relative to the root note set by the coarse FREQUENCY knob |
| 9 | AUX output concept (per-model variant; OUT/AUX crossfade technique) | COVERED | — |
| 10 | Internal LPG & envelope configuration | ABSENT | Hold the first model button + TIMBRE = LPG response from VCFA to VCA; + MORPH = LPG ringing time and internal envelope decay; shown on 4 yellow LEDs; knob response-curve catch-up after a settings combo; settings persist only when the active model is next changed with a button press (FLASH write policy) |
| 11 | Green-bank model knob maps & documented tricks | ABSENT | Per-model roles of the macro trio, e.g. VA (narrow pulse / wide notch = silence trick to isolate one oscillator), 2-op FM (MORPH CCW = Braids WTFM, CW = FBFM, noon = FM), swarm supersaw recipe (moderate randomization/density + full grain overlap), speech model word-scan mode (HARMONICS past 11 o'clock; TRIG utters words, FM attenuverter = intonation, MORPH attenuverter = speed), wavetable banks A–D with 5-bit AUX |
| 12 | Red-bank percussion/physical models & the LPG-disabled rule | ABSENT | Physical and drum models use their own decay envelope/filter — TRIG does not strike the LPG and LEVEL becomes accent; filtered-noise model's cutoff tracks FREQUENCY/V/OCT; mini-Rings model limits: 3-voice polyphony (inharmonic string), 1 voice with 24 partials (modal), excitation position fixed at 25%; drum models' OUT vs AUX circuit flavors (bridged-T vs FM sine VCO) |
| 13 | Calibration & LED troubleshooting | ABSENT | Calibration: unpatch everything, press both buttons, send 1.000V then 3.000V to V/OCT, pressing a button between; "TRIG stopped working" = calibration entered by mistake with TRIG patched; two LEDs lit with nothing patched = stray/mis-calibrated MODEL CV or a failing −12V rail |

## Verdict
The current items teach the interface contract extremely well: what the macro knobs are, everything TRIG does, the attenuverter/internal-envelope trap, LEVEL as the LPG handoff, and the AUX crossfade technique. A learner will patch Plaits correctly as a voice. What they will not know is anything behind the button combos — the LPG/envelope shaping settings, the FREQUENCY range adjuster's actual gesture, calibration — nor a single per-model fact: no knob map, no VA silence trick, no speech word mode, no mini-Rings limits, and not the important rule that the percussion models bypass the LPG (so LEVEL means accent, not loudness). V/OCT's asymmetric −3/+7 octave range is also untaught.

## Fill list (prioritized)
- [P1] Internal LPG/envelope settings — teaches: hold button 1 + TIMBRE (VCFA↔VCA response) / MORPH (ring + decay time); values on 4 yellow LEDs; persisted only when the model is next changed
- [P1] Percussion models bypass the LPG — teaches: physical/drum models have their own envelope; TRIG doesn't strike the LPG and LEVEL becomes an accent input
- [P1] V/OCT range — teaches: −3/+7 octaves around the coarse-knob root, so where to park FREQUENCY for a sequencer's range
- [P2] FREQUENCY range gesture — teaches: hold button 2 + HARMONICS; C0±7st … C7±7st then full range; lowest range = the "clicking sounds" symptom
- [P2] MODEL CV is trigger-sampled — teaches: with TRIG patched, model changes land only on trigger receipt (clean per-note model switching)
- [P2] Green-bank tricks — teaches: VA silence trick, FM's Braids WTFM/FBFM endpoints, supersaw recipe, speech word-scan mode with attenuverter roles
- [P2] Mini-Rings model limits — teaches: 3-voice/1-voice polyphony caps, excitation fixed at 25%, dust-noise excitation when TRIG unpatched
- [P3] Calibration + LED diagnostics — teaches: both-buttons 1V/3V procedure; accidental calibration explains a dead TRIG; two-LEDs-lit diagnosis
- [P3] Wavetable model map — teaches: banks A–D (interpolated then non-interpolated reversed), row = brightness sort, AUX = 5-bit lo-fi
Estimated new items: 9

---

# MI Beads — coverage audit
Manual: mi-beads-manual.txt · Items audited: 10 (loc-bd-seed, loc-bd-freeze, bd1, bd2, bd3, bd4, bd5, bd6, bd7, bdr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Core granular model | ABSENT | Tape-loop mental model: up to 30 replay heads over a recording buffer; grain parameters and their modulation are read once at grain start and held for the grain's whole life (turning PITCH makes a trail of differently pitched grains, not a lock-step change) |
| 2 | Recording quality settings | PARTIAL | bd3/bd6 nail the quality↔feedback-limiting tie, but the three settings themselves are untaught: Cold digital (reproduces Clouds' sonic character), Sunny tape (clean 48kHz), Scorched cassette (wow & flutter); quality and mono/stereo cannot change while FREEZE is engaged |
| 3 | Automatic input gain | PARTIAL | bd1 covers hold-[A]-to-recalibrate; missing: gain auto-adjusts for 5s on patch insert/removal, range +0 to +32dB, limiter on big level changes; hold [A] + turn FEEDBACK = manual gain, memorized until a long press re-enables auto; background-hiss cause (AGC amplifying silence from an unpatched/quiet source) |
| 4 | FREEZE (button, gate input, 10s buffer backup/restore) | COVERED | — |
| 5 | Grain generation modes & DENSITY semantics | PARTIAL | loc-bd-seed only says triggers fire grains. Missing: latched mode (hold SEED 4s or FREEZE+SEED; DENSITY noon = no grains, CW = randomly modulated rate, CCW = constant rate, extremes reach a C3 period); clocked mode (SEED patched: DENSITY becomes probability 0–100% CW / divider 1/16–1 CCW); gated/triggered mode (short SEED press unlatches; noon = one grain per trigger); at audio-rate density the DENSITY CV applies exponential 1V/oct FM |
| 6 | Grain playback knobs TIME / PITCH / SIZE / SHAPE | ABSENT | TIME = recent (CCW) vs oldest (CW) buffer material; PITCH = ±24 semitones with virtual notches; SIZE = 30ms at 11 o'clock up to 4s CW, reversed grains CCW, fully CW (∞) = never-ending grains / delay taps; SHAPE = grain envelope from clicky rectangles to slow attacks (independent of playback direction) |
| 7 | Attenurandomizers | ABSENT | With CV patched: CW from noon = external modulation amount, CCW = CV-controlled randomization; unpatched: internal randomization with peaky (CCW, clustered mid-range) vs uniform (CW) distributions |
| 8 | CV patch ideas / rig integration | ABSENT | PITCH CV tracks 1V/oct when its attenurandomizer is fully CW (sequence or play grains from a keyboard); ramp-down LFO or decaying envelope into TIME = buffer scrubbing/timestretch; fast arpeggio into PITCH = per-grain chord notes; sequencer CV→TIME + gate→SEED = slice/phoneme sequencing |
| 9 | Mix row & assignable CV | PARTIAL | bd3 covers FEEDBACK/DRY-WET/REVERB (and the Thoreau's-cabin reverb); missing: button [M] assigns the shared CV input among the three, hold [M] + turn a knob sets its individual CV amount, LEDs under the knobs show received modulation |
| 10 | Stereo behavior & grain trigger output | PARTIAL | bd5 covers mono summing to L and randomization→random pan; missing: hold [M] + press SEED toggles a grain trigger signal on the R output (needs a cable in R, and explains the "loud pops on one channel" issue) |
| 11 | Delay / beat-slicer mode (SIZE at ∞) | ABSENT | One eternal grain = delay: DENSITY sets base delay time (noon = full buffer, further = down to audio-rate flanging; CW side adds an uneven extra tap); tap the SEED button or clock the SEED input for tap-tempo, DENSITY then picks subdivisions (binary CCW, wider ratios CW); TIME = delay-time multiple, or slice selector when FREEZE is engaged; SHAPE = tempo-synced envelope on repeats (fully CCW for plain delay); PITCH = rotary-head pitch shifter, bypassed at noon; slow internal random LFOs feed the attenurandomizers |
| 12 | Granular wavetable synth (no-input easter egg) | PARTIAL | bd4 covers the 10-second trigger and Plaits-wavetable source; missing the control map: FEEDBACK selects among 8 wavetable banks, DRY/WET balances raw oscillator vs granulated signal, FREEZE halts grain envelopes, quality button sets output resolution, PITCH CV is always 1V/oct on the root regardless of attenurandomizer (bd4's "TIME scrubs the wavetable set" is not in the manual's control list) |
| 13 | Feedback troubleshooting recipe | ABSENT | Why feedback seems dead (high/randomized TIME, sparse grains, extreme attenurandomizers) and the manual's verification patch: DRY/WET full CW, SIZE noon, DENSITY 9 o'clock, SHAPE 2 o'clock, TIME fully CCW, PITCH at 11 or 1 o'clock, attenurandomizers at noon |

## Verdict
The current items teach Beads' periphery well — sound-check calibration, FREEZE as an arrangement and save tool, feedback's quality-dependent character, stereo/mono behavior, and that the module becomes a synth when left alone. But a learner will not understand the granular engine itself: none of the four grain-playback knobs (TIME, PITCH, SIZE, SHAPE), none of the three grain-generation modes or DENSITY's three different meanings, and not the attenurandomizers — the module's signature control. The entire delay/beat-slicer mode and every documented CV patch idea (including 1V/oct grain melodies) are also missing, which is the costliest gap for a Eurorack rig.

## Fill list (prioritized)
- [P1] Grain playback knobs — teaches: TIME recent↔oldest, PITCH ±24st with virtual notches, SIZE 30ms–4s / reversed CCW / ∞ CW, SHAPE clicky↔slow-attack envelopes
- [P1] Grain generation modes — teaches: latched (hold SEED 4s), clocked (DENSITY = probability CW / divider 1/16–1 CCW), triggered (noon = one grain per trigger); DENSITY noon always = silence
- [P1] Attenurandomizers — teaches: CV patched: CW = mod amount, CCW = randomization; unpatched: internal random, peaky vs uniform distribution
- [P1] 1V/oct grain melodies + CV patch ideas — teaches: PITCH CV tracks V/oct at full-CW attenurandomizer; ramp into TIME = timestretch scrub; sequencer CV→TIME + gate→SEED = slicing
- [P1] Delay mode — teaches: SIZE at ∞ = delay/beat slicer; DENSITY = base time or tap-tempo subdivision; FREEZE flips delaying into slice looping with TIME as slice selector; PITCH = rotary pitch shifter
- [P2] Quality settings by name — teaches: Cold digital = Clouds character, Sunny tape = clean 48kHz, Scorched cassette = wow/flutter; no quality/stereo change while frozen
- [P2] Assignable CV + grain trigger out — teaches: [M] assigns the shared CV to FEEDBACK/DRY-WET/REVERB, hold [M]+knob per-destination amount; hold [M]+SEED = grain triggers on R
- [P2] Manual gain override — teaches: hold [A]+FEEDBACK sets memorized manual gain; explains background hiss from AGC on silence
- [P2] Grain-start parameter latching — teaches: parameters are sampled once per grain, so knob moves create trails, not global sweeps
- [P3] Wavetable-mode control map — teaches: FEEDBACK = bank select (8 banks), DRY/WET = osc/grain balance, PITCH CV always 1V/oct
- [P3] Feedback verification recipe — teaches: the manual's knob-by-knob test patch and the reasons feedback can seem broken
Estimated new items: 11

---

# MI Rings — coverage audit
Manual: mi-rings-manual.txt · Items audited: 12 (loc-rg-io, loc-rg-model, rg1, rg2, rg3, rg4, rg5, rg6, rg7, rg8, rg9, rgr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Resonator concept (unpitched excitation → pitched sound; per-type synthesized exciter) | COVERED | — |
| 2 | Polyphony button (1/2/4 voices, rotation per strum, strummed chords, harmonic thinning trade-off) | COVERED | — |
| 3 | Three resonator types (modal band-pass modes; sympathetic comb-filter strings; extended Karplus-Strong string) | COVERED | — |
| 4 | Smart normalization chain / one-cable performance (V/OCT note detection, IN transient detection, internal pulse/noise exciter; patching an input takes the job over) | COVERED | — |
| 5 | STRUM semantics (trigger freezes current voice to decay, starts the next voice) | COVERED | — |
| 6 | FREQUENCY coarse knob | ABSENT | Adjusts in semitone increments and spans 5 octaves — the fact that the coarse knob is quantized to semitones is untaught |
| 7 | STRUCTURE per resonator type (partial ratios / string-ratio sets with octave-fifth notches / modulation & detune) | COVERED | — |
| 8 | BRIGHTNESS (exciter LPF + high-mode damping; wood/nylon vs glass/steel) and DAMPING (<100ms–10s) | COVERED | — |
| 9 | POSITION (excitation point; center = even-harmonic cancellation, PWM/phaser analogy) | COVERED | — |
| 10 | ODD/EVEN outputs (mono mix with one jack; odd/even partials, dephased components, odd/even voices in polyphony) | COVERED | — |
| 11 | Calibration procedure & its failure symptom | PARTIAL | rg5's why mentions the half-patched-cable trick; missing the actual procedure: hold both buttons 2s ("secret handshake"), send 1V/C2, press polyphony button, send 3V/C4, press again; red LEDs = failure; symptom of a botched/skipped step 3 is the FREQUENCY attenuverter losing its fine-tune role |
| 12 | Normalization-detector reset | ABSENT | Fix for continuous noise with nothing patched: unpatch everything, hold both buttons until first LED blinks orange, release; hold both again until both LEDs blink red; two short presses on the first button |
| 13 | Harmonic vs inharmonic pitch perception | ABSENT | Mode 1's frequency always tracks FREQUENCY + V/OCT, but with a non-harmonic spectrum pitch is perceptual (bell/cymbal effect); only ONE STRUCTURE position yields a purely harmonic spectrum, and the pot has a virtual notch there — the key to getting modal mode "in tune" |

## Verdict
This is the best-covered of the five devices: a learner will understand Rings' entire design philosophy — the normalization chain and one-cable performance, all three resonator physics, every macro knob including the hidden fine-tune attenuverter, polyphony's real meaning, output splitting, and input level expectations. The remaining gaps are small but real: they won't know the coarse knob is semitone-quantized over 5 octaves, won't know STRUCTURE's virtual notch marks the only harmonic-spectrum position (the practical answer to "why does modal mode sound out of tune"), and won't know either recovery procedure (V/OCT calibration, normalization-detector reset).

## Fill list (prioritized)
- [P2] STRUCTURE's harmonic notch — teaches: only one STRUCTURE position gives a pure harmonic spectrum (virtual notch there); off it, modal pitch is perceptual like a bell — the fix for "odd tuning in modal mode"
- [P2] FREQUENCY coarse knob spec — teaches: semitone-quantized, 5-octave span; pair with V/OCT for transposition planning in a sequenced patch
- [P3] Calibration procedure — teaches: both-buttons secret handshake, 1V then 3V with polyphony-button confirms, half-patched FREQUENCY cable to defeat the 1/12V normalization
- [P3] Normalization-detector reset — teaches: the button sequence that cures continuous self-noise with nothing patched
Estimated new items: 4

---

# MI Elements — coverage audit
Manual: mi-elements-manual.txt · Items audited: 12 (loc-el-space, loc-el-ext, el1, el2, el3, el4, el5, el6, el7, el8, el9, elr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Modal synthesis concept (exciter vs resonator; resonator determines pitch, unlike subtractive) | COVERED | — |
| 2 | Exciter mixer BOW/BLOW/STRIKE | PARTIAL | el1/el8 cover the three families and simultaneous mixing; missing: BOW is bow *pressure*, not mere gain (higher = brighter and noisier); STRIKE past 2 o'clock "bleeds" the percussive signal directly onto the main output for extra bite |
| 3 | CONTOUR envelope | PARTIAL | el7 teaches the gesture-envelope concept but implies it shapes all three exciters; the manual scopes it to BOW and BLOW only, interpolating preset shapes: short AD → longer/slower → ADSR → faster AR |
| 4 | FLOW (blow-noise wavetable, LFO = turbulent air) | COVERED | — |
| 5 | MALLET morph (samples → mallet models ±damping → plectrums → bouncing particles) | COVERED | — |
| 6 | Per-exciter TIMBRE knobs | ABSENT | BOW TIMBRE = smoothness/granularity of bow material; BLOW TIMBRE = pitch/granulation rate of the noise; STRIKE TIMBRE = brightness/speed of the percussive excitation |
| 7 | GATE input & PLAY button | PARTIAL | el7's why name-drops GATE; missing: PLAY press-and-hold is exactly a positive gate; on gate-high the strike generator fires its impulse while the envelope progressively unveils bow and blow |
| 8 | STRENGTH CV input | ABSENT | A VCA on the excitation signal: positive CV boosts, negative attenuates, 3dB/V scale, ±15dB max — the module's per-note dynamics/velocity input |
| 9 | External audio inputs (EXT IN 1 vs EXT IN 2) | PARTIAL | loc-el-ext/el6/elr1 teach the play-through-the-resonator idea via the blow path; missing the two-input distinction: IN 1 is diffused, envelope-shaped and STRENGTH-VCA'd (articulated like breath); IN 2 is unprocessed, straight into the resonator (always-on excitation) |
| 10 | Pitch section: COARSE/FINE, FM input & attenuverter | ABSENT | COARSE semitone-quantized over 5 octaves; FINE unquantized ±2 semitones; FM CV input as second frequency modulation source with an exponential-scale attenuverter (progressive attenuation off-center) |
| 11 | Resonator: GEOMETRY, BRIGHTNESS, DAMPING | COVERED | — (el3 + whys cover structure order, wood/nylon vs glass/steel, decay; the CV-damping "hand-mute" trick is a minor extra) |
| 12 | POSITION | ABSENT | Excitation point on the string/surface; dead center cancels even harmonics by symmetry — hollow, square-wave-like tone; PWM/phaser analogy (taught for Rings in that deck, but never for Elements) |
| 13 | SPACE (component split at min → stereo miking → reverb → CV freeze at max) | COVERED | — |
| 14 | Calibration procedure | ABSENT | All attenuverters to 7 o'clock + hold PLAY 5s (secret handshake), send 1V, press PLAY, send 3V, press PLAY; afterwards move an attenuverter so the handshake can't trigger by accident |
| 15 | Harmonic vs inharmonic tuning & GEOMETRY's virtual notch | ABSENT | Mode 1 always tracks COARSE/FINE + V/OCT, but non-harmonic spectra have ambiguous, bell-like pitch; only one GEOMETRY position produces a purely harmonic spectrum, marked by a virtual notch — the fix for "the tuning is very odd" |

## Verdict
A learner who masters these items understands Elements' identity — the exciter/resonator split, the three exciter families and their impossible combinations, MALLET and FLOW, GEOMETRY/BRIGHTNESS/DAMPING as instrument design, and the full SPACE journey including the freeze — plus the play-through workflow for an external instrument. What they lack is the control-voltage spine of the module: STRENGTH's 3dB/V exciter VCA, the FM input and its exponential attenuverter, the COARSE/FINE ranges, and the crucial IN 1 vs IN 2 distinction that decides whether external audio is articulated or continuous. POSITION, the per-exciter TIMBRE knobs, GEOMETRY's harmonic virtual notch, and calibration are also untaught.

## Fill list (prioritized)
- [P1] EXT IN 1 vs EXT IN 2 — teaches: IN 1 runs the blow path (diffusion + envelope + STRENGTH VCA), IN 2 goes straight to the resonator; which to choose for articulated vs droning external audio
- [P1] STRENGTH CV — teaches: VCA on the excitation, positive boosts / negative attenuates, 3dB/V, ±15dB — the velocity/dynamics input for sequenced patches
- [P1] Pitch section — teaches: COARSE semitone steps over 5 octaves, FINE ±2 semitones, FM input as a second pitch-mod source with exponential attenuverter response
- [P2] GATE/PLAY semantics — teaches: PLAY = positive gate; gate-high fires the strike impulse and the envelope unveils bow/blow
- [P2] Per-exciter TIMBRE knobs — teaches: bow granularity, blow granulation rate, strike brightness/speed
- [P2] POSITION — teaches: excitation point; center = even harmonics cancel, hollow PWM-like tone (on this module, not just Rings)
- [P2] GEOMETRY's harmonic notch — teaches: the single harmonic-spectrum position with a virtual notch; inharmonic settings make pitch perceptual — the "odd tuning" fix
- [P2] Exciter fine print — teaches: BOW = pressure (brighter/noisier), STRIKE past 2 o'clock bleeds to the main out
- [P3] CONTOUR's real scope — teaches: bow/blow only, preset morph AD → ADSR → AR (also corrects el7's implication that it shapes STRIKE)
- [P3] Calibration — teaches: attenuverters to minimum + hold PLAY 5s, 1V/3V steps, then move an attenuverter to guard the handshake
Estimated new items: 10

---

# Make Noise Mimeophon — coverage audit
Manual: mimeophon-manual.txt · Items audited: 15 (loc-mp-hold, loc-mp-mu, loc-mp-tempo, mp1, mp2, mp3, mp4, mp5, mp6, mp7, mp8, mp9, mp10, mp11, mpr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | I/O configurations (R normalled to L; mono→stereo, stereo, dual-mono; Halo/Ping-Pong crosstalk) | COVERED | — |
| 2 | Mix control & CV | PARTIAL | Mix is a combo pot: with a signal in Mix CV (0–8 V, normalled to 8 V) the knob becomes that CV's attenuator; also the mp70 housekeeping gesture — Mix AND Repeats fully CCW clears all Zones. |
| 3 | Zones: 8 nested ranges, always writing into all of them | COVERED | — |
| 4 | Zone timing math (1.3 ms–41.8 s; 50% overlaps; power-of-2 neighbors; Zones 0/7 span 16×) | COVERED | — |
| 5 | Rate: continuous doppler vs clocked slewless crossfade | COVERED | — |
| 6 | Skew / Ping Pong / Swap | PARTIAL | Skew PERSISTS when toggled off (Rate goes back to tandem with the skew frozen in); clear it by toggling SKEW on/off while Rate is unmodulated; in Zones 0/1 one side can bottom out its Rate before the knob's minimum. |
| 7 | µRate doppler input | PARTIAL | Response is linear in Zones 1–7 (1 V/oct only in Zone 0); it IS affected by Skew in Zones 1–7 (inverted on the right channel — the manual's stereo-chorus recipe: slow bipolar LFO ≤10 Hz into µRate with Skew on) but NOT in Zone 0. |
| 8 | Repeats & HOLD (1→∞+; non-destructive freeze; knob becomes start-point scrub) | COVERED | — |
| 9 | Color (unity ~3:00; oil-can→BBD→tape→digital map; cumulative modulation) | COVERED | — |
| 10 | Halo (stereo smear; injected into feedback at max; Color sets halo timbre) | COVERED | — |
| 11 | TEMPO sync details | PARTIAL | The division map: 1/1 at ~12:30 on Rate, full CCW = x2, full CW = /2, with fractional ratios (1¼, 1⅓, 1½, 1⅔, 1¾) between — Zones shift these by powers of 2; TEMPO auto-picks the appropriate Zone; an established tempo persists after the clock stops until the Rate knob moves (basis of tap tempo, which IS taught). |
| 12 | RATE Output | ABSENT | Trigger output (0/8 V) clocking at the current Rate; with Skew it's an OR of both channels' rates — an unusual dual clock divider/multiplier for the rest of the rack; sticks HIGH at Zone 0 / fast Zone 1 rates; manual patches: Rate Out → FLIP In ("Back and Forth to the Future" auto-reversing), Rate Out → TEMPO In to self-cancel doppler. |
| 13 | Patch-idea corpus & Zone 0 technique | PARTIAL | Karplus String recipe (Maths pluck → L in, Zone 0, Rate full CW, Repeats ≈1:00 sets decay, pitch CV → µRate, mult pitch to Color for "keyboard tracking"); Filter-Verb (Zone 0, Repeats/Rate CCW, Mix CW → Color/Halo as filter+air); Flip the Script (reversed vocals keeping cadence); Zone 0 dynamics — transients both excite and can SUPPRESS feedback, so envelope shaping at the input is expressive. |

## Verdict
A learner who masters these items genuinely understands the Mimeophon's architecture: the nested always-recording Zones and their beat-safe math, Rate's two personalities, Skew/Ping-Pong/Swap, HOLD's non-destructive freeze with Repeats-as-scrub, the Color/Halo feedback ecology, and the input-gain ritual. The blind spots are outward-facing: the RATE Output — the module's only way to clock the rest of the rig — is never mentioned, the TEMPO division map is left vague ("divisions to taste"), and the Mix CV combo-pot behavior and buffer-clear gesture are untaught. Karplus-Strong is name-dropped repeatedly but the actual recipe is never given.

## Fill list (prioritized)
- [P1] RATE Output — teaches: pulse out at current Rate (0/8 V); Skew ORs both channels' clocks = dual divider/multiplier for the system; stays stuck HIGH at Zone 0 speeds; Rate Out→FLIP In and Rate Out→TEMPO In self-patches.
- [P1] TEMPO division map — teaches: 1/1 at ~12:30, x2 full CCW → /2 full CW with fractional ratios between, Zones shifting by powers of 2; tempo persists until the Rate knob moves.
- [P2] Karplus String recipe — teaches: Zone 0, Rate full CW, excitation impulse in, Repeats knob = string decay, pitch CV into µRate (1 V/oct), pitch multed to Color as pseudo keyboard tracking.
- [P2] µRate × Skew interaction — teaches: linear response Zones 1–7 / exponential Zone 0; skewed right channel inverts µRate → the stereo-chorus patch (slow bipolar LFO ≤10 Hz).
- [P2] Mix CV + buffer clear — teaches: Mix knob becomes attenuator when Mix CV (0–8 V) is patched; Mix + Repeats both full CCW clears all Zones (mp70+).
- [P3] Skew housekeeping — teaches: skew is retained when the button is unlit; clear by toggling SKEW with Rate unmodulated; Zone 0/1 skew floor quirk.
- [P3] Zone 0 dynamics & bonus patches — teaches: input transients can excite or dampen the feedback; Filter-Verb and Flip the Script settings.
Estimated new items: 7

---

# Make Noise Morphagene — coverage audit
Manual: morphagene-manual.txt · Items audited: 15 (loc-mg-eosg, loc-mg-play, loc-mg-sos, mg1, mg2, mg3, mg4, mg5, mg6, mg7, mg8, mg9, mg10, mg11, mgr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Core recording workflow (auto-level, record into new splice, single presses act on release) | COVERED | — |
| 2 | The three recording types & TLA fine print | PARTIAL | TLA with forward Vari-Speed below 1/1 eventually loses the signal; Vari-Speed off 1/1 or Morph past 2:30 during TLA pitch-shifts layers out of the device's range over generations; only the Splice active when recording starts is written during TLA; navigating Organize during Record-into-New-Splice combines Splices into the new one. |
| 3 | Recording/playback independence ("what you hear is what you get") | COVERED | — |
| 4 | Vari-Speed (noon stop, 2:30/9:30 unity, window colors, +12/−26 semitones) | COVERED | — |
| 5 | Gene-Size & Slide | PARTIAL | Slide physically shuttles like tape — on long Splices it takes real time to arrive; manual recommends Splices ≤10 s for granular work; Slide still offsets start point/EOSG timing even at full-Splice Gene-Size (partially taught). |
| 6 | Morph journey (gaps → 1/1 seamless ≈9:00 → 2/1, 3/1 stacks → random pitch-up/pan) | COVERED | — |
| 7 | Splice creation & navigation (markers, Organize 0–5 V waits for end, overrides Shift, 300 cap) | COVERED | — |
| 8 | Splice/Reel editing combos | ABSENT | Shift+Splice deletes the next marker (merges current with next Splice); Shift+hold Splice 3 s deletes ALL markers; Shift+REC deletes the Splice's audio; Shift+hold REC 3 s clears the Reel; Shift button/gate increments Splice; deletes are blocked while a clock is patched to Play, and editing while the Shift button flashes (SD busy) can lose material. |
| 9 | Reel Mode & multi-reel management | ABSENT | Hold Splice + press REC enters/exits Reel Mode; Organize (knob only — unpatch its CV) selects among up to 32 Reels; S.O.S. clockwise previews the highlighted Reel; the pink/white-flashing final slot creates a new Reel on exit; Shift+REC in Reel Mode deletes a Reel; mounting an SD card copies the current Reel onto it (backup trick). |
| 10 | CLK IN modes (Gene Shift vs Time Stretch) | PARTIAL | Time Stretch needs a clock of one pulse per 3.5 s or faster and compression maxes out near 18 Hz; a clock at CLK IN also synchronizes REC start/stop (REC button strobes while waiting for the next pulse). |
| 11 | Play/REC/Shift gate inputs & sync patching | PARTIAL | Play and Vari-Speed "respect one another" — a Play gate does nothing with Vari-Speed at noon; Play as loop-reset from a divided master clock; REC gate input (≥2.5 V) toggles recording remotely; holding the Shift button pauses an external clock at Shift In; clocking Shift In makes reliable recording difficult. |
| 12 | CV Output (envelope follower) | ABSENT | 0–8 V control output following the audio outs' energy; patch it to downstream processors (Echophon/Erbe-Verb) or back into the Morphagene's own CV inputs; higher Morph stabilizes it; cvop option turns it into a Gene-timed ramp. |
| 13 | SD card format & file interop (32-bit float 48 kHz stereo wav, mg1–mgw naming, FAT32, busy warning) | COVERED | — |
| 14 | options.txt firmware options | ABSENT | vsop 1 V/oct Vari-Speed tracking (attenuverter must be calibrated); inop=1 record-input-only → single-repeat microsound delay/pitch-shifter patch; pmod momentary/trigger-loop Play modes; ckop forces Gene Shift or Time Stretch regardless of Morph; omod immediate Organize; gnsm smooth gene windows; rsop swapped record combos (automatable new-Splice recording); mcr1–3 user-defined Morph chord ratios (default +1 oct, +1 oct+5th, +2 oct; negative = reversed Genes). |

## Verdict
A learner who masters these items can operate the Morphagene as a performance instrument with real understanding: level, record, splice, overdub, granulate, clock it, and self-patch it, with the two-machines recording model and the time-based Gene identity firmly in place. What they cannot yet do is manage the library or close the CV loop: every delete/merge combo, all of Reel Mode, and the CV Output are untaught, and the options.txt layer — including the 1 V/oct Vari-Speed mode that matters most in a pitched Eurorack context — is invisible. A few documented traps (TLA signal decay, Time Stretch clock limits, deletes blocked by a clocked Play input) are also missing.

## Fill list (prioritized)
- [P1] CV Output — teaches: envelope follower, 0–8 V, tracks output loudness; patch to downstream FX or back into the Morphagene's own CV inputs; higher Morph steadies it; cvop turns it into a Gene-timed ramp.
- [P1] Splice editing combos — teaches: Shift+Splice merges with next (marker delete), Shift+hold-Splice 3 s deletes all markers, Shift+REC deletes Splice audio, Shift+hold-REC 3 s clears the Reel; blocked while Play is clocked; never edit while Shift flashes.
- [P1] Reel Mode — teaches: Splice+REC to enter/exit, Organize knob selects (unpatch its CV), S.O.S. CW previews, pink/white slot = create new Reel, 32 per card, Shift+REC deletes, mount-copies-current-Reel backup trick.
- [P2] Clock-synced recording — teaches: with CLK patched, REC arms and waits for the next pulse (strobing button) for bar-tight start/stop; REC gate input toggles remotely.
- [P2] TLA fine print — teaches: forward playback below 1/1 during TLA erodes the signal; Vari-Speed/Morph extremes pitch layers out of range; only the starting Splice is written; Organize mid-record combines Splices.
- [P2] options.txt highlights — teaches: vsop gives 1 V/oct Vari-Speed tracking; inop=1 makes a single-repeat granular delay; mcr ratios retune Morph's stacked-Gene chord.
- [P3] Time Stretch clock bounds — teaches: needs ≥1 pulse per 3.5 s, compression ceiling ~18 Hz.
- [P3] Slide scan lag — teaches: Slide shuttles in real time, so long Splices respond slowly; keep granular Splices ≤10 s.
Estimated new items: 8

---

# Make Noise Strega — coverage audit
Manual: strega-manual.txt · Items audited: 13 (loc-st-subout, loc-st-begin, loc-st-cv2, st1, st2, st3, st4, st5, st6, st7, st8, st9, str1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Signal architecture (Tones/External → Activation → Time/Filter experiment → Blend → Level) | COVERED | — |
| 2 | Strega Tones section (Tonic coarse/fine, Tones select, 1V/oct) | PARTIAL | Tonic Modulation Interference is a combo control: unpatched it sets FM from the Time/Filter experiment itself, patched it becomes depth for an external modulator (AC coupled); Tones CV is bipolar ±10 V with attenuverter. |
| 3 | Core & Sub Harmonics outputs; sub normalled into Time Modulation | COVERED | — |
| 4 | Time / Decay / Absorb feedback-delay model | COVERED | — |
| 5 | Time modulation input suite (Mod combo normalled to subs; Time CV attenuverted; Unity CV full-scale ±10 V "be careful") | COVERED | — |
| 6 | Filter inside the feedback loop (CW passes all, CCW almost nothing; cumulative darkening) | COVERED | — |
| 7 | Blend & Absorb combo pots and CV ranges | PARTIAL | Blend CV is unipolar 0–5 V and Absorb CV unipolar 0–10 V; both knobs become attenuators for the patched CV (combo-pot behavior) — no item teaches Blend as a control at all beyond "ride Blend" in the recall. |
| 8 | Activation section (Constant, Interference self-influence, external audio activated at source) | COVERED | — |
| 9 | External signal path (External In AC-coupled line-to-modular, Strength unity→20 Vpp, External Constant, Strength Out patchable) | COVERED | — |
| 10 | CV 1 / CV 2 control sources (input envelope 0–10 V; ±5 V Time/Filter feedback) | COVERED | — |
| 11 | Agitation Function Generator | PARTIAL | The Agitation Function OUT (0–6 V DC) as a patchable looping-AD modulator — the engine of most Cortini patches (e.g. agitation → Filter CV, the getting-started routing); gate high at Begin/End SUSTAINS the level while held, not just "runs"; Speed CV is attenuated ±5 V. |
| 12 | Touch Gateways (squares) & Bridges (circles) | COVERED | — |
| 13 | Output stage & monitoring | PARTIAL | Modular Out is mono TS 10 Vpp while Line/Headphone Out is TRS stereo at 3 Vpp; one Level control governs both (the level-full-CCW-first ritual IS taught). |
| 14 | 0-CTRL / 0-COAST ecosystem | ABSENT | Strega is designed to be driven by 0-CTRL/0-COAST MIDI CV B; the included Y-cable powers Strega + 0-CTRL/0-COAST from one adapter; Lightbath patches use 0-CTRL Pressure Out to open ACTIVATION and FILTER, and 0-CTRL Clock to trigger the Agitation generator. |
| 15 | Rhythmic/percussive techniques | ABSENT | The "Rhythm" patch: sub-VCO modulating the VCO creates a kick-like pattern with Activation adding hi-hat-like parts; "Melted Rhythm Machine": Tonic becomes the tempo control, Time introduces trace rhythms; "The Fire": 0-CTRL Strength driving ABSORB for percussive hits. |

## Verdict
A learner finishing these items can decode the alchemical interface completely — Tonic/Tones, the Time/Decay/Absorb delay, the in-loop filter, activation vs external substance, both CV taps, the touch plates, and the sub-harmonics self-modulation normalling that defines the Strega's seasick character. The remaining gaps are practical rather than conceptual: the Agitation generator's output is understood as a circuit but never patched anywhere, Blend/Absorb's combo-pot CV behavior is untaught, and the whole rhythmic/percussive side of the instrument (kick patterns, Tonic-as-tempo) plus the 0-CTRL pairing the module was designed around are invisible.

## Fill list (prioritized)
- [P1] Agitation Out routing — teaches: 0–6 V DC function output, gate-high at Begin/End sustains the level, and the canonical patch of looping agitation into Filter CV (Cortini's "Welcome"/"Movement" motion).
- [P1] Blend & Absorb CV behavior — teaches: Blend CV 0–5 V and Absorb CV 0–10 V, both unipolar, with the knob becoming the patched signal's attenuator (combo pot).
- [P2] Tonic Modulation Interference — teaches: unpatched = the experiment FMs its own oscillator; patched = depth control for an external AC-coupled modulator; Tones CV ±10 V bipolar.
- [P2] Rhythmic Strega — teaches: sub-VCO-modulates-VCO kick patterns with Activation as hi-hat ("Rhythm"), Tonic as tempo control ("Melted Rhythm Machine").
- [P3] Output stage — teaches: mono TS modular out at 10 Vpp vs stereo TRS line/headphone out at 3 Vpp, one shared Level.
- [P3] Body-as-cable trick — teaches: dummy cable in External In with Strength ≥9:00, touch the free end to inject yourself plus any Bridge you touch.
- [P3] 0-CTRL pairing — teaches: Pressure Out → Activation/Filter for gestural playing, Clock → Agitation Begin/End, shared power Y-cable.
Estimated new items: 7

---

# Make Noise René — coverage audit
Manual: rene-manual.txt · Items audited: 14 (loc-rn-zcv, loc-rn-cg, loc-rn-store, rn1, rn2, rn3, rn4, rn5, rn6, rn7, rn8, rn9, rn10, rnr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Architecture: X/Y Snake channels + Cartesian C from two clocks | COVERED | — |
| 2 | Knob-memory model & FUN.OP.SCAN | COVERED | — |
| 3 | ACCESS & FUN.OP.SLEEP (seek vs sleep, Cartesian wake rule) | COVERED | — |
| 4 | GATE programming & FUN.OP.TRIG / gate ties | PARTIAL | v133 "gate ties": with TRIG ON, a location with Gate AND Glide both enabled holds the gate high until a non-Glide location arrives — ties and slurs, variable note lengths per Snake/State; MOD-generated clocks always output as triggers; TRIG-off gates follow incoming clock width. |
| 5 | GLIDE page | PARTIAL | Glide time is clock-rate-relative on X/Y but a CONSTANT on the Cartesian channel; with SLEEP skipping, held locations inherit the held step's Glide setting. |
| 6 | SNAKE patterns & CV selection | PARTIAL | FUN.CV.SNAKE lets the channel's CV input (continuous, not clock-steppable) select patterns, attenuator limits the reachable range, and disabling it KEEPS the current pattern (no revert); manual's workaround for stepped snake-sequencing is Multi-Paste + one snake per State + Z-MOD. |
| 7 | FUN.MOD row (RESET / CLK / RUNSTP / DIR) | PARTIAL | FUN.MOD.CLK combines CLK + MOD: CLK reads as variable-width gate, MOD as rising edges — add pulses between clocks, or hold CLK high to MASK the MOD input; the C channel inherits MOD behavior per axis but ignores FUN.MOD.DIR entirely. |
| 8 | FUN.CV row (ADD in-scale transpose, S&H, LOC absolute scaling & ¼-range C) | COVERED | — |
| 9 | QUANT page (note mask, octave ranges, no-range = raw CV) | COVERED | — |
| 10 | LATCH performance page | PARTIAL | Single-location latches make X/Y output gates at the clock rate but the C channel needs 2+ latched locations — a documented trick for fully stopping the Cartesian channel without stopping any clock; flashing channel button = latch active reminder. |
| 11 | State system (64 states, banks, Z-MOD/Z-CV, Z.ON) | PARTIAL | Hold Left cursor + touch to DISABLE a state (at least one always enabled); bank view via second Y press; State LED bank colors (blue/orange/red/green); Z-CV scaling is absolute so disabled states/banks create dead zones (taught for CV.LOC, never for Z). |
| 12 | M-Paste page (Mesh live-editing vs Multi-Paste stamping, non-destructive, Revert) | COVERED | — |
| 13 | Global page (STORE, Z.ON, Z.RESET, Default, Revert) | PARTIAL | GBL.Z.RESET: state changes (or touching the current state) also reset all three channels to their near-1 access location; with Z.ON OFF + Z.RESET ON, Z-MOD becomes a pure GLOBAL RESET input from the program pages; Button 13 = Default/init state, Button 16 = Revert to last STORE. |
| 14 | Select Bus | ABSENT | GBL.BUS Free/Lead/Follow; as LEAD, a Select-Bus TEMPI (v59+) mirrors state changes, Mesh, Multi-Paste, and Store; bus rides the INT.CV line (conflicts with Doepfer CV/gate use — FREE is default); press A/B on the following TEMPI to hold its rhythm across state changes; up to 20 modules per bus. |
| 15 | Output calibration | ABSENT | Per-channel 1 V/oct recalibration: Global page, hold Left + button 13/14/15, patch the VCO's waveform INTO X-CLK, tune until the second row lights, confirm, wait 2–3 min, then STORE or the table is lost. |

## Verdict
A learner who masters these items understands René's hard ideas unusually well: the Cartesian relationship, knob memory, seek/sleep, latch improvisation, the quantizer, the FUN.CV geometry rules, and the state/mesh workflow — enough to program and perform the module confidently. The gaps are the outward and newer layers: the Select Bus (which matters in this rig, where a TEMPI can follow René's every state change), the v133 gate-tie feature that turns TRIG+GLIDE into variable-length notes, and the Global page's reset/default/revert housekeeping. A handful of documented fine points (MOD clock masking, CV.SNAKE's no-revert, C's latch quirk) are also missing.

## Fill list (prioritized)
- [P1] Select Bus + TEMPI — teaches: GBL.BUS Free/Lead/Follow; a following TEMPI mirrors state select, Mesh, Multi-Paste, and Store; rides the INT.CV bus line (leave FREE if other modules use it); A/B press on TEMPI holds rhythm across Z-sequenced states.
- [P1] Gate ties (v133) — teaches: TRIG ON + Gate & Glide at a location = gate stays high until a non-Glide location — ties/slurs and variable note lengths that differ per Snake pattern and State.
- [P2] FUN.MOD.CLK combine/mask — teaches: CLK as width-gate + MOD as triggers on one axis; hold CLK high to mask MOD; C ignores FUN.MOD.DIR (and FUN.CV.ADD/S&H).
- [P2] Global page housekeeping — teaches: Z.RESET semantics (state change resets channels), Z-MOD as global reset with Z.ON off, Default-state pad 13, Revert pad 16.
- [P2] FUN.CV.SNAKE — teaches: continuous CV pattern selection with attenuator range-limiting, no revert on disable, Z-state workaround for stepped snake sequencing.
- [P2] State Select mechanics — teaches: hold-Left-to-disable, bank view and LED colors, Z-CV absolute scaling dead zones.
- [P3] Cartesian latch quirk — teaches: one latched location silences C's gates (performance stop) while X/Y keep firing at clock rate.
- [P3] Output calibration — teaches: per-channel VCO calibration via the X-CLK audio-feedback procedure; must STORE afterward.
- [P3] Glide timing — teaches: clock-relative glide on X/Y vs constant glide time on C.
Estimated new items: 9

---

# Make Noise DPO — coverage audit
Manual: dpo-manual.txt · Items audited: 14 (loc-dp-final, loc-dp-strike, loc-dp-xlock, dp1, dp2, dp3, dp4, dp5, dp6, dp7, dp8, dp9, dp10, dp11, dpr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Architecture: dual primary oscillator, split 259-style buses, vactrol response | COVERED | — |
| 2 | FM Bus: bidirectional sine FM, Index as master depth, overdrive past 5:00 Index with attenuators >80%, attenuation as the key | COVERED | — |
| 3 | VCO A core modes (Standard / Lock blue / Hard Sync pink / LFO amber) and their uses | COVERED | Minor: manual's sync sweet spot (set VCO B ≥100 Hz ~A2, sweep A up from 100 Hz); Standard mode's "looser ratio" charm |
| 4 | VCO B External Lock: weak phase-reversed sync, chaining DPOs, tuning cleanup | COVERED | — |
| 5 | X-LOCK amplitude-modulation trick (cancellation via summing, regain level by knocking B out of lock) | COVERED | — |
| 6 | FOLLOW: pitch tracking of A to B, lag/dissonance below full CW, knob-becomes-attenuator with CV patched | COVERED | — |
| 7 | Beat Frequency LED: phase-difference tuning aid, LFO rate indicator | COVERED | — |
| 8 | SHAPE: Sine → Spike → Glitched Triangle morph, noon-zone phase reversal + AM, per-shape folder character | COVERED | — |
| 9 | ANGLE: tilted/asymmetric folding, slow modulation = phase shift + deep PWM, bass animation and upper shimmer | COVERED | — |
| 10 | FOLD + STRIKE: first ~30% acts as VCA, then additive lower-order harmonics (Buchla lineage); Strike slams Fold to 100% for percussion | COVERED | — |
| 11 | Mod Bus: hardwired VCO A sine, EXT SRC interrupts routing, per-destination normalled attenuators, Index + Index CV | COVERED | — |
| 12 | Alternate waveform outputs and their personalities (sine for FM clarity, triangle for Shape/sync, triangle-core saw, asymmetric DC-coupled square) | COVERED | — |
| 13 | CV input specs and normalization details | PARTIAL | Expo + Linear FM inputs are normalled to the FM Bus (patching interrupts it); Linear FM is AC-coupled, 10V range; Index CV inputs are bipolar ±4V with attenuVERTERs vs. the unipolar destination attenuators; 1V/Oct optimal ±5V; coarse tune 9.5 octaves (12 Hz–6 kHz), fine 1.75 octaves |
| 14 | Factory patch ideas beyond Animated Lead/Wobble Bass/Skronky FM | PARTIAL | Bass Drum patch (A sine → Optomix, Wogglebug stepped random → A Linear FM, clock → Optomix Strike, dynamic Expo FM via gate → FM Index CV); Strike Force (Pressure Points pressure → EXT SRC, gate → Strike) |

## Verdict
A learner who masters these items understands the DPO essentially completely: both buses, all four VCO A core modes, the entire Timbre chain (Shape/Angle/Fold/Strike) including the non-obvious behaviors (Fold's VCA zone, Shape's noon phase reversal, X-Lock cancellation), the personality of every output tap, and the manual's flagship performance patches fused into one recall ritual. What they will not know is jack-level plumbing — which CV inputs are normalled to the FM Bus and which attenuators are actually bipolar attenuverters — and the two factory patches that integrate the DPO with Optomix, Wogglebug, and Pressure Points.

## Fill list (prioritized)
- [P1] FM CV normalization + attenuverters — teaches: Expo and Linear FM inputs on both VCOs are normalled to the FM Bus and patching a cable interrupts the bus; Linear FM is AC-coupled; the two Index CV inputs are bipolar (±4V) with attenuverters, unlike the unipolar destination attenuators
- [P2] Bass Drum patch — teaches: VCO A sine → Optomix channel, Wogglebug stepped random → A Linear FM (12:00), clock → Optomix Strike, Damp/Control full CCW; gate → FM Index CV adds dynamic Expo FM
- [P2] Hard Sync sweet spot — teaches: set VCO B to at least ~100 Hz (around A2) and sweep VCO A upward from 100 Hz for the best sync harmonics
- [P3] Strike Force patch — teaches: Pressure Points pressure → Mod Bus EXT SRC with Shape/Fold CV attenuators at 12:00 makes sound louder and more damped with pressure
- [P3] Tuning ranges — teaches: coarse tune spans 9.5 octaves (12 Hz–6 kHz), fine tune 1.75 octaves; 1V/Oct optimal range ±5V
Estimated new items: 4

---

# MI Stages — coverage audit
Manual: mi-stages-manual.txt (official MI docs) + firmware excerpts stages-chain.cc / stages-main.cc / stages-ui.cc · Items audited: 13 (loc-sg-g1, loc-sg-b1, loc-sg-o1, sg1, sg2, sg3, sg4, sg5, sg6, sg7, sg8, sg9, sgr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Segment types (RAMP/HOLD/STEP), colors, per-type pot & slider meaning | COVERED | — |
| 2 | Grouping via patched GATE inputs; group re-formation examples | COVERED | — |
| 3 | Group outputs: first = envelope, rest = 8V→0V segment-activity ramps | COVERED | End-of-release trigger use of the last segment's activity output (manual example) |
| 4 | Looping: 1s hold to loop one segment, first+last press for a span, loop-while-gate-high then escape to release | COVERED | LED blink / ping-pong indication detail |
| 5 | Loop escape rules & traps: loop ending on last segment runs forever; STEP inside a loop = no escape; loops cannot cross group boundaries; disable by holding start/end | ABSENT | All of it — the manual's "Important" paragraph and segment rules 5–6 |
| 6 | Ramp direction & level geometry (first ramp→8V, last ramp→0V, HOLD/STEP pin neighbor levels) | PARTIAL | Rule 4: an interior RAMP whose end level is otherwise undetermined gets it from its pot |
| 7 | Single-segment utilities (looping ramp = LFO, STEP+gate = S&H with glide, HOLD = pulse/CV delay) | PARTIAL | Gate-patched looping RAMP becomes a clock-synced LFO with 1/4×–4× division set by the slider; LFO waveform palette swap (saw/tri/sine/trapezoid); HOLD detail: pulse generator with gate (loop = follow gate length) vs CV delay without |
| 8 | Sequencer uses of STEP segments (n-note sequences, sequential switch via per-stage CV inputs) | PARTIAL | The 5-note sequence and CV-fed sequential-switch examples; loop-points-select-subsequence trick |
| 9 | TIME/LEVEL CV inputs (shadow the slider; −8V reach on HOLD/STEP under CV) | COVERED | — |
| 10 | Chaining up to six modules via rear connector | PARTIAL | Documented warning: power the system off before connecting/disconnecting chain cables; firmware detail: a pulled gate cable takes ~2s to actually break the chain |
| 11 | Ouroboros easter egg (chain loop → 6-voice harmonic oscillator) | COVERED | Per-channel waveshape chosen by TYPE button (sine/triangle/square + saw/PWM with loop bit); OUT 1 carries the mix (firmware) |
| 12 | Hidden alt segment type: ~3s very-long press on a single-segment group → TYPE_ALT with rainbow LED (firmware REQUEST_SET_ALT_SEGMENT_TYPE; reverts to RAMP in multi-segment groups) | ABSENT | Entire feature |
| 13 | Color-blind LED palette: hold segment 1's button during power-on to toggle (types then distinguished by flicker/steady/dim-blink) | ABSENT | Entire feature (firmware-verified) |
| 14 | Documented workflow tips: patch right-to-left, dummy patch cables to split groups, self-patching segment 1 as modulator | ABSENT | All three tips |

## Verdict
The taught spine is excellent: types, grouping, geometry rules, loop-while-high, CV semantics, chaining, and the Ouroboros egg are all accurate and firmware-verified where claimed. The gaps cluster in two places: the manual's fine print on loops (the STEP-trap and no-escape rules are the kind of "why is my envelope stuck" knowledge the app exists for) and the documented workflow tips (dummy cables, right-to-left patching). Two firmware-only features — the alt segment type and the color-blind palette — are entirely untaught.

## Fill list (prioritized)
- [P1] Loop traps — teaches: a loop ending on the last segment never escapes; a STEP inside a loop traps the envelope forever; loops cannot span a patched GATE boundary; hold start/end button to disable
- [P1] Dummy-cable & right-to-left workflow — teaches: an unconnected jack splits a group without carrying signal; patch gates starting at the rightmost segments to keep the left free for utilities; self-patch segment 1 as an LFO for the others
- [P1] Clock-synced LFO — teaches: a looping single RAMP with its GATE patched locks to that tempo with 1/4× to 4× division/multiplication on the slider (unpatched = free-run rate on slider)
- [P2] Hidden alt segment type — teaches: ~3-second press on a single-segment group's button engages the fourth (rainbow-LED) segment type; only exists for single segments, reverts to RAMP if grouped
- [P2] HOLD segment's two lives — teaches: gate patched = pulse generator (pot = duration, loop = follow gate); unpatched = CV delay with pot as delay time
- [P2] Interior ramp end level — teaches: when rules 1–3 don't determine a RAMP's end level, its pot sets it (basis of the AD1D2SR break-point envelopes)
- [P3] Color-blind palette toggle — teaches: hold segment 1's button at power-on; green flickers, yellow steady, red dim-blinks
- [P3] Chain-cable safety — teaches: power off before connecting/disconnecting the 3-pin chain cable; unpatching a gate takes ~2s to re-form groups
- [P3] Sequential-switch patch — teaches: STEP segments with external CVs into each TIME/LEVEL input = a clocked sequential switch / n-note sequence
Estimated new items: 7

---

# Make Noise QPAS — coverage audit
Manual: qpas-manual.txt · Items audited: 13 (loc-qp-sp, loc-qp-ping, loc-qp-freq2, qp1, qp2, qp3, qp4, qp5, qp6, qp7, qpr1, qp9, qp10)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Architecture: four cores, shared FREQ and Q, all four filter types (LP/BP/HP/SP) simultaneously, two peaks per output | COVERED | — |
| 2 | Filter fundamentals and slope spec | PARTIAL | The QPAS filters are 12 dB/octave — never stated in any item (the only hard spec in the "Filter Basics" chapter beyond generic LP/HP/BP definitions) |
| 3 | Smile Pass: topology changes with cutoff, roughly constant amplitude, subtle filtering, stereo-only outputs | COVERED | — |
| 4 | RADIATE: per-side peak spread, CV normalling L→R, attenuverters for same/opposite stereo motion | COVERED | — |
| 5 | Q: zero resonance ~9:00, negative resonance below, BP-feedback mechanism, rounded vs. sharp peaks | COVERED | — |
| 6 | LEVEL: pre-filter exponential VCA (VCA→VCF), replaces a dedicated VCA, input drive vs. self-resonance balance, hyper-snappy with an exponential Maths envelope | COVERED | — |
| 7 | FREQ CV inputs: FREQ1 through the attenuverter, FREQ2 un-attenuated full depth | COVERED | — |
| 8 | !!¡¡ inputs: clock/gate/audio, touch most of the circuit, two peaks each (one per side) | COVERED | — |
| 9 | Pinging: trigger into audio input with Q ≥ ~11:00, direct-coupled, FREQ as pitch / Q as decay, sine into FREQ1 for FM plucks | COVERED | — |
| 10 | Mono/stereo I/O normalization matrix (mono→stereo, stereo→mono, dual mono) and the dummy-cable un-mix trick | COVERED | — |
| 11 | Parallel-processing tip: mixing dry (e.g. VCO sine) with QPAS output | ABSENT | Manual recommends mixing the dry signal PRE-QPAS (gaining access to the internal VCA) or, if post-QPAS, through an inverting mixer to avoid phase cancellation |
| 12 | Factory patches: Pings, Feedback Distortion, Spectral Crossfader, Transient Resonator | COVERED | — |

## Verdict
A learner who masters these items understands the QPAS at depth: the four-core/two-Radiate architecture, every unconventional design choice (pre-filter exponential VCA, negative resonance, stereo-only Smile Pass, FREQ2's missing seatbelt), the full I/O normalization matrix with the dummy-cable trick, and all four factory patches including the Morphagene-integrated Transient Resonator. The only real holes are the documented phase-cancellation warning for parallel dry/wet mixing and the 12 dB/octave slope spec.

## Fill list (prioritized)
- [P1] Parallel dry/wet mixing — teaches: to mix a VCO's dry sine with the QPAS output, do it pre-QPAS (so the internal VCA controls both) or use an inverting mixer post-QPAS; a plain post-mix invites phase cancellation
- [P3] Slope spec — teaches: QPAS cores are 12 dB/octave, the gentler of the two common synth slopes (12/24)
Estimated new items: 2

---

# Make Noise Erbe-Verb — coverage audit
Manual: erbeverb-manual.txt · Items audited: 15 (loc-ev-revgate, loc-ev-cvout, loc-ev-precv, ev1, ev2, ev3, ev4, ev5, ev6, ev7, ev8, ev9, ev10, ev11, evr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | I/O: input level with unity at 3:00 (drive → clipping → digital overload beyond), Mix combo pot behavior, stereo/mono outputs | COVERED | — |
| 2 | SIZE: modeless continuous range (35 cu ft – 9.3M cu ft), landmark positions, CV with bipolar attenuator | COVERED | — |
| 3 | PRE-DELAY: 7–500 ms, deliberately independent of Size, tempo-synced bipolar divisions/multiples (1/12 … 12/1, 1/1 at noon) | COVERED | — |
| 4 | PRE-DELAY CV: unity gain with no attenuator (Maths-as-attenuator tip), pitch shift on fast sweeps, metallic tones at audio rate | COVERED | — |
| 5 | REVERSE: plays the Pre-Delay buffer backwards, button toggle vs. 1.5V momentary gate, buffer 42–500 ms free / 0.1 ms–5.46 s synced, LED flicker = buffer length, the full-wet Reverse recipe | COVERED | — |
| 6 | TEMPO input: synchronizes both Speed and Pre-Delay/Reverse to clock divisions/multiples | COVERED | — |
| 7 | DECAY: 0–120% reflection gain, infinity at full CW, feedback-based slow response, best with slow modulators (Maths envelopes, Wogglebug, divided Pressure Points) | COVERED | — |
| 8 | ABSORB: one knob sweeping diffusion then damping (CCW 0/0 → 10:00 full/0 → CW full/full), percussion-vs-vocal guidance, effect scales with Decay | COVERED | — |
| 9 | Internal modulation DEPTH: bipolar around noon, Cyclic (cascaded chorus/doppler) vs. Ergodic (random room shifts, Shimmer at full CW), Speed inaudible at noon Depth | COVERED | — |
| 10 | Internal modulation SPEED: fast = invisible glue for natural sustains, slow = audible chorus/swirl; ranges ½–256 cps internal, 1/48–9000 cps clocked | COVERED | — |
| 11 | Modulation as maintenance: small Depth smooths resonances and reins in Decay | COVERED | — |
| 12 | TILT: last stage after all feedback, see-saw EQ (CCW thick, CW thin), phase-shifter behavior under slow modulation with long Decay | COVERED | — |
| 13 | CV OUT: envelope follower 0–10V, self-patch into Decay (inverted) or Absorb to auto-rein in feedback, Size for drama | COVERED | — |
| 14 | Room recipes and factory patches (Plate, Hall, Room, Heaven landmarks; Gated Reverb; Decay Hell) | COVERED | — |
| 15 | Jack-level spec details | PARTIAL | Tempo input needs ≥1.5V amplitude AND ≥6 ms gate width; CV inputs are ±5V (Mix CV is unipolar 0–5V); Tilt is asymmetric — low band ±12 dB, high band ±24 dB, unity at noon; input is AC-coupled expecting 10Vpp |

## Verdict
This is the deepest-covered device of the set: a learner finishing these items understands every panel parameter, its position in the algorithm (Tilt post-feedback vs. Absorb in-loop), the modeless philosophy, the Reverse/Pre-Delay buffer relationship, tempo sync, the CV OUT self-patching ecosystem, and both factory patches folded into the recall ritual. The only gap is jack-level trivia — clock width requirements, CV voltage ranges, and Tilt's asymmetric dB spec — none of which blocks real-world use.

## Fill list (prioritized)
- [P2] Tempo clock requirements — teaches: the Tempo input needs at least 1.5V amplitude and at least 6 ms pulse width, so very narrow triggers can fail to sync
- [P3] Tilt asymmetry — teaches: Tilt boosts/cuts the low band ±12 dB but the high band ±24 dB (unity at noon), so clockwise moves are stronger than counterclockwise ones
- [P3] Remaining room recipes — teaches: Ambient (Size 4:00, Decay 2:00, Depth 2–3:00) and Shimmer (same but Depth full CW) as named starting points beyond the four already taught
Estimated new items: 2

---

# Make Noise Tempi — coverage audit
Manual: tempi-manual.txt · Items audited: 14 (loc-tp-tempo, loc-tp-mod, loc-tp-selcv, tp1, tp2, tp3, tp4, tp5, tp6, tp7, tp8, tp9, tp10, tpr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Leading Tempo: five sources with priority, 2-pulse lock, tap overriding external clock, self-patch feedback warning, DAW 2-bars-of-silence tip | COVERED | — |
| 2 | Human Programming and Resolution (100% / 50% / 25%) | COVERED | — |
| 3 | Machine Programming: held-PGM tap counting, opposing-button doubling to ÷32/×32, single press = 1:1 reset, fine increment/decrement | COVERED | — |
| 4 | Phase Programming page: coarse = one Leading-Tempo cycle, fine = quarter cycle, subtlety on integer multiples | COVERED | — |
| 5 | Mute page and LED color code (blue/red/purple/pink), silent reprogramming of muted channels | COVERED | — |
| 6 | Shift: shift-register rotation of clock values, CW/CCW/Random directions, ≥2 channels needed, mutes excluded, values restored on State change | COVERED | — |
| 7 | Run/Stop behaviors (Run/Stop, ALL "Cigler" with reset, Alt "Lowe" inverse; phase-offset preservation) | PARTIAL | Button 6 on Program Edit sets Mod-input behavior: Momentary (red) vs. Toggled (off — alternate run/stop per rising edge); a Mod gate that is an integer of the Leading Tempo doubles as a channel RESET |
| 8 | Shift + Run/Stop both enabled: Select Gate takes Shift, Mod keeps Run/Stop, State selection restricted to CV/pot | COVERED | — |
| 9 | State selection: 64 states / 4 banks, Select CV (0–5V) absolute priority over Select Gate stepping, reset-to-State-1 gate trick | COVERED | — |
| 10 | State Edit page: Recall/Store/Copy/Paste/Mutate, nothing persists across power-off without Store | COVERED | — |
| 11 | Bank Edit page | PARTIAL | Accessed by DOUBLE-pressing PGM_A; Button 1 cycles banks, Button 2 "Store All Banks" saves every state PLUS the current Leading Tempo, Buttons 4–6 copy/paste/mutate whole banks; bank colors blue/amber/pink/white |
| 12 | Select Bus and Lead/Follow with René (Tempi follows only, Mesh/M-Paste propagate, State CV/Gate offset around the bus's choice) | COVERED | — |
| 13 | Clock Edit page | PARTIAL | DOUBLE-press PGM_A+PGM_B; each channel's output selectable between 50% duty-cycle clock and 10 ms trigger (matters when a gate length drives envelopes/LPGs); Button 1 also toggles Channel-1 tap tempo, and with tap OFF the State pot/CV become a voltage-controlled Leading Tempo |
| 14 | Factory settings and restore | PARTIAL | Restore procedure: hold PGM_A + PGM_B + Button 5 while powering on, then press flashing-red Button 3; factory Program Edit defaults (Human Resolution 50%, Shift CW, Run/Stop off) |
| 15 | Factory patch ideas and self-patching (Stutterphon, driving René's X/Y-CLK, self-patch uses and the Tempo-input feedback warning) | PARTIAL | TEMPI Transposition patch (1:1 out → René X-CLK, René QCV → ModDemix Aux, ÷16 out → ModDemix Ch1, SUM → oscillator 1V/Oct; Ch1 attenuverter sets transposition amount); Clock Murmur feedback patch (René X-Gate → Tempo input with alternating gates for a "hiccup") |

## Verdict
A learner who masters these items can fully operate Tempi as a performance clock: both programming methods with all their shortcuts, phase, mute-and-cue workflow, Shift and the three Run/Stop personalities, the State/Bank memory model, the factory library, and the René Select-Bus partnership. What they will miss is the configuration layer — the Clock Edit page (clock-vs-trigger output width, voltage-controlled tempo mode), the Momentary/Toggled Run/Stop option, bank-level operations, and the factory-restore combo — plus two of the four factory integration patches.

## Fill list (prioritized)
- [P1] Clock Edit page — teaches: double-press PGM_A+PGM_B; each channel switches between 50% duty-cycle clock and 10 ms trigger output; Channel 1's slot also toggles Leading Tap Tempo, and with tap tempo OFF the State pot/CV set the Leading Tempo directly (voltage-controlled tempo)
- [P2] Run/Stop input options and reset — teaches: Program Edit Button 6 chooses Momentary vs. Toggled gate behavior at MOD; a Mod gate at an integer ratio of the Leading Tempo works as a phase-true channel Reset
- [P2] TEMPI Transposition patch — teaches: a ÷16 output through ModDemix (with René QCV at the Aux input) sequences an oscillator's 1V/Oct with the Ch1 attenuverter as transposition depth
- [P3] Bank Edit — teaches: double-press PGM_A; Store All Banks (Button 2) is what persists everything including Leading Tempo; whole banks can be copied/pasted/mutated; bank colors blue/amber/pink/white
- [P3] Factory restore — teaches: hold PGM_A+PGM_B+Button 5 at power-on, press flashing Button 3 to restore all factory states
Estimated new items: 5

---

# MI Tides (2018) — coverage audit
Manual: mi-tides-manual.txt (official MI docs) + firmware excerpts tides2-ramp.h / tides2-settings.h / tides2-ui.cc · Items audited: 13 (loc-td-range, loc-td-shift, loc-td-clock, td1, td2, td3, td4, td5, td6, td7, td8, td9, tdr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | RANGE button: 1/8 Hz / 2 Hz / 130.8 Hz centers, FREQUENCY spans ±4 octaves | COVERED | — |
| 2 | Ramp modes AD / looping / AR, colors, what "cycle" means per mode | COVERED | — |
| 3 | Envelope-mode gotchas (AD always completes; knob direction) | PARTIAL | FREQUENCY runs opposite to a classic env-gen rate knob — clockwise = faster envelopes (documented as a deliberate reversal); td8 covers the gate-length half |
| 4 | OUTPUT MODE button: shapes / amplitude / time / frequency configurations | COVERED | — |
| 5 | SHIFT/LEVEL per-mode roles (attenuverter / router / apex shift / ratio) | COVERED | Amplitude mode crossfades smoothly between adjacent outputs (it's a fader, not a hard switch) |
| 6 | SLOPE vs SHAPE division of labor | COVERED | — |
| 7 | SMOOTHNESS bipolar: 2-pole LPF vs wavefolder around noon | COVERED | — |
| 8 | CV inputs & attenuverters; V/OCT (unattenuated) vs FM (exponential, attenuverted) | COVERED | — |
| 9 | TRIG semantics per mode (AD reset-and-fire, cyclic phase reset, AR rise/fall) | PARTIAL | AR nuance: rising edge rises to +8V *from current value*, falling edge falls *from current value* — "ADSR with null decay and 100% sustain"; cyclic-mode trigger = phase reset to a new ascending phase |
| 10 | External clocking: FREQUENCY becomes a ratio (1:1 at noon); CLOCK+TRIG combo = clock-length events fired on demand | COVERED | — |
| 11 | Audio-range behavioral adaptations | PARTIAL | SHAPE swaps to a more timbrally-distinct palette; SLOPE goes linear for smooth PWM; SHAPE/SMOOTHNESS ranges narrow at high pitch to prevent aliasing; frequency-mode ratios switch to musical intervals (loc-td-clock covers only the clock-tracking difference) |
| 12 | Frequency output mode: polyrhythmic LFOs low / just-intonation chords at audio rate | COVERED | Low-SLOPE tip to make edges sharp enough to trigger other modules |
| 13 | Color-blind LED mode: hold SHIFT/output-mode button during power-on to toggle (green flickers, yellow steady, red short-blinks) | ABSENT | Entire feature (firmware-verified) |

## Verdict
Tides is in strong shape: all three buttons, all four output modes, the knob vocabulary, the CV topology, and both clocking stories are taught accurately, with the mode/color claims matching the firmware enums. What's missing is mostly second-order: the audio-range adaptations paragraph (the PWM-via-linear-SLOPE trick is genuinely useful), the reversed FREQUENCY knob direction (a classic first-session trap), and the AR from-current-value nuance. Only the color-blind toggle is a wholly untaught feature. Calibration and firmware-update procedures were excluded as maintenance boilerplate.

## Fill list (prioritized)
- [P2] Audio-range adaptations — teaches: in red range SHAPE offers a different, more contrasted palette; SLOPE becomes linear for smooth PWM; SHAPE/SMOOTHNESS ranges narrow at high pitch to prevent aliasing; frequency-mode ratios become musical intervals
- [P2] FREQUENCY knob reversal — teaches: unlike a classic envelope rate control, clockwise = faster envelope / shorter event; counter-clockwise = slower
- [P3] AR mode's exact gate contract — teaches: rise to +8V from wherever the output currently sits on gate-high, fall from current value on gate-low (ADSR with zero decay, 100% sustain); in cyclic mode a trigger is a phase reset
- [P3] Color-blind palette toggle — teaches: hold the output-mode (SHIFT) button at power-on; LED types become flicker/steady/short-blink coded
- [P3] Sharp-edge polyrhythm tip — teaches: in low-range frequency mode, keep SLOPE low so the staggered outputs have edges steep enough to fire trigger inputs
Estimated new items: 4

---

# Make Noise Echophon — coverage audit
Manual: echophon-manual.txt · Items audited: 11 (loc-ec-fbout, loc-ec-clkout, loc-ec-p2, ec1, ec2, ec3, ec4, ec5, ec6, ec7, ecr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Input LEVEL: clean for first ~70% of travel, clipping then digital overload past ~2:00 | COVERED | — |
| 2 | MIX control | PARTIAL | Mix is a combo pot: with a CV patched (unipolar 0–5V) the knob becomes that signal's attenuator — taught for the Erbe-Verb but never for this device; 12:00 as the typical starting blend |
| 3 | Pitch controls: bipolar Pitch knob, Pitch 1 CV (±4V, attenuverter, vibrato), Pitch 2 (±2V un-attenuated, full 4 octaves), knob full CCW for unipolar sequencers / noon for bipolar keyboards | COVERED | — |
| 4 | DEPTH: index / digital VCA for all pitch control, 7:00 = none through chorusing to 4-octave harmonizing, no shifting below ~9:00 | COVERED | — |
| 5 | ECHO TIME: 7 ms – 1.7 s, smooth exponential CV response | COVERED | — |
| 6 | Tempo sync: divisions 1/16–3/4 below noon, 1/1 at noon, multiples 3/2–12/1 above; slowest-clock limit (12/1 needs ≤~150 ms clock) | COVERED | — |
| 7 | FEEDBACK: bipolar around silent noon — Loop 1 (around the pitch shifter, spiraling echoes) vs. Loop 2 (traditional repeats) | COVERED | — |
| 8 | Bipolar Feedback modulation: zero-crossing empties the line, ~4 Hz LFO pumping, audio-rate resonant sheen, Pressure Points swells | COVERED | — |
| 9 | FREEZE: button/gate (1.5V), Pitch playable while frozen, Echo Time destructive, Feedback inert, button outranks gate | COVERED | — |
| 10 | External feedback loop: FB OUT/FB IN, ModDemix ring-mod insert, end the loop with a VCA/attenuator (Optomix), secret-sound trick, FB OUT skips the pitch shifter | COVERED | — |
| 11 | Echo Clock Output: echo tempo as 4 ms pulses for driving the rest of the rig | COVERED | — |
| 12 | Factory patches (Stutterphon, Sliding Universal Morphagene, Digicello, Pillars of Hercules) | PARTIAL | Digicello full recipe: pink noise → Optomix ch.1 → Echophon, René CV → Pitch 2 and gate → Optomix Strike, Feedback on the brink of oscillation, Optomix Damp = ambience, Echo Time = range/timbre; Pillars of Hercules: mult the percussive sound's amplitude envelope to Depth CV (attenuator at 12:00) so louder hits shift further |

## Verdict
A learner who masters these items understands the Echophon's whole signal path and its personality: the two feedback architectures and the bipolar-modulation crossfade trick, Depth as the pitch index with its 9:00 dead zone, Freeze's rules of engagement, tempo-synced echo arithmetic, the patchable feedback loop with its taming warning, and the Echo Clock as a rig-wide conductor. The gaps are small: the Mix combo-pot behavior is never stated for this device, and two of the four factory patches (Digicello's full recipe, the envelope-to-Depth move from Pillars of Hercules) are only alluded to.

## Fill list (prioritized)
- [P2] Digicello patch — teaches: pink noise through an Optomix channel into the Echophon, René CV → Pitch 2, gate → Optomix Strike, Feedback set to the brink of oscillation; Optomix Damp shapes ambience and Echo Time sets the bowed voice's range/timbre
- [P2] Mix combo pot — teaches: Mix CV is unipolar 0–5V and patching it turns the knob into an attenuator, enabling envelope-gated wet/dry moves (the same combo-pot convention as the Erbe-Verb)
- [P3] Envelope-to-Depth (Pillars of Hercules) — teaches: mult a percussive sound's amplitude envelope to Depth CV with the attenuator at noon so loud hits pitch-shift deeper, making harmonic sequences from dynamics
- [P3] Tempo input spec — teaches: the Tempo input wants a clock of at least 1.5V amplitude and 6 ms width, same requirement as the Erbe-Verb
Estimated new items: 3

---

# The Utilities Row — coverage audit
Manual: optomix-manual.txt, moddemix-manual.txt, xpan-manual.txt, mi-veils-manual.txt, mi-links-manual.txt (on disk) · øchd: official Instruō manual PDF (instruomodular.com) · RND STEP: identified as Steady State Fate × DivKid (official manual PDF, analoguehaven.com, partial text + product docs) · SL3KT: identified as WMD SL3KT (official manual PDF, analoguehaven.com) · Items audited: 12 (ut1, ut2, ut3, ut4, ut5, ut6, ut7, ut8, ut9, ut10, ut11, utr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Optomix: STRIKE pluck & vactrol LPG character (VCA+VCF, ringing) | COVERED | — |
| 2 | Optomix: DAMP behavior, CV input (+8V normalled combo pot, audio-rate capable) | COVERED | — |
| 3 | Optomix: CV-processor roles — signal-input offset normalization for level-shifting, envelope generation from a bare gate, offset/attenuate/sum "voltage math", slew limiter (DAMP = fall time); unused channel's CONTROL pot full CCW to avoid stray offsets | ABSENT | All of it (a full manual section) |
| 4 | Optomix: sidechain compression / ducking (DAMP = sidechain in, threshold on DAMP pot, ratio on CONTROL ~40–60%) and DAMP-as-accent sequencing trick | ABSENT | All of it (documented Tips & Tricks) |
| 5 | ModDemix: ring-mod/VCA duality via Carrier +5V normalization, thru-zero behavior | COVERED | — |
| 6 | ModDemix: SUM/AUX voltage-controlled mixer & cross-family chaining | COVERED | — |
| 7 | ModDemix: series normalling (Sig1 OUT → Sig2 IN) and documented patch vocabulary (octave-up, modDemod distortion, DPO supersaw, crossfade & pan via voltage mirror) | PARTIAL | ut3's why names the series normal; every named patch is untaught — octave-up in particular is a classic |
| 8 | X-Pan: channel signal path (2 in → VC crossfade → VC pan → stereo SUM; aux stereo VCA channel) | COVERED | — |
| 9 | X-Pan: DC coupling — crossfading/panning control voltages, modulation-distribution patches | COVERED | — |
| 10 | X-Pan: un-attenuated X-FADE/PAN CV inputs — CV adds to the panel knob, so knob position must anticipate CV polarity/strength (set below noon for positive CV, above for negative, noon for bipolar) | ABSENT | The whole documented section — the module's main gotcha |
| 11 | X-Pan: performance tricks (ChB-only = VCA and the ChA mirror caveat, hard-pan both channels = two independent crossfaders, L-input normals to R for mono→stereo, summing three stereo sources) | PARTIAL | ut5 covers the aux stereo VCA; the VCA trick, mirror caveat, and 3-stereo-mix patch are untaught |
| 12 | Veils: output cascade normalling into a VC mixer | COVERED | — |
| 13 | Veils: per-channel response curve slider (exponential ↔ linear) | COVERED | — |
| 14 | Veils: offset semantics — offset shifts the CV, not the signal: out = (CV × amount + offset) × input; cannot unipolarize an LFO directly; +5V-into-signal-input workaround (half-wave rectified) | ABSENT | All of it (documented "Offset?" section — a common misconception) |
| 15 | Veils: gain structure — +5V CV = unity at full slider; gains >100 possible with exp curve + large offset; documented clipping warning | ABSENT | All of it |
| 16 | Links: 1:3 buffered mult (dropless, pitch-safe) | COVERED | — |
| 17 | Links: 2:2 precision adder / transposition | COVERED | Doubling as a 1:2 mult when one input is unpatched |
| 18 | Links: 3:1 averaging mixer (⅓ gain, clip-safe) | COVERED | — |
| 19 | øchd: eight free-running analog triangle LFOs, 160 Hz → 25-min spread, organic phasing | COVERED | — |
| 20 | øchd: global Rate + CV with attenuverter; positive CV exceeds knob range, negative CV stalls cores → track-and-hold | COVERED | — |
| 21 | øchd: self-patching — LFO output into its own Rate CV for feedback-waveshaped LFOs (documented patch) | ABSENT | Entire documented patch example |
| 22 | øchd: panel details — noon puts LFO 1 at vibrato rate (3–7 Hz), bipolar LED per LFO, 10Vpp outputs | ABSENT | All (minor) |
| 23 | RND STEP: 3 channels × 2 S&H (unipolar 0–5V + bipolar ±5V), independent pink-noise sources per channel | COVERED | — |
| 24 | RND STEP: SAMPLE input for external material | PARTIAL | Patching SAMPLE breaks the normal on the bipolar side specifically; performance specs (≈80 mV accuracy, low droop) untaught |
| 25 | RND STEP: trigger normalling — channel 1's TRIG normals to channels 2 and 3, so one clock fires all six S&H until lower TRIGs are patched | ABSENT | Entire behavior (the module's main patch-integration fact) |
| 26 | RND STEP: audio-rate triggering → pink noise through crushed retro-game "clocked noise" (documented) | COVERED | — |
| 27 | SL3KT: three bi-directional A/B switches, glitch-free, negligible drop on 1V/oct | COVERED | — |
| 28 | SL3KT: cascaded normalling — one switch or gate flips all channels until a lower channel is patched independently | COVERED | — |
| 29 | SL3KT: CV input electrical contract — 3V Schmitt-triggered gate-high input; the manual SWITCH also inverts the CV logic; LED green = A, red = B | ABSENT | All of it |
| 30 | SL3KT: documented boolean-logic patches (INVERT via offset into A, AND via gate→B + gate→CV, OR via gate→A,B+CV) and waveform-mixer patch | ABSENT | All (sequence-switch scene change is already taught in ut11/utr1) |

## Verdict
Every one of the eight modules has its identity and headline behavior taught correctly — the row's "what is this and why does it matter" layer is complete, and utr1 ties it into one coherent signal-flow lesson. The misses are systematic, though: the documented gotchas and secondary roles (Veils' offset-is-on-the-CV rule with its clipping warning, X-Pan's un-attenuated CV inputs, RND STEP's trigger normalling, Optomix's compressor/CV-processor lives) are almost entirely untaught, and those are exactly the facts that bite mid-patch. SL3KT and RND STEP identifications were verified against WMD's and SSF/DivKid's official manuals; no area needed an UNVERIFIED mark.

## Fill list (prioritized)
- [P1] Veils offset semantics — teaches: out = (CV × amount + offset) × input, so offset shapes the modulation, not the signal; the +5V-into-signal-input workaround for unipolarizing an LFO; beware clipping with exp curve + big offset
- [P1] X-Pan CV/knob addition — teaches: X-FADE and PAN CVs are un-attenuated and ADD to the knob; positive CV wants the knob below noon, negative above, bipolar at noon
- [P1] RND STEP trigger normalling — teaches: TRIG 1 normals down to channels 2 and 3 — one clock steps all three dice until a lower TRIG jack is patched
- [P1] Optomix sidechain/ducking — teaches: DAMP input as sidechain (pot = threshold), CONTROL pot ≈ 40–60% = ratio; kick-into-channel-2-DAMP ducking patch
- [P2] Optomix as CV processor — teaches: normalled input offset gives level-shifting, gate-in/STRIKE-out envelope generation, and a slew limiter with DAMP as fall time; unused CONTROL pot full CCW
- [P2] SL3KT CV contract — teaches: 3V Schmitt gate input per channel, manual switch inverts the CV logic, LED green = A / red = B
- [P2] SL3KT boolean logic — teaches: AND (gate→B, gate 2→CV), OR (gate→A and B+CV), INVERT (offset→A, gate→CV) straight from the manual
- [P2] ModDemix octave-up / modDemod — teaches: mult a signal into its own carrier for octave doubling; the series-normalled two-stage mod/demod distortion patch
- [P2] øchd self-patching — teaches: any LFO output into Rate CV (scaled by the attenuverter) warps all eight waveshapes organically
- [P3] øchd panel details — teaches: noon = LFO 1 at 3–7 Hz vibrato; bipolar LEDs; 10Vpp outputs
- [P3] X-Pan VCA trick — teaches: patch only ChB with X-FADE full CCW for a clean VCA (ChA instead mirrors the CV); hard-pan both channels = two independent crossfaders
Estimated new items: 9

---

# Make Noise Wogglebug — coverage audit
Manual: wogglebug-manual.txt · Items audited: 12 (loc-wb-disturb, loc-wb-influence, loc-wb-intclk, wb1, wb2, wb3, wb4, wb5, wb6, wb7, wb8, wbr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | System architecture (Woggle chases Smooth/Stepped, clock kicks it; all sections interact; changes not immediate) | COVERED | — |
| 2 | Audio outputs: Smooth VCO, Woggle VCO, Ring-Mod jacks | PARTIAL | Woggle VCO is a Square wave; all three audio outs are 10Vpp; which controls govern each VCO (Smooth VCO: Ego in, Ego/Id, Influence, Speed/Chaos; Woggle VCO adds the Woggle knob). No locate item for any audio-out jack. |
| 3 | Ego/Id Balance + Ego input (cluster range unpatched; balance external vs internal when patched; 10Vpp CV or audio) | COVERED | — |
| 4 | Stepped output, incl. audio-rate bit-reduction recipe (audio into Ego, Ego/Id full CCW) | COVERED | — |
| 5 | Influence input (FMs both VCOs, feeds Ring-Mod, level-shifts Woggle CV; 0–10V) | COVERED | — |
| 6 | Woggle control + Woggle CV character (CW slows the chase; stepped voltages with decaying sinusoids at the edges) | COVERED | — |
| 7 | Smooth CV out / using WB as a lag processor–slew limiter for external signals | PARTIAL | The manual's "Lag Processor/Slew Limiter" patch: external sequence into Ego, take slewed copy from Smooth CV Out, Speed/Chaos sets slew rate — using WB as a utility slew, not just a random source. Also the S&H variation: MATHS EOR gate into External Clock so slew rate and sample rate decouple. |
| 8 | Speed/Chaos control + CV input/attenuator (rate AND smoothness; 1 min/cycle–~40Hz, CV attenuator normalled +8V extends to ~200Hz) | COVERED | — |
| 9 | Clock independence: External Clock in, INT CLK out unaffected, master-clock use | COVERED | — |
| 10 | Disturb button (press samples, hold pauses; Speed past 3:00 + press-and-hold "kills" the bug) | COVERED | — |
| 11 | Burst output (random gates synced to clock, shaped by Stepped/Smooth/Woggle) | COVERED | — |
| 12 | Lock-up behavior (feedback system finds equilibrium; any panel control wakes it) | COVERED | — |
| 13 | Manual patch ideas beyond the recipes already taught | PARTIAL | Jittery/Chaotic Clock: Speed CV attenuator sets jitter amount, ~noon for a chaotic clock. "Tame the Bug"/"Kick the Bug" with a dummy cable in External Clock. "Dirty CV"/"Patch Exciter" framing (random CV to any un-exciting parameter). |
| 14 | Lineage and what's-new (Buchla 265 "Source of Uncertainty" core, Richter/Wiard #3 and #5, Make Noise firsts: Ego input, Burst, Influence-to-Ring-Mod) | PARTIAL | Buchla 265 as the circuit's ancestor; that Ego input, Burst, and Influence-into-Ring-Mod never appeared on any prior Wogglebug; "not a clone" framing. Sharktooth and freed clock are already taught in whys. |

## Verdict
A learner who masters these 12 items genuinely understands the Wogglebug: the chase architecture, every CV control and output, the clock section's dual-purpose knob and its +8V-normalled CV extension, the Disturb tricks, Burst, lock-up, and the bit-crush recipe. This is the best-covered of the thin sets. What's missing is mostly the audio side as panel fact (Woggle VCO's square wave, levels, no locate items for the audio jacks) and two manual patch techniques: using the Speed CV attenuator to make a jittery/chaotic clock, and using the bug as a slew limiter/lag processor for external sequences.

## Fill list (prioritized)
- [P1] Jittery Clock patch — teaches: CV into Speed/Chaos input with the attenuator setting jitter amount (~noon = chaotic clock); Clock Out then jitters while serving the rig, a documented CV-integration technique.
- [P1] Wogglebug as slew limiter — teaches: sequence into Ego, slewed copy at Smooth CV Out, Speed/Chaos sets slew rate; variation with an external gate (MATHS EOR) into External Clock to decouple sample rate from slew rate.
- [P2] Audio outputs as panel objects — teaches: Woggle VCO = square wave, Smooth VCO = Sharktooth, Ring-Mod = pulse; all 10Vpp; which panel controls steer each (locate or mc).
- [P3] Lineage — teaches: core based on Buchla Model 265 "Source of Uncertainty"; Grant Richter/Wiard design; Ego input, Burst, and Influence-to-Ring-Mod are Make Noise firsts.
Estimated new items: 4

---

# MI Warps — coverage audit
Manual: mi-warps-manual.txt · Items audited: 8 (loc-wp-aux, loc-wp-osc, wp1, wp2, wp3, wp4, wp5, wpr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Meta-modulation concept: carrier vs modulator roles, 4 CV dimensions | PARTIAL | Some algorithms are symmetric/commutative (no carrier/modulator distinction); the guidance that cross-mod algorithms want a harmonically SIMPLE carrier while vocoding wants a RICH one — the design reason the module exists. |
| 2 | ALGORITHM knob and the eight algorithms | COVERED | — |
| 3 | Per-algorithm TIMBRE behaviors | PARTIAL | Concept is taught; specifics missing: crossfade is constant-power with equal mix at 12 o'clock; diode ring-mod Timbre adds gain + emulated diode clipping; digital ring-mod adds gain boost + soft clipping; XOR mode's Timbre selects WHICH bits get XOR'ed; comparator mode's Timbre morphs through several comparison signals. |
| 4 | Vocoder freeze and envelope behavior | ABSENT | Turning ALGORITHM clockwise within the vocoder zone lengthens the envelope followers' release; fully clockwise FREEZES the modulator spectrum — the carrier keeps being filtered by whatever formants were last present (spectral-freeze drone technique). |
| 5 | INT.OSC button and Level 1's dual role (amplitude → 1V/oct frequency) | COVERED | — |
| 6 | Level 2 / modulator amplitude, gains above 1.0 for overdrive | COVERED | — |
| 7 | LEVEL CV input normalization | ABSENT | Both LEVEL CV inputs are normalled to a constant +5V when unpatched; once a CV is patched, the corresponding Level knob becomes the ATTENUATOR for that CV. Central to patching Warps in a rig — external envelope into Level 1/2 turns any algorithm into a VCA/dynamics-driven effect. |
| 8 | ALGORITHM and TIMBRE CV inputs (summed with knob position) | COVERED | — |
| 9 | Audio I/O: carrier/modulator inputs (10–20Vpp), main out, AUX out (post-VCA sum or raw osc) | COVERED | — |
| 10 | Internal oscillator waveform sets and carrier-input repurposing | PARTIAL | The two waveform menus: sine/triangle/saw for cross-mod algorithms vs saw/pulse/low-pass-filtered-noise for the vocoder, and why they differ; with INT.OSC on, the carrier AUDIO input phase-modulates the internal oscillator (or feeds external noise into the LPF) — a hidden PM synth voice. |
| 11 | Maintenance and troubleshooting: V/oct calibration, normalization-detector reset (choppy "morse code" sound), firmware update via audio | ABSENT | Choppy/intermittent sound = normalization detector confused; fix by holding INT.OSC 10s with constant positive voltage in LEVEL 1 CV. Calibration: hold INT.OSC 5s, feed 1V then 3V into LEVEL 1 CV. |
| 12 | Easter egg: frequency shifter (handshake 2-4-3-6-1-5, knob becomes shift amount, persists) | COVERED | — |

## Verdict
A learner finishing these 8 items understands what Warps is for: the eight collision algorithms, the per-algorithm Timbre idea, the internal oscillator's Level-1 repurposing, the vocoder's carrier/modulator roles, AUX, and even the firmware-verified frequency-shifter egg. What they will not know is most of the fine print that makes Warps patchable: the +5V normalization on the Level CV inputs (so knobs become CV attenuators), the vocoder's spectral-freeze at full clockwise, the two internal-oscillator waveform menus and the carrier input's phase-modulation role, and the documented fix for the choppy-sound normalization bug.

## Fill list (prioritized)
- [P1] LEVEL CV normalization — teaches: both LEVEL CV inputs sit at a constant +5V when unpatched; patching a CV makes the Level knob that CV's attenuator — envelope into Level 2 = voltage-controlled modulator gain.
- [P1] Vocoder spectral freeze — teaches: within the vocoder zone, ALGORITHM clockwise lengthens envelope release; fully clockwise freezes the modulator's formants onto the carrier.
- [P2] Internal-oscillator waveform menus — teaches: sine/tri/saw offered for cross-mod (simple carriers work best) vs saw/pulse/filtered-noise for vocoding (rich carriers work best); LED color shows which.
- [P2] Carrier input with INT.OSC on — teaches: the carrier jack phase-modulates the internal oscillator (or feeds noise into its LPF) — Warps as a PM voice.
- [P2] Timbre fine print per algorithm — teaches: equal-power crossfade centered at noon; XOR's Timbre picks which bits collide; ring-mod Timbres add clipping/gain post-processing.
- [P3] Choppy-sound fix — teaches: "morse code" interruptions = normalization detector; reset by holding INT.OSC 10s with a constant positive CV in LEVEL 1.
Estimated new items: 6

---

# Make Noise XPO — coverage audit
Manual: xpo-manual.txt · Items audited: 8 (loc-xp-sub, loc-xp-sync, xp1, xp2, xp3, xp4, xp5, xpr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Architecture: triangle core, 5 mono outs + 3 stereo pairs, all simultaneous, stereo complement to QPAS | COVERED | — |
| 2 | Mono waveform characters and uses | PARTIAL | Sine: near-zero harmonics, ideal FM starting point and fundamental-strengthener; Triangle: the core shape, good audio-rate mod source; Saw: all harmonics for subtractive work; Spike: thin/buzzy Music Easel waveform, great modulator for resonant ("ringing") filters. Only Sub is taught. Output levels ~9–12Vpp. |
| 3 | PWM stereo pair (0% silence CCW → 50% square noon → ~99% thin CW) | COVERED | — |
| 4 | Vari-Timbre pair (Center = sine→saw crossfade, Buchla 158/258; Modulate cuts triangle in) | COVERED | — |
| 5 | Wavefolding pair (zero to five folds; Center shapes fold point; DPO/0-Coast lineage) | COVERED | — |
| 6 | Mono-use normalling (Left = L + inverted R; phase cancellation; Bat waveform) | COVERED | — |
| 7 | Pitch: knob, Fine Tune, two summed 1V/Oct inputs (melody + transposition) | COVERED | — |
| 8 | Expo FM input | PARTIAL | It has a bipolar ATTENUVERTER; documented uses: vibrato, audio-rate FM, pitch envelopes, sync sweeps; second V/Oct can double as extra expo FM. Only name-checked in a why. |
| 9 | Linear FM, FM Depth, sub-oscillator normalization | PARTIAL | FM Depth is a COMBO POT: panel control when unpatched, attenuator for the CV when patched; the manual's explicit tip to turn it back down after unpatching (sub-FM normalization stays live); FM Depth activity window (red); "dynamic FM" as a voltage-controlled harmonic profile. Normalization itself is well taught. |
| 10 | Sync circuit — "medium sync" | PARTIAL | The manual describes a unique MEDIUM sync, not hard sync (loc-xp-sync currently says "hard-syncs" — worth correcting): reset window wider than soft sync, narrower than hard, giving "peaks" of hard sync and "valleys" of missing resets as the source sweeps; all pitch controls become timbre controls under sync. |
| 11 | Modulate L/R controls, bipolar attenuverters, L→R CV normalling | COVERED | — |
| 12 | Center parameter and CV | PARTIAL | Center is also a combo pot (attenuator when patched); audio-rate Center modulation creates harmonics WITHOUT pitch bending even at full depth (Modulate then animates them); Center is subtle on mono Vari-Timbre at low frequencies. |
| 13 | Tips: in-tune self-modulation and the mono anchor | ABSENT | Unused waveform outputs as modulation sources that are "in tune 100% of the time" when the XPO is also the voice (e.g. Spike FM-ing a low-pass filter for sheen); mono outs ignore Modulate/Center entirely, so they anchor a mix while the stereo pairs move; Center doesn't touch PWM or mono outs, so it isolates motion to VT/folding. |
| 14 | Documented patch ideas (Computer Vision PWM trance, Talking Patch, Dial-Up Motor feedback self-patch) | ABSENT | The Dial-Up Motor self-patch feedback idea (chugging pulses/modem noises via Pitch, Cntr, Modulate-R attenuverter) is the most distinctive; others are settings-driven. |

## Verdict
A learner who masters these 8 items understands the XPO's headline design very well: the three simultaneous stereo timbre engines and their controls, the L-minus-R mono normalling and the Bat waveform, dual summed V/Oct, the Modulate CV normalling grammar, and the sub-FM normalization. They will not know the fine print that the manual actually leans on: that Sync is a distinctive "medium" sync (the current locate item mislabels it hard sync), that FM Depth and Center are combo pots that become CV attenuators, the characters of the other four mono waveforms, or the tips chapter's two signature techniques (always-in-tune self-modulation, mono-output anchoring).

## Fill list (prioritized)
- [P1] Medium sync — teaches: XPO's sync window sits between soft and hard sync, producing rippling "peaks and valleys" of resets as the source sweeps; under sync every pitch control becomes a timbre control. Also fix loc-xp-sync's "hard-syncs" wording.
- [P1] Combo pots — teaches: FM Depth and Center act as panel controls unpatched, CV attenuators when patched; after unpatching FM Depth CV, turn the pot down or the sub-FM normalization keeps adding growl (documented warning).
- [P2] In-tune self-modulation — teaches: any unused waveform out modulates QPAS/the XPO itself perfectly in tune; Spike into filter FM adds high-frequency sheen.
- [P2] Mono anchor — teaches: mono outs are unaffected by Modulate/Center, so mixing one with a stereo pair keeps a stable core under animated timbre; Center skips PWM too.
- [P2] Mono waveform characters — teaches: sine (clean FM base), triangle (core), saw (all harmonics), Spike (Music Easel lineage, rings resonant filters).
- [P3] Expo FM roles — teaches: attenuverter polarity/depth; vibrato, pitch envelopes, sync sweeps; V/Oct 2 as a second expo FM input.
- [P3] PWM CV extremes — teaches: CV pushes pulse width to 100% = silence again (rhythmic gating); mono PWM punchier, mono Vari-Timbre gentler, mono folding left-weighted.
Estimated new items: 7

---

# 4ms Ensemble Oscillator — coverage audit
Manual: enosc-manual.txt · Items audited: 8 (loc-en-learn, loc-en-outa, en1, en2, en3, en4, en5, enr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Core architecture: 16 sine oscillators; Root/Spread act pre-quantization, Pitch/Detune post | COVERED | — |
| 2 | Crossfading quantization + Crossfading shift setting | PARTIAL | The three regimes: fully CCW DISABLES crossfading (normal snap quantizer — also the trick for auditioning a scale note-by-note with Balance and Spread down); center = default (near a note plays only that note); fully CW = both neighbors always sound. Items teach the concept and that the shift feature exists, not the settings. |
| 3 | Root and Spread specifics | PARTIAL | Spread at minimum = all 16 in unison; the root oscillator stays anchored while others spread upward; Root jack is 1V/oct limited to −2V..+6V (8 octaves) while Spread jack is linear ±5V; combined range ~1Hz to >20kHz. |
| 4 | Pitch, Fine Tune, and Detune behavior | PARTIAL | Shift+Pitch = Fine Tune, which LOCKS the Pitch knob until returned to its original position (saved across power-down); Detune's pattern: root oscillator never detuned, odd-numbered detune up, evens down, progressively deeper up the ensemble; small Detune + stereo outs = lush field. |
| 5 | Scale system: 30 slots, 3 groups, selection via knob/jack/switch | PARTIAL | Group semantics: 12TET quantizes everything to semitones; Octave allows any interval but auto-inserts a hidden interval to complete the octave; Free is unrestricted (microtonal). Scale jack: ±5V selects slots relative to the knob, Learn flashes white on change. Factory contents worth knowing: harmonic-series slots, just-ratio scales, 5TET/7TET, Messiaen modes, Bohlen-Pierce, Wendy Carlos alpha/beta. |
| 6 | Balance mixing curve | PARTIAL | The actual curve: fully CCW root oscillator loudest 16:1, center = all equal, fully CW only the highest heard; jack ±5V. Items use Balance in passing but never teach it. |
| 7 | Cross FM: knob, jack, and the three algorithms | PARTIAL | Algorithm semantics: Up = root modulates all others (root itself stays a clean sine — basis of the "Frozen Bass" patch), All = each modulates the next higher (chain), Down = highest modulates all others. Items name the switch positions only. |
| 8 | Twist and Warp algorithm families (Ramp/Pulsar/Crush; Fold/Cheb/Segment) | COVERED | — |
| 9 | Freeze system: button/jack, what frozen oscillators still obey, Freeze Mode subsets (root / lower half / odds) | COVERED | — |
| 10 | Learn mode workflow: knob method (Add Note/Fine Tune/Delete Note), keyboard method (Pitch+Learn jacks), save, 4-second factory restore, knob-unfreeze flashing | COVERED | — |
| 11 | Learn mode advanced rules | ABSENT | The module stores INTERVALS, not notes; set the root note by entering Learn via hold-Learn+Add Note; flipping the Scale switch to 12TET mid-entry quantizes individual notes (mixed quantized/free scales); coarse-tune combo (Fine Tune then Add Note while holding Learn); a scale saves only if it has ≥2 notes ≥10 cents apart (no green flash = not saved); Detune/Balance/Spread/Cross FM are disabled in Learn mode; Scale knob/switch choose the DESTINATION slot. |
| 12 | Shift features: # Oscillators and Stereo Mode | PARTIAL | # Oscillators (Shift+Spread) sets 1–16 active — fewer = thinner but LOUDER (less volume normalization); Stereo Mode (Shift+Warp) three pan laws: odds/evens, low half/high half, root/all others (the last enables the root-on-its-own-jack workflow); all shift settings persist through power-down. Only Stereo Mode's existence and Freeze Mode are taught. |
| 13 | Outputs: Out A/B, mono summing into A | COVERED | — |
| 14 | Documented patch techniques | ABSENT | Wavefolding Pseudo-VCA: tune root near-inaudible, envelope into the Warp jack (Fold) to articulate notes without a VCA — Balance jack for cleaner, Cross FM jack for FM flavor; "Frozen Bass, Flowing Melodies": Stereo Mode high + Freeze Mode root + Cross FM Up, divided clock into Freeze jack; Self-patched Chaos: Out B → Root with LFOs on Pitch/Twist/Warp (Cheb + Pulsar). |
| 15 | Calibration and maintenance | ABSENT | 1V/oct calibration of Pitch and Root jacks (C2 then C4; accepts 0.7–1.3V/oct, so 1.2V/oct gear works); factory reset erases everything irreversibly; firmware via audio file into the Learn jack. |

## Verdict
A learner who masters these 8 items gets the EnOsc's big idea unusually well: the pre/post-quantization split, crossfade-instead-of-snap quantizing, the Twist/Warp families, Freeze semantics, and the full Learn workflow in both knob and keyboard forms. But they can operate only about half the panel with precision: Balance's actual curve, the three Cross FM routings, Detune's odd/even pattern, the three scale groups' very different rules, and the # Oscillators/Stereo Mode shift features are all untaught. The manual's three patch techniques — especially the Pseudo-VCA trick and the root-independence "Frozen Bass" patch — are absent entirely, and those are exactly the CV-integration recipes a Eurorack owner would use.

## Fill list (prioritized)
- [P1] Cross FM algorithms — teaches: Up = root FMs all others while itself staying a clean sine; All = chain (each FMs the next higher); Down = highest FMs all others.
- [P1] Pseudo-VCA patch — teaches: root tuned near-inaudible, envelope into the Warp jack (Fold) articulates notes without a VCA; Balance jack = cleaner variant, Cross FM jack = FM variant.
- [P1] Scale groups — teaches: 12TET = semitone-quantized; Octave = any intervals but auto-completed to whole octaves (hidden interval); Free = unrestricted; plus Scale jack ±5V slot selection relative to the knob.
- [P1] Frozen Bass workflow — teaches: Stereo Mode "root/others" + Freeze Mode "root" + Cross FM Up gives an independently frozen, separately-output clean bass under moving FM voices; divided clock into the Freeze jack.
- [P2] Balance curve — teaches: 16:1 root-dominant at CCW, equal at center, highest-only at CW; ±5V CV.
- [P2] Learn advanced rules — teaches: intervals stored (not notes); root set via hold-Learn+Add Note; Scale switch quantizes per-note mid-entry; save validity ≥2 notes ≥10 cents apart.
- [P2] # Oscillators + Stereo Mode — teaches: 1–16 voices (fewer = louder), three pan laws, settings persist.
- [P2] Detune pattern + Fine Tune lock — teaches: root undetuned, odds up/evens down progressively; Shift+Pitch fine-tune locks the knob until re-centered.
- [P3] Crossfading regimes — teaches: off/center/max behaviors and the scale-audition trick.
- [P3] Calibration — teaches: C2/C4 procedure on Pitch and Root jacks, 0.7–1.3V/oct acceptance (1.2V/oct gear supported).
Estimated new items: 10

---

# 4ms Spherical Wavetable Navigator — coverage audit
Manual: swn-manual.txt · Items audited: 8 (loc-sw-browse, loc-sw-transpose, sw1, sw2, sw3, sw4, sw5, swr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Sphere geometry and navigation: 27-waveform 3×3×3 (a 3-torus), Depth/Latitude/Longitude/Browse, wrap-around, RGB position display, Fine + hold-channel-button local control | COVERED | — |
| 2 | Dispersion and Dispersion Pattern (push-turn Depth/Latitude, wrap, CV inputs) | COVERED | — |
| 3 | Sphere selection, WT Spread, enable/disable | PARTIAL | WT Spread: pushes lower three channels down the Sphere list and upper three up (outer channels A/F move most), CV-addressable, adds with manual selection; Spheres can be enabled/disabled (in Sphere Recording Mode, Preset knob + tap Longitude) and the enabled set is saved per preset; the 12 factory Sphere names. |
| 4 | Global vs local grammar; channel locking | PARTIAL | Locking: Fine + Channel button locks a channel so it ignores ALL global knob and CV changes (except its own 1V/oct jack and global LFO CV); locking then flipping the 1V/oct|VCA switch is the ONLY way to mix VCA-mode and pitch-mode channels. |
| 5 | LFO engine: clock hierarchy, speed, shapes, phase, gain, audio-rate | PARTIAL | Base tempo (2Hz default) → global divider/multiplier → per-channel divider/multiplier, stepping the integer series ÷64…÷2, x2…x32; LFO CV jack offsets global tempo; Clk In needs ≥1.5V, ≥1ms pulses, max ~20Hz (300 BPM); 25 shapes (saw = envelope, ramp-up = reverse envelope, complex = rhythmic/timbral); Phase: 1/24-measure clicks, LFO Speed+Shape press toggles in-phase vs 60°-cascade (the melody-sequence trick), tap Phase knob to resync; Gain 0.4–8.8V affects only the OUT jack, not the internal VCA; above ~20Hz LFOs step by semitones as audio oscillators (to ~3kHz, aliasing past 500Hz). |
| 6 | LFO→VCA routing and LFO Type (Shape/Gate/Trigger) | COVERED | — |
| 7 | Note Mode (envelopes fire on quantized note changes; No-Quantization disables auto-fire; ASR via buttons) | COVERED | — |
| 8 | Keyboard, CV/Gate, and CV/Gate/Sustain modes | ABSENT | The mode cycle is LFO→VCA + LFO Type pressed together (Mute→Note→Keyboard→CV/Gate→CV/Gate/Sustain, button colors white/pink/purple/red/yellow). Keyboard Mode: AD envelopes, buttons latch the 1V/oct value. CV/Gate modes: each channel's gate arrives on a REPURPOSED CV jack (e.g. Channel B = Dispersion CV), enabled only when that channel's 1V/oct jack has a cable; Spread CV becomes a global trigger (Transpose patched); Sustain mode holds the envelope while the gate is high; entering CV/Gate auto-selects No Quantization. This is how a sequencer or keyboard plays the SWN — the biggest CV-integration gap. |
| 9 | Pitch system: Transpose CV, Octave, interval preservation | PARTIAL | Transpose CV jack: 0–10V, 1V/oct, ten octaves, also an FM input (best below 1kHz); Octave knob spans 18 octaves — the extremes alias deliberately for new timbres; intervals set between channels are preserved when Transpose is slammed to its limits and back. |
| 10 | Spread chords and Spread CV | PARTIAL | There are 26 preset spread patterns organized as fifths, major/minor thirds, sixths, sevenths, 9ths and 11ths; Spread CV (0–5V) selects chords — the manual's trick: black keys C#0–C#5 on a keyboard pick chords directly. |
| 11 | Detuning and Spread Detuning | ABSENT | Fine+Transpose detunes in 1-cent clicks (post-quantization, so you stay in key); red/blue pulsing display, pulse rate = detune amount; Fine+Spread (push-turn) detunes all six differently per click — A/F ±3 cents, B/E ±2, C/D ±1, A–C flat and D–F sharp — the manual's lush-stereo/supersaw recipe; Preset+Fine+Transpose resets. |
| 12 | Scale quantization | PARTIAL | The four settings and colors: No Quantization (light blue), Major (pink), Harmonic Minor (orange), Semitones (dark blue), selected by push-turning Octave/Scale; detune applies after quantization; the recommendation to disable SWN quantization when the CV source is already quantized (false notes otherwise); a No-Quantization channel in Note Mode = mutable-but-button-playable. |
| 13 | Channel jacks: VCA mode, the 1V/oct|VCA switch, panning | PARTIAL | VCA mode: 0V = silent, +5V = unity, >+5V gives headroom against the slider (no boost); sliders attenuate incoming CV — external envelopes per channel is the manual's "dynamic melodies" patch; panning (v2.2): hold Channel button + move slider, defaults A/C/E right and B/D/F left, slider light flickers while its position no longer matches level. |
| 14 | Sphere Recording Mode: deep controls | PARTIAL | Concept and FX existence are taught; missing: enter by pressing all three nav knobs; recording arms and waits for >15mVpp, 2.5s at 44.1kHz; Fine+Record replaces a single waveform; Monitor button and the 86.1Hz tune-to-test-tone; Waveform Spread/Shift/Stretch splicing controls; the six FX by button (Wavefold, Bit Decimate, Metalizer, LPF, Gain/Normalize, Seam Smoothing) applied per-waveform, per-dimension, or globally; export/share (tap Monitor then Browse plays the Sphere out for re-recording, SWN-to-SWN copying); LFO OUTs emit sync ramps/triggers during recording. |
| 15 | Presets and system: save/load/undo, Select Bus, calibration, factory reset | ABSENT | 108 preset slots (6 pages × 18): tap = load, 2s hold = save, 6s = clear, each confirmed by a second tap; Fine+Preset = undo/redo (compare-to-preset trick); staging + double-tap for live transitions; sliders and the VCA switch are NOT saved; Select Bus preset load/save — René mk2 is a listed compatible leader (directly relevant to this rig); 1V/oct calibration with C1/C3 per jack (multiple tuning systems possible); factory reset; light brightness. |

## Verdict
A learner who masters these 8 items understands the SWN's identity: the 3D wavetable and its navigation language, Dispersion, the LFO Type personalities, LFO→VCA, Note Mode's self-playing logic, and that Spheres can be recorded. What they cannot yet do is integrate it with a rig or keep their work: playing the SWN from a sequencer/keyboard (CV/Gate modes and their repurposed gate jacks), using the channel jacks as VCAs, the LFO clock divider hierarchy that makes Clk In musical, the entire preset system (including Select Bus from René mk2), and the pitch fine print — 26 spread chords via CV, cent-level detuning, scale options, Octave's aliasing extremes. Roughly half of a long manual is currently untaught.

## Fill list (prioritized)
- [P1] CV/Gate and CV/Gate/Sustain modes — teaches: mode cycle via LFO→VCA+Type; per-channel gate jacks repurposed from CV jacks (enabled by a cable in the channel's 1V/oct jack); Spread CV as global trigger; sustain vs one-shot envelopes; auto No-Quantization.
- [P1] VCA mode and the 1V/oct|VCA switch — teaches: 0V/+5V/+10V level behavior, slider as CV attenuator, external-envelope "dynamic melodies" patch.
- [P1] LFO clock hierarchy — teaches: 2Hz base tempo, global and per-channel integer div/mult chain, Clk In specs (≥1.5V, ≥1ms, ~20Hz max), LFO CV jack.
- [P1] Preset system — teaches: 108 slots, tap/2s/6s gestures with confirm-tap, Fine+Preset undo/redo, staging + double-tap for performance; Select Bus load/save with René mk2 as leader; sliders and switch not saved.
- [P2] Detuning and Spread Detuning — teaches: 1-cent clicks post-quantization, the 3/2/1-cent flat/sharp spread pattern, red/blue pulse display, lush-stereo drone recipe.
- [P2] Spread chord vocabulary — teaches: 26 patterns from unison through fifths/thirds/sixths/sevenths/9ths/11ths; Spread CV black-key chord selection (C#0–C#5).
- [P2] Channel locking — teaches: Fine+Channel button; locked channels ignore global knobs and CV; lock-then-flip-switch is the only mixed VCA/pitch configuration.
- [P2] LFO phase tricks — teaches: Speed+Shape press toggles in-phase vs 60° cascade (melody sequencing), tap Phase to resync/choose the downbeat against an external clock.
- [P2] Scale options — teaches: the four quantization settings and colors; disable SWN quantization with already-quantized sources.
- [P3] Sphere Recording deep controls — teaches: single-waveform record (Fine+Record), 86.1Hz test tone, Waveform Spread/Shift/Stretch, export/SWN-to-SWN sharing.
- [P3] Pitch extremes — teaches: Octave's 18-octave aliasing range as a sound-design tool; Transpose CV as an FM input; interval preservation at limits.
- [P3] Panning — teaches: hold-button+slider panning, A/C/E right B/D/F left defaults, flickering-slider warning.
Estimated new items: 12

---

# Death By Audio Rooms — coverage audit
Manual: rooms-manual.txt · Items audited: 10 (loc-rm-time, loc-rm-inr, loc-rm-altfs, rm1, rm2, rm3, rm4, rm5, rm6, rmr1)

Note: the entire official manual is a single page; areas are graded against that reality. Power-spec boilerplate (9V negative-tip) excluded.

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | TIME knob — reverb time, constant across all six modes | COVERED | — |
| 2 | FREQ & DEPTH as mode-dependent generic controls | COVERED | — |
| 3 | Mode table 1–3: ROOM (Decay Tone / Pre-Delay), DIGIT (Delay Time / Feedback), PEAK (Filter Freq / Resonance) | COVERED | — |
| 4 | Mode table 4–6: GATE (Reverb Tone / Gate Time), WAVE (Mod Speed / Depth), GONG (Modulator Freq / Bit Depth-Ring Mod) | COVERED | — |
| 5 | DRY & FX level paths, −inf to 20x gain each | COVERED | — |
| 6 | ALT footswitch / F·D·T mini-knob second scene | COVERED | — |
| 7 | Expression control: EXP jack, ALT-only, F↔T select switch, minimum set by the corresponding knob | COVERED | — |
| 8 | I/O and stereo behavior: IN R mono splits dry to both outs, IN L separates clean L/R, wet always cascades to stereo | COVERED | — |

## Verdict
A learner who masters these ten items understands everything the one-page manual documents: the full six-mode knob-assignment table, the ALT two-scene system with its expression-pedal rules, the mono/stereo input behavior, and the 20x-gain mixer implications of DRY and FX. There is nothing in the official documentation left untaught — several items (e.g. the clipping caveat in rm6) actually extend beyond the manual's literal text with sound practical inference. No fills needed.

## Fill list (prioritized)
- (none) — every fact in the one-page manual is already taught
Estimated new items: 0

---

# Hologram Chroma Console — coverage audit
Manual: chroma-manual.txt · Items audited: 12 (loc-cc-tap, loc-cc-btnchar, loc-cc-mix, cc1, cc2, cc3, cc4, cc5, cc6, cc7, cc8, ccr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Architecture: 4 re-orderable modules × 5 effects, FX SETUP routing | COVERED | — |
| 2 | Input calibration | ABSENT | Hold both footswitches → purple animation; automatic (play a few notes) vs manual (tap a button); 4 headroom levels Low/Medium/High/Very High; persists through power cycles and applies to all presets; re-calibrate when changing instruments |
| 3 | Button grammar, footswitch roles & tap tempo | COVERED | — (tap-synced effect list — Vibrato, Phaser, Tremolo, Cascade, Reels, Collage, Reverse — is only implied as "time-based effects") |
| 4 | Character module effect detail | PARTIAL | TILT center=neutral / right=brighter / left=darker and its interaction with saturation bias; SWELL's AMOUNT = attack/decay and SENSITIVITY = trigger threshold; Sweeten as preamp for driving later modules |
| 5 | Movement module effect detail | PARTIAL | PITCH RATE mapping (center = no shift, full left −1 oct, full right +1 oct, gliding travel); Phaser AMOUNT adds 2→12 stages; Doubler RATE = doubling time to slapback |
| 6 | Diffusion module effect detail | PARTIAL | Cascade delay times quantize to tapped-tempo subdivisions; REVERSE TIME = playback speed/pitch (center normal, left half-speed/−1 oct, right double/+1 oct); Space blends 5 reverb algorithms across TIME |
| 7 | Texture module & filter styles | PARTIAL | Filter effect is configurable TILT/LPF/HPF via TEXTURE AMOUNT in FX SETUP, saved per preset; LPF neutral fully CW, HPF neutral fully CCW; Squash = compressor that overdrives near 100% |
| 8 | Secondary controls menu (A+B): DRIFT, EFFECT VOL, OUTPUT LEVEL, SENSITIVITY | COVERED | — |
| 9 | GESTURE knob recording (C+D, tap/MIDI-clock retiming, per-knob delete) | COVERED | — |
| 10 | CAPTURE looper/sustainer (30 s, blue pad vs green loop, pre/post routing, not saved in presets) | COVERED | — |
| 11 | Dual bypass configuration & double-tap behavior | COVERED | — |
| 12 | Presets: save (B+C), browse (hold BYPASS), 4 banks × 20, audition, what is saved | COVERED | — |
| 13 | Expression pedal mapping | PARTIAL | Mapping workflow: in FX SETUP, move the pedal → mapping menu opens → move the target knob (any single primary: TILT/RATE/TIME/MIX/AMOUNT); auto-opens on pedal connect; TRS polarity, >10 kΩ pot; mapping saved per preset (only the fact it is saved is taught) |
| 14 | Global settings & bypass modes (all 4 buttons) | ABSENT | Knob-per-setting menu: MIDI channel (TILT), MIDI routing (RATE), clock source (TIME), LED brightness, browser-audition toggle; bypass modes Buffered / Buffered-with-trails / True Bypass — true bypass disables the automatic mono↔stereo routing; factory reset gesture |
| 15 | MIDI integration & implementation | ABSENT | USB-C + 5-pin DIN; clock source AUTO/USB/DIN/Internal with USB priority and stop-message fallback; Interface vs Thru routing modes; CC map (primaries CC 64–71, secondaries 72–79, module effect-select CC 16–19 in ~22-value bands, bypass CC 91/92, module bypass 103–106, gesture CC 80/81, capture CC 82, tap tempo CC 93, calibration CC 94/95); PC 0–79 recalls all 80 presets |
| 16 | Stereo I/O auto-routing | ABSENT | Auto detection: mono→stereo (either input, both outputs) and stereo→mono (both inputs, either output); +8 dBu max input, 24-bit/48 kHz — relevant for line-level/modular sources |

## Verdict
A learner who masters the current items can operate Chroma Console fluently as a performance pedal: the module/effect grammar, every button-pair menu, GESTURE, CAPTURE, dual bypass, and the preset system are all solid. What they will not understand is everything around the pedal: the calibration step the manual says to do first, how to hang it off MIDI (clock, CC automation, program-change preset recall — significant for a Eurorack/DAW rig), the expression-mapping workflow, the three bypass modes, and the per-effect knob mappings (pitch/reverse octave ranges, filter styles) that make the deep modules predictable rather than lucky.

## Fill list (prioritized)
- [P1] MIDI clock & implementation — CC 64–71 primaries / PC 0–79 presets / module-select CC 16–19; clock source AUTO prioritizes USB over DIN, Stop message returns to internal clock; syncs the 7 time-based effects
- [P1] Calibration workflow — hold both footswitches (purple), auto vs manual, 4 headroom levels, global + persistent, re-calibrate per instrument
- [P1] Expression mapping — move pedal in FX SETUP then move the one primary knob to map; auto-opens on connect; TRS, >10 kΩ; saved per preset
- [P1] Bypass modes — buffered / buffered-with-trails (Diffusion fades, no new audio) / true bypass, and that true bypass kills the automatic mono↔stereo routing
- [P2] Filter styles — TEXTURE AMOUNT in FX SETUP picks LPF/TILT/HPF per preset; neutral positions differ per style
- [P2] Deep knob mappings — PITCH and REVERSE ±1-octave center-detented ranges; Phaser 2→12 stages on AMOUNT; Cascade tap-tempo quantized subdivisions
- [P2] Stereo auto-routing + line-level specs (mono→stereo, stereo→mono, +8 dBu headroom for modular sources)
- [P3] Global settings menu (all four buttons; LED brightness, audition disable for live use, MIDI Interface/Thru routing modes)
Estimated new items: 8

---

# Chase Bliss Mood MkII — coverage audit
Manual: moodmk2-manual.txt · Items audited: 12 (loc-md-clock, loc-md-route, loc-md-rfs, md1, md2, md3, md4, md5, md6, md7, md8, mdr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Two-channel architecture & panel layout | COVERED | — |
| 2 | CLOCK / sample rate (harmonized steps, 64k→32k half-speed, SMOOTH dip) | COVERED | — |
| 3 | Wet channel modes (Reverb/Delay/Slip) knob detail | PARTIAL | Delay TIME transitions cleanly with no pitch-bends; Slip TIME = sampling size (low = instant pitch-shifter, high = trailing harmonized phrases); loop tricks: Self-Stretch (rotate TIME on a max-feedback loop), Micro-Loop Transfer (copy a loop into Delay, then switch routing to IN) |
| 4 | FREEZE (hold left footswitch) per-mode results & tricks | COVERED | — |
| 5 | Micro-Looper: always-listening, 3 states, replace, Trail Catcher, CLOCK-set length | COVERED | — |
| 6 | Looper modes Env / Tape / Stretch | COVERED | — |
| 7 | Overdubbing rules (wet never printed, CLOCK exception) | COVERED | — |
| 8 | ROUTING toggle + always-listening caveat | COVERED | — |
| 9 | Hidden options layer (hold both footswitches) | PARTIAL | Items name-check the list and teach SYNC deeply, but not: FADE (loops decay while overdubbing → looper-as-delay; inert when NO DUB on), TONE hi-cut for matching original MOOD, LOOP LENGTH half/full, DIRECT MICRO-LOOP blend behavior, LEVEL BALANCE, reset gesture (preset toggle left↔center ×3, confirm with both switches) |
| 10 | SPREAD stereo processing | ABSENT | SPREAD dip turns each mode into a stereo-image creator: Delay = ping-pong mirroring your pan depth, Reverb = scattered taps, Slip/Stretch = smooth panning, Tape = forward copy right / reverse copy left, Env = threshold-triggered panning; SPREAD SOLO applies it to one channel; STEREO WIDTH hidden option |
| 11 | Dip switches / Customize | PARTIAL | Only SMOOTH is taught. Missing: MISO (mono in → stereo out), DRY KILL (even when bypassed), TRAILS, LATCH (holds become latching), NO DUB refresh mode (feedback→0, pseudo-live effect tracking tighter as CLOCK rises), and that dip settings are saved with presets |
| 12 | Classic mode | ABSENT | CLASSIC dip restores MkI behaviors: CLOCK adds noise, loops gradually deteriorate, ringy resonant reverb trails, bendy Delay TIME pitch-warps, Tape LENGTH chops instead of shortening; NO DUB in Classic mutes loop output while overdubbing (record-then-play MkI workflow, LATCH off) |
| 13 | Ramping (bounce / ramp) | ABSENT | Per-knob dip engages it; MIX becomes ramp speed (hold left footswitch to still adjust MIX); knob position sets range end per SWEEP B/T; bounce = continuous, ramp = once at power-on; waveform hidden option morphs Triangle→Square→Sine→Random→Smooth Random |
| 14 | External control (CV / expression / MIDI / footswitch) | ABSENT | CV 0–5 V only — higher or negative voltage can damage the pedal; CV = floating-ring TRS-to-TS, EXP = TRS; plug in with no knob-dips engaged → controls MIX; MIDI via Chase Bliss MIDIbox controls everything incl. clock sync, hidden options, dip switches; MIDI jack doubles as external footswitch input (normally-open momentary) engaging the Wet channel |
| 15 | Presets (toggle L/live/R) & true bypass | PARTIAL | Recall via toggle is taught (mdr1); missing: save gesture (hold right footswitch 3 s, add left 3 s, middle LED blinks; mirrored for left slot) and true-bypass mode (tap both footswitches ×3, red LEDs, always-listening looper stops until exited) |

## Verdict
A learner who masters these items genuinely understands MOOD's core game: the always-listening looper, the CLOCK-as-world-speed concept, both channels' modes, freeze tricks, overdub rules, and routing — the parts that make the pedal musical. What they will not understand is the pedal as a configurable system: nothing teaches ramping, CV/expression/MIDI control (directly relevant to a Eurorack rig, including the 0–5 V damage warning), the SPREAD stereo engine, the dip-switch suite, Classic mode, or how to actually save a preset.

## Fill list (prioritized)
- [P1] External control — CV 0–5 V limit with damage warning, floating-ring TRS-to-TS for CV vs TRS for expression, no-dip default = MIX control, MIDIbox for full MIDI (clock sync, hidden options, dips), MIDI jack as aux footswitch for the Wet channel
- [P1] Ramping — dip-per-knob engagement, MIX turns into ramp speed, bounce vs one-shot ramp, SWEEP sets which end the knob position anchors, waveform list in hidden options
- [P1] Preset save gesture — hold one footswitch 3 s then add the other 3 s; middle LED blink; dip switches saved with presets
- [P2] SPREAD — per-mode stereo images (ping-pong Delay mirroring pan depth, Tape fwd/rev split, Reverb scatter), MISO for mono sources, SPREAD SOLO + STEREO WIDTH
- [P2] Dip suite — TRAILS, LATCH, NO DUB refresh mode, DRY KILL
- [P2] Classic mode — the six documented MkI behavior differences
- [P3] True bypass gesture (both switches ×3; looper stops listening) and hidden-options reset
- [P3] Delay/Slip loop tricks (Self-Stretch, Micro-Loop Transfer; Slip TIME sampling-size behavior)
Estimated new items: 8

---

# Chase Bliss Bad Mood — coverage audit
Manual: badmood-manual.txt · Items audited: 12 (loc-bm-wettog, loc-bm-modl, loc-bm-lfs, bm1, bm2, bm3, bm4, bm5, bm6, bm7, bm8, bmr1)

Cross-device note: Bad Mood shares its skeleton with Mood MkII, and several fundamentals (CLOCK behavior, always-listening looper states, routing toggle, overdub rules) are taught in the Mood MkII item set rather than here. Rows below grade this device's items standing alone, with sibling coverage flagged — the fill decision is whether badmood items must be self-sufficient.

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Architecture (two aware channels + GLUE, relationship to MOOD) | COVERED | — |
| 2 | CLOCK / sample rate fundamentals | PARTIAL | Harmonized steps, 64k→32k half-speed, tone/length/quality-in-one — taught only on Mood MkII items; Bad Mood items merely reference it (bm2's Soup CLOCK-dependence) |
| 3 | Wet modes: Soup / Relay / Flip | COVERED | — |
| 4 | FREEZE per-mode results & freeze tricks | PARTIAL | Hold-to-freeze is taught (loc-bm-lfs); missing: per-mode outcomes (Soup = ambient pad, Relay = looping echo, Flip = repeating chord) and the three documented tricks — Synthetic Starter (freeze Soup, then engage looper to bake it in), 2-Track (Relay as second looper, freeze to protect a layer while playing unrecorded), Chord Looper (freeze Flip, transpose with CLOCK, re-harmonize with MODIFY) |
| 5 | Always-listening Micro-Looper mechanics (3 states, replace, trail catcher, CLOCK-set length, LED blink) | PARTIAL | Fully taught on Mood MkII (md2/loc-md-rfs); Bad Mood items assume it (loc-bm-lfs names the footswitch, bm4 covers the Burst-specific overdub disconnect) |
| 6 | Burst mode (loop → ≤8-step sequencer, scramble threshold, overdub disconnect) | COVERED | — |
| 7 | Radio mode (5 stations, per-station LENGTH parameter, static/clean spots) | COVERED | — |
| 8 | Mask mode (threshold, MODIFY-min pure monitor, transient masking) | COVERED | — |
| 9 | Routing toggle + wet-loops-100%-wet + BLEND | PARTIAL | BLEND is taught (loc-bm-modl); the toggle's three positions and the always-listening-records-wet caveat are taught under Mood MkII, only referenced here (bmr1) |
| 10 | GLUE (end-of-chain saturator/destroyer) | COVERED | — |
| 11 | CROSS + INPUT MOD cross-modulation | COVERED | — |
| 12 | Hidden options layer + true bypass | PARTIAL | Layer entry, GLUE, CROSS, SYNC directionality, and the triple-tap true-bypass are taught; missing: EQ (CW cuts lows, CCW cuts highs, noon neutral), FADE (loops decay while overdubbing → looper-as-delay), LEVEL BALANCE, reset gesture (preset toggle left↔center ×3 + both switches), and the true-bypass caveat that the always-listening looper stops until you exit |
| 13 | Presets | ABSENT | Toggle L/live/R recall; save gesture (hold right footswitch 3 s, add left 3 s, middle LED blinks; mirrored for left); everything incl. dip switches is saved |
| 14 | Dip switches / Customize | ABSENT | MISO, SPREAD (per-mode stereo image), DRY KILL, TRAILS, LATCH, HALF (match original MOOD loop length), SMOOTH, DRY GLUE (GLUE on the dry path — with MIX at zero the pedal becomes a standalone stereo saturator/destroyer); dips saved with presets |
| 15 | Ramping (bounce / ramp) | ABSENT | Dip-per-knob engagement; MIX becomes ramp speed (hold left footswitch to still adjust MIX); SWEEP B/T anchoring; bounce continuous vs ramp once at power-on |
| 16 | External control (CV / expression / MIDI / footswitch) | ABSENT | CV 0–5 V only, higher or negative voltage can damage the pedal; CV floating-ring TRS-to-TS, EXP TRS; no-dip default = MIX; MIDIbox unlocks full MIDI (clock sync, hidden options, dips); MIDI jack accepts a normally-open TS footswitch to engage the Wet channel |

## Verdict
The learner gets the parts that make Bad Mood *Bad Mood*: Soup/Relay/Flip, the three new looper modes in real depth (Burst's overdub disconnect, Radio's station map, Mask's threshold tricks), plus GLUE and CROSS/INPUT MOD — the interaction story is well told. They will not learn how to configure or integrate the pedal: presets, the dip-switch suite (including DRY GLUE's standalone-saturator trick), ramping, and CV/MIDI/expression are untaught, and several shared fundamentals lean on the Mood MkII items — fine while both devices are studied, a gap if badmood is meant to stand alone.

## Fill list (prioritized)
- [P1] External control — CV 0–5 V damage warning, CV/EXP cabling, MIDIbox for deep MIDI, MIDI jack as TS aux footswitch for the Wet channel
- [P1] Ramping — dip engagement, MIX→ramp speed, bounce vs power-on ramp, SWEEP anchoring
- [P1] Presets — save gesture and the fact dips are stored per preset
- [P2] Dip suite — DRY GLUE (MIX-down standalone stereo saturator), HALF, SPREAD, MISO, DRY KILL, TRAILS, LATCH
- [P2] Freeze outcomes + tricks — Soup pad / Relay looping echo / Flip repeating chord; Synthetic Starter, 2-Track, Chord Looper
- [P3] Hidden EQ/FADE/BALANCE specifics and the reset gesture; true-bypass looper caveat
- [P3] CLOCK fundamentals restated on Bad Mood itself (only if items must not depend on the Mood MkII chapter)
Estimated new items: 7

---

# Chase Bliss Lost + Found — coverage audit
Manual: lostfound-manual.txt · Items audited: 12 (loc-lf-route, loc-lf-blend, loc-lf-modl, lf1, lf2, lf3, lf4, lf5, lf6, lf7, lf8, lfr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Architecture: 2 channels × 6 selector positions, bidirectional MODIFY = 12 effects, noon = null | COVERED | — |
| 2 | Routing (L→R / L+R / L←R) and BLEND's routing-dependent meaning | COVERED | — |
| 3 | TIME sync & subdivisions, tap-tempo gesture (both ×2, left taps, right exits, per-channel subdivision hold) | COVERED | — |
| 4 | Mode-specific footswitch holds (FREEZE / INFINITE / PAUSE / RANDOM / TAPE STOP / PITCH FREEZE) | COVERED | — |
| 5 | Left-channel mode detail (Reverb / Pitch / Warp) | PARTIAL | Orchestral Swell & Pitch Repeater harmony map (0, +4th, +5th, ±oct steps; ~10:00 = unity for un-pitched swells); Pinging Phaser MODIFY = 2–64 poles, plinking-melody trick; Spectral Modulator = synthesized replica of the dry signal, usable as a digital exciter; Pitch Repeater repeats-shorten-delay interaction |
| 6 | Right-channel mode detail (Delay / Synth / Bend) | PARTIAL | Tape Echo up to 4 s; Grain Tumbler TIME = grain size, ALT = grain shape (plucky↔smooth), captured-pattern TIME trick; Impulse Synth ALT = filter attack/release; Gen Lite = condensed Generation Loss MKII, TAPE STOP speed set by TIME |
| 7 | Hidden options layer (ALT, SPILL, GLUE, EQ, per-channel SPREAD) | PARTIAL | ALT/SPILL/GLUE deeply taught; missing: EQ direction (CW thins lows, CCW darkens highs), per-channel SPREAD use-case, reset gesture (preset toggle left↔center ×3 + both switches) |
| 8 | GLUE (compress → saturate end-of-chain, noon-null solo use) | COVERED | — |
| 9 | SPILL (series-only dry feed into the second effect) | COVERED | — |
| 10 | Presets & factory content | PARTIAL | Recall toggle implied; missing: save gesture (hold right footswitch 3 s, add left 3 s, middle LED blinks), BANK dip = second bank (presets 3–4), factory presets (End Credits, Light Sleeper, Candy, Synth Tower) as named starting points |
| 11 | L SWAP / R SWAP and combo philosophy (144 combos, same-mode doubling) | COVERED | — |
| 12 | Dip switches / Customize | PARTIAL | UNSYNC implied by lf2 and SWAPs covered; missing: MISO, SPREAD, TRAILS, LATCH, BANK, and that dip settings are saved with presets |
| 13 | Dry-kill power-up hold & per-preset wet volume (right footswitch + MIX) | COVERED | — |
| 14 | Ramping (bounce / ramp) | ABSENT | Dip-per-knob (L TIME, L MODIFY, BLEND, R MODIFY, R TIME); bouncing BLEND auto-morphs between the two effects — the pedal's signature ramp trick; MIX becomes ramp speed (hold left footswitch to still adjust); SWEEP/POLARITY anchoring; ramp = once at power-on |
| 15 | External control (CV / expression / MIDI / aux footswitch) | ABSENT | CV 0–5 V only, higher or negative voltage can damage the pedal; CV floating-ring TRS-to-TS, EXP TRS; no-dip default = MIX; MIDIbox unlocks full MIDI (clock sync — note tap tempo is disabled under MIDI clock — hidden options, dips); MIDI jack accepts a normally-open TS footswitch that engages the Left channel |

## Verdict
This is the strongest of the Chase Bliss sets: the learner understands the twelve-effect architecture, routing/BLEND, SPILL, GLUE, ALT, the mode-specific holds, tap tempo, the SWAP switches, and even the two power-user holds — they could design patches like the factory combos from first principles. What they will not understand is per-mode fine print (harmony maps, 64-pole phaser, 4-second tape ceiling), how to save a preset or reach the second bank, and the entire automation story: ramping (including the BLEND-morph trick) and CV/expression/MIDI are absent.

## Fill list (prioritized)
- [P1] External control — CV 0–5 V damage warning, cabling, MIDIbox depth (and tap-tempo-vs-MIDI-clock exclusivity), aux footswitch engages the Left channel
- [P1] Ramping — BLEND bounce as automatic effect-morphing, MIX→ramp speed, sweep/polarity, power-on ramp
- [P1] Presets — save gesture, BANK dip for presets 3–4, factory preset names as combo exemplars
- [P2] Per-mode specifics — harmony step maps (0/+4th/+5th/±oct), Phaser 2–64 poles, Tape Echo 4 s max, Gen Lite = Generation Loss MKII lite
- [P2] Dip suite — UNSYNC (frees TIME response), TRAILS, LATCH, MISO, SPREAD; dips saved with presets
- [P3] Hidden EQ direction and reset gesture
- [P3] Combo catalog color (144 combinations; Mega Effects / Fresh-vs-Frozen doubling strategies)
Estimated new items: 7

---

# Chase Bliss Reverse Mode C — coverage audit
Manual: rmc-manual.txt · Items audited: 12 (loc-rmc-balance, loc-rmc-tap, loc-rmc-offset, rmc1, rmc2, rmc3, rmc4, rmc5, rmc6, rmc7, rmc8, rmcr1)

| # | Capability area | Status | Missing specifics |
|---|---|---|---|
| 1 | Three-voice architecture & Empress Superdelay heritage | COVERED | — |
| 2 | Core delay knobs: TIME (4.19 s max), MIX, FEEDBACK (no-oscillation promise) | COVERED | — |
| 3 | FILTER knob | PARTIAL | CW removes lows (high-pass), CCW removes highs (low-pass), noon = no filtering — only "FILTER at noon" appears in the recall item |
| 4 | BALANCE voice map (solo/blend left half, all-three mix right half) | COVERED | — |
| 5 | OFFSET secondary time knob & four synced targets | COVERED | — |
| 6 | Footswitches: TAP/LOOP (hold = infinite capture), BYPASS (hold = half sample rate → 8.38 s, lo-fi, half-speed playback), LATCH | COVERED | — |
| 7 | Modulation system (MOD CTRL sync/off/free; VIB/TREM/FREQ + alt flavors via MOD TYPE dip; audio-rate extremes) | COVERED | — |
| 8 | Sequencer (RUN vs ENV, default 4-step forward → oct-up → oct-down → reverse, rate = 16x–1/8 synced subdivisions) | COVERED | — |
| 9 | Sequencer interactions: REST/SKIP, OCTAVE TYPE (up/down/BOTH-only-in-sequence) | COVERED | — (FADE TYPE step transitions graded separately in row 11) |
| 10 | Hidden options layer (both footswitches held: DEPTH on OFFSET, RATE on BALANCE, SEQ RATE on TIME, REST/SKIP, OCT TYPE, ramp waveform on MIX) | PARTIAL | Knob-to-option map is mostly taught piecemeal; missing: DRY KILL (hold TAP at power-up, remembered globally — the wet/dry-rig hook), reset gesture (preset toggle left↔center ×3 + both switches), ramping-waveform option itself |
| 11 | Dip switches / Customize | PARTIAL | LATCH, FEED TYPE (octave in/out of feedback loop → ascending/descending spirals), SPREAD (hard-pans forward vs reverse), and MOD TYPE alt flavors are taught; missing: SWAP (DEPTH/RATE become surface controls, OFFSET/BALANCE go hidden), MISO, TRAILS, FADE TYPE (instant vs smooth voice-step transitions) |
| 12 | Presets (toggle L/live/R) | ABSENT | Save gesture: hold right footswitch 3 s, add left footswitch 3 s, middle LED blinks (mirrored for the left slot); middle position = live |
| 13 | Ramping (bounce / ramp) | ABSENT | Dip-per-knob engagement; MIX becomes ramp speed (hold left footswitch to still adjust MIX); knob position anchors the range per SWEEP B/T; bounce continuous vs ramp once at power-on; waveform Triangle→Square→Sine→Random→Smooth Random on MIX in hidden options |
| 14 | External control (CV / expression / MIDI / tap) | ABSENT | CV 0–5 V only — higher or negative voltage can damage the pedal; CV floating-ring TRS-to-TS, EXP TRS; no-dip default = MIX control; MIDIbox unlocks full MIDI (clock sync, hidden options, dips); the MIDI jack doubles as an external tap-tempo input for delay time |

## Verdict
The learner comes out understanding what makes this pedal singular: the three-voice BALANCE/OFFSET geometry, the half-sample-rate footswitch move, the no-fear feedback design, the full modulation matrix with its alt flavors, and the voice sequencer down to REST/SKIP and the BOTH-octave subtlety — the deepest, most idiosyncratic material is all here. What they cannot yet do is integrate or persist anything: saving a preset, ramping automation, and CV/expression/MIDI/external-tap control are untaught, along with the wet/dry-rig DRY KILL hold and a handful of dip switches (SWAP, MISO, TRAILS, FADE TYPE) and the FILTER knob's actual directions.

## Fill list (prioritized)
- [P1] External control — CV 0–5 V damage warning, CV/EXP cabling, MIDIbox depth, MIDI jack as external tap-tempo input
- [P1] Ramping — dip engagement, MIX→ramp speed, SWEEP anchoring, bounce vs power-on ramp, waveform option
- [P1] Preset save gesture (3 s + 3 s, middle LED blink)
- [P2] DRY KILL power-up hold (TAP held at boot, global and remembered — wet-only for parallel/Eurorack mixing)
- [P2] FILTER directions (CW high-pass, CCW low-pass, noon off)
- [P2] Remaining dips — SWAP promoting DEPTH/RATE to the surface, MISO, TRAILS
- [P3] FADE TYPE (instant vs smooth sequencer transitions) and the hidden-options reset gesture
Estimated new items: 7
