import { useState, useEffect, useRef, createContext, useContext } from "react";

const FitCtx = createContext({ fit: false, setFit: () => {} });

/* ============================================================
   patch·ist v12 — learn your rig for real
   New in v3:
   • Real panels: the Matriarch line drawing from the official
     Moog manual, and manufacturer top-down photos of Maths and
     the Microcosm — with tap zones calibrated to the actual
     hardware. Matriarch pans at 2x for finger-sized targets.
   • Manual-verified fixes: S/H lives in the MODULATION section
     (and has no internal routing!), the envelopes are labeled
     FILTER and AMPLITUDE, Microcosm knob rows corrected, and
     the HOLD freeze footswitch added.
   ============================================================ */

/* ---------- design tokens ---------- */
const T = {
  bg: "#101318",
  panel: "#1A1F27",
  panelHi: "#212833",
  line: "#2A313C",
  ink: "#E9E4D6",
  dim: "#8B93A1",
  faint: "#5A6270",
  orange: "#FF8A3D",
  teal: "#45D6BE",
  red: "#FF5A54",
  gold: "#E8C154",
  violet: "#A78BFA",
};

const GENRES = [
  { id: "ambient", label: "Ambient / Generative", color: T.teal },
  { id: "jazz", label: "Jazz / Clarinet", color: T.gold },
  { id: "idm", label: "DnB · Jungle · IDM", color: T.violet },
];

/* ============================================================
   PANEL IMAGES — real device graphics with calibrated zones.
   Zones are % of image width/height, measured against the
   actual panels. Sources credited in the caption.
   ============================================================ */
const IMG_MATRIARCH = "__ASSET_matriarch__";
const IMG_MATHS = "__ASSET_maths__";
const IMG_MICROCOSM = "__ASSET_microcosm__";

const PANELS = {
  matriarch: {
    src: IMG_MATRIARCH,
    light: true,           // light artwork → dark label chips
    wide: true,            // render at 2x width with horizontal pan
    caption: "Panel drawing: Moog Matriarch manual (Moog Music). Drag sideways to pan.",
    zones: [
      { id: "arpseq", label: "ARP/SEQ", sub: "rate · pattern · rest/tie", x: 10.4, y: 6, w: 6.9, h: 44 },
      { id: "mod", label: "MODULATION", sub: "LFO 1 · wave · S/H out", x: 17.4, y: 6, w: 6.2, h: 44 },
      { id: "util1", label: "UTIL 1", sub: "mult · 2 atten", x: 23.7, y: 6, w: 3.1, h: 44 },
      { id: "osc", label: "OSCILLATORS", sub: "osc 1–4 · octave · wave", x: 26.9, y: 6, w: 13.3, h: 44 },
      { id: "mixer", label: "MIXER", sub: "osc levels · noise", x: 40.3, y: 6, w: 6.8, h: 44 },
      { id: "filter", label: "FILTERS", sub: "cutoff · res 1/2 · spacing", x: 47.2, y: 6, w: 9.4, h: 44 },
      { id: "util2", label: "UTIL 2", sub: "mult · atten · LFO 2", x: 56.7, y: 6, w: 3.1, h: 44 },
      { id: "env", label: "ENVELOPES", sub: "FILTER | AMPLITUDE", x: 59.9, y: 6, w: 13.2, h: 44 },
      { id: "delay", label: "STEREO DELAY", sub: "time · spacing · feedback", x: 73.2, y: 6, w: 6.5, h: 44 },
      { id: "output", label: "OUTPUT", sub: "VCA mode · volume", x: 79.8, y: 6, w: 4.9, h: 44 },
    ],
  },
  maths: {
    src: IMG_MATHS,
    light: false,
    wide: false,
    caption: "Panel image: Make Noise (makenoisemusic.com).",
    zones: [
      { id: "in", label: "INPUTS", sub: "signal · trig · rise/fall CV", x: 1, y: 3, w: 98, h: 12 },
      { id: "ch1", label: "CH 1", sub: "rise · fall · log/exp · cycle", x: 1, y: 15, w: 34, h: 56 },
      { id: "ch2", label: "CH 2", sub: "attenuvert / offset", x: 36, y: 23, w: 28, h: 17 },
      { id: "ch3", label: "CH 3", sub: "attenuvert / offset", x: 36, y: 40, w: 28, h: 17 },
      { id: "ch4", label: "CH 4", sub: "rise · fall · log/exp · cycle", x: 65, y: 15, w: 34, h: 56 },
      { id: "out", label: "OUTPUTS", sub: "EOR · 1–4 · OR SUM INV · EOC", x: 1, y: 72, w: 98, h: 23 },
    ],
    fineWide: 1.7,
    fine: [
      { id: "sig1", label: "SIG 1", x: 1.5, y: 5, w: 8.5, h: 9 },
      { id: "trig1", label: "TRIG 1", x: 11.5, y: 4.5, w: 10, h: 10 },
      { id: "in2", label: "IN 2", x: 29.5, y: 5.5, w: 10.5, h: 8.5 },
      { id: "in3", label: "IN 3", x: 59.5, y: 5.5, w: 10.5, h: 8.5 },
      { id: "trig4", label: "TRIG 4", x: 76, y: 4.5, w: 10, h: 10 },
      { id: "sig4", label: "SIG 4", x: 89.5, y: 5, w: 8.5, h: 9 },
      { id: "cyc1", label: "CYCLE 1", x: 1, y: 18.5, w: 10, h: 10.5 },
      { id: "cyc4", label: "CYCLE 4", x: 88.5, y: 18.5, w: 10, h: 10.5 },
      { id: "rise1", label: "RISE 1", x: 22.5, y: 19.5, w: 13, h: 11.5 },
      { id: "rise4", label: "RISE 4", x: 64.5, y: 19.5, w: 13, h: 11.5 },
      { id: "att1", label: "ATTEN 1", x: 43.5, y: 12.5, w: 13, h: 9.5 },
      { id: "ch2k", label: "CH 2", x: 43.5, y: 26.5, w: 13, h: 10 },
      { id: "ch3k", label: "CH 3", x: 43.5, y: 41.5, w: 13, h: 10 },
      { id: "att4", label: "ATTEN 4", x: 43.5, y: 56.5, w: 13, h: 10 },
      { id: "risecv1", label: "RISE CV", x: 0.5, y: 35, w: 8.5, h: 9 },
      { id: "both1", label: "BOTH", x: 0.5, y: 44, w: 8.5, h: 9 },
      { id: "fallcv1", label: "FALL CV", x: 0.5, y: 53, w: 8.5, h: 9 },
      { id: "cycjack1", label: "CYC JACK", x: 0.5, y: 62.5, w: 8.5, h: 9.5 },
      { id: "risecv4", label: "RISE CV", x: 91, y: 35, w: 8.5, h: 9 },
      { id: "both4", label: "BOTH", x: 91, y: 44, w: 8.5, h: 9 },
      { id: "fallcv4", label: "FALL CV", x: 91, y: 53, w: 8.5, h: 9 },
      { id: "cycjack4", label: "CYC JACK", x: 91, y: 62.5, w: 8.5, h: 9.5 },
      { id: "fall1", label: "FALL 1", x: 22.5, y: 38.5, w: 13, h: 11.5 },
      { id: "fall4", label: "FALL 4", x: 64.5, y: 38.5, w: 13, h: 11.5 },
      { id: "resp1", label: "LOG–EXP 1", x: 17.5, y: 56.5, w: 15.5, h: 12.5 },
      { id: "resp4", label: "LOG–EXP 4", x: 62.5, y: 56.5, w: 15.5, h: 12.5 },
      { id: "unity1", label: "UNITY 1", x: 17.5, y: 73.5, w: 10.5, h: 10 },
      { id: "unity4", label: "UNITY 4", x: 71.5, y: 73.5, w: 10.5, h: 10 },
      { id: "o1", label: "OUT 1", x: 28, y: 73.5, w: 10, h: 10 },
      { id: "o2", label: "OUT 2", x: 38.5, y: 73.5, w: 10, h: 10 },
      { id: "o3", label: "OUT 3", x: 49.5, y: 73.5, w: 9.5, h: 10 },
      { id: "o4", label: "OUT 4", x: 59.5, y: 73.5, w: 10.5, h: 10 },
      { id: "or", label: "OR", x: 32, y: 84, w: 10, h: 10 },
      { id: "sum", label: "SUM", x: 43, y: 84, w: 10, h: 10 },
      { id: "inv", label: "INV", x: 54, y: 84, w: 10, h: 10 },
      { id: "eor", label: "EOR", x: 0.5, y: 84, w: 17, h: 10.5 },
      { id: "eoc", label: "EOC", x: 81.5, y: 84, w: 18, h: 10.5 },
    ],
  },
  microcosm: {
    src: IMG_MICROCOSM,
    light: true,
    wide: false,
    caption: "Panel image: Hologram Electronics Microcosm reference guide.",
    zones: [
      { id: "knobs1", label: "ROW 1", sub: "activity · shape · filter · mix", x: 7, y: 7, w: 53, h: 22 },
      { id: "knobs2", label: "ROW 2", sub: "time · repeats · space · loop lvl", x: 7, y: 29, w: 53, h: 19 },
      { id: "mode", label: "TIME MODE", sub: "subdiv/tempo · shift", x: 9, y: 49, w: 16, h: 16 },
      { id: "preset", label: "PRESETS", sub: "11 effects × 4 · fwd/rev", x: 60.5, y: 7, w: 32, h: 41 },
      { id: "looper", label: "PHRASE LOOPER", sub: "pre-fx · burst · quantize", x: 60.5, y: 48.5, w: 32, h: 17 },
      { id: "foot", label: "FOOTSWITCHES", sub: "tap/rec · bypass · hold", x: 5, y: 66, w: 90, h: 26 },
    ],
    fineWide: 1.35,
    fine: [
      { id: "activity", label: "ACTIVITY", x: 9.5, y: 10, w: 10, h: 14 },
      { id: "shape", label: "SHAPE", x: 22.5, y: 10, w: 9.5, h: 14 },
      { id: "filterk", label: "FILTER", x: 35, y: 10, w: 9.5, h: 14 },
      { id: "mix", label: "MIX", x: 47.5, y: 10, w: 9.5, h: 14 },
      { id: "time", label: "TIME", x: 8, y: 26, w: 13, h: 19 },
      { id: "repeats", label: "REPEATS", x: 23, y: 29, w: 9.5, h: 15 },
      { id: "space", label: "SPACE", x: 35, y: 29, w: 9.5, h: 15 },
      { id: "looplvl", label: "LOOP LVL", x: 47.5, y: 29, w: 9.5, h: 15 },
      { id: "selectbtn", label: "SELECT/SHIFT", x: 13.5, y: 49.5, w: 8, h: 8.5 },
      { id: "encoder", label: "PRESET SELECT", x: 67.5, y: 17.5, w: 13.5, h: 15.5 },
      { id: "prefx", label: "PRE-FX", x: 62.5, y: 50.5, w: 9.5, h: 7 },
      { id: "burst", label: "BURST", x: 82, y: 50.5, w: 9, h: 7 },
      { id: "quantize", label: "QUANTIZE", x: 82, y: 57.5, w: 9, h: 6.5 },
      { id: "reverse", label: "REVERSE", x: 72.5, y: 63, w: 18, h: 6 },
      { id: "tapf", label: "TAP / REC", x: 9, y: 70, w: 14, h: 19 },
      { id: "bypassf", label: "BYPASS", x: 44, y: 70, w: 14, h: 19 },
      { id: "holdf", label: "HOLD", x: 79, y: 70, w: 14, h: 19 },
    ],
  },
  mother32: {
    src: "__ASSET_holdf__",
    light: false,
    wide: true,
    fineWide: 2,
    caption: "Panel drawing: Moog Mother-32 manual (Moog Music). Drag sideways to pan.",
    zones: [
      { id: "osc", label: "VCO", sub: "freq · saw/pulse · PW", x: 1, y: 2, w: 32.5, h: 24 },
      { id: "mix", label: "MIX", sub: "VCO ↔ noise/ext", x: 33.5, y: 2, w: 9, h: 24 },
      { id: "filter", label: "VCF / VCA / OUT", sub: "cutoff · res · LP/HP · volume", x: 43, y: 2, w: 37.5, h: 24.5 },
      { id: "glide", label: "GLIDE", sub: "rate (on/off is per-step)", x: 1, y: 26, w: 8, h: 22 },
      { id: "mods", label: "MOD ROW", sub: "VCO mod · VCF mode · VCF mod", x: 13.5, y: 26.5, w: 67, h: 19 },
      { id: "lfo", label: "LFO · TEMPO", sub: "rate · wave · tempo/gate len · swing", x: 13, y: 45.5, w: 29.5, h: 24.5 },
      { id: "env", label: "ENVELOPE · VC MIX", sub: "attack · sustain sw · decay · vc mix", x: 43, y: 45.5, w: 37.5, h: 24.5 },
      { id: "midi", label: "MIDI IN", sub: "note · clock · CC", x: 1, y: 52, w: 8.5, h: 44 },
      { id: "seq", label: "SEQUENCER", sub: "64 pat × 32 steps · KB/STEP", x: 10, y: 70, w: 70.5, h: 26 },
      { id: "bay", label: "PATCHBAY", sub: "18 in / 14 out", x: 81, y: 1, w: 18, h: 95 },
    ],
    fine: [
      { id: "extaudio", label: "EXT AUDIO", x: 82.3, y: 8.3, w: 3.9, h: 9.4 },
      { id: "mixcv", label: "MIX CV", x: 86.5, y: 8.3, w: 3.9, h: 9.4 },
      { id: "vcacv", label: "VCA CV", x: 90.4, y: 8.3, w: 3.9, h: 9.4 },
      { id: "vcaO", label: "VCA OUT", x: 94.3, y: 8.3, w: 3.9, h: 9.4 },
      { id: "noiseO", label: "NOISE OUT", x: 82.3, y: 19.8, w: 3.9, h: 9.4 },
      { id: "vcfcut", label: "VCF CUTOFF", x: 86.5, y: 19.8, w: 3.9, h: 9.4 },
      { id: "vcfres", label: "VCF RES", x: 90.4, y: 19.8, w: 3.9, h: 9.4 },
      { id: "vcfO", label: "VCF OUT", x: 94.3, y: 19.8, w: 3.9, h: 9.4 },
      { id: "voct", label: "VCO 1V/OCT", x: 82.3, y: 31.3, w: 3.9, h: 9.4 },
      { id: "linfm", label: "VCO LIN FM", x: 86.5, y: 31.3, w: 3.9, h: 9.4 },
      { id: "sawO", label: "SAW OUT", x: 90.4, y: 31.3, w: 3.9, h: 9.4 },
      { id: "pulseO", label: "PULSE OUT", x: 94.3, y: 31.3, w: 3.9, h: 9.4 },
      { id: "vcomod", label: "VCO MOD", x: 82.3, y: 42.3, w: 3.9, h: 9.4 },
      { id: "lforate", label: "LFO RATE", x: 86.5, y: 42.3, w: 3.9, h: 9.4 },
      { id: "lfotriO", label: "LFO TRI OUT", x: 90.4, y: 42.3, w: 3.9, h: 9.4 },
      { id: "lfosqO", label: "LFO SQ OUT", x: 94.3, y: 42.3, w: 3.9, h: 9.4 },
      { id: "mix1", label: "MIX 1", x: 82.3, y: 52.8, w: 3.9, h: 9.4 },
      { id: "mix2", label: "MIX 2", x: 86.5, y: 52.8, w: 3.9, h: 9.4 },
      { id: "vcmixctrl", label: "VC MIX CTRL", x: 90.4, y: 52.8, w: 3.9, h: 9.4 },
      { id: "vcmixO", label: "VC MIX OUT", x: 94.3, y: 52.8, w: 3.9, h: 9.4 },
      { id: "multin", label: "MULT IN", x: 82.3, y: 63.3, w: 3.9, h: 9.4 },
      { id: "mult1O", label: "MULT 1 OUT", x: 86.5, y: 63.3, w: 3.9, h: 9.4 },
      { id: "mult2O", label: "MULT 2 OUT", x: 90.4, y: 63.3, w: 3.9, h: 9.4 },
      { id: "assignO", label: "ASSIGN OUT", x: 94.3, y: 63.3, w: 3.9, h: 9.4 },
      { id: "gatein", label: "GATE IN", x: 82.3, y: 74.3, w: 3.9, h: 9.4 },
      { id: "egO", label: "EG OUT", x: 86.5, y: 74.3, w: 3.9, h: 9.4 },
      { id: "kbO", label: "KB OUT", x: 90.4, y: 74.3, w: 3.9, h: 9.4 },
      { id: "gateO", label: "GATE OUT", x: 94.3, y: 74.3, w: 3.9, h: 9.4 },
      { id: "tempoin", label: "TEMPO IN", x: 82.3, y: 85.3, w: 3.9, h: 9.4 },
      { id: "runstopin", label: "RUN/STOP IN", x: 86.5, y: 85.3, w: 3.9, h: 9.4 },
      { id: "resetin", label: "RESET IN", x: 90.4, y: 85.3, w: 3.9, h: 9.4 },
      { id: "holdin", label: "HOLD IN", x: 94.3, y: 85.3, w: 3.9, h: 9.4 },
      { id: "tempoK", label: "TEMPO / GATE LEN", x: 13, y: 46, w: 8.5, h: 23 },
      { id: "vcmixK", label: "VC MIX KNOB", x: 70, y: 46, w: 10.5, h: 23 },
    ],
  },
  dfam: {
    src: "__ASSET_vcmixK__",
    light: true,
    wide: false,
    fineWide: 2.2,
    caption: "Panel drawing: Moog DFAM manual (Moog Music).",
    zones: [
      { id: "pitchmods", label: "PITCH MODS", sub: "vco decay · eg amts · fm · sync", x: 9, y: 3, w: 21.5, h: 47 },
      { id: "oscs", label: "VCO 1 · VCO 2", sub: "freq · square/tri", x: 30.5, y: 3, w: 14, h: 47 },
      { id: "mixer", label: "MIX", sub: "vco1 · noise/ext · vco2", x: 44.5, y: 3, w: 6, h: 47 },
      { id: "filter", label: "VCF", sub: "HP/LP · cutoff · res · vcf eg", x: 50.5, y: 3, w: 19.5, h: 47 },
      { id: "vca", label: "VCA", sub: "fast/slow · volume · decay", x: 70, y: 3, w: 12, h: 47 },
      { id: "transport", label: "TRANSPORT", sub: "trigger · tempo · run · advance", x: 9, y: 50, w: 19, h: 38 },
      { id: "pitchrow", label: "PITCH 1–8", sub: "pitch per step", x: 28, y: 50, w: 54, h: 18 },
      { id: "velrow", label: "VELOCITY 1–8", sub: "level + decay per step", x: 28, y: 68, w: 54, h: 20 },
      { id: "bay", label: "PATCHBAY", sub: "15 in / 9 out", x: 82.5, y: 3, w: 10, h: 89 },
    ],
    fine: [
      { id: "trigIn", label: "TRIGGER IN", x: 82.9, y: 4.5, w: 3.2, h: 10 },
      { id: "vcacvD", label: "VCA CV", x: 86.3, y: 4.5, w: 3.2, h: 10 },
      { id: "vcaOD", label: "VCA OUT", x: 89.7, y: 4.5, w: 3.2, h: 10 },
      { id: "velIn", label: "VELOCITY IN", x: 82.9, y: 15.5, w: 3.2, h: 10 },
      { id: "vcadecIn", label: "VCA DECAY IN", x: 86.3, y: 15.5, w: 3.2, h: 10 },
      { id: "vcaegO", label: "VCA EG OUT", x: 89.7, y: 15.5, w: 3.2, h: 10 },
      { id: "extaudioD", label: "EXT AUDIO", x: 82.9, y: 26.5, w: 3.2, h: 10 },
      { id: "vcfdecIn", label: "VCF DECAY IN", x: 86.3, y: 26.5, w: 3.2, h: 10 },
      { id: "vcfegO", label: "VCF EG OUT", x: 89.7, y: 26.5, w: 3.2, h: 10 },
      { id: "noiselvl", label: "NOISE LEVEL", x: 82.9, y: 37.5, w: 3.2, h: 10 },
      { id: "vcodecIn", label: "VCO DECAY IN", x: 86.3, y: 37.5, w: 3.2, h: 10 },
      { id: "vcoegO", label: "VCO EG OUT", x: 89.7, y: 37.5, w: 3.2, h: 10 },
      { id: "vcfmodIn", label: "VCF MOD", x: 82.9, y: 48.5, w: 3.2, h: 10 },
      { id: "vco1cv", label: "VCO 1 CV", x: 86.3, y: 48.5, w: 3.2, h: 10 },
      { id: "vco1O", label: "VCO 1 OUT", x: 89.7, y: 48.5, w: 3.2, h: 10 },
      { id: "fmamtIn", label: "1→2 FM AMT", x: 82.9, y: 59.5, w: 3.2, h: 10 },
      { id: "vco2cv", label: "VCO 2 CV", x: 86.3, y: 59.5, w: 3.2, h: 10 },
      { id: "vco2O", label: "VCO 2 OUT", x: 89.7, y: 59.5, w: 3.2, h: 10 },
      { id: "tempoinD", label: "TEMPO IN", x: 82.9, y: 70.5, w: 3.2, h: 10 },
      { id: "runstopD", label: "RUN/STOP", x: 86.3, y: 70.5, w: 3.2, h: 10 },
      { id: "advclock", label: "ADV / CLOCK", x: 89.7, y: 70.5, w: 3.2, h: 10 },
      { id: "trigO", label: "TRIGGER OUT", x: 82.9, y: 81, w: 3.2, h: 10 },
      { id: "velO", label: "VELOCITY OUT", x: 86.3, y: 81, w: 3.2, h: 10 },
      { id: "pitchO", label: "PITCH OUT", x: 89.7, y: 81, w: 3.2, h: 10 },
      { id: "tempoKD", label: "TEMPO KNOB", x: 17.5, y: 52, w: 8.5, h: 18 },
      { id: "seqpmod", label: "SEQ PITCH MOD", x: 17, y: 8, w: 6, h: 14 },
    ],
  },
  subh: {
    src: "__ASSET_seqpmod__",
    light: true,
    wide: false,
    fineWide: 2.2,
    caption: "Panel drawing: Moog Subharmonicon manual (Moog Music).",
    zones: [
      { id: "seqs", label: "SEQ 1 · SEQ 2", sub: "4 steps each · pitch knobs", x: 3.5, y: 3, w: 21.5, h: 41 },
      { id: "rhythm", label: "POLYRHYTHM", sub: "rhythm 1–4 · seq assign", x: 3.5, y: 44, w: 21.5, h: 28 },
      { id: "transport", label: "TRANSPORT", sub: "tempo · play · trigger · reset", x: 3.5, y: 72, w: 21.5, h: 23 },
      { id: "oscs", label: "OSCILLATORS", sub: "VCO 1/2 · subs · quantize · assign", x: 25, y: 3, w: 33.5, h: 57 },
      { id: "levels", label: "MIXER", sub: "vco + sub levels ×6", x: 25, y: 60, w: 33.5, h: 35 },
      { id: "vcf", label: "VCF / OUT", sub: "cutoff · res · volume · eg amt", x: 58.5, y: 3, w: 17, h: 49 },
      { id: "envs", label: "ENVELOPES", sub: "VCF A/D · VCA A/D", x: 58.5, y: 52, w: 17, h: 43 },
      { id: "bay", label: "PATCHBAY", sub: "17 in / 15 out", x: 76, y: 3, w: 14.5, h: 92 },
    ],
    fine: [
      { id: "svco1", label: "VCO 1 IN", x: 76.5, y: 8, w: 3.5, h: 8.5 },
      { id: "svco1sub", label: "VCO 1 SUB", x: 80.2, y: 8, w: 3.5, h: 8.5 },
      { id: "svco1pwm", label: "VCO 1 PWM", x: 83.9, y: 8, w: 3.5, h: 8.5 },
      { id: "svcain", label: "VCA IN", x: 87.6, y: 8, w: 3.5, h: 8.5 },
      { id: "svco1O", label: "VCO 1 OUT", x: 76.5, y: 18.5, w: 3.5, h: 8.5 },
      { id: "ssub1O", label: "VCO1 SUB1 OUT", x: 80.2, y: 18.5, w: 3.5, h: 8.5 },
      { id: "ssub2O", label: "VCO1 SUB2 OUT", x: 83.9, y: 18.5, w: 3.5, h: 8.5 },
      { id: "svcaO", label: "VCA OUT", x: 87.6, y: 18.5, w: 3.5, h: 8.5 },
      { id: "svco2", label: "VCO 2 IN", x: 76.5, y: 29.5, w: 3.5, h: 8.5 },
      { id: "svco2sub", label: "VCO 2 SUB", x: 80.2, y: 29.5, w: 3.5, h: 8.5 },
      { id: "svco2pwm", label: "VCO 2 PWM", x: 83.9, y: 29.5, w: 3.5, h: 8.5 },
      { id: "svcaeg", label: "VCA EG OUT", x: 87.6, y: 29.5, w: 3.5, h: 8.5 },
      { id: "svco2O", label: "VCO 2 OUT", x: 76.5, y: 40.5, w: 3.5, h: 8.5 },
      { id: "s2sub1O", label: "VCO2 SUB1 OUT", x: 80.2, y: 40.5, w: 3.5, h: 8.5 },
      { id: "s2sub2O", label: "VCO2 SUB2 OUT", x: 83.9, y: 40.5, w: 3.5, h: 8.5 },
      { id: "scutoff", label: "CUTOFF IN", x: 87.6, y: 40.5, w: 3.5, h: 8.5 },
      { id: "splay", label: "PLAY IN", x: 76.5, y: 51.5, w: 3.5, h: 8.5 },
      { id: "sreset", label: "RESET IN", x: 80.2, y: 51.5, w: 3.5, h: 8.5 },
      { id: "strigIn", label: "TRIGGER IN", x: 83.9, y: 51.5, w: 3.5, h: 8.5 },
      { id: "svcfeg", label: "VCF EG OUT", x: 87.6, y: 51.5, w: 3.5, h: 8.5 },
      { id: "srh1", label: "RHYTHM 1 OUT", x: 76.5, y: 62, w: 3.5, h: 8.5 },
      { id: "srh2", label: "RHYTHM 2 OUT", x: 80.2, y: 62, w: 3.5, h: 8.5 },
      { id: "srh3", label: "RHYTHM 3 OUT", x: 83.9, y: 62, w: 3.5, h: 8.5 },
      { id: "srh4", label: "RHYTHM 4 OUT", x: 87.6, y: 62, w: 3.5, h: 8.5 },
      { id: "sseq1", label: "SEQ 1 CV OUT", x: 76.5, y: 72.5, w: 3.5, h: 8.5 },
      { id: "sseq1clk", label: "SEQ 1 CLK OUT", x: 80.2, y: 72.5, w: 3.5, h: 8.5 },
      { id: "sseq2", label: "SEQ 2 CV OUT", x: 83.9, y: 72.5, w: 3.5, h: 8.5 },
      { id: "sseq2clk", label: "SEQ 2 CLK OUT", x: 87.6, y: 72.5, w: 3.5, h: 8.5 },
      { id: "smidi", label: "MIDI IN", x: 76.5, y: 83, w: 3.5, h: 8.5 },
      { id: "sclkin", label: "CLOCK IN", x: 80.2, y: 83, w: 3.5, h: 8.5 },
      { id: "sclkO", label: "CLOCK OUT", x: 83.9, y: 83, w: 3.5, h: 8.5 },
      { id: "strigO", label: "TRIGGER OUT", x: 87.6, y: 83, w: 3.5, h: 8.5 },
      { id: "quantbtn", label: "QUANTIZE", x: 41.5, y: 55, w: 4.5, h: 12 },
    ],
  },
  labyrinth: {
    src: "__ASSET_quantbtn__",
    light: false,
    wide: true,
    fineWide: 2,
    caption: "Panel drawing: Moog Labyrinth manual (Moog Music). Drag sideways to pan.",
    zones: [
      { id: "oscs", label: "OSCILLATORS", sub: "sine VCO · tri MOD VCO · ring · noise", x: 2, y: 3, w: 31, h: 60 },
      { id: "folder", label: "WAVEFOLDER", sub: "fold · bias · ORDER routing", x: 34, y: 3, w: 30, h: 30 },
      { id: "blendout", label: "BLEND / OUT", sub: "VCW ↔ VCF crossfade · volume", x: 64, y: 3, w: 16.5, h: 30 },
      { id: "filter", label: "VCF", sub: "2-pole SVF · LP↔BP morph · u-mix", x: 34, y: 33, w: 43, h: 30 },
      { id: "egs", label: "ENVELOPES", sub: "EG trig mix · EG1 · EG2 (VCA)", x: 63.5, y: 63, w: 17, h: 32 },
      { id: "seq", label: "DUAL SEQUENCER", sub: "bits · corrupt · buffer · chain", x: 2, y: 63, w: 61.5, h: 34 },
      { id: "bay", label: "PATCHBAY", sub: "20 in / 12 out", x: 81, y: 3, w: 18, h: 94 },
    ],
    fine: [
      { id: "lvoct", label: "VCO 1V/OCT", x: 81.6, y: 6.5, w: 4, h: 9.5 },
      { id: "lmsync", label: "M VCO SYNC", x: 86, y: 6.5, w: 4, h: 9.5 },
      { id: "lmvoct", label: "M VCO 1V/OCT", x: 90.4, y: 6.5, w: 4, h: 9.5 },
      { id: "lvcaO", label: "VCA OUT", x: 94.6, y: 6.5, w: 4, h: 9.5 },
      { id: "lblend", label: "BLEND IN", x: 81.6, y: 17.5, w: 4, h: 9.5 },
      { id: "lmvcoO", label: "M VCO OUT", x: 86, y: 17.5, w: 4, h: 9.5 },
      { id: "lnoiseO", label: "NOISE OUT", x: 90.4, y: 17.5, w: 4, h: 9.5 },
      { id: "lmixerO", label: "MIXER OUT", x: 94.6, y: 17.5, w: 4, h: 9.5 },
      { id: "lvcwin", label: "VCW IN", x: 81.6, y: 28.5, w: 4, h: 9.5 },
      { id: "lfoldO", label: "FOLD OUT", x: 86, y: 28.5, w: 4, h: 9.5 },
      { id: "lvcwvca", label: "VCW VCA CV", x: 90.4, y: 28.5, w: 4, h: 9.5 },
      { id: "leg1O", label: "EG1 OUT", x: 94.6, y: 28.5, w: 4, h: 9.5 },
      { id: "lvcfin", label: "VCF IN", x: 81.6, y: 39.5, w: 4, h: 9.5 },
      { id: "lcutoff", label: "CUTOFF IN", x: 86, y: 39.5, w: 4, h: 9.5 },
      { id: "lvcfvca", label: "VCF VCA CV", x: 90.4, y: 39.5, w: 4, h: 9.5 },
      { id: "leg2O", label: "EG2 OUT", x: 94.6, y: 39.5, w: 4, h: 9.5 },
      { id: "lumix1", label: "U MIX 1 (RING)", x: 81.6, y: 50.5, w: 4, h: 9.5 },
      { id: "lumix2", label: "U MIX 2", x: 86, y: 50.5, w: 4, h: 9.5 },
      { id: "lumixO", label: "U MIX 1+2 OUT", x: 90.4, y: 50.5, w: 4, h: 9.5 },
      { id: "leg2trig", label: "EG2 TRIG IN", x: 94.6, y: 50.5, w: 4, h: 9.5 },
      { id: "lclk1", label: "CLOCK 1 IN", x: 81.6, y: 61.5, w: 4, h: 9.5 },
      { id: "lbf1", label: "BIT FLIP 1 IN", x: 86, y: 61.5, w: 4, h: 9.5 },
      { id: "lseq1cv", label: "SEQ1 CV OUT", x: 90.4, y: 61.5, w: 4, h: 9.5 },
      { id: "lseq1trig", label: "SEQ1 TRIG OUT", x: 94.6, y: 61.5, w: 4, h: 9.5 },
      { id: "lclk2", label: "CLOCK 2 IN", x: 81.6, y: 72.5, w: 4, h: 9.5 },
      { id: "lbf2", label: "BIT FLIP 2 IN", x: 86, y: 72.5, w: 4, h: 9.5 },
      { id: "lseq2cv", label: "SEQ2 CV OUT", x: 90.4, y: 72.5, w: 4, h: 9.5 },
      { id: "lseq2trig", label: "SEQ2 TRIG OUT", x: 94.6, y: 72.5, w: 4, h: 9.5 },
      { id: "lmidi", label: "MIDI IN", x: 81.6, y: 83.5, w: 4, h: 9.5 },
      { id: "ltrigin", label: "TRIGGER IN", x: 86, y: 83.5, w: 4, h: 9.5 },
      { id: "lresetin", label: "RESET IN", x: 90.4, y: 83.5, w: 4, h: 9.5 },
      { id: "lclkO", label: "CLOCK OUT", x: 94.6, y: 83.5, w: 4, h: 9.5 },
      { id: "order", label: "ORDER", x: 46.5, y: 26, w: 7, h: 16 },
      { id: "corrupt1", label: "CORRUPT SEQ1", x: 33.5, y: 66, w: 5, h: 13 },
    ],
  },
  marbles: {
    src: "__ASSET_corrupt1__",
    light: true,
    wide: false,
    fineWide: 1,
    caption: "Panel diagram: Mutable Instruments Marbles manual (CC BY-SA).",
    zones: [
      { id: "tmode", label: "t MODE", sub: "rhythm flavor", x: 11, y: 9, w: 13, h: 10 },
      { id: "dejavuK", label: "DEJA VU", sub: "loop the randomness", x: 40, y: 6, w: 20, h: 18 },
      { id: "xmode", label: "X MODE", sub: "how X1–X3 relate", x: 76, y: 9, w: 13, h: 10 },
      { id: "rate", label: "RATE", sub: "master tempo", x: 17, y: 19, w: 22, h: 19 },
      { id: "spread", label: "SPREAD", sub: "distribution width", x: 59, y: 19, w: 24, h: 19 },
      { id: "tbias", label: "t BIAS", sub: "gate len / coin bias", x: 4, y: 37, w: 17, h: 17 },
      { id: "length", label: "LENGTH", sub: "loop 1–16 steps", x: 39, y: 32, w: 21, h: 19 },
      { id: "xbias", label: "X BIAS", sub: "skew the odds", x: 79, y: 37, w: 17, h: 17 },
      { id: "jitter", label: "JITTER", sub: "metronome → chaos", x: 23, y: 51, w: 20, h: 15 },
      { id: "steps", label: "STEPS", sub: "smooth · S&H · quantized", x: 55, y: 51, w: 22, h: 15 },
      { id: "cvrow", label: "CLOCKS & CV", sub: "t clk · cv ins · X clk", x: 4, y: 57, w: 92, h: 22 },
      { id: "outs", label: "OUTPUTS", sub: "t1–t3 · Y · X1–X3", x: 4, y: 79, w: 92, h: 12 },
    ],
    fine: [
      { id: "tclk", label: "t CLOCK IN", x: 5.5, y: 58.5, w: 12, h: 10 },
      { id: "xclk", label: "X CLOCK IN", x: 82.5, y: 58.5, w: 12, h: 10 },
      { id: "dvcv", label: "DEJA VU CV", x: 42.5, y: 68.5, w: 11, h: 10 },
      { id: "dvbtn", label: "DEJA VU t/X", x: 44, y: 48, w: 9, h: 7 },
      { id: "t1o", label: "t1 OUT", x: 6.5, y: 80.5, w: 11, h: 10 },
      { id: "t2o", label: "t2 OUT", x: 19, y: 80.5, w: 11, h: 10 },
      { id: "t3o", label: "t3 OUT", x: 31.5, y: 80.5, w: 11, h: 10 },
      { id: "yo", label: "Y OUT", x: 44, y: 80.5, w: 11, h: 10 },
      { id: "x1o", label: "X1 OUT", x: 56.5, y: 80.5, w: 11, h: 10 },
      { id: "x2o", label: "X2 OUT", x: 69, y: 80.5, w: 11, h: 10 },
      { id: "x3o", label: "X3 OUT", x: 81.5, y: 80.5, w: 11, h: 10 },
    ],
  },
  plaits: {
    src: "__ASSET_x3o__",
    light: true,
    wide: false,
    fineWide: 1,
    caption: "Panel diagram: Mutable Instruments Plaits manual (CC BY-SA).",
    zones: [
      { id: "models", label: "MODEL SELECT", sub: "2 banks × 8 · LED column", x: 40, y: 8, w: 20, h: 44 },
      { id: "freq", label: "FREQUENCY", sub: "8 octaves (narrowable)", x: 12, y: 13, w: 28, h: 22 },
      { id: "harm", label: "HARMONICS", sub: "meaning shifts per model", x: 60, y: 13, w: 28, h: 22 },
      { id: "timbre", label: "TIMBRE", sub: "the main tone axis", x: 12, y: 36, w: 26, h: 19 },
      { id: "morph", label: "MORPH", sub: "the secondary axis", x: 62, y: 36, w: 26, h: 19 },
      { id: "attens", label: "ATTENUVERTERS", sub: "timbre · fm · morph", x: 14, y: 56, w: 72, h: 11 },
      { id: "cvins", label: "CV INPUTS", sub: "model · timbre · fm · morph · harm", x: 4, y: 68, w: 92, h: 11 },
      { id: "io", label: "I / O", sub: "trig · level · v/oct · out · aux", x: 4, y: 80, w: 92, h: 13 },
    ],
    fine: [
      { id: "trig", label: "TRIG IN", x: 12, y: 81, w: 12, h: 11 },
      { id: "level", label: "LEVEL IN", x: 27, y: 81, w: 12, h: 11 },
      { id: "voct", label: "V/OCT IN", x: 42, y: 81, w: 12, h: 11 },
      { id: "outj", label: "OUT", x: 58, y: 81, w: 12, h: 11 },
      { id: "auxj", label: "AUX OUT", x: 73, y: 81, w: 12, h: 11 },
      { id: "modelcv", label: "MODEL CV", x: 12, y: 70, w: 12, h: 10 },
      { id: "timbatt", label: "TIMBRE ATTEN", x: 18, y: 57, w: 12, h: 9 },
      { id: "fmatt", label: "FM ATTEN", x: 44, y: 57, w: 12, h: 9 },
      { id: "morphatt", label: "MORPH ATTEN", x: 68, y: 57, w: 12, h: 9 },
    ],
  },
  beads: {
    src: "__ASSET_morphatt__",
    light: true,
    wide: false,
    fineWide: 1,
    caption: "Panel diagram: Mutable Instruments Beads manual (CC BY-SA).",
    zones: [
      { id: "freeze", label: "FREEZE", sub: "hold the buffer", x: 18, y: 14, w: 14, h: 11 },
      { id: "density", label: "DENSITY", sub: "grain rate / probability", x: 37, y: 14, w: 24, h: 23 },
      { id: "seedb", label: "SEED", sub: "pulse-driven grains", x: 66, y: 14, w: 14, h: 11 },
      { id: "time", label: "TIME", sub: "position in the buffer", x: 16, y: 25, w: 22, h: 19 },
      { id: "pitch", label: "PITCH", sub: "grain transposition", x: 60, y: 25, w: 22, h: 19 },
      { id: "quality", label: "QUALITY", sub: "hold = re-calibrate gain", x: 44, y: 35, w: 12, h: 8 },
      { id: "size", label: "SIZE", sub: "grain length", x: 28, y: 43, w: 20, h: 18 },
      { id: "shape", label: "SHAPE", sub: "grain envelope", x: 50, y: 43, w: 20, h: 18 },
      { id: "fbk", label: "FEEDBACK", sub: "quality-flavored limiting", x: 19, y: 45, w: 10, h: 11 },
      { id: "mixrow", label: "WET / VERB", sub: "dry-wet · reverb", x: 71, y: 45, w: 12, h: 21 },
      { id: "attens", label: "ATTENUVERTERS", sub: "time · size · shape · pitch", x: 28, y: 55, w: 42, h: 11 },
      { id: "cvrow", label: "CV INPUTS", sub: "+ density cv", x: 16, y: 66, w: 70, h: 11 },
      { id: "iorow", label: "I / O", sub: "in · freeze · seed · out", x: 16, y: 77, w: 66, h: 13 },
    ],
    fine: [
      { id: "freezej", label: "FREEZE GATE", x: 39, y: 78, w: 10, h: 11 },
      { id: "seedj", label: "SEED IN", x: 51, y: 78, w: 9, h: 11 },
      { id: "inl", label: "IN L", x: 18, y: 78, w: 9, h: 11 },
      { id: "outsj", label: "OUT L / R", x: 61, y: 78, w: 20, h: 11 },
      { id: "densitycv", label: "DENSITY CV", x: 66, y: 67, w: 10, h: 10 },
    ],
  },
  rings: {
    src: "__ASSET_densitycv__",
    light: true,
    wide: false,
    fineWide: 1,
    caption: "Panel diagram: Mutable Instruments Rings manual (CC BY-SA).",
    zones: [
      { id: "poly", label: "POLYPHONY", sub: "1 · 2 · 4 voices", x: 10, y: 11, w: 15, h: 7 },
      { id: "model", label: "RESONATOR", sub: "modal · sympathetic · string", x: 75, y: 11, w: 15, h: 7 },
      { id: "freq", label: "FREQUENCY", sub: "semitones · 5 octaves", x: 14, y: 18, w: 26, h: 20 },
      { id: "struct", label: "STRUCTURE", sub: "meaning shifts per model", x: 56, y: 18, w: 26, h: 20 },
      { id: "bright", label: "BRIGHTNESS", sub: "wood/nylon ↔ glass/steel", x: 9, y: 41, w: 23, h: 16 },
      { id: "damp", label: "DAMPING", sub: "decay <100 ms – 10 s", x: 38, y: 41, w: 23, h: 16 },
      { id: "pos", label: "POSITION", sub: "where the strike lands", x: 65, y: 41, w: 24, h: 16 },
      { id: "attens", label: "ATTENUVERTERS", sub: "freq one = fine-tune", x: 9, y: 57, w: 82, h: 10 },
      { id: "cvins", label: "CV INPUTS", sub: "bright · freq · damp · struct · pos", x: 9, y: 68, w: 82, h: 11 },
      { id: "iorow", label: "I / O", sub: "strum · v/oct · in · odd · even", x: 9, y: 80, w: 84, h: 13 },
    ],
    fine: [
      { id: "strum", label: "STRUM IN", x: 11, y: 81, w: 12, h: 11 },
      { id: "voctR", label: "V/OCT IN", x: 26, y: 81, w: 12, h: 11 },
      { id: "inR", label: "IN (AUDIO)", x: 41, y: 81, w: 12, h: 11 },
      { id: "oddo", label: "ODD OUT", x: 57, y: 81, w: 12, h: 11 },
      { id: "eveno", label: "EVEN OUT", x: 72, y: 81, w: 13, h: 11 },
    ],
  },
  elements: {
    src: "__ASSET_eveno__",
    light: true,
    wide: false,
    fineWide: 1,
    caption: "Panel diagram: Mutable Instruments Elements manual (CC BY-SA) — shown in two rows: exciter (top) · resonator (bottom).",
    zones: [
      { id: "contour", label: "CONTOUR", sub: "envelope of the gesture", x: 4, y: 6, w: 23, h: 8 },
      { id: "bow", label: "BOW", sub: "friction level", x: 30, y: 6, w: 18, h: 8 },
      { id: "blowk", label: "BLOW", sub: "breath level", x: 55, y: 6, w: 18, h: 8 },
      { id: "strikek", label: "STRIKE", sub: "impact level", x: 78, y: 6, w: 18, h: 8 },
      { id: "play", label: "PLAY", sub: "manual gate", x: 8, y: 14, w: 14, h: 6.5 },
      { id: "flow", label: "FLOW", sub: "colors of noise (air)", x: 33, y: 14.5, w: 20, h: 9 },
      { id: "mallet", label: "MALLET", sub: "hammers → particles", x: 62, y: 14.5, w: 20, h: 9 },
      { id: "pitchio", label: "V/OCT · FM · GATE · STRENGTH", sub: "play it from the rack", x: 3, y: 20.5, w: 25, h: 13 },
      { id: "timbres", label: "TIMBRE ×3", sub: "bow · blow · strike character", x: 28, y: 26, w: 68, h: 8.5 },
      { id: "extins", label: "EXT IN ×2", sub: "your audio as the exciter", x: 3, y: 34, w: 24, h: 6 },
      { id: "outsE", label: "OUT L / R", sub: "components or stereo", x: 3, y: 40, w: 26, h: 6 },
      { id: "excv", label: "EXCITER CVs", sub: "atten row above", x: 30, y: 34, w: 66, h: 12 },
      { id: "coarse", label: "COARSE · FINE · FM", sub: "resonator tuning", x: 12, y: 54.5, w: 76, h: 8.5 },
      { id: "geo", label: "GEOMETRY", sub: "plates → strings → bars → bells", x: 19, y: 63, w: 25, h: 11 },
      { id: "brightE", label: "BRIGHTNESS", sub: "wood ↔ steel", x: 53, y: 63, w: 25, h: 11 },
      { id: "dampE", label: "DAMPING", sub: "ring time", x: 15, y: 74.5, w: 21, h: 9.5 },
      { id: "posE", label: "POSITION", sub: "strike point", x: 41, y: 74.5, w: 21, h: 9.5 },
      { id: "space", label: "SPACE", sub: "split → stereo → reverb → freeze", x: 65, y: 74.5, w: 22, h: 9.5 },
      { id: "rescv", label: "RESONATOR CVs", sub: "atten row above", x: 15, y: 85, w: 72, h: 11 },
    ],
    fine: [
      { id: "voctE", label: "V/OCT IN", x: 3, y: 21, w: 12, h: 6 },
      { id: "gateE", label: "GATE IN", x: 3, y: 28, w: 12, h: 6 },
      { id: "blowin", label: "BLOW EXT IN", x: 3, y: 34.5, w: 11, h: 5.5 },
      { id: "strikein", label: "STRIKE EXT IN", x: 15, y: 34.5, w: 11, h: 5.5 },
    ],
  },
  mimeophon: {
    src: "__ASSET_mimeophon__",
    light: false,
    wide: false,
    fineWide: 1.4,
    caption: "Panel image: Make Noise (makenoisemusic.com).",
    zones: [
      { id: "io", label: "IN · MIX · OUT", sub: "L[M]/R in · mix · L/R out", x: 1, y: 1, w: 98, h: 16 },
      { id: "repeats", label: "REPEATS", sub: "1 → ∞ · CV", x: 1, y: 17.5, w: 38, h: 19 },
      { id: "zonectl", label: "ZONE", sub: "8 nested time ranges · att · CV", x: 1, y: 37, w: 38, h: 33 },
      { id: "rate", label: "RATE", sub: "speed within zone · att · CV", x: 40, y: 22.5, w: 23, h: 50 },
      { id: "halo", label: "HALO", sub: "stereo smear · mix CV above", x: 65, y: 17.5, w: 34, h: 29 },
      { id: "color", label: "COLOR · SKEW", sub: "timbre · skew · zone window", x: 63, y: 47, w: 36, h: 51 },
      { id: "gates", label: "TEMPO · µ · FLIP · HOLD", sub: "clock · doppler · gates · rate out", x: 1, y: 71, w: 60, h: 27 },
    ],
    fine: [
      { id: "inl", label: "L[M] IN", x: 2, y: 8, w: 13, h: 8 },
      { id: "inr", label: "R IN", x: 18, y: 8, w: 13, h: 8 },
      { id: "mixk", label: "MIX", x: 43, y: 9, w: 21, h: 11 },
      { id: "mixcv", label: "MIX CV", x: 69, y: 18, w: 12, h: 8 },
      { id: "outl", label: "L OUT", x: 70, y: 8, w: 13, h: 8 },
      { id: "outr", label: "R OUT", x: 86, y: 8, w: 13, h: 8 },
      { id: "repk", label: "REPEATS", x: 20, y: 19, w: 18, h: 13 },
      { id: "repcv", label: "REPEATS CV", x: 2, y: 21, w: 13, h: 8 },
      { id: "zonek", label: "ZONE", x: 20, y: 40, w: 17, h: 10 },
      { id: "zoneatt", label: "ZONE ATT", x: 21, y: 56, w: 13, h: 10 },
      { id: "zonecv", label: "ZONE CV", x: 1, y: 58, w: 14, h: 9 },
      { id: "ratek", label: "RATE", x: 47, y: 31, w: 16, h: 11 },
      { id: "rateatt", label: "RATE ATT", x: 48, y: 49, w: 14, h: 10 },
      { id: "ratecv", label: "RATE CV", x: 48, y: 61, w: 14, h: 9 },
      { id: "mu", label: "µRATE", x: 49, y: 74, w: 11, h: 8 },
      { id: "halocv", label: "HALO CV", x: 84, y: 21, w: 15, h: 9 },
      { id: "halok", label: "HALO", x: 76, y: 32, w: 20, h: 14 },
      { id: "colork", label: "COLOR", x: 75, y: 50, w: 22, h: 14 },
      { id: "coloratt", label: "COLOR ATT", x: 78, y: 69, w: 16, h: 11 },
      { id: "colorcv", label: "COLOR CV", x: 84, y: 82, w: 14, h: 9 },
      { id: "tempo", label: "TEMPO", x: 1, y: 73, w: 14, h: 9 },
      { id: "rateout", label: "RATE OUT", x: 1, y: 84, w: 14, h: 9 },
      { id: "flipj", label: "FLIP IN", x: 17, y: 74, w: 11, h: 7 },
      { id: "flipb", label: "FLIP", x: 20, y: 84, w: 11, h: 9 },
      { id: "holdj", label: "HOLD IN", x: 33, y: 74, w: 11, h: 7 },
      { id: "holdb", label: "HOLD", x: 38, y: 84, w: 11, h: 9 },
      { id: "skewb", label: "SKEW", x: 60, y: 83, w: 16, h: 12 },
      { id: "zwin", label: "ZONE WINDOW", x: 65, y: 71, w: 10, h: 11 },
    ],
  },
  morphagene: {
    src: "__ASSET_morphagene__",
    light: false,
    wide: false,
    fineWide: 1.4,
    caption: "Panel image: Make Noise (makenoisemusic.com).",
    zones: [
      { id: "io", label: "IN · S.O.S. · OUT", sub: "L/R in · sos blend · L/R out", x: 0.5, y: 1, w: 99, h: 18 },
      { id: "genesize", label: "GENE-SIZE", sub: "att · CV · playback window", x: 0.5, y: 20, w: 31, h: 30 },
      { id: "morphz", label: "MORPH", sub: "CV · gene overlap", x: 0.5, y: 50, w: 31, h: 17 },
      { id: "varispeed", label: "VARI-SPEED", sub: "activity · speed/direction · att · CV", x: 32, y: 20, w: 36, h: 50 },
      { id: "slide", label: "SLIDE", sub: "att · CV · scrub", x: 68, y: 20, w: 31.5, h: 30 },
      { id: "organize", label: "ORGANIZE", sub: "CV · splice select", x: 68, y: 50, w: 31.5, h: 15 },
      { id: "clocks", label: "CLK · PLAY · REC", sub: "clock · CV out · play gate · rec gate", x: 0.5, y: 68, w: 26, h: 30 },
      { id: "buttons", label: "REEL · REC · SPLICE", sub: "reel window · buttons · EOSG", x: 26, y: 69, w: 42, h: 29 },
      { id: "shiftsd", label: "SHIFT · microSD", sub: "shift btn/gate · card slot", x: 68, y: 66, w: 31.5, h: 32 },
    ],
    fine: [
      { id: "inl", label: "L[MONO] IN", x: 2, y: 7, w: 10, h: 9 },
      { id: "inr", label: "R IN", x: 13, y: 7, w: 10, h: 9 },
      { id: "sosj", label: "SOS CV", x: 33, y: 9, w: 12, h: 8 },
      { id: "sosk", label: "SOS", x: 51, y: 9, w: 13, h: 9 },
      { id: "outl", label: "L[MONO] OUT", x: 74, y: 7, w: 10, h: 9 },
      { id: "outr", label: "R OUT", x: 86, y: 7, w: 10, h: 9 },
      { id: "gsatt", label: "G-S ATT", x: 16, y: 22, w: 11, h: 9 },
      { id: "gscv", label: "G-S CV", x: 1, y: 30, w: 11, h: 8 },
      { id: "gsk", label: "GENE-SIZE", x: 16, y: 39, w: 12, h: 10 },
      { id: "morphcv", label: "MORPH CV", x: 1, y: 55, w: 11, h: 8 },
      { id: "morphk", label: "MORPH", x: 16, y: 58, w: 12, h: 10 },
      { id: "vswin", label: "ACTIVITY", x: 36, y: 23, w: 28, h: 8 },
      { id: "vsk", label: "VARI-SPEED", x: 40, y: 29, w: 19, h: 12 },
      { id: "vsatt", label: "V-S ATT", x: 44, y: 49, w: 14, h: 9 },
      { id: "vscv", label: "V-S CV", x: 43, y: 62, w: 13, h: 8 },
      { id: "slatt", label: "SLIDE ATT", x: 71, y: 22, w: 11, h: 9 },
      { id: "slcv", label: "SLIDE CV", x: 86, y: 30, w: 11, h: 8 },
      { id: "slk", label: "SLIDE", x: 66, y: 39, w: 13, h: 10 },
      { id: "orgcv", label: "ORG CV", x: 84, y: 55, w: 12, h: 8 },
      { id: "orgk", label: "ORGANIZE", x: 66, y: 58, w: 13, h: 10 },
      { id: "clk", label: "CLK", x: 1, y: 68, w: 11, h: 10 },
      { id: "cvout", label: "CV OUT", x: 13, y: 73, w: 11, h: 10 },
      { id: "play", label: "PLAY", x: 2, y: 83, w: 11, h: 11 },
      { id: "recg", label: "REC GATE", x: 13, y: 83, w: 11, h: 10 },
      { id: "reel", label: "REEL", x: 27, y: 72, w: 12, h: 10 },
      { id: "recb", label: "REC", x: 27, y: 82, w: 13, h: 11 },
      { id: "eosg", label: "EOSG", x: 42, y: 71, w: 12, h: 11 },
      { id: "splwin", label: "SPLICE WIN", x: 56, y: 71, w: 13, h: 9 },
      { id: "splb", label: "SPLICE BTN", x: 42, y: 82, w: 13, h: 11 },
      { id: "splg", label: "SPLICE GATE", x: 56, y: 82, w: 12, h: 11 },
      { id: "shiftb", label: "SHIFT", x: 71, y: 76, w: 10, h: 11 },
      { id: "shiftg", label: "SHIFT GATE", x: 84, y: 68, w: 12, h: 10 },
      { id: "sd", label: "microSD", x: 79, y: 86, w: 18, h: 9 },
    ],
  },
  strega: {
    src: "__ASSET_strega__",
    light: false,
    wide: false,
    caption: "Panel image: Make Noise (makenoisemusic.com).",
    zones: [
      { id: "external", label: "EXTERNAL", sub: "substance in · strength · CV 1/2", x: 0.5, y: 4, w: 13.5, h: 94 },
      { id: "activation", label: "ACTIVATION", sub: "interference · constant · CV", x: 14, y: 4, w: 10, h: 94 },
      { id: "tonestonic", label: "TONIC · TONES", sub: "pitch · flavor · 1V/oct · outs", x: 24, y: 4, w: 15, h: 94 },
      { id: "timedecay", label: "TIME · DECAY · ABSORB", sub: "drip rate · iterations · loss", x: 39, y: 4, w: 28, h: 94 },
      { id: "resultz", label: "BLEND · RESULT", sub: "dry/wet · level · outs", x: 67, y: 4, w: 32.5, h: 24 },
      { id: "filterz", label: "FILTER", sub: "inside the feedback loop", x: 67, y: 28, w: 32.5, h: 34 },
      { id: "agitation", label: "AGITATION", sub: "speed · angle · begin/end · filter CV", x: 67, y: 62, w: 32.5, h: 36 },
    ],
    fine: [
      { id: "extin", label: "EXT IN", x: 2, y: 9, w: 5, h: 10 },
      { id: "strout", label: "STRENGTH OUT", x: 9.5, y: 9, w: 5, h: 10 },
      { id: "strengthk", label: "STRENGTH", x: 3, y: 20, w: 6, h: 10 },
      { id: "cv1", label: "CV 1", x: 1.5, y: 81, w: 5, h: 10 },
      { id: "cv2", label: "CV 2", x: 7.5, y: 81, w: 5, h: 10 },
      { id: "activcv", label: "ACTIVATION CV", x: 15.5, y: 78, w: 5.5, h: 11 },
      { id: "coreout", label: "TONES OUT", x: 26.5, y: 8, w: 5, h: 8 },
      { id: "subout", label: "SUB OUT", x: 32.5, y: 8, w: 5, h: 8 },
      { id: "tonick", label: "TONIC", x: 25.5, y: 30, w: 10, h: 16 },
      { id: "tonesk", label: "TONES", x: 25.5, y: 54, w: 6, h: 9 },
      { id: "tonescv", label: "TONES CV", x: 25, y: 78, w: 5.5, h: 11 },
      { id: "voct", label: "1V/OCT", x: 31, y: 78, w: 5.5, h: 11 },
      { id: "timek", label: "TIME", x: 42.5, y: 32, w: 9, h: 15 },
      { id: "timecv", label: "TIME CV", x: 42, y: 78, w: 5.5, h: 11 },
      { id: "timeu", label: "TIME UNITY", x: 47.5, y: 78, w: 5, h: 11 },
      { id: "decayk", label: "DECAY", x: 52.5, y: 47, w: 6, h: 10 },
      { id: "decaycv", label: "DECAY CV", x: 53, y: 78, w: 5.5, h: 11 },
      { id: "absorbk", label: "ABSORB", x: 60.5, y: 65, w: 6, h: 10 },
      { id: "absorbcv", label: "ABSORB CV", x: 61, y: 78, w: 5.5, h: 11 },
      { id: "filterk", label: "FILTER", x: 72.5, y: 31, w: 10, h: 15 },
      { id: "filtercv", label: "FILTER CV", x: 92.5, y: 78, w: 5.5, h: 11 },
      { id: "blendj", label: "BLEND CV", x: 67.5, y: 9, w: 5.5, h: 10 },
      { id: "blendk", label: "BLEND", x: 76, y: 11, w: 5, h: 9 },
      { id: "levelk", label: "LEVEL", x: 83.5, y: 20, w: 5.5, h: 9 },
      { id: "resmod", label: "RESULT 10Vpp", x: 84, y: 9, w: 5, h: 10 },
      { id: "resline", label: "RESULT LINE", x: 92.5, y: 9, w: 5, h: 10 },
      { id: "agspeed", label: "SPEED", x: 72, y: 67, w: 6, h: 10 },
      { id: "agangle", label: "ANGLE", x: 81, y: 67, w: 6, h: 10 },
      { id: "agbegin", label: "BEGIN/END", x: 69.5, y: 79, w: 6.5, h: 12 },
      { id: "agcv", label: "SPEED CV", x: 77.5, y: 80, w: 5, h: 11 },
      { id: "agout", label: "AGITATION OUT", x: 82.5, y: 80, w: 5, h: 11 },
    ],
  },
  rene: {
    src: "__ASSET_rene__",
    light: false,
    wide: false,
    caption: "Panel image: Make Noise (makenoisemusic.com).",
    zones: [
      { id: "iorow", label: "INS · OUTS", sub: "X/Y clk·mod·CV · Z · X/Y/C outs", x: 0.5, y: 1, w: 99, h: 15 },
      { id: "atts", label: "CV POTS", sub: "X/Y combo pot attenuators", x: 0.5, y: 16, w: 42, h: 13 },
      { id: "navrow", label: "NAV · CHANNELS", sub: "◄ ► pages · X/Y/C · state pages", x: 42.5, y: 16, w: 57, h: 13 },
      { id: "knobs", label: "CV GRID", sub: "16 knobs — values per location", x: 0.5, y: 29, w: 47, h: 69 },
      { id: "pads", label: "PAGE GRID", sub: "16 pads — access·gate·glide·snake·fun·quant", x: 47.5, y: 29, w: 52, h: 69 },
    ],
    fine: [
      { id: "xclk", label: "X-CLK", x: 1.5, y: 7, w: 5, h: 9 },
      { id: "xmod", label: "X-MOD", x: 7.5, y: 7, w: 5, h: 9 },
      { id: "xcv", label: "X-CV", x: 13.5, y: 6.5, w: 5.5, h: 9.5 },
      { id: "xatt", label: "X-CV POT", x: 13, y: 18, w: 6, h: 9 },
      { id: "yclk", label: "Y-CLK", x: 22, y: 7, w: 5, h: 9 },
      { id: "ymod", label: "Y-MOD", x: 28, y: 7, w: 5, h: 9 },
      { id: "ycv", label: "Y-CV", x: 35, y: 6.5, w: 5.5, h: 9.5 },
      { id: "yatt", label: "Y-CV POT", x: 34.5, y: 18, w: 6, h: 9 },
      { id: "zmod", label: "Z-MOD", x: 43.5, y: 6.5, w: 5.5, h: 9.5 },
      { id: "zcv", label: "Z-CV", x: 50, y: 6.5, w: 5.5, h: 9.5 },
      { id: "xcvo", label: "X-CV OUT", x: 58.5, y: 7, w: 5, h: 9 },
      { id: "xg", label: "X-GATE", x: 65, y: 7, w: 5, h: 9 },
      { id: "ycvo", label: "Y-CV OUT", x: 72.5, y: 7, w: 5, h: 9 },
      { id: "yg", label: "Y-GATE", x: 79.5, y: 7, w: 5, h: 9 },
      { id: "ccvo", label: "C-CV OUT", x: 86.5, y: 7, w: 5, h: 9 },
      { id: "cg", label: "C-GATE", x: 93.5, y: 7, w: 5, h: 9 },
      { id: "navlr", label: "◄ ► NAV", x: 43, y: 16.5, w: 19, h: 11 },
      { id: "xpad", label: "X / M-PASTE", x: 63.5, y: 16, w: 9, h: 11.5 },
      { id: "ypad", label: "Y / SELECT", x: 75.5, y: 16, w: 9, h: 11.5 },
      { id: "cpad", label: "C / GBL", x: 87.5, y: 16, w: 9, h: 11.5 },
      { id: "sleepp", label: "SLEEP PAD", x: 61.5, y: 30, w: 11.5, h: 15 },
      { id: "scanp", label: "SCAN PAD", x: 85.5, y: 30, w: 11.5, h: 15 },
      { id: "storep", label: "STORE PAD", x: 85.5, y: 79, w: 11.5, h: 15 },
    ],
  },
  dpo: {
    src: "__ASSET_dpo__",
    light: true,
    wide: false,
    caption: "Panel image: Make Noise (makenoisemusic.com) — silver edition; the black panel shares the same layout.",
    zones: [
      { id: "outs", label: "OUTPUTS", sub: "A tri·saw·sine · beat LED · B sine·sq·FINAL", x: 0.5, y: 6, w: 61, h: 11 },
      { id: "vcoa", label: "VCO A", sub: "coarse · fine", x: 0.5, y: 17, w: 25, h: 34 },
      { id: "follow", label: "FOLLOW", sub: "CV · amount — A tracks B", x: 25.5, y: 15, w: 13, h: 36 },
      { id: "vcob", label: "VCO B", sub: "coarse · fine", x: 38.5, y: 17, w: 23, h: 34 },
      { id: "shape", label: "SHAPE", sub: "sine → spike → glitched tri", x: 63, y: 6, w: 37, h: 20 },
      { id: "angle", label: "ANGLE", sub: "tilt the fold · att · CV", x: 63, y: 26, w: 37, h: 19 },
      { id: "acv", label: "VCO A CV", sub: "expo/lin atts · core modes · jacks", x: 0.5, y: 51, w: 25, h: 47 },
      { id: "fmbus", label: "FM BUS", sub: "index · att · CV", x: 25.5, y: 51, w: 13, h: 47 },
      { id: "bcv", label: "VCO B CV", sub: "atts · X-LOCK · jacks", x: 38.5, y: 51, w: 24, h: 47 },
      { id: "modbus", label: "MOD BUS", sub: "index · ext src · CV", x: 62.5, y: 45, w: 19, h: 53 },
      { id: "foldz", label: "FOLD", sub: "fold · att · strike", x: 81.5, y: 45, w: 18.5, h: 53 },
    ],
    fine: [
      { id: "tria", label: "A TRI", x: 2, y: 8, w: 6, h: 8 },
      { id: "sawa", label: "A SAW", x: 10.5, y: 8, w: 6, h: 8 },
      { id: "sinea", label: "A SINE", x: 19, y: 8, w: 6, h: 8 },
      { id: "beatled", label: "BEAT LED", x: 28.5, y: 9.5, w: 5, h: 6 },
      { id: "sineb", label: "B SINE", x: 37.5, y: 8, w: 6, h: 8 },
      { id: "sqb", label: "B SQUARE", x: 46, y: 8, w: 6, h: 8 },
      { id: "final", label: "FINAL", x: 54.5, y: 8, w: 6, h: 8 },
      { id: "shapek", label: "SHAPE", x: 64.5, y: 11, w: 9, h: 12 },
      { id: "shapeatt", label: "SHAPE ATT", x: 79, y: 12, w: 8, h: 10 },
      { id: "shapecv", label: "SHAPE CV", x: 90, y: 8.5, w: 7, h: 9 },
      { id: "anglek", label: "ANGLE", x: 64.5, y: 30, w: 9, h: 12 },
      { id: "angleatt", label: "ANGLE ATT", x: 79, y: 31, w: 8, h: 10 },
      { id: "anglecv", label: "ANGLE CV", x: 90, y: 28, w: 7, h: 9 },
      { id: "freqa", label: "A FREQ", x: 5, y: 21, w: 15, h: 17 },
      { id: "finea", label: "A FINE", x: 15.5, y: 43.5, w: 7, h: 8 },
      { id: "freqb", label: "B FREQ", x: 41, y: 22, w: 15, h: 17 },
      { id: "fineb", label: "B FINE", x: 39.5, y: 43.5, w: 7, h: 8 },
      { id: "followj", label: "FOLLOW CV", x: 26.5, y: 19, w: 7, h: 9 },
      { id: "followk", label: "FOLLOW", x: 26, y: 34, w: 9, h: 11 },
      { id: "coreled", label: "LFO·SYNC·LOCK", x: 13.5, y: 52, w: 7, h: 7 },
      { id: "coreb", label: "CORE BUTTON", x: 14.5, y: 61, w: 8, h: 9 },
      { id: "expoa", label: "A EXPO", x: 0.5, y: 83, w: 6.5, h: 9 },
      { id: "vocta", label: "A 1V/OCT", x: 8.5, y: 83, w: 6.5, h: 9 },
      { id: "lina", label: "A LIN FM", x: 16.5, y: 83, w: 6.5, h: 9 },
      { id: "fmk", label: "FM INDEX", x: 26, y: 49.5, w: 9, h: 11 },
      { id: "fmatt", label: "FM ATT", x: 26.5, y: 65.5, w: 8, h: 11 },
      { id: "fmcv", label: "FM CV", x: 27.5, y: 83, w: 6.5, h: 9 },
      { id: "xlock", label: "X-LOCK", x: 41.5, y: 71, w: 7, h: 9 },
      { id: "linb", label: "B LIN FM", x: 37.5, y: 83, w: 6.5, h: 9 },
      { id: "voctb", label: "B 1V/OCT", x: 45.5, y: 83, w: 6.5, h: 9 },
      { id: "expob", label: "B EXPO", x: 53.5, y: 83, w: 6.5, h: 9 },
      { id: "modk", label: "MOD INDEX", x: 63.5, y: 49.5, w: 9, h: 11 },
      { id: "modatt", label: "MOD ATT", x: 64, y: 65.5, w: 8, h: 11 },
      { id: "extsrc", label: "EXT SRC", x: 63.5, y: 83, w: 6.5, h: 9 },
      { id: "modcv", label: "MOD CV", x: 72.5, y: 83, w: 6.5, h: 9 },
      { id: "foldk", label: "FOLD", x: 83.5, y: 49.5, w: 9, h: 11 },
      { id: "foldatt", label: "FOLD ATT", x: 83.5, y: 65.5, w: 8, h: 11 },
      { id: "strike", label: "STRIKE", x: 81.5, y: 83, w: 7, h: 9 },
      { id: "foldcv", label: "FOLD CV", x: 90.5, y: 83, w: 6.5, h: 9 },
    ],
  },
  stages: {
    src: "__ASSET_stages__",
    light: true,
    wide: false,
    caption: "Panel diagram: Mutable Instruments Stages manual (CC BY-SA).",
    zones: [
      { id: "pots", label: "SHAPE/TIME", sub: "curve · glide · hold time — per type", x: 5, y: 8, w: 90, h: 12 },
      { id: "typerow", label: "TYPE", sub: "LEDs · buttons · loop", x: 5, y: 20, w: 90, h: 12 },
      { id: "sliders", label: "TIME/LEVEL", sub: "six sliders — the values", x: 5, y: 32, w: 90, h: 24 },
      { id: "cvrow", label: "TIME/LEVEL CV", sub: "modulates what the slider does", x: 5, y: 58, w: 90, h: 11 },
      { id: "gaterow", label: "GATE", sub: "patched jacks define the groups", x: 5, y: 69, w: 90, h: 10 },
      { id: "outrow", label: "OUTPUTS", sub: "first of group = envelope · rest = activity", x: 5, y: 79, w: 90, h: 12 },
    ],
    fine: [
      { id: "pot1", label: "POT 1", x: 8.5, y: 8.5, w: 10, h: 9 },
      { id: "pot6", label: "POT 6", x: 80.5, y: 8.5, w: 10, h: 9 },
      { id: "b1", label: "TYPE BTN 1", x: 9, y: 23.5, w: 10, h: 7 },
      { id: "b6", label: "TYPE BTN 6", x: 81, y: 23.5, w: 10, h: 7 },
      { id: "sl1", label: "SLIDER 1", x: 11, y: 32, w: 9, h: 23 },
      { id: "sl6", label: "SLIDER 6", x: 81, y: 32, w: 9, h: 23 },
      { id: "cv1j", label: "TIME/LEVEL CV 1", x: 9, y: 59.5, w: 10, h: 8.5 },
      { id: "g1", label: "GATE 1", x: 9, y: 70, w: 10, h: 8 },
      { id: "g5", label: "GATE 5", x: 66, y: 70, w: 10, h: 8 },
      { id: "o1", label: "OUT 1", x: 7.5, y: 79.5, w: 11, h: 10 },
      { id: "o6", label: "OUT 6", x: 80.5, y: 79.5, w: 11, h: 10 },
    ],
  },
  qpas: {
    src: "__ASSET_qpas__",
    light: false,
    wide: false,
    caption: "Panel image: Make Noise (makenoisemusic.com).",
    zones: [
      { id: "ins", label: "INPUTS", sub: "L[MONO] · R (normalled to L)", x: 0.5, y: 4, w: 27, h: 17 },
      { id: "levelz", label: "LEVEL", sub: "pre-filter expo VCA · CV", x: 0.5, y: 22, w: 17, h: 28 },
      { id: "freqz", label: "FREQ", sub: "one cutoff for all four peaks", x: 17.5, y: 22, w: 41, h: 28 },
      { id: "outs", label: "OUTPUTS", sub: "LP · BP · HP · SP stereo pairs", x: 59, y: 4, w: 40.5, h: 48 },
      { id: "radl", label: "RADIATE-L", sub: "spread · att · CV · !!¡¡", x: 0.5, y: 52, w: 28.5, h: 46 },
      { id: "freqcv", label: "FREQ CV", sub: "att · FREQ1 · FREQ2 (full depth)", x: 29, y: 52, w: 20, h: 46 },
      { id: "qz", label: "Q", sub: "one resonance for all peaks", x: 49, y: 52, w: 17, h: 46 },
      { id: "radr", label: "RADIATE-R", sub: "spread · att · CV · !!¡¡", x: 66, y: 52, w: 33.5, h: 46 },
    ],
    fine: [
      { id: "inl", label: "L[MONO] IN", x: 2.5, y: 8.5, w: 9, h: 8 },
      { id: "inr", label: "R IN", x: 16, y: 8.5, w: 9, h: 8 },
      { id: "levelj", label: "LEVEL CV", x: 1.5, y: 26, w: 9, h: 8 },
      { id: "levelk", label: "LEVEL", x: 5, y: 37, w: 11, h: 10 },
      { id: "freqk", label: "FREQ", x: 27, y: 27, w: 22, h: 17 },
      { id: "lpl", label: "LP L", x: 72, y: 8.5, w: 9, h: 8 },
      { id: "bpl", label: "BP L", x: 72, y: 19.5, w: 9, h: 8 },
      { id: "hpl", label: "HP L", x: 72, y: 29, w: 9, h: 8 },
      { id: "spl", label: "SP L", x: 72, y: 38.5, w: 9, h: 8 },
      { id: "outr", label: "R-OUT COL", x: 84, y: 7, w: 12, h: 41 },
      { id: "radlk", label: "RADIATE-L", x: 3.5, y: 54, w: 12, h: 11 },
      { id: "radlatt", label: "RAD-L ATT", x: 3.5, y: 69, w: 11, h: 11 },
      { id: "radlcv", label: "RAD-L CV", x: 1.5, y: 83.5, w: 10, h: 9 },
      { id: "pingl", label: "!!¡¡ L", x: 14, y: 82.5, w: 13, h: 11 },
      { id: "freqatt", label: "FREQ ATT", x: 32, y: 59, w: 11, h: 11 },
      { id: "freq1", label: "FREQ 1", x: 33, y: 73, w: 11, h: 10 },
      { id: "freq2", label: "FREQ 2", x: 32, y: 85.5, w: 11, h: 9 },
      { id: "qk", label: "Q", x: 53, y: 54, w: 13, h: 11 },
      { id: "qatt", label: "Q ATT", x: 53, y: 69, w: 11, h: 11 },
      { id: "qcv", label: "Q CV", x: 52, y: 83.5, w: 11, h: 9 },
      { id: "radrk", label: "RADIATE-R", x: 79, y: 54, w: 12, h: 11 },
      { id: "radratt", label: "RAD-R ATT", x: 79, y: 69, w: 11, h: 11 },
      { id: "pingr", label: "!!¡¡ R", x: 68, y: 82.5, w: 13, h: 11 },
      { id: "radrcv", label: "RAD-R CV", x: 83.5, y: 83.5, w: 12, h: 10 },
    ],
  },
  erbeverb: {
    src: "__ASSET_erbeverb__",
    light: false,
    wide: false,
    caption: "Panel image: Make Noise (makenoisemusic.com).",
    zones: [
      { id: "io", label: "IN · MIX · OUT", sub: "level · mix CV · L/R out", x: 0.5, y: 4, w: 99, h: 22 },
      { id: "reversez", label: "REVERSE", sub: "LED · gate · button", x: 0.5, y: 26, w: 12.5, h: 34 },
      { id: "sizez", label: "SIZE", sub: "coffin → heavens · attenuverter", x: 13, y: 26, w: 25, h: 44 },
      { id: "modz", label: "INTERNAL MOD", sub: "speed · depth · att", x: 38, y: 26, w: 20, h: 54 },
      { id: "tiltz", label: "PRE-DELAY · TILT", sub: "time-to-walls · final EQ", x: 58, y: 26, w: 20, h: 54 },
      { id: "decayz", label: "ABSORB · DECAY", sub: "diffusion+damping · tail", x: 78, y: 26, w: 21.5, h: 54 },
      { id: "tempoz", label: "TEMPO", sub: "sync speed · pre-delay · reverse", x: 0.5, y: 60, w: 12.5, h: 20 },
      { id: "cvio", label: "CV OUT", sub: "envelope follower 0–10V", x: 0.5, y: 80, w: 13.5, h: 18 },
      { id: "cvrow", label: "CV INPUTS", sub: "size · spd · dpth · pre · tilt · absrb · dcy", x: 14, y: 80, w: 85.5, h: 18 },
    ],
    fine: [
      { id: "inj", label: "IN", x: 2.5, y: 7, w: 10, h: 8 },
      { id: "levelk", label: "LEVEL", x: 21, y: 10, w: 11, h: 10 },
      { id: "mixcv", label: "MIX CV", x: 39, y: 8, w: 11, h: 9 },
      { id: "mixk", label: "MIX", x: 60, y: 11, w: 12, h: 10 },
      { id: "outl", label: "L[MONO] OUT", x: 85.5, y: 6.5, w: 11, h: 8 },
      { id: "outr", label: "R OUT", x: 85.5, y: 16.5, w: 11, h: 8 },
      { id: "sizek", label: "SIZE", x: 16, y: 27, w: 19, h: 18 },
      { id: "sizeatt", label: "SIZE ATT", x: 20, y: 61, w: 11, h: 8 },
      { id: "revled", label: "REV LED", x: 2, y: 28.5, w: 5, h: 5 },
      { id: "revgate", label: "REVERSE GATE", x: 3, y: 38, w: 9, h: 8 },
      { id: "revbtn", label: "REVERSE BTN", x: 2, y: 49, w: 10, h: 9 },
      { id: "speedk", label: "SPEED", x: 42, y: 29.5, w: 12, h: 11 },
      { id: "depthk", label: "DEPTH", x: 43, y: 49.5, w: 12, h: 11 },
      { id: "depthatt", label: "DEPTH ATT", x: 44, y: 68, w: 10, h: 9 },
      { id: "predelayk", label: "PRE-DELAY", x: 62, y: 29.5, w: 12, h: 11 },
      { id: "tiltk", label: "TILT", x: 62, y: 49.5, w: 12, h: 11 },
      { id: "tiltatt", label: "TILT ATT", x: 63, y: 68, w: 10, h: 9 },
      { id: "absorbk", label: "ABSORB", x: 82, y: 29.5, w: 12, h: 11 },
      { id: "decayk", label: "DECAY", x: 82, y: 49.5, w: 12, h: 11 },
      { id: "decayatt", label: "DECAY ATT", x: 83, y: 68, w: 10, h: 9 },
      { id: "tempoj", label: "TEMPO", x: 2, y: 66.5, w: 9, h: 9 },
      { id: "speedled", label: "SPEED LED", x: 32.5, y: 71, w: 4.5, h: 4.5 },
      { id: "cvoutj", label: "CV OUT", x: 2, y: 84.5, w: 9, h: 9 },
      { id: "sizecv", label: "SIZE CV", x: 18, y: 84, w: 10, h: 9 },
      { id: "spdcv", label: "SPD CV", x: 30, y: 84, w: 10, h: 9 },
      { id: "dpthcv", label: "DPTH CV", x: 41.5, y: 84, w: 10, h: 9 },
      { id: "precv", label: "PRE CV", x: 53, y: 84, w: 10, h: 9 },
      { id: "tiltcv", label: "TILT CV", x: 64, y: 84, w: 10, h: 9 },
      { id: "absrbcv", label: "ABSRB CV", x: 75.5, y: 84, w: 10, h: 9 },
      { id: "dcycv", label: "DCY CV", x: 87, y: 84, w: 10, h: 9 },
    ],
  },
  tempi: {
    src: "__ASSET_tempi__",
    light: false,
    wide: false,
    caption: "Panel image: Make Noise (makenoisemusic.com).",
    zones: [
      { id: "outs", label: "CLOCK OUTS", sub: "channels 1–6", x: 0.5, y: 4, w: 99, h: 23 },
      { id: "selectz", label: "SELECT", sub: "state LED · gate · CV pot · knob", x: 0.5, y: 26.5, w: 70, h: 26 },
      { id: "modz", label: "MOD", sub: "gate in — shift · run/stop", x: 70.5, y: 26.5, w: 29, h: 26 },
      { id: "tempoz", label: "TEMPO", sub: "leading tempo in", x: 0.5, y: 50, w: 26.5, h: 18 },
      { id: "pgm", label: "PGM", sub: "A: ÷ · mute · bank — B: × · mod · program", x: 27, y: 52, w: 72.5, h: 16 },
      { id: "chbtns", label: "CHANNEL BUTTONS", sub: "tap · hold · program 1–6", x: 0.5, y: 68, w: 99, h: 30 },
    ],
    fine: [
      { id: "o1", label: "CH1 OUT", x: 4, y: 7.5, w: 21, h: 8 },
      { id: "o2", label: "CH2 OUT", x: 37, y: 7.5, w: 21, h: 8 },
      { id: "o3", label: "CH3 OUT", x: 70, y: 7.5, w: 21, h: 8 },
      { id: "o4", label: "CH4 OUT", x: 4, y: 18, w: 21, h: 8 },
      { id: "o5", label: "CH5 OUT", x: 37, y: 18, w: 21, h: 8 },
      { id: "o6", label: "CH6 OUT", x: 70, y: 18, w: 21, h: 8 },
      { id: "statewin", label: "STATE LED", x: 35, y: 28, w: 30, h: 11 },
      { id: "selgate", label: "SELECT GATE", x: 3, y: 31.5, w: 19, h: 9 },
      { id: "selcv", label: "SELECT CV", x: 3, y: 42, w: 19, h: 9 },
      { id: "statek", label: "STATE KNOB", x: 36, y: 40, w: 24, h: 10.5 },
      { id: "modj", label: "MOD GATE", x: 72, y: 32.5, w: 22, h: 9 },
      { id: "tempoj", label: "TEMPO IN", x: 3, y: 52.5, w: 19, h: 9 },
      { id: "pgma", label: "PGM_A", x: 27, y: 60, w: 14, h: 7.5 },
      { id: "pgmb", label: "PGM_B", x: 58, y: 60, w: 14, h: 7.5 },
      { id: "b1", label: "CH1 BTN", x: 5, y: 68.5, w: 23, h: 9 },
      { id: "b2", label: "CH2 BTN", x: 38, y: 68.5, w: 23, h: 9 },
      { id: "b3", label: "CH3 BTN", x: 70, y: 68.5, w: 23, h: 9 },
      { id: "b4", label: "CH4 BTN", x: 5, y: 80.5, w: 23, h: 9 },
      { id: "b5", label: "CH5 BTN", x: 38, y: 80.5, w: 23, h: 9 },
      { id: "b6", label: "CH6 BTN", x: 70, y: 80.5, w: 23, h: 9 },
    ],
  },
  tides: {
    src: "__ASSET_tides__",
    light: true,
    wide: false,
    caption: "Panel diagram: Mutable Instruments Tides manual (CC BY-SA).",
    zones: [
      { id: "topbtns", label: "RANGE · OUT MODE", sub: "⅛Hz/2Hz/130.8Hz · 4 output modes", x: 0.5, y: 8, w: 99, h: 9 },
      { id: "bigknobs", label: "FREQUENCY · SHAPE", sub: "+ ramp mode button center", x: 0.5, y: 17, w: 99, h: 20 },
      { id: "midknobs", label: "SLOPE · SMOOTH · SHIFT", sub: "ratio · LPF↔fold · chameleon", x: 0.5, y: 37, w: 99, h: 19 },
      { id: "attrow", label: "ATTENUVERTERS", sub: "FM · slope · shape · smooth · shift", x: 0.5, y: 56, w: 99, h: 10 },
      { id: "cvrow", label: "CV INPUTS", sub: "FM · V/OCT · parameter CVs", x: 0.5, y: 66, w: 99, h: 12 },
      { id: "botrow", label: "TRIG · CLOCK · OUTS", sub: "reset · sync · outputs 1–4", x: 0.5, y: 78, w: 99, h: 15 },
    ],
    fine: [
      { id: "rangeb", label: "RANGE BTN", x: 9, y: 9.5, w: 10, h: 6.5 },
      { id: "modeb", label: "OUT MODE BTN", x: 82, y: 9.5, w: 10, h: 6.5 },
      { id: "rampicons", label: "RAMP ICONS", x: 41, y: 19, w: 19, h: 6 },
      { id: "rampb", label: "RAMP BTN", x: 45, y: 25.5, w: 10, h: 6.5 },
      { id: "freqk", label: "FREQUENCY", x: 14, y: 17.5, w: 26, h: 18 },
      { id: "shapek", label: "SHAPE", x: 60, y: 17.5, w: 27, h: 18 },
      { id: "slopek", label: "SLOPE", x: 12, y: 41, w: 20, h: 13 },
      { id: "smoothk", label: "SMOOTHNESS", x: 38, y: 37.5, w: 24, h: 14 },
      { id: "shiftk", label: "SHIFT/LEVEL", x: 68, y: 41, w: 20, h: 13 },
      { id: "fmatt", label: "FM ATT", x: 9, y: 57, w: 12, h: 8 },
      { id: "slopeatt", label: "SLOPE ATT", x: 27, y: 57, w: 12, h: 8 },
      { id: "shapeatt", label: "SHAPE ATT", x: 45, y: 57, w: 12, h: 8 },
      { id: "smoothatt", label: "SMOOTH ATT", x: 63, y: 57, w: 12, h: 8 },
      { id: "shiftatt", label: "SHIFT ATT", x: 81, y: 57, w: 12, h: 8 },
      { id: "jfm", label: "FM IN", x: 9, y: 69, w: 10, h: 8.5 },
      { id: "jvoct", label: "V/OCT", x: 23.5, y: 69, w: 10, h: 8.5 },
      { id: "jslope", label: "SLOPE CV", x: 38, y: 69, w: 10, h: 8.5 },
      { id: "jshape", label: "SHAPE CV", x: 52.5, y: 69, w: 10, h: 8.5 },
      { id: "jsmooth", label: "SMOOTH CV", x: 67, y: 69, w: 10, h: 8.5 },
      { id: "jshift", label: "SHIFT CV", x: 81.5, y: 69, w: 10, h: 8.5 },
      { id: "trig", label: "TRIG", x: 8.5, y: 80.5, w: 10, h: 8.5 },
      { id: "clock", label: "CLOCK", x: 22, y: 80.5, w: 10, h: 8.5 },
      { id: "o1", label: "OUT 1", x: 37, y: 80.5, w: 12, h: 9 },
      { id: "o2", label: "OUT 2", x: 51, y: 80.5, w: 12, h: 9 },
      { id: "o3", label: "OUT 3", x: 65, y: 80.5, w: 12, h: 9 },
      { id: "o4", label: "OUT 4", x: 79, y: 80.5, w: 12, h: 9 },
    ],
  },
  echophon: {
    src: "__ASSET_echophon__",
    light: true,
    wide: false,
    caption: "Panel image: Make Noise (makenoisemusic.com) — silver edition; the black panel shares the same layout.",
    zones: [
      { id: "io", label: "IN · MIX · OUT · FB LOOP", sub: "level · mix CV · FB send/return", x: 0.5, y: 4, w: 99, h: 23 },
      { id: "pitchz", label: "PITCH", sub: "shifter · temphonic LEDs", x: 14, y: 27, w: 33, h: 20 },
      { id: "echoz", label: "ECHO TIME", sub: "7ms–1.7s · clock out", x: 55, y: 27, w: 44.5, h: 20 },
      { id: "depthz", label: "DEPTH", sub: "none → 4-octave · att · CV", x: 0.5, y: 47, w: 21.5, h: 51 },
      { id: "pitchcv", label: "PITCH CV", sub: "pitch1 att · pitch1/2 inputs", x: 22, y: 55, w: 25, h: 43 },
      { id: "fbz", label: "FEEDBACK", sub: "loop 1 ↔ loop 2 · att · CV", x: 47, y: 44, w: 20, h: 54 },
      { id: "freezez", label: "FREEZE", sub: "LED · gate · button", x: 67, y: 60, w: 12, h: 38 },
      { id: "echocv", label: "ECHO CV · TEMPO", sub: "time CV · clock sync in", x: 79, y: 44, w: 20.5, h: 54 },
    ],
    fine: [
      { id: "inj", label: "IN", x: 2, y: 7, w: 9, h: 8 },
      { id: "levelk", label: "LEVEL", x: 21, y: 10.5, w: 12, h: 9.5 },
      { id: "mixcv", label: "MIX CV", x: 38.5, y: 8, w: 13, h: 9 },
      { id: "mixk", label: "MIX", x: 59, y: 10.5, w: 13, h: 9.5 },
      { id: "mixout", label: "MIX OUT", x: 86.5, y: 6.5, w: 10, h: 8 },
      { id: "fbin", label: "FB IN", x: 2, y: 18, w: 9, h: 8 },
      { id: "fbout", label: "FB OUT", x: 86.5, y: 17, w: 10, h: 8 },
      { id: "tleds", label: "TEMPHONIC LEDS", x: 17, y: 25.5, w: 31, h: 5.5 },
      { id: "pitchk", label: "PITCH", x: 21, y: 28.5, w: 22, h: 16 },
      { id: "echok", label: "ECHO TIME", x: 59, y: 28.5, w: 22, h: 16 },
      { id: "clkled", label: "CLK LED", x: 77.5, y: 26, w: 6, h: 5 },
      { id: "clkout", label: "ECHO CLK OUT", x: 87, y: 30.5, w: 10, h: 9 },
      { id: "echotatt", label: "ECHO CV ATT", x: 77, y: 47.5, w: 13, h: 10.5 },
      { id: "depthk", label: "DEPTH", x: 5.5, y: 48.5, w: 14, h: 12 },
      { id: "depthatt", label: "DEPTH ATT", x: 7.5, y: 65, w: 13, h: 11 },
      { id: "depthcv", label: "DEPTH CV", x: 2.5, y: 83.5, w: 11, h: 9 },
      { id: "p1att", label: "PITCH1 ATT", x: 25.5, y: 58.5, w: 13, h: 11 },
      { id: "p1cv", label: "PITCH 1", x: 17.5, y: 83.5, w: 12, h: 9 },
      { id: "p2cv", label: "PITCH 2", x: 30.5, y: 84.5, w: 12, h: 9 },
      { id: "fbk", label: "FEEDBACK", x: 49.5, y: 48, w: 15, h: 12 },
      { id: "fbatt", label: "FB ATT", x: 51.5, y: 62.5, w: 13, h: 11 },
      { id: "fbcv", label: "FB CV", x: 50, y: 83.5, w: 12, h: 9 },
      { id: "frled", label: "FREEZE LED", x: 68.5, y: 63.5, w: 6, h: 5 },
      { id: "frgate", label: "FREEZE GATE", x: 67.5, y: 69.5, w: 11, h: 10 },
      { id: "frbtn", label: "FREEZE BTN", x: 66.5, y: 82.5, w: 11, h: 9.5 },
      { id: "echotcv", label: "ECHO CV", x: 82.5, y: 67.5, w: 12, h: 10 },
      { id: "tempoj", label: "TEMPO", x: 83.5, y: 83.5, w: 12, h: 10 },
    ],
  },
  wogglebug: {
    src: "__ASSET_wogglebug__",
    light: false,
    wide: false,
    caption: "Panel image: Make Noise (makenoisemusic.com).",
    zones: [
      { id: "audioz", label: "AUDIO OUTS", sub: "smooth VCO · ring-mod · woggle VCO", x: 0.5, y: 4, w: 99, h: 14 },
      { id: "egoz", label: "EGO · STEPPED", sub: "ego in · ego/id · stepped out", x: 0.5, y: 18, w: 99, h: 15 },
      { id: "cvz", label: "CV SECTION", sub: "influence · woggle · smooth/woggle outs", x: 0.5, y: 33, w: 99, h: 21 },
      { id: "clkio", label: "CLK INS", sub: "speed CV · ext clock · disturb", x: 0.5, y: 54, w: 26, h: 44 },
      { id: "speedz", label: "SPEED/CHAOS", sub: "attenuator · rate + lag knob", x: 27, y: 54, w: 39, h: 44 },
      { id: "outsz", label: "GATE OUTS", sub: "burst · internal clock", x: 66, y: 52, w: 33.5, h: 46 },
    ],
    fine: [
      { id: "smoothvco", label: "SMOOTH VCO", x: 4, y: 6, w: 21, h: 7.5 },
      { id: "ringmod", label: "RING-MOD", x: 36, y: 5.5, w: 27, h: 8 },
      { id: "wogglevco", label: "WOGGLE VCO", x: 73, y: 6, w: 21, h: 7.5 },
      { id: "egoin", label: "EGO IN", x: 3, y: 22.5, w: 24, h: 8 },
      { id: "egoid", label: "EGO/ID", x: 39, y: 22.5, w: 26, h: 10 },
      { id: "stepwin", label: "STEP WINDOW", x: 56.5, y: 21.5, w: 20, h: 8.5 },
      { id: "stepped", label: "STEPPED OUT", x: 76.5, y: 22.5, w: 21, h: 8 },
      { id: "influence", label: "INFLUENCE", x: 3, y: 33.5, w: 24, h: 8.5 },
      { id: "smoothout", label: "SMOOTH CV OUT", x: 76.5, y: 35, w: 21, h: 8.5 },
      { id: "wogglek", label: "WOGGLE KNOB", x: 39, y: 39.5, w: 26, h: 10.5 },
      { id: "wogglecv", label: "WOGGLE CV OUT", x: 76.5, y: 46, w: 21, h: 8.5 },
      { id: "speedcv", label: "SPEED CV", x: 2.5, y: 57.5, w: 17, h: 8.5 },
      { id: "extclk", label: "EXT CLOCK", x: 2.5, y: 67.5, w: 17, h: 9 },
      { id: "sysled", label: "SYS CLK LED", x: 19.5, y: 68.5, w: 8, h: 4.5 },
      { id: "speedatt", label: "SPEED ATT", x: 39, y: 56, w: 25, h: 10.5 },
      { id: "chaosk", label: "SPEED/CHAOS", x: 36, y: 76.5, w: 31, h: 13 },
      { id: "burstwin", label: "BURST WINDOW", x: 65.5, y: 53.5, w: 13, h: 7 },
      { id: "burst", label: "BURST OUT", x: 76.5, y: 58, w: 21, h: 8.5 },
      { id: "intclk", label: "INT CLK OUT", x: 76.5, y: 67.5, w: 21, h: 9 },
      { id: "disturb", label: "DISTURB", x: 2.5, y: 78.5, w: 22, h: 11 },
    ],
  },
  warps: {
    src: "__ASSET_warps__",
    light: true,
    wide: false,
    caption: "Panel diagram: Mutable Instruments Warps manual (CC BY-SA).",
    zones: [
      { id: "algoz", label: "ALGORITHM", sub: "8 cross-modulation modes", x: 5, y: 6, w: 90, h: 37 },
      { id: "oscz", label: "INT.OSC · LEVELS", sub: "internal carrier · level knobs", x: 0.5, y: 43, w: 55, h: 21 },
      { id: "timz", label: "TIMBRE", sub: "intensity of the algorithm", x: 55, y: 43, w: 44.5, h: 21 },
      { id: "cvrow", label: "CV INPUTS", sub: "level 1/2 · algo · timbre", x: 0.5, y: 64, w: 99, h: 17 },
      { id: "iorow", label: "AUDIO I/O", sub: "carrier · modulator · out · aux", x: 0.5, y: 81, w: 99, h: 17 },
    ],
    fine: [
      { id: "algok", label: "ALGORITHM", x: 17, y: 9.5, w: 62, h: 25 },
      { id: "oscled", label: "OSC LED", x: 13, y: 42.5, w: 9, h: 4 },
      { id: "oscb", label: "INT.OSC BTN", x: 11, y: 46, w: 14, h: 8 },
      { id: "timbrek", label: "TIMBRE", x: 57, y: 44, w: 28, h: 13 },
      { id: "lvl1k", label: "LEVEL 1", x: 9, y: 54.5, w: 24, h: 10 },
      { id: "lvl2k", label: "LEVEL 2", x: 33, y: 54.5, w: 23, h: 10 },
      { id: "jl1", label: "LEVEL 1 CV", x: 7.5, y: 70.5, w: 18, h: 9 },
      { id: "jl2", label: "LEVEL 2 CV", x: 29.5, y: 70.5, w: 18, h: 9 },
      { id: "jalgo", label: "ALGO CV", x: 51, y: 70.5, w: 17, h: 9 },
      { id: "jtimbre", label: "TIMBRE CV", x: 72.5, y: 70.5, w: 18, h: 9 },
      { id: "jin1", label: "CARRIER IN", x: 7.5, y: 84, w: 18, h: 9 },
      { id: "jin2", label: "MODULATOR IN", x: 29.5, y: 84, w: 18, h: 9 },
      { id: "jout", label: "OUT", x: 51, y: 84, w: 17, h: 9 },
      { id: "jaux", label: "AUX OUT", x: 72.5, y: 84, w: 18, h: 9 },
    ],
  },
  xpo: {
    src: "__ASSET_xpo__",
    light: false,
    wide: false,
    caption: "Panel image: Make Noise (makenoisemusic.com).",
    zones: [
      { id: "monoouts", label: "MONO OUTS", sub: "sine · tri · saw · spike · sub", x: 0.5, y: 5, w: 70, h: 13 },
      { id: "syncz", label: "SYNC", sub: "hard sync in", x: 70.5, y: 5, w: 29, h: 13 },
      { id: "fmz", label: "LINEAR FM", sub: "in (sub-normalled) · depth · CV", x: 0.5, y: 18, w: 28, h: 32 },
      { id: "pitchz", label: "PITCH", sub: "coarse · fine", x: 28.5, y: 18, w: 29, h: 40 },
      { id: "stereoz", label: "STEREO PAIRS", sub: "PWM · vari-timbre · wavefold", x: 57.5, y: 17, w: 42, h: 34 },
      { id: "modl", label: "MODULATE-L", sub: "knob · att · CV", x: 0.5, y: 50, w: 28, h: 48 },
      { id: "bottomctr", label: "PITCH CV", sub: "expo FM · V/Oct 1 & 2", x: 28.5, y: 58, w: 27, h: 40 },
      { id: "centerz", label: "CENTER", sub: "sine↔saw crossfade · CV", x: 55.5, y: 58, w: 18, h: 40 },
      { id: "modr", label: "MODULATE-R", sub: "knob · att · CV (normalled to L)", x: 73.5, y: 50, w: 26, h: 48 },
    ],
    fine: [
      { id: "sineo", label: "SINE", x: 3, y: 8.5, w: 10, h: 7.5 },
      { id: "trio", label: "TRIANGLE", x: 16.5, y: 8.5, w: 10, h: 7.5 },
      { id: "sawo", label: "SAW", x: 30, y: 8.5, w: 10, h: 7.5 },
      { id: "spikeo", label: "SPIKE", x: 43.5, y: 8.5, w: 10, h: 7.5 },
      { id: "subo", label: "SUB", x: 57, y: 8.5, w: 10, h: 7.5 },
      { id: "syncj", label: "SYNC", x: 77, y: 7.5, w: 13, h: 9 },
      { id: "fmcv", label: "FM DEPTH CV", x: 2, y: 24, w: 10, h: 9 },
      { id: "fmin", label: "FM IN", x: 15.5, y: 20, w: 11, h: 8.5 },
      { id: "fmk", label: "FM DEPTH", x: 3, y: 36.5, w: 14, h: 10.5 },
      { id: "pitchk", label: "PITCH", x: 31, y: 25.5, w: 26, h: 15.5 },
      { id: "finek", label: "FINE", x: 37.5, y: 47, w: 13, h: 8.5 },
      { id: "pwml", label: "PWM L", x: 71, y: 19, w: 10.5, h: 8.5 },
      { id: "pwmr", label: "PWM R", x: 84.5, y: 19, w: 10.5, h: 8.5 },
      { id: "vtl", label: "VARI-TIMBRE L", x: 71, y: 29, w: 10.5, h: 8.5 },
      { id: "vtr", label: "VARI-TIMBRE R", x: 84.5, y: 29, w: 10.5, h: 8.5 },
      { id: "wfl", label: "WAVEFOLD L", x: 71, y: 39.5, w: 10.5, h: 8.5 },
      { id: "wfr", label: "WAVEFOLD R", x: 84.5, y: 39.5, w: 10.5, h: 8.5 },
      { id: "modlk", label: "MODULATE-L", x: 2.5, y: 52.5, w: 14, h: 11 },
      { id: "modlatt", label: "MOD-L ATT", x: 2.5, y: 69, w: 13, h: 10.5 },
      { id: "modlcv", label: "MOD-L CV", x: 1.5, y: 83.5, w: 11, h: 9 },
      { id: "expoatt", label: "EXPO ATT", x: 29.5, y: 69, w: 14, h: 10.5 },
      { id: "expoj", label: "EXPO FM", x: 29, y: 83.5, w: 12, h: 9 },
      { id: "voct1", label: "V/OCT 1", x: 15.5, y: 83.5, w: 11, h: 9 },
      { id: "voct2", label: "V/OCT 2", x: 43.5, y: 83.5, w: 11, h: 9 },
      { id: "centerk", label: "CENTER", x: 57, y: 69, w: 13, h: 10.5 },
      { id: "centercv", label: "CENTER CV", x: 57, y: 83.5, w: 12, h: 9 },
      { id: "modrk", label: "MODULATE-R", x: 77.5, y: 52.5, w: 15, h: 11 },
      { id: "modratt", label: "MOD-R ATT", x: 79, y: 69, w: 13, h: 10.5 },
      { id: "modrcv", label: "MOD-R CV", x: 83.5, y: 83.5, w: 12, h: 9 },
    ],
  },
  enosc: {
    src: "__ASSET_enosc__",
    light: true,
    wide: false,
    caption: "Panel image: 4ms Company (4mscompany.com).",
    zones: [
      { id: "knobrow1", label: "SCALE · SPREAD · PITCH", sub: "learn · freeze corners", x: 0.5, y: 8, w: 99, h: 20 },
      { id: "knobrow2", label: "BALANCE · ROOT · CROSS FM", sub: "the harmonic core", x: 0.5, y: 28, w: 99, h: 22 },
      { id: "knobrow3", label: "TWIST · DETUNE · WARP", sub: "+ algorithm switches", x: 0.5, y: 50, w: 99, h: 17 },
      { id: "jackfield", label: "CV / GATE JACKS", sub: "1V/oct · learn · freeze · CVs", x: 0.5, y: 67, w: 81, h: 31 },
      { id: "outsz", label: "OUTPUTS", sub: "Out A (mono sum) · Out B", x: 81.5, y: 67, w: 18, h: 31 },
    ],
    fine: [
      { id: "learnb", label: "LEARN BTN", x: 4, y: 9.5, w: 10, h: 7.5 },
      { id: "freezeb", label: "FREEZE BTN", x: 83.5, y: 9.5, w: 10.5, h: 7.5 },
      { id: "scalek", label: "SCALE", x: 11.5, y: 14.5, w: 21, h: 12 },
      { id: "scalesw", label: "SCALE GROUP", x: 2.5, y: 24.5, w: 8, h: 9 },
      { id: "spreadk", label: "SPREAD", x: 37.5, y: 10.5, w: 19, h: 12 },
      { id: "pitchk", label: "PITCH", x: 65.5, y: 15.5, w: 21, h: 12 },
      { id: "xfmsw", label: "FM DIRECTION", x: 87.5, y: 25.5, w: 9, h: 8 },
      { id: "balancek", label: "BALANCE", x: 3, y: 32.5, w: 19, h: 13 },
      { id: "rootk", label: "ROOT", x: 35.5, y: 29.5, w: 25, h: 19 },
      { id: "crossfmk", label: "CROSS FM", x: 75.5, y: 32.5, w: 20.5, h: 13 },
      { id: "twistk", label: "TWIST", x: 13.5, y: 50.5, w: 22, h: 13 },
      { id: "twistsw", label: "TWIST ALGO", x: 2.5, y: 52.5, w: 9.5, h: 10 },
      { id: "detunek", label: "DETUNE", x: 41.5, y: 52.5, w: 13, h: 10 },
      { id: "warpk", label: "WARP", x: 59.5, y: 50.5, w: 22, h: 13 },
      { id: "warpsw", label: "WARP ALGO", x: 85.5, y: 51.5, w: 10.5, h: 10 },
      { id: "jpitch", label: "PITCH 1V/OCT", x: 2.5, y: 69.5, w: 12, h: 9 },
      { id: "jroot", label: "ROOT 1V/OCT", x: 2.5, y: 82.5, w: 12, h: 9 },
      { id: "jscale", label: "SCALE CV", x: 21.5, y: 71.5, w: 12, h: 9 },
      { id: "jspread", label: "SPREAD CV", x: 36.5, y: 69.5, w: 12, h: 9 },
      { id: "jxfm", label: "CROSS FM CV", x: 51.5, y: 69.5, w: 12, h: 9 },
      { id: "jlearn", label: "LEARN GATE", x: 65.5, y: 71.5, w: 12, h: 9 },
      { id: "jbalance", label: "BALANCE CV", x: 21.5, y: 84.5, w: 12, h: 9 },
      { id: "jtwist", label: "TWIST CV", x: 36.5, y: 82.5, w: 12, h: 9 },
      { id: "jwarp", label: "WARP CV", x: 51.5, y: 82.5, w: 12, h: 9 },
      { id: "jfreeze", label: "FREEZE TRIG", x: 65.5, y: 84.5, w: 12, h: 9 },
      { id: "outa", label: "OUT A", x: 84, y: 69, w: 12.5, h: 10 },
      { id: "outb", label: "OUT B", x: 84, y: 81.5, w: 12.5, h: 10 },
    ],
  },
  swn: {
    src: "__ASSET_swn__",
    light: false,
    wide: false,
    caption: "Panel image: 4ms Company (4mscompany.com).",
    zones: [
      { id: "chbtns", label: "CHANNELS A–F", sub: "buttons · FX · fine", x: 10, y: 5, w: 80, h: 10 },
      { id: "leftcol", label: "LEFT COLUMN", sub: "octave · clk · LFO→VCA · type · speed", x: 0.5, y: 5, w: 9.5, h: 55 },
      { id: "sliders", label: "LEVEL SLIDERS", sub: "six channels", x: 10, y: 15, w: 80, h: 25 },
      { id: "chjacks", label: "CHANNEL JACKS", sub: "1V/oct or VCA per the switch", x: 10, y: 40, w: 80, h: 10 },
      { id: "lforow", label: "LFO OUTS", sub: "six outs · LFO CV · shape/speed", x: 0.5, y: 50, w: 99, h: 12 },
      { id: "rightcol", label: "RIGHT COLUMN", sub: "transpose/spread · LFO shape", x: 90, y: 5, w: 9.5, h: 55 },
      { id: "navz", label: "SPHERE NAV", sub: "browse ring · depth · latitude · longitude", x: 15, y: 62, w: 62, h: 36 },
      { id: "outsz2", label: "AUDIO OUT", sub: "stereo pair", x: 77, y: 60, w: 22.5, h: 12 },
      { id: "presetz", label: "PRESETS · REC", sub: "waveform in · load/save", x: 0.5, y: 62, w: 14.5, h: 36 },
    ],
    fine: [
      { id: "btnA", label: "CH A BTN", x: 12.5, y: 6.5, w: 8, h: 7 },
      { id: "btnF", label: "CH F BTN", x: 79.5, y: 6.5, w: 8, h: 7 },
      { id: "finebtn", label: "FINE BTN", x: 46.5, y: 9, w: 8, h: 8 },
      { id: "octavek", label: "OCTAVE", x: 1.5, y: 9.5, w: 9, h: 9 },
      { id: "transposek", label: "TRANSPOSE", x: 87.5, y: 9.5, w: 9, h: 9 },
      { id: "clkin", label: "CLK IN", x: 1.5, y: 20.5, w: 9, h: 9 },
      { id: "lfovca", label: "LFO→VCA", x: 3, y: 30.5, w: 7, h: 7 },
      { id: "lfotype", label: "LFO TYPE", x: 3, y: 39.5, w: 7, h: 7 },
      { id: "vcaswitch", label: "VCA / 1V-OCT", x: 46.5, y: 36.5, w: 8, h: 9.5 },
      { id: "chjack1", label: "CH A JACK", x: 12.5, y: 42, w: 8, h: 8 },
      { id: "lfospeedk", label: "LFO SPEED", x: 2, y: 44.5, w: 9, h: 9 },
      { id: "lfoshapek", label: "LFO SHAPE", x: 88.5, y: 44.5, w: 9, h: 9 },
      { id: "lfocv", label: "LFO CV", x: 46, y: 52, w: 9, h: 9.5 },
      { id: "spreadcv", label: "SPREAD CV", x: 88.5, y: 32.5, w: 9, h: 9 },
      { id: "browsek", label: "BROWSE", x: 39, y: 66, w: 24, h: 18 },
      { id: "depthb", label: "DEPTH", x: 25.5, y: 80, w: 9, h: 9.5 },
      { id: "latb", label: "LATITUDE", x: 66.5, y: 80, w: 9, h: 9.5 },
      { id: "longb", label: "LONGITUDE", x: 82.5, y: 80, w: 9, h: 9.5 },
      { id: "outsj", label: "AUDIO OUT", x: 78, y: 61.5, w: 19, h: 9 },
      { id: "wavein", label: "WAVEFORM IN", x: 1.5, y: 62.5, w: 9, h: 9 },
      { id: "loadpreset", label: "LOAD PRESET", x: 2, y: 80, w: 9, h: 9.5 },
    ],
  },
  rooms: {
    src: "__ASSET_rooms__",
    light: false,
    wide: false,
    caption: "Panel image: Death By Audio (deathbyaudio.com).",
    zones: [
      { id: "ioz", label: "I/O ROW", sub: "OUT L·R / IN L·R (mono)", x: 26, y: 14.5, w: 47, h: 7 },
      { id: "freqz", label: "FREQ", sub: "mode-dependent", x: 26.5, y: 20.5, w: 10, h: 10 },
      { id: "depthz", label: "DEPTH", sub: "mode-dependent", x: 40.5, y: 20, w: 9, h: 9 },
      { id: "timez", label: "TIME", sub: "big knob · F↔T", x: 54, y: 25.5, w: 19, h: 19 },
      { id: "dryz", label: "DRY", sub: "dry level", x: 27.5, y: 35.5, w: 9, h: 9 },
      { id: "fxz", label: "FX", sub: "wet level", x: 41.5, y: 35.5, w: 9, h: 9 },
      { id: "modesel", label: "MODE SELECT", sub: "1–6 rotary", x: 29.5, y: 47, w: 12, h: 12 },
      { id: "altkz", label: "ALT F·D·T", sub: "second-layer trims", x: 46.5, y: 44.5, w: 27, h: 11 },
      { id: "modelist", label: "MODE LEGEND", sub: "ROOM…GONG", x: 44, y: 63.5, w: 16, h: 21 },
      { id: "bypassfs", label: "BYPASS", sub: "footswitch", x: 31, y: 71.5, w: 11, h: 11 },
      { id: "altfs", label: "ALT / EXP", sub: "footswitch", x: 58.5, y: 69.5, w: 14, h: 14 },
    ],
    fine: [
      { id: "freqk", label: "FREQ", x: 27.5, y: 21.5, w: 8, h: 8 },
      { id: "depthk", label: "DEPTH", x: 41, y: 20.5, w: 8, h: 8 },
      { id: "timek", label: "TIME", x: 55, y: 26.5, w: 17, h: 17 },
      { id: "dryk", label: "DRY", x: 28, y: 36, w: 8, h: 8 },
      { id: "fxk", label: "FX", x: 42, y: 36, w: 8, h: 8 },
      { id: "modek", label: "MODE", x: 30.5, y: 48, w: 10, h: 10 },
      { id: "altf", label: "ALT F", x: 50, y: 46.5, w: 6.5, h: 6.5 },
      { id: "altd", label: "ALT D", x: 57.5, y: 46.5, w: 6.5, h: 6.5 },
      { id: "altt", label: "ALT T", x: 64.5, y: 46.5, w: 6.5, h: 6.5 },
      { id: "bypassk", label: "BYPASS FS", x: 31.5, y: 72, w: 10, h: 10 },
      { id: "altfsk", label: "ALT FS", x: 59.5, y: 71, w: 12, h: 12 },
      { id: "inr", label: "IN R · mono", x: 61.5, y: 15, w: 11, h: 6 },
    ],
  },
  chromaconsole: {
    src: "__ASSET_chromaconsole__",
    light: true,
    wide: false,
    caption: "Panel image: Hologram Electronics (hologramelectronics.com).",
    zones: [
      { id: "tiltz", label: "TILT", sub: "dark↔bright · sensitivity", x: 27, y: 23, w: 10, h: 10 },
      { id: "ratez", label: "RATE", sub: "drift", x: 39.5, y: 23, w: 9, h: 10 },
      { id: "timez", label: "TIME", sub: "drift", x: 51.5, y: 23, w: 9, h: 10 },
      { id: "mixz", label: "MIX", sub: "output level", x: 63.5, y: 23, w: 9, h: 10 },
      { id: "amtrow", label: "AMOUNT ROW", sub: "per-module · effect vol", x: 27, y: 34, w: 45.5, h: 10 },
      { id: "btnrow", label: "MODULE BUTTONS", sub: "select · hold gestures", x: 27, y: 45, w: 45.5, h: 5 },
      { id: "modlists", label: "EFFECT LEGENDS", sub: "5 per module", x: 26, y: 50.5, w: 47.5, h: 10 },
      { id: "legendz", label: "DOT-CODE LEGEND", sub: "secondary · gesture · fx setup · copy/save", x: 60, y: 60.5, w: 14, h: 7 },
      { id: "tapfs", label: "TAP / CAPTURE", sub: "left footswitch", x: 26.5, y: 68.5, w: 16, h: 9 },
      { id: "meterz", label: "METER", sub: "level bars", x: 44, y: 69.5, w: 12, h: 6 },
      { id: "bypassfs", label: "BYPASS / PRESETS", sub: "right footswitch", x: 59.5, y: 68.5, w: 14, h: 9 },
    ],
    fine: [
      { id: "tiltk", label: "TILT", x: 28, y: 24, w: 8, h: 8 },
      { id: "ratek", label: "RATE", x: 40, y: 24, w: 8, h: 8 },
      { id: "timek", label: "TIME", x: 52, y: 24, w: 8, h: 8 },
      { id: "mixk", label: "MIX", x: 64, y: 24, w: 8, h: 8 },
      { id: "amtchar", label: "AMOUNT · CHAR", x: 28, y: 35, w: 8, h: 8 },
      { id: "amtmov", label: "AMOUNT · MOVE", x: 40, y: 35, w: 8, h: 8 },
      { id: "amtdiff", label: "AMOUNT · DIFF", x: 52, y: 35, w: 8, h: 8 },
      { id: "amttex", label: "AMOUNT · TEX", x: 64, y: 35, w: 8, h: 8 },
      { id: "btnchar", label: "CHARACTER BTN", x: 29.5, y: 44.8, w: 5, h: 5 },
      { id: "btnmov", label: "MOVEMENT BTN", x: 41.5, y: 44.8, w: 5, h: 5 },
      { id: "btndiff", label: "DIFFUSION BTN", x: 53.5, y: 44.8, w: 5, h: 5 },
      { id: "btntex", label: "TEXTURE BTN", x: 65.5, y: 44.8, w: 5, h: 5 },
      { id: "tapk", label: "TAP FS", x: 28, y: 69, w: 7, h: 7 },
      { id: "meterk", label: "METER", x: 44.5, y: 70, w: 11, h: 5 },
      { id: "bypassk", label: "BYPASS FS", x: 64.5, y: 69, w: 7, h: 7 },
    ],
  },
  moodmk2: {
    src: "__ASSET_moodmk2__",
    light: true,
    wide: false,
    caption: "Panel image: Chase Bliss (chasebliss.com).",
    zones: [
      { id: "timez", label: "TIME", sub: "wet · mode-dependent", x: 32, y: 14.5, w: 10, h: 10 },
      { id: "mixz", label: "MIX (RAMP)", sub: "both channels", x: 45, y: 14.5, w: 10, h: 10 },
      { id: "lengthz", label: "LENGTH", sub: "looper", x: 57.8, y: 14, w: 10, h: 10 },
      { id: "modwz", label: "MODIFY · WET", sub: "mode-dependent", x: 32, y: 30.5, w: 10, h: 10 },
      { id: "clockz", label: "CLOCK", sub: "2k–64k sample rate", x: 45, y: 30.5, w: 10, h: 10 },
      { id: "modlz", label: "MODIFY · LOOP", sub: "mode-dependent", x: 57.8, y: 30, w: 10, h: 10 },
      { id: "wettog", label: "WET MODE", sub: "reverb · delay · slip", x: 34, y: 43.5, w: 7.5, h: 7.5 },
      { id: "routetog", label: "ROUTING", sub: "in · loop+in · loop", x: 46.3, y: 43.5, w: 7.5, h: 7.5 },
      { id: "looptog", label: "LOOP MODE", sub: "stretch · tape · env", x: 58.5, y: 43, w: 7.5, h: 7.5 },
      { id: "ledz", label: "LEDS", sub: "three status lamps", x: 35, y: 66, w: 30, h: 6.5 },
      { id: "presetz", label: "PRESETS", sub: "L · live · R", x: 46.3, y: 72.5, w: 7.5, h: 7 },
      { id: "lfs", label: "WET FS", sub: "bypass · freeze", x: 33.5, y: 75.5, w: 9.5, h: 9.5 },
      { id: "rfs", label: "LOOP FS", sub: "engage · record", x: 57, y: 75.5, w: 9.5, h: 9.5 },
    ],
    fine: [
      { id: "timek", label: "TIME", x: 32.5, y: 15, w: 9, h: 9 },
      { id: "mixk", label: "MIX", x: 45.5, y: 15, w: 9, h: 9 },
      { id: "lengthk", label: "LENGTH", x: 58.2, y: 14.5, w: 9, h: 9 },
      { id: "modwk", label: "MODIFY · WET", x: 32.5, y: 31, w: 9, h: 9 },
      { id: "clockk", label: "CLOCK", x: 45.5, y: 31, w: 9, h: 9 },
      { id: "modlk", label: "MODIFY · LOOP", x: 58.2, y: 30.5, w: 9, h: 9 },
      { id: "wettogk", label: "WET MODE", x: 34.7, y: 44, w: 6, h: 6.5 },
      { id: "routetogk", label: "ROUTING", x: 47, y: 44, w: 6, h: 6.5 },
      { id: "looptogk", label: "LOOP MODE", x: 59.2, y: 43.5, w: 6, h: 6.5 },
      { id: "ledmid", label: "MIDDLE LED", x: 47, y: 66.5, w: 6, h: 5.5 },
      { id: "presetk", label: "PRESETS", x: 47, y: 73, w: 6, h: 6 },
      { id: "lfsk", label: "WET FS", x: 34, y: 76, w: 8.5, h: 8.5 },
      { id: "rfsk", label: "LOOP FS", x: 57.5, y: 76, w: 8.5, h: 8.5 },
    ],
  },
  badmood: {
    src: "__ASSET_badmood__",
    light: false,
    wide: false,
    caption: "Panel image: Chase Bliss (chasebliss.com).",
    zones: [
      { id: "timez", label: "TIME · CROSS", sub: "wet channel", x: 30.5, y: 14, w: 9.5, h: 9.5 },
      { id: "mixz", label: "MIX · BALANCE", sub: "(ramp)", x: 42.4, y: 13.8, w: 9.5, h: 9.5 },
      { id: "lengthz", label: "LENGTH · FADE", sub: "looper", x: 53.9, y: 13.5, w: 9.5, h: 9.5 },
      { id: "modwz", label: "MODIFY · EQ", sub: "wet side", x: 30.5, y: 27.7, w: 9.5, h: 9.5 },
      { id: "clockz", label: "CLOCK · GLUE", sub: "2k–64k", x: 42.4, y: 27.7, w: 9.5, h: 9.5 },
      { id: "modlz", label: "MODIFY · BLEND", sub: "looper side", x: 53.9, y: 27.4, w: 9.5, h: 9.5 },
      { id: "wettog", label: "WET MODE + SYNC", sub: "soup · relay · flip", x: 32.6, y: 41.7, w: 6.5, h: 6.5 },
      { id: "routetog", label: "ROUTING + SPREAD", sub: "in · loop+in · loop", x: 44.1, y: 41.7, w: 6.5, h: 6.5 },
      { id: "looptog", label: "LOOP MODE + INPUT MOD", sub: "burst · radio · mask", x: 55.6, y: 41.4, w: 6.5, h: 6.5 },
      { id: "ledz", label: "LEDS", sub: "three status lamps", x: 33.5, y: 63, w: 27, h: 6 },
      { id: "presetz", label: "PRESETS", sub: "L · live · R", x: 44.3, y: 68.8, w: 6.5, h: 6.5 },
      { id: "lfs", label: "WET FS", sub: "waves icon", x: 32, y: 70.5, w: 9, h: 9 },
      { id: "rfs", label: "LOOP FS", sub: "cycle icon", x: 54, y: 70.3, w: 9, h: 9 },
    ],
    fine: [
      { id: "timek", label: "TIME", x: 31, y: 14.5, w: 8.5, h: 8.5 },
      { id: "mixk", label: "MIX", x: 42.9, y: 14.3, w: 8.5, h: 8.5 },
      { id: "lengthk", label: "LENGTH", x: 54.4, y: 14, w: 8.5, h: 8.5 },
      { id: "modwk", label: "MODIFY · WET", x: 31, y: 28.2, w: 8.5, h: 8.5 },
      { id: "clockk", label: "CLOCK", x: 42.9, y: 28.2, w: 8.5, h: 8.5 },
      { id: "modlk", label: "MODIFY · LOOP", x: 54.4, y: 27.9, w: 8.5, h: 8.5 },
      { id: "wettogk", label: "WET TOGGLE", x: 33.1, y: 42.2, w: 5.5, h: 5.5 },
      { id: "routetogk", label: "ROUTING TOGGLE", x: 44.6, y: 42.2, w: 5.5, h: 5.5 },
      { id: "looptogk", label: "LOOP TOGGLE", x: 56.1, y: 41.9, w: 5.5, h: 5.5 },
      { id: "ledmid", label: "MIDDLE LED", x: 44.8, y: 63.5, w: 5, h: 5 },
      { id: "presetk", label: "PRESETS", x: 44.8, y: 69.2, w: 5.5, h: 5.5 },
      { id: "lfsk", label: "WET FS", x: 32.5, y: 71, w: 8, h: 8 },
      { id: "rfsk", label: "LOOP FS", x: 54.5, y: 70.8, w: 8, h: 8 },
    ],
  },
  lostfound: {
    src: "__ASSET_lostfound__",
    light: false,
    wide: false,
    caption: "Panel image: Chase Bliss (chasebliss.com).",
    zones: [
      { id: "timelz", label: "TIME · ALT (L)", sub: "left engine", x: 32, y: 14.5, w: 10, h: 10 },
      { id: "mixz", label: "MIX (RAMP)", sub: "spill", x: 45, y: 14, w: 10, h: 10 },
      { id: "timerz", label: "TIME · ALT (R)", sub: "right engine", x: 57.8, y: 14, w: 10, h: 10 },
      { id: "modlz", label: "MODIFY · EQ (L)", sub: "A↔B morph", x: 32, y: 30, w: 10, h: 10 },
      { id: "blendz", label: "BLEND", sub: "glue", x: 45, y: 29.7, w: 10, h: 10 },
      { id: "modrz", label: "MODIFY · EQ (R)", sub: "A↔B morph", x: 57.8, y: 29.7, w: 10, h: 10 },
      { id: "seltogl", label: "SELECTOR 1·2·3", sub: "left modes", x: 34, y: 43.5, w: 7.5, h: 7.5 },
      { id: "routetog", label: "SPREAD", sub: "L→R · L+R · L←R", x: 46.3, y: 43.2, w: 7.5, h: 7.5 },
      { id: "seltogr", label: "SELECTOR 4·5·6", sub: "right modes", x: 58.5, y: 43.2, w: 7.5, h: 7.5 },
      { id: "ledz", label: "LEDS", sub: "three status lamps", x: 35, y: 66, w: 30, h: 6.5 },
      { id: "presetz", label: "PRESETS", sub: "L · live · R", x: 46.3, y: 72.5, w: 7.5, h: 7 },
      { id: "lfs", label: "L FOOTSWITCH", sub: "left engine", x: 33.5, y: 75.5, w: 9.5, h: 9.5 },
      { id: "rfs", label: "R FOOTSWITCH", sub: "right engine", x: 57, y: 75.3, w: 9.5, h: 9.5 },
    ],
    fine: [
      { id: "timelk", label: "TIME L", x: 32.5, y: 15, w: 9, h: 9 },
      { id: "mixk", label: "MIX", x: 45.5, y: 14.5, w: 9, h: 9 },
      { id: "timerk", label: "TIME R", x: 58.2, y: 14.5, w: 9, h: 9 },
      { id: "modlk", label: "MODIFY L", x: 32.5, y: 30.5, w: 9, h: 9 },
      { id: "blendk", label: "BLEND", x: 45.5, y: 30.2, w: 9, h: 9 },
      { id: "modrk", label: "MODIFY R", x: 58.2, y: 30.2, w: 9, h: 9 },
      { id: "seltoglk", label: "SEL 1·2·3", x: 34.7, y: 44, w: 6, h: 6.5 },
      { id: "routetogk", label: "SPREAD", x: 47, y: 43.7, w: 6, h: 6.5 },
      { id: "seltogrk", label: "SEL 4·5·6", x: 59.2, y: 43.7, w: 6, h: 6.5 },
      { id: "ledmid", label: "MIDDLE LED", x: 47, y: 66.5, w: 6, h: 5.5 },
      { id: "presetk", label: "PRESETS", x: 47, y: 73, w: 6, h: 6 },
      { id: "lfsk", label: "L FS", x: 34, y: 76, w: 8.5, h: 8.5 },
      { id: "rfsk", label: "R FS", x: 57.5, y: 75.8, w: 8.5, h: 8.5 },
    ],
  },
  reversemodec: {
    src: "__ASSET_reversemodec__",
    light: true,
    wide: false,
    caption: "Panel image: Chase Bliss (chasebliss.com).",
    zones: [
      { id: "timez", label: "TIME", sub: "global delay · tap", x: 32, y: 14.5, w: 10, h: 10 },
      { id: "mixz", label: "MIX (RAMP)", sub: "wet/dry blend", x: 45, y: 14.5, w: 10, h: 10 },
      { id: "fbz", label: "FEEDBACK", sub: "number of echoes", x: 57.8, y: 14, w: 10, h: 10 },
      { id: "offsetz", label: "OFFSET", sub: "splits the voices", x: 32, y: 30.5, w: 10, h: 10 },
      { id: "balancez", label: "BALANCE", sub: "rev oct · rev · fwd · all", x: 45, y: 30.5, w: 10, h: 10 },
      { id: "filterz", label: "FILTER", sub: "LP ↔ HP", x: 57.8, y: 30, w: 10, h: 10 },
      { id: "modctl", label: "MOD CTRL", sub: "sync · off · free", x: 34, y: 43.5, w: 7.5, h: 7.5 },
      { id: "modtype", label: "MOD TYPE", sub: "vib · trem · freq", x: 46.3, y: 43.5, w: 7.5, h: 7.5 },
      { id: "seqtog", label: "SEQUENCE", sub: "run · off · env", x: 58.5, y: 43, w: 7.5, h: 7.5 },
      { id: "ledz", label: "LEDS", sub: "three status lamps", x: 35, y: 66, w: 30, h: 6.5 },
      { id: "presetz", label: "PRESETS", sub: "L · live · R", x: 46.3, y: 72.5, w: 7.5, h: 7 },
      { id: "lfs", label: "TAP / LOOP", sub: "left footswitch", x: 33.5, y: 75.5, w: 9.5, h: 9.5 },
      { id: "rfs", label: "BYPASS / SR", sub: "right footswitch", x: 57, y: 75.5, w: 9.5, h: 9.5 },
    ],
    fine: [
      { id: "timek", label: "TIME", x: 32.5, y: 15, w: 9, h: 9 },
      { id: "mixk", label: "MIX", x: 45.5, y: 15, w: 9, h: 9 },
      { id: "fbk", label: "FEEDBACK", x: 58.2, y: 14.5, w: 9, h: 9 },
      { id: "offsetk", label: "OFFSET", x: 32.5, y: 31, w: 9, h: 9 },
      { id: "balancek", label: "BALANCE", x: 45.5, y: 31, w: 9, h: 9 },
      { id: "filterk", label: "FILTER", x: 58.2, y: 30.5, w: 9, h: 9 },
      { id: "modctlk", label: "MOD CTRL", x: 34.7, y: 44, w: 6, h: 6.5 },
      { id: "modtypek", label: "MOD TYPE", x: 47, y: 44, w: 6, h: 6.5 },
      { id: "seqtogk", label: "SEQUENCE", x: 59.2, y: 43.5, w: 6, h: 6.5 },
      { id: "ledmid", label: "MIDDLE LED", x: 47, y: 66.5, w: 6, h: 5.5 },
      { id: "presetk", label: "PRESETS", x: 47, y: 73, w: 6, h: 6 },
      { id: "lfsk", label: "TAP FS", x: 34, y: 76, w: 8.5, h: 8.5 },
      { id: "rfsk", label: "BYPASS FS", x: 57.5, y: 76, w: 8.5, h: 8.5 },
    ],
  },
};

/* ============================================================
   DEVICE DATA — item.kind: "mc" | "locate" | "chain"
   ============================================================ */

const FIELD_MANUAL = [{"no": "01", "title": "MOOG MATRIARCH", "idline": "Four oscillators, one shared filter/VCA path (that's paraphony — it explains every quirk below). Any cable in an input replaces that input's internal wiring.", "dev": "matriarch", "blocks": [{"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <!-- audio chain -->\n  <g stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\">\n    <path d=\"M78 60 H118\"/><path d=\"M186 60 H226\"/><path d=\"M330 60 H370\"/><path d=\"M446 60 H486\"/><path d=\"M556 60 H592\"/>\n  </g>\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"14\" y=\"42\" width=\"64\" height=\"36\" rx=\"7\"/>\n    <rect x=\"118\" y=\"42\" width=\"68\" height=\"36\" rx=\"7\"/>\n    <rect x=\"226\" y=\"42\" width=\"104\" height=\"36\" rx=\"7\"/>\n    <rect x=\"370\" y=\"42\" width=\"76\" height=\"36\" rx=\"7\"/>\n    <rect x=\"486\" y=\"42\" width=\"70\" height=\"36\" rx=\"7\"/>\n    <rect x=\"592\" y=\"42\" width=\"54\" height=\"36\" rx=\"7\"/>\n  </g>\n  <g fill=\"#E9E4D6\" text-anchor=\"middle\">\n    <text x=\"46\" y=\"58\">OSC 1–4</text><text x=\"46\" y=\"71\" fill=\"#5A6270\" font-size=\"8.5\">±7 st detune</text>\n    <text x=\"152\" y=\"58\">MIXER</text><text x=\"152\" y=\"71\" fill=\"#5A6270\" font-size=\"8.5\">+ NOISE · drive it</text>\n    <text x=\"278\" y=\"58\">VCF 1 · VCF 2</text><text x=\"278\" y=\"71\" fill=\"#5A6270\" font-size=\"8.5\">series / stereo / parallel</text>\n    <text x=\"408\" y=\"58\">VCA 1 · VCA 2</text><text x=\"408\" y=\"71\" fill=\"#5A6270\" font-size=\"8.5\">amp env / split</text>\n    <text x=\"521\" y=\"58\">DELAY ×2</text><text x=\"521\" y=\"71\" fill=\"#5A6270\" font-size=\"8.5\">35–780 ms BBD</text>\n    <text x=\"619\" y=\"58\">OUT</text><text x=\"619\" y=\"71\" fill=\"#5A6270\" font-size=\"8.5\">stereo</text>\n  </g>\n  <!-- modulation -->\n  <g stroke=\"#8B93A1\" stroke-width=\"1.4\" stroke-dasharray=\"4 4\" fill=\"none\">\n    <path d=\"M110 110 C160 110 220 96 268 82\"/>\n    <path d=\"M300 110 C330 104 356 96 396 82\"/>\n  </g>\n  <g fill=\"#8B93A1\" text-anchor=\"middle\" font-size=\"9\">\n    <text x=\"78\" y=\"122\">LFO1 · LFO2 · S/H · FILTER ENV → cutoff</text>\n    <text x=\"382\" y=\"122\">AMPLITUDE ENV → VCAs</text>\n  </g>\n  <text x=\"330\" y=\"24\" fill=\"#5A6270\" text-anchor=\"middle\" font-size=\"9\">delay sits AFTER the VCAs → echo tails keep ringing after the note gates shut</text>\n</svg>", "cap": "Master signal flow. Solid teal = audio, dashed = normalled modulation. Unpatch a cable to restore any dashed path."}, {"t": "silk", "title": "Oscillators — sync &amp; detune"}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 160\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <text x=\"16\" y=\"20\" fill=\"#8B93A1\">OSC 1 (master)</text>\n  <path d=\"M16 48 L56 28 L56 68 L96 48 L96 28 L136 48\" transform=\"translate(0,4)\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"/>\n  <path d=\"M16 52 L56 32 L56 72 L96 52 L96 32 L136 52 L176 32 L176 72 L216 52 L216 32 L256 52 L296 32 L296 72 L336 52\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\" opacity=\"0\"/>\n  <path d=\"M136 52 L176 32 L176 72 L216 52 L216 32 L256 52\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"/>\n  <g stroke=\"#E8C154\" stroke-width=\"1.2\" stroke-dasharray=\"3 3\">\n    <line x1=\"56\" y1=\"84\" x2=\"56\" y2=\"140\"/><line x1=\"176\" y1=\"84\" x2=\"176\" y2=\"140\"/>\n  </g>\n  <text x=\"16\" y=\"104\" fill=\"#8B93A1\">OSC 2, SYNC ON — reset each master cycle</text>\n  <path d=\"M16 132 L40 120 L52 138 L56 120 L56 132 L80 120 L92 138 L96 120\" stroke=\"#FF8A3D\" stroke-width=\"2\" fill=\"none\" transform=\"translate(0,-2)\"/>\n  <path d=\"M96 130 L120 118 L132 136 L136 118 L136 130 L160 118 L172 136 L176 118\" stroke=\"#FF8A3D\" stroke-width=\"2\" fill=\"none\"/>\n  <path d=\"M176 130 L200 118 L212 136 L216 118 L216 130 L240 118 L252 136 L256 118\" stroke=\"#FF8A3D\" stroke-width=\"2\" fill=\"none\"/>\n  <g fill=\"#5A6270\" font-size=\"9\">\n    <text x=\"292\" y=\"30\">sweep OSC 2 FREQUENCY while sync'd:</text>\n    <text x=\"292\" y=\"44\" fill=\"#E9E4D6\">pitch stays locked to OSC 1 —</text>\n    <text x=\"292\" y=\"58\" fill=\"#E9E4D6\">the reset point moves, so the TIMBRE sweeps:</text>\n    <text x=\"292\" y=\"72\" fill=\"#45D6BE\">sharp · metallic · flange-like tearing</text>\n    <text x=\"292\" y=\"98\" fill=\"#E8C154\">⚠ synced osc tuned BELOW the master can't finish</text>\n    <text x=\"292\" y=\"112\" fill=\"#E8C154\">a cycle → little or no sound (documented)</text>\n    <text x=\"292\" y=\"138\" fill=\"#8B93A1\">manual's tip: modulate the SYNC'D osc's pitch</text>\n    <text x=\"292\" y=\"150\" fill=\"#8B93A1\">(LFO or env) = the screaming sync sweep</text>\n  </g>\n</svg>", "cap": "Hard sync: the slave's phase is forced to restart with every master cycle. The waveform tears; the pitch obeys."}, {"t": "tab", "rows": [["Press main SYNC ENABLE (red)", "Oscs 2, 3 &amp; 4 all hard-sync to osc 1. Each also has its own button to sync to the previous osc — chainable."], ["Sweep a sync'd osc's FREQUENCY", "Timbre morphs through metallic/flange territory; pitch stays locked. Knob range is ±7 semitones (12:00 = unison); widen it in Global Settings."], ["Detune oscs a few cents, no sync", "Slow beating — the classic fat Moog drone. More oscillators at small offsets = thicker."], ["Hold SHIFT (HOLD btn) + SYNC ENABLE", "Global Settings edit mode (black keys pick a setting, white keys set it, SYNC ENABLE exits)."]]}, {"t": "silk", "title": "Filters — the mode switch changes everything"}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <!-- SERIES -->\n  <g transform=\"translate(8,8)\">\n    <text x=\"0\" y=\"10\" fill=\"#FF8A3D\">HP/LP SERIES</text>\n    <rect x=\"0\" y=\"20\" width=\"46\" height=\"26\" rx=\"5\" fill=\"#1A1F27\" stroke=\"#2A313C\"/><text x=\"23\" y=\"37\" fill=\"#E9E4D6\" text-anchor=\"middle\">HP 1</text>\n    <rect x=\"70\" y=\"20\" width=\"46\" height=\"26\" rx=\"5\" fill=\"#1A1F27\" stroke=\"#2A313C\"/><text x=\"93\" y=\"37\" fill=\"#E9E4D6\" text-anchor=\"middle\">LP 2</text>\n    <path d=\"M46 33 H70\" stroke=\"#45D6BE\" stroke-width=\"2\"/>\n    <path d=\"M116 33 h34\" stroke=\"#45D6BE\" stroke-width=\"2\"/>\n    <!-- bandpass curve -->\n    <path d=\"M10 96 C40 96 42 62 78 62 C114 62 116 96 146 96\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"/>\n    <line x1=\"10\" y1=\"100\" x2=\"150\" y2=\"100\" stroke=\"#2A313C\"/>\n    <text x=\"78\" y=\"118\" fill=\"#8B93A1\" text-anchor=\"middle\">band-pass</text>\n    <text x=\"78\" y=\"132\" fill=\"#5A6270\" text-anchor=\"middle\" font-size=\"8.5\">SPACING = band width</text>\n    <text x=\"0\" y=\"160\" fill=\"#5A6270\" font-size=\"8.5\">→ hollow / vocal mids;</text>\n    <text x=\"0\" y=\"172\" fill=\"#5A6270\" font-size=\"8.5\">sweep CUTOFF for wah-like moves</text>\n  </g>\n  <!-- STEREO -->\n  <g transform=\"translate(232,8)\">\n    <text x=\"0\" y=\"10\" fill=\"#FF8A3D\">LP/LP STEREO</text>\n    <rect x=\"0\" y=\"20\" width=\"46\" height=\"26\" rx=\"5\" fill=\"#1A1F27\" stroke=\"#2A313C\"/><text x=\"23\" y=\"37\" fill=\"#E9E4D6\" text-anchor=\"middle\">LP 1</text>\n    <rect x=\"0\" y=\"56\" width=\"46\" height=\"26\" rx=\"5\" fill=\"#1A1F27\" stroke=\"#2A313C\"/><text x=\"23\" y=\"73\" fill=\"#E9E4D6\" text-anchor=\"middle\">LP 2</text>\n    <path d=\"M46 33 H92\" stroke=\"#45D6BE\" stroke-width=\"2\"/><text x=\"100\" y=\"37\" fill=\"#E9E4D6\">VCA1 → L</text>\n    <path d=\"M46 69 H92\" stroke=\"#45D6BE\" stroke-width=\"2\"/><text x=\"100\" y=\"73\" fill=\"#E9E4D6\">VCA2 → R</text>\n    <text x=\"0\" y=\"118\" fill=\"#8B93A1\">true stereo from here out</text>\n    <text x=\"0\" y=\"140\" fill=\"#5A6270\" font-size=\"8.5\">SPACING detunes the LEFT ear's</text>\n    <text x=\"0\" y=\"152\" fill=\"#5A6270\" font-size=\"8.5\">cutoff vs the right → instant width,</text>\n    <text x=\"0\" y=\"164\" fill=\"#5A6270\" font-size=\"8.5\">animated when modulated</text>\n  </g>\n  <!-- PARALLEL -->\n  <g transform=\"translate(452,8)\">\n    <text x=\"0\" y=\"10\" fill=\"#FF8A3D\">HP/LP PARALLEL</text>\n    <rect x=\"0\" y=\"20\" width=\"46\" height=\"26\" rx=\"5\" fill=\"#1A1F27\" stroke=\"#2A313C\"/><text x=\"23\" y=\"37\" fill=\"#E9E4D6\" text-anchor=\"middle\">HP 1</text>\n    <rect x=\"0\" y=\"56\" width=\"46\" height=\"26\" rx=\"5\" fill=\"#1A1F27\" stroke=\"#2A313C\"/><text x=\"23\" y=\"73\" fill=\"#E9E4D6\" text-anchor=\"middle\">LP 2</text>\n    <path d=\"M46 33 C70 33 70 51 88 51\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"/>\n    <path d=\"M46 69 C70 69 70 51 88 51\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"/>\n    <text x=\"94\" y=\"55\" fill=\"#E9E4D6\">Σ mono</text>\n    <!-- notch curve -->\n    <path d=\"M4 118 C34 118 36 118 52 118 C62 118 62 142 72 142 C82 142 82 118 92 118 C120 118 130 118 148 118\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"/>\n    <text x=\"76\" y=\"162\" fill=\"#8B93A1\" text-anchor=\"middle\">notch</text>\n    <text x=\"76\" y=\"176\" fill=\"#5A6270\" text-anchor=\"middle\" font-size=\"8.5\">SPACING = notch width</text>\n  </g>\n</svg>", "cap": "One switch, three instruments. SPACING moves VCF 1 only — so its meaning changes per mode."}, {"t": "tab", "rows": [["RESONANCE → max", "The ladder self-oscillates: a pure sine at the cutoff pitch."], ["+ KB TRACKING → max", "That sine tracks the keyboard at exactly 1 V/oct — a playable extra voice/whistle."], ["ENVELOPE AMT clockwise", "Filter env pushes cutoff up — plucks, sweeps, brass attacks."], ["ENVELOPE AMT counter-clockwise", "The envelope is flipped: attack pulls cutoff down — reverse-swell, \"sucking\" filter shapes. Free inverse modulation."], ["SERIES mode + sweep CUTOFF", "Vowel-ish band-pass sweeps; ride SPACING to open/close the vowel."], ["STEREO mode + LFO on cutoff", "Left and right filters animate against each other (SPACING off-center) — motion without a chorus pedal."]]}, {"t": "silk", "title": "Envelopes — two columns, two jobs, one trap"}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 170\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <!-- ADSR -->\n  <g transform=\"translate(10,8)\">\n    <path d=\"M0 130 L54 30 L96 74 L200 74 L260 130\" stroke=\"#45D6BE\" stroke-width=\"2.2\" fill=\"none\"/>\n    <line x1=\"0\" y1=\"132\" x2=\"300\" y2=\"132\" stroke=\"#2A313C\"/>\n    <g stroke=\"#E8C154\" stroke-width=\"1\" stroke-dasharray=\"3 3\">\n      <line x1=\"54\" y1=\"30\" x2=\"54\" y2=\"132\"/><line x1=\"96\" y1=\"74\" x2=\"96\" y2=\"132\"/><line x1=\"200\" y1=\"74\" x2=\"200\" y2=\"132\"/>\n    </g>\n    <g fill=\"#8B93A1\" text-anchor=\"middle\">\n      <text x=\"27\" y=\"150\">ATTACK</text><text x=\"75\" y=\"150\">DECAY</text><text x=\"148\" y=\"150\">SUSTAIN</text><text x=\"230\" y=\"150\">RELEASE</text>\n    </g>\n    <g fill=\"#5A6270\" font-size=\"8.5\" text-anchor=\"middle\">\n      <text x=\"27\" y=\"162\">swell vs snap</text><text x=\"75\" y=\"162\">pluck body</text><text x=\"148\" y=\"162\">held level</text><text x=\"230\" y=\"162\">tail length</text>\n    </g>\n    <text x=\"200\" y=\"66\" fill=\"#E8C154\" font-size=\"9\" text-anchor=\"middle\">gate off ↑</text>\n  </g>\n  <!-- routing normal vs split -->\n  <g transform=\"translate(356,8)\">\n    <text x=\"0\" y=\"10\" fill=\"#8B93A1\">NORMAL</text>\n    <text x=\"0\" y=\"30\" fill=\"#E9E4D6\">FILTER env → cutoff</text>\n    <text x=\"0\" y=\"46\" fill=\"#E9E4D6\">AMPLITUDE env → VCA 1+2</text>\n    <text x=\"0\" y=\"76\" fill=\"#FF8A3D\">VCA MODE = SPLIT</text>\n    <text x=\"0\" y=\"96\" fill=\"#E9E4D6\">FILTER env → <tspan fill=\"#45D6BE\">VCA 1 · LEFT</tspan></text>\n    <text x=\"0\" y=\"112\" fill=\"#E9E4D6\">AMPLITUDE env → <tspan fill=\"#45D6BE\">VCA 2 · RIGHT</tspan></text>\n    <text x=\"0\" y=\"138\" fill=\"#5A6270\" font-size=\"8.5\">→ the \"wrong\" ADSR column shapes your left ear;</text>\n    <text x=\"0\" y=\"150\" fill=\"#5A6270\" font-size=\"8.5\">two envelopes = stereo call-and-response</text>\n  </g>\n</svg>", "cap": "ADSR anatomy, and the SPLIT routing that catches everyone once."}, {"t": "tab", "rows": [["AMPLITUDE attack long", "Notes bow in instead of snapping — pads, swells. You're touching the RIGHT column; the left one is the filter's."], ["Patch ENV END OUT → any trigger in", "A gate fires the instant the amp envelope finishes — self-chaining events, auto-retriggers, free logic."], ["ENV OUT → attenuator (fully CCW) → destination", "An inverted envelope — downward sweeps anywhere, using the utilities as the inverter."]]}, {"t": "silk", "title": "Modulation — LFO 1, noise, and the dice roller"}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"9.5\">\n  <g stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\">\n    <path d=\"M12 46 C22 26 32 26 42 46 C52 66 62 66 72 46\"/>\n    <path d=\"M104 66 L134 26 L134 66 L164 26\"/>\n    <path d=\"M196 26 L226 66 L226 26 L256 66\"/>\n    <path d=\"M288 26 H318 V66 H348 V26\"/>\n    <path d=\"M380 62 h8 v-10 h8 v-10 h8 v-10 h8 v34 h8 v-10 h6\"/>\n    <path d=\"M470 50 C480 34 490 60 500 44 C510 30 520 58 530 40 C540 30 548 52 556 46\"/>\n  </g>\n  <g fill=\"#8B93A1\" text-anchor=\"middle\">\n    <text x=\"42\" y=\"88\">SINE</text><text x=\"134\" y=\"88\">SAW</text><text x=\"226\" y=\"88\">RAMP</text><text x=\"318\" y=\"88\">SQUARE</text><text x=\"410\" y=\"88\">STAIRCASE</text><text x=\"513\" y=\"88\">SMOOTH RND</text>\n  </g>\n  <text x=\"410\" y=\"104\" fill=\"#E8C154\" text-anchor=\"middle\" font-size=\"8.5\">steps clocked by the ARP/SEQ rate</text>\n  <text x=\"513\" y=\"104\" fill=\"#5A6270\" text-anchor=\"middle\" font-size=\"8.5\">drifting, never repeats</text>\n  <text x=\"606\" y=\"46\" fill=\"#5A6270\" font-size=\"8.5\" text-anchor=\"middle\">rate:</text>\n  <text x=\"606\" y=\"60\" fill=\"#E9E4D6\" font-size=\"8.5\" text-anchor=\"middle\">0.07 Hz</text>\n  <text x=\"606\" y=\"72\" fill=\"#E9E4D6\" font-size=\"8.5\" text-anchor=\"middle\">–1.3 kHz</text>\n</svg>", "cap": "The six LFO 1 waveforms. Staircase secretly marries the LFO to the sequencer's clock; the rate runs well into audio."}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 110\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"14\" y=\"30\" width=\"120\" height=\"34\" rx=\"7\"/>\n    <rect x=\"230\" y=\"30\" width=\"140\" height=\"34\" rx=\"7\"/>\n    <rect x=\"470\" y=\"30\" width=\"130\" height=\"34\" rx=\"7\"/>\n  </g>\n  <g fill=\"#E9E4D6\" text-anchor=\"middle\">\n    <text x=\"74\" y=\"47\">ARP/SEQ</text><text x=\"74\" y=\"59\" fill=\"#5A6270\" font-size=\"8.5\">GATE OUT · rate floored</text>\n    <text x=\"300\" y=\"47\">MODULATION</text><text x=\"300\" y=\"59\" fill=\"#5A6270\" font-size=\"8.5\">SYNC IN resets cycle → S/H fires</text>\n    <text x=\"535\" y=\"47\">FILTER</text><text x=\"535\" y=\"59\" fill=\"#5A6270\" font-size=\"8.5\">CUTOFF (via attenuator)</text>\n  </g>\n  <path d=\"M134 47 H230\" stroke=\"#FF8A3D\" stroke-width=\"2\"/>\n  <path d=\"M370 47 H470\" stroke=\"#45D6BE\" stroke-width=\"2\"/>\n  <text x=\"182\" y=\"40\" fill=\"#FF8A3D\" text-anchor=\"middle\" font-size=\"9\">gate</text>\n  <text x=\"420\" y=\"40\" fill=\"#45D6BE\" text-anchor=\"middle\" font-size=\"9\">S/H OUT</text>\n  <text x=\"330\" y=\"92\" fill=\"#E9E4D6\" text-anchor=\"middle\" font-size=\"10\">→ a FRESH random value lands on every key press — random filter stabs, zero smear</text>\n</svg>", "cap": "The dice-roll patch. S/H samples the noise generator at each cycle start — and SYNC IN lets your keys start the cycle."}, {"t": "tab", "rows": [["Turn AMT knobs, wheel still down", "Nothing. PITCH/CUTOFF/PW AMT set the ceiling; the MOD wheel applies it. Wheel down = no panel modulation, period."], ["RATE into audio range (→1.3 kHz)", "The LFO becomes a crude FM/timbre source — aim WAVE OUT (10 Vpp) somewhere and it growls."], ["Patch S/H OUT anywhere", "Random steps — but only once patched. It has no internal routing at all."], ["Need one more wobble", "UTIL 2 hides a second, simpler LFO. The reserve tank."]]}, {"t": "silk", "title": "Sequencer — record, play, transpose, warp"}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 96\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"10\" y=\"22\" width=\"130\" height=\"40\" rx=\"7\"/><rect x=\"170\" y=\"22\" width=\"150\" height=\"40\" rx=\"7\"/>\n    <rect x=\"350\" y=\"22\" width=\"130\" height=\"40\" rx=\"7\"/><rect x=\"510\" y=\"22\" width=\"140\" height=\"40\" rx=\"7\"/>\n  </g>\n  <g stroke=\"#FF8A3D\" stroke-width=\"2\"><path d=\"M140 42 H170\"/><path d=\"M320 42 H350\"/><path d=\"M480 42 H510\"/></g>\n  <g fill=\"#E9E4D6\" text-anchor=\"middle\">\n    <text x=\"75\" y=\"40\">MODE → REC</text><text x=\"75\" y=\"53\" fill=\"#E8C154\" font-size=\"8.5\">⚠ new entry overwrites slot</text>\n    <text x=\"245\" y=\"40\">play steps</text><text x=\"245\" y=\"53\" fill=\"#5A6270\" font-size=\"8.5\">chords = 1 step · REST · TIE · RATCHET</text>\n    <text x=\"415\" y=\"40\">MODE → SEQ · PLAY</text><text x=\"415\" y=\"53\" fill=\"#5A6270\" font-size=\"8.5\">12 slots × 256 steps saved</text>\n    <text x=\"580\" y=\"40\">strike any key</text><text x=\"580\" y=\"53\" fill=\"#45D6BE\" font-size=\"8.5\">whole pattern transposes</text>\n  </g>\n</svg>", "cap": "The four-move workflow. Flip to REC while the sequence RUNS and each key press replaces that step live — performance re-writing."}, {"t": "tab", "rows": [["Record a CHORD on a step", "Up to four notes per step — it's a paraphonic sequencer. Chord stabs from one press."], ["Same note + RESTs/TIEs/RATCHETs", "A groove with no melody — let the filter and delay be the melody."], ["DIRECTION → FW/BW", "Ping-pong playback — the endpoint notes repeat at each turnaround (documented, exploitable)."], ["DIRECTION → RND", "Steps fire in random order, rests/ties/ratchets included — instant generative variation of your own material."], ["Sync to MIDI clock, turn RATE", "RATE now picks subdivisions of the beat; SHIFT+RATE = triplets. One knob = a fill."]]}, {"t": "silk", "title": "Delay &amp; output"}, {"t": "tab", "rows": [["TIME near min + FEEDBACK high", "Repeats fuse into a ringing comb/resonator timbre — the delay as a tone-mangler, not an echo."], ["SPACING off-center", "Delay 1's time shifts vs Delay 2 → the stereo field smears. (No headroom if TIME is already maxed.)"], ["Sync'd, then turn TIME/SPACING", "Both snap to divisions/multiples of the BPM — dub throws that stay in the pocket."], ["Tap (or patch) beyond 780 ms", "Longer times at the price of noisy, lo-fi BBD trails — frequently exactly the texture you wanted."], ["Release a note mid-wash", "Tails keep ringing — the delay sits after the VCAs, so the amp envelope can't cut echoes short."]]}, {"t": "got", "title": "Matriarch — five traps", "items": ["A cable in an input kills that input's normal. Sound changed mysteriously? Audit cables.", "Mod wheel down = zero panel modulation, whatever the AMT knobs say.", "S/H OUT does nothing until patched — no internal routing exists.", "External audio into mixer osc inputs gets muted by paraphonic mix gates in DUO/QUAD. Route it through NOISE IN instead (replaces the noise generator; NOISE knob = its level).", "Entering REC with the sequencer stopped and playing a note overwrites the saved sequence in that slot."]}]}, {"no": "02", "title": "MAKE NOISE MATHS", "idline": "Two function generators (channels 1 &amp; 4) and two attenuverter/offset channels (2 &amp; 3) draining into one bus. Every trick below is a consequence of three behaviors: slew, trigger-deafness while busy, and the bus math.", "dev": "maths", "blocks": [{"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <path d=\"M20 140 C90 30 120 30 190 140\" stroke=\"#45D6BE\" stroke-width=\"2.2\" fill=\"none\"/>\n  <line x1=\"20\" y1=\"142\" x2=\"640\" y2=\"142\" stroke=\"#2A313C\"/>\n  <g stroke=\"#E8C154\" stroke-width=\"1.2\" stroke-dasharray=\"3 3\">\n    <line x1=\"105\" y1=\"34\" x2=\"105\" y2=\"142\"/><line x1=\"190\" y1=\"60\" x2=\"190\" y2=\"142\"/>\n  </g>\n  <circle cx=\"105\" cy=\"34\" r=\"3.5\" fill=\"#E8C154\"/><circle cx=\"190\" cy=\"140\" r=\"3.5\" fill=\"#E8C154\"/>\n  <text x=\"105\" y=\"24\" fill=\"#E8C154\" text-anchor=\"middle\">EOR fires (ch 1)</text>\n  <text x=\"212\" y=\"132\" fill=\"#E8C154\">EOC fires (ch 4)</text>\n  <text x=\"60\" y=\"120\" fill=\"#8B93A1\">RISE</text><text x=\"150\" y=\"120\" fill=\"#8B93A1\">FALL</text>\n  <!-- curve variants -->\n  <g stroke-width=\"1.6\" fill=\"none\">\n    <path d=\"M300 140 C310 60 330 44 380 40\" stroke=\"#45D6BE\"/>\n    <path d=\"M300 140 L380 40\" stroke=\"#8B93A1\" stroke-dasharray=\"4 4\"/>\n    <path d=\"M300 140 C350 136 370 120 380 40\" stroke=\"#FF8A3D\"/>\n  </g>\n  <g font-size=\"9\">\n    <text x=\"392\" y=\"46\" fill=\"#45D6BE\">LOG — blooms (bowed)</text>\n    <text x=\"392\" y=\"92\" fill=\"#8B93A1\">LIN — even glide</text>\n    <text x=\"392\" y=\"136\" fill=\"#FF8A3D\">EXP — snaps (plucked)</text>\n  </g>\n  <text x=\"470\" y=\"170\" fill=\"#5A6270\" font-size=\"9\">same times, different curve = a different instrument</text>\n  <text x=\"90\" y=\"168\" fill=\"#5A6270\" font-size=\"9\">full span: 25 minutes ↔ 1 kHz (audio-rate = a drone VCO)</text>\n</svg>", "cap": "One function, annotated. RISE and FALL set the times; LOG–EXP sets the feel; EOR/EOC turn its edges into events."}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <text x=\"14\" y=\"18\" fill=\"#FF8A3D\">GATE IN</text>\n  <path d=\"M60 40 h60 v-16 h120 v16 h180 v-16 h70 v16 h140\" stroke=\"#FF8A3D\" stroke-width=\"2\" fill=\"none\"/>\n  <text x=\"14\" y=\"82\" fill=\"#45D6BE\">→ SIGNAL in</text>\n  <path d=\"M110 108 L150 84 H240 L286 108 H420 L446 92 L468 108 H630\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"/>\n  <text x=\"300\" y=\"80\" fill=\"#5A6270\" font-size=\"9\">ASR: rises, SUSTAINS while gate is high, falls at release — follows gate length</text>\n  <text x=\"14\" y=\"146\" fill=\"#45D6BE\">→ TRIG in</text>\n  <path d=\"M110 172 L138 148 L178 172 M300 172 L328 148 L368 172\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"/>\n  <text x=\"400\" y=\"164\" fill=\"#5A6270\" font-size=\"9\">full rise-and-fall per pulse,</text>\n  <text x=\"400\" y=\"177\" fill=\"#5A6270\" font-size=\"9\">gate length ignored — percussive AD</text>\n</svg>", "cap": "The single most important Maths choice: SIGNAL follows the gate; TRIG fires the whole shot. Two jacks = two articulations."}, {"t": "tab", "rows": [["Press CYCLE (lit)", "The function loops — an LFO with fully shapeable rise/fall. Unlit = a one-shot waiting for a trigger."], ["Gate → CYCLE jack", "Cycling turns on only while the gate is high — a sequencer decides when Maths free-runs. Arrangement-level control."], ["Stepped CV → SIGNAL, some Rise/Fall", "Portamento between the steps — Marbles' dice become a singer."], ["+V into BOTH CV", "The whole function gets FASTER — BOTH is exponential and works in the contrary sense. The one CV that behaves \"backwards.\""], ["Nothing patched into ch 2 / ch 3, turn knob", "A fixed offset voltage: ±10 V (ch 2), ±5 V (ch 3). Instant transpose / bias / hand-macro; ch 3 = finer resolution."]]}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <g transform=\"translate(60,58)\">\n    <circle r=\"34\" fill=\"#1A1F27\" stroke=\"#2A313C\"/>\n    <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-30\" stroke=\"#E9E4D6\" stroke-width=\"2.4\"/>\n    <text x=\"0\" y=\"52\" fill=\"#FF5A54\" text-anchor=\"middle\">NOON = ZERO OUT</text>\n  </g>\n  <g transform=\"translate(220,58)\">\n    <circle r=\"34\" fill=\"#1A1F27\" stroke=\"#2A313C\"/>\n    <line x1=\"0\" y1=\"0\" x2=\"24\" y2=\"-19\" stroke=\"#45D6BE\" stroke-width=\"2.4\"/>\n    <text x=\"0\" y=\"52\" fill=\"#45D6BE\" text-anchor=\"middle\">CW = + COPY</text>\n  </g>\n  <g transform=\"translate(380,58)\">\n    <circle r=\"34\" fill=\"#1A1F27\" stroke=\"#2A313C\"/>\n    <line x1=\"0\" y1=\"0\" x2=\"-24\" y2=\"-19\" stroke=\"#FF8A3D\" stroke-width=\"2.4\"/>\n    <text x=\"0\" y=\"52\" fill=\"#FF8A3D\" text-anchor=\"middle\">CCW = INVERTED</text>\n  </g>\n  <text x=\"530\" y=\"50\" fill=\"#5A6270\" font-size=\"9\" text-anchor=\"middle\">\"why is there no signal?\"</text>\n  <text x=\"530\" y=\"64\" fill=\"#E9E4D6\" font-size=\"9\" text-anchor=\"middle\">check for knobs at 12:00</text>\n  <text x=\"530\" y=\"78\" fill=\"#5A6270\" font-size=\"9\" text-anchor=\"middle\">first, every time</text>\n</svg>", "cap": "The attenuverter dial, tattooed. Channels 1 &amp; 4's variable outs pass through one of these too."}, {"t": "silk", "title": "The bus — SUM vs OR, and the event corners"}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 170\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <text x=\"14\" y=\"16\" fill=\"#8B93A1\">two LFOs (one inverted)</text>\n  <path d=\"M14 60 C34 30 54 30 74 60 C94 90 114 90 134 60 C154 30 174 30 194 60\" stroke=\"#45D6BE\" stroke-width=\"1.6\" fill=\"none\"/>\n  <path d=\"M14 60 C34 84 54 84 74 60 C94 36 114 36 134 60 C154 84 174 84 194 60\" stroke=\"#FF8A3D\" stroke-width=\"1.6\" fill=\"none\"/>\n  <text x=\"250\" y=\"46\" fill=\"#E9E4D6\">SUM →</text>\n  <path d=\"M300 74 C320 58 340 90 360 70 C380 54 400 92 420 72\" stroke=\"#8B93A1\" stroke-width=\"2\" fill=\"none\"/>\n  <text x=\"440\" y=\"78\" fill=\"#5A6270\" font-size=\"9\">honest arithmetic — dips &amp; cancels</text>\n  <text x=\"250\" y=\"120\" fill=\"#E9E4D6\">OR →</text>\n  <path d=\"M300 132 C320 112 340 112 360 132 C368 140 372 140 380 132 C400 112 420 112 440 132\" stroke=\"#E8C154\" stroke-width=\"2\" fill=\"none\"/>\n  <text x=\"460\" y=\"136\" fill=\"#5A6270\" font-size=\"9\">analog MAXIMUM — rides the peaks,</text>\n  <text x=\"460\" y=\"150\" fill=\"#5A6270\" font-size=\"9\">negatives lose the vote</text>\n  <text x=\"14\" y=\"120\" fill=\"#5A6270\" font-size=\"9\">gates version: OR = union of pulses</text>\n  <text x=\"14\" y=\"134\" fill=\"#5A6270\" font-size=\"9\">SUM = a staircase · INV = SUM flipped</text>\n</svg>", "cap": "Same four channels, two philosophies. EOR (bottom-left) and EOC (bottom-right) are the corners that fire when edges complete."}, {"t": "silk", "title": "Recipes — the manual's own patches, drawn"}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 140\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <text x=\"14\" y=\"16\" fill=\"#FF8A3D\">CLOCK DIVISION · clock → TRIG, Rise longer than the gap</text>\n  <g stroke=\"#FF8A3D\" stroke-width=\"2\" fill=\"none\">\n    <path d=\"M20 56 v-16 h10 v16 M70 56 v-16 h10 v16 M120 56 v-16 h10 v16 M170 56 v-16 h10 v16 M220 56 v-16 h10 v16 M270 56 v-16 h10 v16\"/>\n  </g>\n  <path d=\"M20 108 L64 74 L108 108 L110 108 L170 74 L214 108 L216 108 L270 74 L314 108\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"/>\n  <g stroke=\"#E8C154\" stroke-width=\"2\" fill=\"none\"><path d=\"M64 128 v-8 h12 v8 M170 128 v-8 h12 v8 M270 128 v-8 h12 v8\"/></g>\n  <text x=\"340\" y=\"52\" fill=\"#5A6270\" font-size=\"9\">busy function = deaf to triggers</text>\n  <text x=\"340\" y=\"66\" fill=\"#E9E4D6\" font-size=\"9\">RISE sets the divisor (CV-able)</text>\n  <text x=\"340\" y=\"80\" fill=\"#E9E4D6\" font-size=\"9\">FALL sets output width @ EOR/EOC</text>\n  <text x=\"340\" y=\"94\" fill=\"#E8C154\" font-size=\"9\">width &gt; division time → stuck high</text>\n  <text x=\"340\" y=\"116\" fill=\"#5A6270\" font-size=\"9\">aimed at notes instead of clocks,</text>\n  <text x=\"340\" y=\"130\" fill=\"#5A6270\" font-size=\"9\">the same trick = division &amp; flams</text>\n</svg>", "cap": "÷3 shown: six pulses in, two gates out. The \"flaw\" (ignoring triggers while busy) is the feature."}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <text x=\"14\" y=\"16\" fill=\"#FF8A3D\">PULSE DELAY · gate → SIGNAL, take EOR</text>\n  <path d=\"M20 52 v-18 h26 v18 h200\" stroke=\"#FF8A3D\" stroke-width=\"2\" fill=\"none\"/>\n  <path d=\"M20 96 L96 70 L120 96\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"/>\n  <path d=\"M96 116 v-10 h22 v10\" stroke=\"#E8C154\" stroke-width=\"2\" fill=\"none\"/>\n  <g stroke=\"#2A313C\" stroke-width=\"1\" stroke-dasharray=\"3 3\"><line x1=\"20\" y1=\"34\" x2=\"20\" y2=\"116\"/><line x1=\"96\" y1=\"34\" x2=\"96\" y2=\"116\"/></g>\n  <text x=\"30\" y=\"112\" fill=\"#8B93A1\" font-size=\"9\">← RISE = the delay →</text>\n  <text x=\"260\" y=\"72\" fill=\"#E9E4D6\" font-size=\"9\">EOR fires when the rise completes:</text>\n  <text x=\"260\" y=\"86\" fill=\"#E9E4D6\" font-size=\"9\">a delayed copy of your trigger — flams,</text>\n  <text x=\"260\" y=\"100\" fill=\"#E9E4D6\" font-size=\"9\">echo hits, humanized doubling. FALL = its width.</text>\n</svg>", "cap": "Rise is literally the delay time. Division + delay = Maths is a rhythm computer wearing an envelope costume."}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 112\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"60\" y=\"24\" width=\"150\" height=\"40\" rx=\"8\"/><rect x=\"410\" y=\"24\" width=\"150\" height=\"40\" rx=\"8\"/>\n  </g>\n  <text x=\"135\" y=\"42\" fill=\"#E9E4D6\" text-anchor=\"middle\">CH 1 · cycling</text>\n  <text x=\"135\" y=\"55\" fill=\"#5A6270\" font-size=\"8.5\" text-anchor=\"middle\">out / EOR</text>\n  <text x=\"485\" y=\"42\" fill=\"#E9E4D6\" text-anchor=\"middle\">CH 4 · cycling</text>\n  <text x=\"485\" y=\"55\" fill=\"#5A6270\" font-size=\"8.5\" text-anchor=\"middle\">out / EOC</text>\n  <path d=\"M210 36 C300 10 330 10 410 36\" stroke=\"#FF8A3D\" stroke-width=\"2\" fill=\"none\"/>\n  <path d=\"M410 54 C330 84 300 84 210 54\" stroke=\"#FF8A3D\" stroke-width=\"2\" fill=\"none\"/>\n  <text x=\"310\" y=\"20\" fill=\"#FF8A3D\" font-size=\"9\" text-anchor=\"middle\">→ ch 4 Rise/Fall CV</text>\n  <text x=\"310\" y=\"78\" fill=\"#FF8A3D\" font-size=\"9\" text-anchor=\"middle\">← ch 1 Rise/Fall CV</text>\n  <text x=\"310\" y=\"102\" fill=\"#5A6270\" font-size=\"9\" text-anchor=\"middle\">each warps the other's timing → the composite never repeats · tap SUM · attenuverters = drift ↔ broken clock</text>\n</svg>", "cap": "The chaos patch — an LFO becomes a weather system. Master-clock version: cycle ch 4 alone, take EOC, Rise+Fall are your tempo knobs."}, {"t": "got", "title": "Maths — five traps", "items": ["Attenuverter at 12:00 outputs zero — by design.", "BOTH CV is contrary: positive voltage makes the function faster.", "A busy function ignores triggers — division when you want it, missed notes when you don't.", "TRIG ignores gate length; SIGNAL is gate length. Pick the jack that matches the articulation.", "Audio-rate cycling won't track 1 V/oct — drone/FM voice, not a melody VCO."]}]}, {"no": "03", "title": "HOLOGRAM MICROCOSM", "idline": "A pattern-playback machine: it captures what you play and re-performs it — looped, granulated, chopped, or echoed — inside one fixed chain.", "dev": "microcosm", "blocks": [{"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"10\" y=\"30\" width=\"64\" height=\"30\" rx=\"6\"/><rect x=\"102\" y=\"30\" width=\"76\" height=\"30\" rx=\"6\"/>\n    <rect x=\"206\" y=\"30\" width=\"94\" height=\"30\" rx=\"6\"/><rect x=\"328\" y=\"30\" width=\"72\" height=\"30\" rx=\"6\"/>\n    <rect x=\"428\" y=\"30\" width=\"64\" height=\"30\" rx=\"6\"/><rect x=\"520\" y=\"30\" width=\"70\" height=\"30\" rx=\"6\"/>\n  </g>\n  <g stroke=\"#45D6BE\" stroke-width=\"2\"><path d=\"M74 45 H102\"/><path d=\"M178 45 H206\"/><path d=\"M300 45 H328\"/><path d=\"M400 45 H428\"/><path d=\"M492 45 H520\"/></g>\n  <g fill=\"#E9E4D6\" text-anchor=\"middle\" font-size=\"9.5\">\n    <text x=\"42\" y=\"49\">INPUT</text><text x=\"140\" y=\"49\">EFFECTS</text><text x=\"253\" y=\"49\">MODULATION</text><text x=\"364\" y=\"49\">REVERB</text><text x=\"460\" y=\"49\">FILTER</text><text x=\"555\" y=\"49\">OUTPUT</text>\n  </g>\n  <g stroke=\"#FF8A3D\" stroke-width=\"1.6\" fill=\"none\"><path d=\"M92 60 C92 88 120 88 140 88 H240\"/><path d=\"M240 88 H460 C480 88 505 88 505 62\"/></g>\n  <rect x=\"240\" y=\"76\" width=\"120\" height=\"24\" rx=\"6\" fill=\"#0B0E12\" stroke=\"#FF8A3D\"/>\n  <text x=\"300\" y=\"92\" fill=\"#FF8A3D\" text-anchor=\"middle\" font-size=\"9.5\">PHRASE LOOPER</text>\n  <text x=\"118\" y=\"112\" fill=\"#5A6270\" font-size=\"8.5\">PRE-FX: loop gets processed</text>\n  <text x=\"470\" y=\"112\" fill=\"#5A6270\" font-size=\"8.5\">post-FX: clean bed under live processing</text>\n</svg>", "cap": "The fixed chain — and the one routing choice you own: where the looper sits. FILTER darkens everything late in the chain, which is why it glues."}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 168\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"14\" y=\"26\" width=\"300\" height=\"56\" rx=\"8\"/><rect x=\"346\" y=\"26\" width=\"300\" height=\"56\" rx=\"8\"/>\n    <rect x=\"14\" y=\"98\" width=\"300\" height=\"56\" rx=\"8\"/><rect x=\"346\" y=\"98\" width=\"300\" height=\"56\" rx=\"8\"/>\n  </g>\n  <g fill=\"#45D6BE\" font-size=\"11\">\n    <text x=\"28\" y=\"46\">MICRO LOOP</text><text x=\"360\" y=\"46\">GRANULES</text><text x=\"28\" y=\"118\">GLITCH</text><text x=\"360\" y=\"118\">MULTIDELAY</text>\n  </g>\n  <g fill=\"#E9E4D6\" font-size=\"10\">\n    <text x=\"28\" y=\"62\">Mosaic · Seq · Glide</text><text x=\"360\" y=\"62\">Haze · Tunnel · Strum</text>\n    <text x=\"28\" y=\"134\">Blocks · Interrupt · Arp</text><text x=\"360\" y=\"134\">Pattern · Warp</text>\n  </g>\n  <g fill=\"#5A6270\" font-size=\"8.5\">\n    <text x=\"28\" y=\"75\">short loops at shifting speeds → new phrases</text>\n    <text x=\"360\" y=\"75\">fragments → vast atmospheres</text>\n    <text x=\"28\" y=\"147\">re-arranges YOU · Arp = sequenced runs of recent notes</text>\n    <text x=\"360\" y=\"147\">multi-tap line, rhythmic → textural</text>\n  </g>\n</svg>", "cap": "11 effects, 4 families, 4 presets (A–D) each + User bank. The family alone predicts behavior: loop it, granulate it, chop it, or echo it."}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <g transform=\"translate(90,66)\">\n    <circle r=\"42\" fill=\"#1A1F27\" stroke=\"#2A313C\"/>\n    <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-36\" stroke=\"#E9E4D6\" stroke-width=\"2.4\"/>\n    <g fill=\"#8B93A1\" font-size=\"9\" text-anchor=\"middle\">\n      <text x=\"-52\" y=\"26\">1/4</text><text x=\"-56\" y=\"-8\">1/2</text><text x=\"0\" y=\"-52\">TAP</text><text x=\"56\" y=\"-8\">2×</text><text x=\"58\" y=\"26\">4×</text><text x=\"34\" y=\"52\">8×</text>\n    </g>\n  </g>\n  <g font-size=\"9.5\">\n    <text x=\"180\" y=\"34\" fill=\"#FF8A3D\">SUBDIV mode:</text>\n    <text x=\"180\" y=\"48\" fill=\"#E9E4D6\">TIME picks the grid — ¼-speed haze to 8× stutter,</text>\n    <text x=\"180\" y=\"62\" fill=\"#E9E4D6\">re-grid the effect mid-phrase. A performed fill.</text>\n    <text x=\"180\" y=\"86\" fill=\"#FF8A3D\">TEMPO mode (tap SELECT to toggle):</text>\n    <text x=\"180\" y=\"100\" fill=\"#E9E4D6\">same knob sweeps global BPM — hand-driven accel/rit;</text>\n    <text x=\"180\" y=\"114\" fill=\"#E9E4D6\">subdivision pins to quarters. TAP footswitch still works.</text>\n  </g>\n</svg>", "cap": "One knob, two clocks. MIDI clock or TAP = the glitch families join the band; unclocked = they float (ambient's friend)."}, {"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 128\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"30\" y=\"20\" width=\"120\" height=\"52\" rx=\"9\"/><rect x=\"410\" y=\"20\" width=\"120\" height=\"52\" rx=\"9\"/>\n    <rect x=\"220\" y=\"20\" width=\"120\" height=\"52\" rx=\"9\"/>\n  </g>\n  <g fill=\"#E9E4D6\" text-anchor=\"middle\">\n    <text x=\"90\" y=\"42\">REC</text><text x=\"280\" y=\"42\">PLAY</text><text x=\"470\" y=\"42\">DUB</text>\n  </g>\n  <g stroke=\"#FF8A3D\" stroke-width=\"2\" fill=\"none\">\n    <path d=\"M150 38 H220\"/><path d=\"M340 38 H410\"/><path d=\"M410 58 C360 78 300 78 250 62\"/>\n  </g>\n  <g fill=\"#5A6270\" font-size=\"8.5\" text-anchor=\"middle\">\n    <text x=\"185\" y=\"32\">tap</text><text x=\"375\" y=\"32\">tap</text><text x=\"330\" y=\"86\">tap — layers stack</text>\n  </g>\n  <g fill=\"#8B93A1\" font-size=\"9\">\n    <text x=\"30\" y=\"104\">HOLD left switch: erase all overdubs (undo → initial phrase)</text>\n    <text x=\"30\" y=\"118\">RIGHT switch: tap = stop playback · hold = erase loop · (no loop running: tap = HOLD freeze)</text>\n  </g>\n  <text x=\"560\" y=\"104\" fill=\"#E8C154\" font-size=\"9\" text-anchor=\"end\">60 s · saves inside User presets</text>\n</svg>", "cap": "Looper transport lives on the LEFT footswitch; the RIGHT one is freeze &amp; stop/erase. BURST = momentary record for confetti loops."}, {"t": "tab", "rows": [["Hold SELECT (=SHIFT) + turn any knob", "The gray layer: Shape→Mod Freq · Filter→Resonance · Mix→Effect Volume · Repeats→Mod Depth · Space→Reverb size (4 modes, short→long) · Loop Level→Fade Time · Time→looper speed."], ["MIX ≈ 40%, FILTER dark, SPACE generous", "The jazz default: articulation stays legible up front; a granular halo blooms behind. Full-CW MIX = 100% effect (disappearing act, on purpose only)."], ["Ride ACTIVITY + REPEATS together", "The two macro faders of every preset: how MUCH happens × how LONG it persists. High/high accumulates toward self-sustaining wash."], ["QUANTIZE on, then capture the loop", "Loop trims to the nearest beat — chops and taps land ON it. Mid-song: changing SUBDIV is safe; changing global TEMPO desyncs until re-synced. Lock tempo before the foundation loop."], ["Stamp HOLD after a rich long tone", "That moment freezes into a continuous cycle — an instant sustain pad to improvise over. No looper setup."], ["Press the preset encoder / press &amp; hold", "Press = playback direction flips (FWD/REV, lights animate). Hold = save current settings + active loop to a User slot — build your setlist."]]}, {"t": "got", "title": "Microcosm — four traps", "items": ["Changing global TEMPO under a quantized loop desyncs it; subdivision changes are the safe live move.", "MIX full clockwise = 100% wet — your dry signal is gone (Granules on clarinet: usually not what you meant).", "The looper records where the PRE-FX switch says — check it before capturing, not after.", "Gray labels need SELECT held, not tapped (tap toggles SUBDIV/TEMPO instead)."]}]}, {"no": "04", "title": "MOOG MOTHER-32", "idline": "One VCO, one ladder filter, one envelope — and a 32-point patchbay plus a 64-pattern sequencer that make it the rig's conductor. Same Moog law: a cable in an input replaces its normal.", "dev": "mother32", "blocks": [{"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"12\" y=\"42\" width=\"82\" height=\"36\" rx=\"7\"/>\n    <rect x=\"140\" y=\"42\" width=\"96\" height=\"36\" rx=\"7\"/>\n    <rect x=\"282\" y=\"42\" width=\"96\" height=\"36\" rx=\"7\"/>\n    <rect x=\"424\" y=\"42\" width=\"80\" height=\"36\" rx=\"7\"/>\n    <rect x=\"548\" y=\"42\" width=\"60\" height=\"36\" rx=\"7\"/>\n  </g>\n  <g stroke=\"#45D6BE\" stroke-width=\"2\"><path d=\"M94 60 H140\"/><path d=\"M236 60 H282\"/><path d=\"M378 60 H424\"/><path d=\"M504 60 H548\"/></g>\n  <g fill=\"#E9E4D6\" text-anchor=\"middle\">\n    <text x=\"53\" y=\"58\">VCO</text><text x=\"53\" y=\"71\" fill=\"#5A6270\" font-size=\"8.5\">saw / pulse+PW</text>\n    <text x=\"188\" y=\"58\">MIX ⇄</text><text x=\"188\" y=\"71\" fill=\"#5A6270\" font-size=\"8.5\">VCO ↔ noise/EXT</text>\n    <text x=\"330\" y=\"58\">LADDER VCF</text><text x=\"330\" y=\"71\" fill=\"#5A6270\" font-size=\"8.5\">LP / HP switch</text>\n    <text x=\"464\" y=\"58\">VCA</text><text x=\"464\" y=\"71\" fill=\"#5A6270\" font-size=\"8.5\">EG / ON</text>\n    <text x=\"578\" y=\"58\">OUT</text><text x=\"578\" y=\"71\" fill=\"#5A6270\" font-size=\"8.5\">mono</text>\n  </g>\n  <g stroke=\"#8B93A1\" stroke-width=\"1.4\" stroke-dasharray=\"4 4\" fill=\"none\">\n    <path d=\"M120 110 C160 108 200 96 236 82\"/><path d=\"M300 112 C330 106 350 96 372 82\"/>\n  </g>\n  <g fill=\"#8B93A1\" text-anchor=\"middle\" font-size=\"9\">\n    <text x=\"120\" y=\"124\">LFO / EG → VCO MOD (pitch or PW)</text>\n    <text x=\"400\" y=\"124\">EG / LFO → VCF MOD (± polarity)</text>\n  </g>\n  <text x=\"330\" y=\"22\" fill=\"#E8C154\" text-anchor=\"middle\" font-size=\"9\">MIX is a CROSSFADER — and white noise is normalled into EXT AUDIO, so any cable there takes noise's seat</text>\n</svg>", "cap": "The voice in one line — plus the two mod buses. The sequencer's KB, GATE, and EG signals all surface on the patchbay."}, {"t": "tab", "rows": [["Plug anything into EXT AUDIO", "It replaces noise in the MIX crossfade — the M32 becomes a Moog ladder-filter processor for that source."], ["RESONANCE high + patch KB → VCF CUTOFF", "The self-oscillating filter tracks your keys — the manual ships this as the \"Play the Filter\" preset."], ["SUSTAIN switch OFF", "Every note becomes the same percussive AD pluck, whatever the gate length. ON = held sustain, DECAY becomes release."], ["Mark a step ACCENT", "A fixed boost hits VCF and VCA together — louder and brighter at once. The acid bark."], ["Turn GLIDE CW while editing a step", "That step slides (LED 5 confirms). On/off is per step; the RATE is global — pick which notes slide, set one speed for all."], ["TEMPO knob: run / program / SHIFT-held", "Three lives: tempo · per-step GATE LENGTH · SWING amount (50% = straight). Ratchet (1–4 repeats) hides behind SHIFT too."], ["Setup → ASSIGN = STEP RANDOM", "A fresh ±5 V random voltage every step from one jack. Other lives: CLOCK (default) · ÷2 · ÷4 · ACCENT pulses · STEP-1 trigger · MIDI vel/AT/bend as CV."]]}, {"t": "got", "title": "Mother-32 — four traps", "items": ["MIX at either extreme silences the other source — it's a crossfader, not two levels.", "Glide RATE is global; only its on/off is per step.", "ASSIGN is whatever Setup last said it was — check before trusting the clock.", "Accent level is fixed and internal — you can't dial it; you write around it."]}]}, {"no": "05", "title": "MOOG DFAM", "idline": "Two oscillators, a ladder filter, and three decay-only envelopes driven by an eight-step brain with a knob-per-step for pitch AND for feel. No MIDI — it listens to pulses.", "dev": "dfam", "blocks": [{"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 170\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"12\" y=\"24\" width=\"92\" height=\"30\" rx=\"6\"/><rect x=\"12\" y=\"62\" width=\"92\" height=\"30\" rx=\"6\"/><rect x=\"12\" y=\"100\" width=\"92\" height=\"30\" rx=\"6\"/>\n    <rect x=\"160\" y=\"58\" width=\"72\" height=\"38\" rx=\"7\"/><rect x=\"288\" y=\"58\" width=\"96\" height=\"38\" rx=\"7\"/><rect x=\"440\" y=\"58\" width=\"80\" height=\"38\" rx=\"7\"/>\n  </g>\n  <g stroke=\"#45D6BE\" stroke-width=\"2\"><path d=\"M104 39 C130 39 140 66 160 70\"/><path d=\"M104 77 H160\"/><path d=\"M104 115 C130 115 140 92 160 86\"/><path d=\"M232 77 H288\"/><path d=\"M384 77 H440\"/></g>\n  <g fill=\"#E9E4D6\" text-anchor=\"middle\" font-size=\"9.5\">\n    <text x=\"58\" y=\"42\">VCO 1 ▢/△</text><text x=\"58\" y=\"80\">NOISE / EXT</text><text x=\"58\" y=\"118\">VCO 2 ▢/△</text>\n    <text x=\"196\" y=\"80\">MIX</text><text x=\"336\" y=\"76\">LADDER VCF</text><text x=\"336\" y=\"89\" fill=\"#5A6270\" font-size=\"8.5\">HP / LP</text>\n    <text x=\"480\" y=\"76\">VCA</text><text x=\"480\" y=\"89\" fill=\"#5A6270\" font-size=\"8.5\">FAST 1ms / SLOW 100ms</text>\n  </g>\n  <g stroke=\"#8B93A1\" stroke-width=\"1.4\" stroke-dasharray=\"4 4\" fill=\"none\">\n    <path d=\"M170 130 C130 122 90 90 58 56\"/><path d=\"M300 130 C320 118 330 106 336 98\"/><path d=\"M470 130 C476 118 478 108 480 98\"/>\n  </g>\n  <g fill=\"#8B93A1\" font-size=\"9\" text-anchor=\"middle\">\n    <text x=\"170\" y=\"146\">VCO EG (±) → pitch drop</text>\n    <text x=\"330\" y=\"146\">VCF EG (±) → snap</text>\n    <text x=\"478\" y=\"146\">VCA EG → ring · velocity scales level+decay</text>\n  </g>\n  <text x=\"330\" y=\"16\" fill=\"#E8C154\" text-anchor=\"middle\" font-size=\"9\">1→2 FM AMOUNT and HARD SYNC (VCO 2 locks to VCO 1) live between the oscillators — sync below the master = near silence</text>\n</svg>", "cap": "Percussion anatomy: knock (pitch decay) · snap (filter decay) · ring (amp decay). All attacks 1 ms, except the VCA's switchable 100 ms."}, {"t": "tab", "rows": [["Sweep VCO 2 FREQ with HARD SYNC on", "Timbre tears; pitch stays chained to VCO 1. Below the master's pitch: little to no sound (documented)."], ["SEQ PITCH MOD → VCO 2", "VCO 1 holds a fundamental while the pitch row plays a line on VCO 2 — the split-brain melody setting."], ["Pull a VELOCITY knob down", "That hit gets quieter and shorter — velocity feeds VCA level and VCA-EG decay. Ghost notes for free."], ["VCF EG AMOUNT counter-clockwise", "Negative envelope: the filter ducks on each hit — reverse-snap. The VCO EG AMOUNTs are bipolar too (downward drops = kicks)."], ["VCA EG → SLOW + longer VCA DECAY", "100 ms attacks: mallets, gongs — and on sequenced bass it subtly fakes glide (manual's tip)."], ["Stopped: ADVANCE, tweak, TRIGGER", "Silent step-select, then audition just that step — eight steps sound-designed in a minute."], ["SEQ PITCH MOD → OFF, take PITCH out", "The row lets go of the DFAM's own VCOs but its stepped CV still leaves the jack — a knob-per-step sequencer for the rest of the rack (TRIGGER and VELOCITY outs ride along)."]]}, {"t": "got", "title": "DFAM — four traps", "items": ["No MIDI anywhere — it syncs by pulse (ADV/CLOCK) or not at all.", "Velocity at zero ≈ a rest; a \"missing\" step is usually just a floored velocity knob.", "Hard-synced VCO 2 tuned below VCO 1 goes nearly silent.", "All three EG AMOUNTs are bipolar — a \"dead\" envelope knob is probably sitting at its zero center."]}]}, {"no": "06", "title": "MOOG SUBHARMONICON", "idline": "Six voices from integer math: two VCOs, each with two subharmonic oscillators (÷1–÷16 of the parent), stepped by two 4-step sequencers whose clocks are unions of rhythm-generator divisions. The Rhythmicon's ghost in 60HP.", "dev": "subh", "blocks": [{"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <text x=\"14\" y=\"16\" fill=\"#FF8A3D\">RHYTHM 1 = ÷2</text>\n  <g stroke=\"#FF8A3D\" stroke-width=\"2\" fill=\"none\"><path d=\"M20 46 v-14 h8 v14 M120 46 v-14 h8 v14 M220 46 v-14 h8 v14 M320 46 v-14 h8 v14 M420 46 v-14 h8 v14 M520 46 v-14 h8 v14\"/></g>\n  <text x=\"14\" y=\"70\" fill=\"#45D6BE\">RHYTHM 2 = ÷3</text>\n  <g stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"><path d=\"M20 100 v-14 h8 v14 M170 100 v-14 h8 v14 M320 100 v-14 h8 v14 M470 100 v-14 h8 v14\"/></g>\n  <text x=\"14\" y=\"122\" fill=\"#E8C154\">SEQ ADVANCES ON THE UNION</text>\n  <g fill=\"#E8C154\"><circle cx=\"24\" cy=\"136\" r=\"4\"/><circle cx=\"124\" cy=\"136\" r=\"4\"/><circle cx=\"174\" cy=\"136\" r=\"4\"/><circle cx=\"224\" cy=\"136\" r=\"4\"/><circle cx=\"324\" cy=\"136\" r=\"4\"/><circle cx=\"424\" cy=\"136\" r=\"4\"/><circle cx=\"474\" cy=\"136\" r=\"4\"/><circle cx=\"524\" cy=\"136\" r=\"4\"/></g>\n  <text x=\"560\" y=\"140\" fill=\"#5A6270\" font-size=\"9\">2-vs-3 step grid</text>\n</svg>", "cap": "Assign two rhythm generators to one sequencer and it steps on every pulse from either — melody in compound time. SEQ CLK exports exactly this."}, {"t": "tab", "rows": [["SUB FREQ toward ÷2, ÷3, ÷4", "Undertones: octave, twelfth, double-octave below — locked integer ratios, physically in tune with the parent."], ["QUANTIZE → 12-JI or 8-JI", "Sequenced pitches land on pure ratios — chords fuse organ-like, beating vanishes. The math the subs already speak."], ["Two rhythms → one sequencer", "Union stepping: 2-against-3 (and worse) patterns with very long repeat cycles."], ["SEQ ASSIGN buttons", "Choose which oscillators each sequencer's pitch drives — VCO, SUB 1, SUB 2, any combo. SEQ OCT (±1/±2/±5) sets step reach."], ["VCF EG AMT counter-clockwise", "Negative envelope ducks the filter per note — reverse-bite, same trick as the DFAM."], ["VCO WAVE switch to MIDDLE", "The documented special case: both subs go sawtooth — a third timbre hiding in a two-looking switch."]]}, {"t": "got", "title": "Subharmonicon — three traps", "items": ["ET quantize modes beat gently against the subharmonic ratios — if a chord won't settle, try JI before retuning.", "An un-assigned rhythm generator advances nothing; a silent sequencer usually means its assign buttons are dark.", "Sub levels swallow the mix fast — voice them like a choir, under the fundamentals."]}]}, {"no": "07", "title": "MOOG LABYRINTH", "idline": "Parallel generative: a pure sine VCO grows harmonics in a wavefolder, a 2-pole state-variable filter morphs LP↔BP, BLEND crossfades the two paths — and two 8-bit sequencers cultivate melodies you never wrote.", "dev": "labyrinth", "blocks": [{"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 165\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <rect x=\"12\" y=\"52\" width=\"86\" height=\"32\" rx=\"7\" fill=\"#1A1F27\" stroke=\"#2A313C\"/>\n  <text x=\"55\" y=\"72\" fill=\"#E9E4D6\" text-anchor=\"middle\">SINE + MOD + NOISE</text>\n  <g stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\">\n    <path d=\"M98 60 C130 44 150 40 180 40\"/><path d=\"M98 76 C130 92 150 96 180 96\"/>\n    <path d=\"M300 40 H360\"/><path d=\"M300 96 H360\"/>\n    <path d=\"M420 68 H470\"/>\n  </g>\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"180\" y=\"24\" width=\"120\" height=\"32\" rx=\"7\"/><rect x=\"180\" y=\"80\" width=\"120\" height=\"32\" rx=\"7\"/>\n    <rect x=\"360\" y=\"52\" width=\"60\" height=\"32\" rx=\"7\"/>\n    <rect x=\"470\" y=\"52\" width=\"70\" height=\"32\" rx=\"7\"/>\n  </g>\n  <text x=\"240\" y=\"40\" fill=\"#E9E4D6\" text-anchor=\"middle\">VCW · folder</text><text x=\"240\" y=\"52\" fill=\"#5A6270\" font-size=\"8.5\" text-anchor=\"middle\">fold · bias</text>\n  <text x=\"240\" y=\"96\" fill=\"#E9E4D6\" text-anchor=\"middle\">VCF · SVF morph</text><text x=\"240\" y=\"108\" fill=\"#5A6270\" font-size=\"8.5\" text-anchor=\"middle\">LP ↔ BP</text>\n  <path d=\"M300 40 C330 40 340 62 360 66 M300 96 C330 96 340 74 360 70\" stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"/>\n  <text x=\"390\" y=\"72\" fill=\"#E9E4D6\" text-anchor=\"middle\">BLEND</text>\n  <text x=\"505\" y=\"72\" fill=\"#E9E4D6\" text-anchor=\"middle\">VCA · OUT</text>\n  <text x=\"330\" y=\"140\" fill=\"#E8C154\" text-anchor=\"middle\" font-size=\"9\">ORDER: VCW→VCF · PARALLEL · VCF→VCW — one switch, three architectures. BLEND is CV-able: timbre that breathes.</text>\n  <text x=\"330\" y=\"156\" fill=\"#5A6270\" text-anchor=\"middle\" font-size=\"9\">CORRUPT below noon = voltages drift, rhythm holds · above noon = the bits themselves flip · BUFFER: hold=save, tap=return</text>\n</svg>", "cap": "Two roads for one signal, resolved by voltage. The sequencers grow the notes; the paths dress them."}, {"t": "tab", "rows": [["BIT FLIP at the write head", "That bit stores a fresh random −5…+5 V — ON bits are notes, OFF bits are rests. You plant sequences, not write them."], ["SEQ CV RANGE + quantize scale", "Range attenuates BEFORE the quantizer — wild or narrow, output stays in key. Documented signal order."], ["CORRUPT to ~11 o'clock", "Melodies drift, groove holds. Past noon the pattern's skeleton starts dissolving too."], ["HOLD BUFFER (LEDs flash green)", "Pattern saved; short-press recalls it instantly — corrupt fearlessly."], ["CHAIN SEQ · BIT SHIFT+ADVANCE", "16 steps, and a write head offset ahead of playback — edit the future while the present plays."], ["EG TRIG MIX between SEQ1/SEQ2", "Two rhythms fight over one voice's envelopes — articulation migrates without touching either pattern."]]}, {"t": "got", "title": "Labyrinth — three traps", "items": ["The line out hates TRS cables — phase cancellation, weak signal. TS only.", "SEQ AMT knobs quantize only at full clockwise (QTZ) — partial settings sequence un-quantized.", "A \"stuck\" sequencer is often all-bits-OFF: nothing to play. Flip something on."]}]}, {"no": "08", "title": "MI MARBLES", "idline": "A random sampler: the t half rolls rhythms, the X half rolls voltages — and DEJA VU decides whether the dice are fresh, looped, or shuffled. A Turing Machine that learned manners.", "dev": "marbles", "blocks": [{"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <path d=\"M60 90 A70 70 0 0 1 200 90\" stroke=\"#2A313C\" stroke-width=\"10\" fill=\"none\"/>\n  <path d=\"M60 90 A70 70 0 0 1 130 20\" stroke=\"#45D6BE\" stroke-width=\"10\" fill=\"none\"/>\n  <path d=\"M130 20 A70 70 0 0 1 200 90\" stroke=\"#A78BFA\" stroke-width=\"10\" fill=\"none\"/>\n  <text x=\"34\" y=\"108\" fill=\"#45D6BE\">7:00 fresh dice</text>\n  <text x=\"108\" y=\"12\" fill=\"#E9E4D6\">12:00 SEALED LOOP</text>\n  <text x=\"176\" y=\"108\" fill=\"#A78BFA\">5:00 shuffled loop</text>\n  <text x=\"300\" y=\"34\" fill=\"#8B93A1\" font-size=\"9.5\">left of noon: probability of RECYCLING past values (buttons blink at lock)</text>\n  <text x=\"300\" y=\"52\" fill=\"#8B93A1\" font-size=\"9.5\">right of noon: probability of JUMPING within the sealed loop</text>\n  <text x=\"300\" y=\"78\" fill=\"#E8C154\" font-size=\"9.5\">LENGTH: 1–16, with 5 / 7 / 10 / 14 hiding between the printed marks</text>\n  <text x=\"300\" y=\"96\" fill=\"#5A6270\" font-size=\"9.5\">STEPS clockwise: quantize → strip the scale note by note → root only</text>\n</svg>", "cap": "The DEJA VU arc — one knob, two probabilities. Everything else on the panel shapes what the loop contains."}, {"t": "tab", "rows": [["DEJA VU to 12 o'clock", "The loop seals — no fresh randomness, t/X buttons blink. Nudge below noon to leak new values in; push past noon to shuffle the order."], ["SPREAD fully clockwise", "Only min and max voltages remain — X1–X3 become random GATES. (CCW: constant → bell → uniform → extremes.)"], ["X BIAS off center", "The ODDS skew high or low — a probabilistic offset that never transposes wrongly."], ["t BIAS · JITTER", "Gate length 1–99% · timing from metronomic to fully random. The drummer's two dials."], ["X MODE second setting", "X2 follows the panel; X1 and X3 take opposite values — three flavors of random from one generator."]]}, {"t": "got", "title": "Marbles — three traps", "items": ["Blinking t/X buttons mean DEJA VU is at lock — \"it stopped being random\" is a setting, not a fault.", "STEPS fully clockwise outputs only the ROOT — a \"stuck\" melody is a stripped quantizer.", "X is clocked by the t outputs by default — mute t and the voltages stop moving too."]}]}, {"no": "09", "title": "MI PLAITS", "idline": "Sixteen synthesizers wearing one panel: two banks of eight models (the red bank is percussion and noise), three macro knobs whose meaning each engine redefines, and a trigger input that turns the oscillator into an instrument.", "dev": "plaits", "blocks": [{"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <rect x=\"14\" y=\"30\" width=\"110\" height=\"34\" rx=\"8\" fill=\"#1A1F27\" stroke=\"#FF8A3D\"/>\n  <text x=\"69\" y=\"51\" fill=\"#FF8A3D\" text-anchor=\"middle\">TRIG patched</text>\n  <g stroke=\"#45D6BE\" stroke-width=\"1.6\" fill=\"none\">\n    <path d=\"M124 38 C170 26 200 24 240 24\"/><path d=\"M124 46 C170 44 200 44 240 44\"/>\n    <path d=\"M124 54 C170 62 200 64 240 64\"/><path d=\"M124 60 C170 78 200 82 240 82\"/>\n  </g>\n  <g fill=\"#E9E4D6\" font-size=\"9.5\">\n    <text x=\"248\" y=\"27\">fires the internal decaying envelope</text>\n    <text x=\"248\" y=\"47\">excites the physical / percussive models</text>\n    <text x=\"248\" y=\"67\">strikes the internal LPG (unless LEVEL is patched)</text>\n    <text x=\"248\" y=\"85\">samples &amp; holds modulation</text>\n  </g>\n  <text x=\"330\" y=\"12\" fill=\"#E8C154\" font-size=\"9.5\">…and every EMPTY CV jack's attenuverter becomes an internal-envelope amount. Noon = off.</text>\n</svg>", "cap": "One cable, four jobs — and the attenuverter trap that ships with it, warning straight from the manual."}, {"t": "tab", "rows": [["Patch TRIG, leave a CV jack empty", "That attenuverter now routes the INTERNAL envelope — reset to 12 o'clock or the envelope animates the knob for you."], ["Patch LEVEL", "External CV takes over the low-pass gate — your envelope owns dynamics and brightness; TRIG's strike bows out."], ["Modulate MODEL CV", "Steady LED = playing now; blinking LED = the center the buttons still steer, live."], ["Narrow FREQUENCY to 14 semitones", "The 8-octave explorer becomes a musician's fine-tune — set once on melodic voices."], ["Mult OUT and AUX to a crossfader", "Every model's main voice against its variant — a free extra timbral axis."]]}, {"t": "got", "title": "Plaits — three traps", "items": ["A parameter moving \"by itself\" = the internal envelope via an off-noon attenuverter with TRIG patched.", "The three knobs mean different things per model — muscle memory transfers, meanings don't.", "Red-bank percussion wants TRIG, not a gate into LEVEL — let the internal strike do its job first."]}]}, {"no": "10", "title": "MI BEADS", "idline": "A granular texture synthesizer: audio enters a buffer, grains replay it — TIME chooses where, SIZE/SHAPE how, PITCH at what transposition, DENSITY how often — then feedback, dry/wet, and a reverb finish the weather.", "dev": "beads", "blocks": [{"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 96\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"10\" y=\"30\" width=\"70\" height=\"30\" rx=\"6\"/><rect x=\"112\" y=\"30\" width=\"90\" height=\"30\" rx=\"6\"/>\n    <rect x=\"234\" y=\"30\" width=\"96\" height=\"30\" rx=\"6\"/><rect x=\"362\" y=\"30\" width=\"80\" height=\"30\" rx=\"6\"/>\n    <rect x=\"474\" y=\"30\" width=\"80\" height=\"30\" rx=\"6\"/>\n  </g>\n  <g stroke=\"#45D6BE\" stroke-width=\"2\"><path d=\"M80 45 H112\"/><path d=\"M202 45 H234\"/><path d=\"M330 45 H362\"/><path d=\"M442 45 H474\"/></g>\n  <g fill=\"#E9E4D6\" text-anchor=\"middle\" font-size=\"9.5\">\n    <text x=\"45\" y=\"48\">INPUT</text><text x=\"157\" y=\"44\">BUFFER</text><text x=\"157\" y=\"56\" fill=\"#5A6270\" font-size=\"8.5\">freeze &gt;10 s = saved</text>\n    <text x=\"282\" y=\"44\">GRAINS</text><text x=\"282\" y=\"56\" fill=\"#5A6270\" font-size=\"8.5\">time·size·shape·pitch·density</text>\n    <text x=\"402\" y=\"44\">FEEDBACK</text><text x=\"402\" y=\"56\" fill=\"#5A6270\" font-size=\"8.5\">flavored by quality</text>\n    <text x=\"514\" y=\"44\">WET + VERB</text><text x=\"514\" y=\"56\" fill=\"#5A6270\" font-size=\"8.5\">→ stereo out</text>\n  </g>\n  <text x=\"330\" y=\"16\" fill=\"#E8C154\" text-anchor=\"middle\" font-size=\"9.5\">no inputs for 10 seconds → Beads granularizes internal Plaits wavetables: the effect becomes a synth</text>\n  <text x=\"330\" y=\"88\" fill=\"#5A6270\" text-anchor=\"middle\" font-size=\"9\">SEED input: your pulses fire the grains · hold the quality button: re-calibrate input gain</text>\n</svg>", "cap": "The chain — with the two documented surprises: the ten-second orchestra and the freeze that survives power-off."}, {"t": "tab", "rows": [["Hold the quality button, play", "Auto input-gain re-calibrates to YOUR level — the clarinet sound-check ritual."], ["FREEZE for more than 10 s", "The buffer is backed up and RESTORED at next power-on — an heirloom drone."], ["Unpatch both inputs, wait 10 s", "Internal Plaits wavetables get granularized — a standalone playable synth."], ["Push FEEDBACK per quality mode", "Clean brickwall limiting at high fidelity; tape-style saturation at low. Quality = character, not just resolution."], ["Randomize grain parameters (stereo out)", "Pan randomizes with them — wider chaos, wider image. (L alone carries the mono sum.)"]]}, {"t": "got", "title": "Beads — three traps", "items": ["Weak or distorted grains after swapping instruments = stale auto-gain; hold the quality button and re-play.", "\"It's making sound with nothing patched\" is the documented wavetable mode, not a fault.", "Feedback behaves differently per quality setting — a patch that purred in one mode can snarl in another."]}]}, {"no": "11", "title": "MI RINGS", "idline": "A resonator with three physics — modal, sympathetic strings, inharmonic string — and a normalization chain so smart that one CV cable is a complete performance: missing inputs are replaced by intelligence.", "dev": "rings", "blocks": [{"t": "tab", "rows": [["Patch ONLY a CV into V/OCT", "Note changes strum the module; an internal pulse/noise burst excites it. The manual's own take-home message."], ["Polyphony → 4, strum fast", "Voices rotate per strum and tails overlap — chords from rapid sequences (harmonics thin slightly to pay for it)."], ["POSITION to dead center", "Even harmonics cancel by symmetry — hollow, square-like. Sweep it for physical-modeling PWM."], ["FREQUENCY attenuverter, jack empty", "A ±1-semitone fine-tune — the input is normalized to 1/12 V."], ["Patch only ODD out", "The full mix. Add EVEN and the signal splits by partial (or by voice, in polyphony) — a stereo ensemble from one resonator."], ["BRIGHTNESS low → high · DAMPING", "Wood/nylon → glass/steel · ring time from &lt;100 ms to ~10 s. Material and duration, separately."]]}, {"t": "got", "title": "Rings — three traps", "items": ["Patching STRUM or IN disables the corresponding intelligence — silence after adding a cable means you took over a job and didn't do it.", "STRUCTURE means different physics per model — plate/bar/string ratios, string tunings, or detune amount.", "Audio into IN wants modular levels — a quiet source barely tickles the modes."]}]}, {"no": "12", "title": "MI ELEMENTS", "idline": "A complete modal voice: three simultaneous exciters (BOW friction · BLOW air · STRIKE percussion) driving a resonator whose GEOMETRY runs plates → strings → bars → bells — with a SPACE knob that ends in a freezable cathedral. Shown in two rows: exciter above, resonator below.", "dev": "elements", "blocks": [{"t": "tab", "rows": [["Raise BOW + BLOW + STRIKE together", "All three exciters run at once — a breathy bowed attack with a mallet transient. Impossible instruments, three knobs."], ["Sweep MALLET · LFO into FLOW", "Hammers → mallet models → plectrums → bouncing particles · a wavetable scan through colors of noise — turbulent air."], ["SPACE fully counter-clockwise", "A component SPLIT: exciter on one output, resonator on the other — route the halves to different processors."], ["SPACE past noon", "Algorithmic reverb grows on the resonator (below noon it's stereo-mic width)."], ["SPACE at max + high CV into it", "The tail FREEZES — overdub notes into standing chords, release the CV to let the hall empty. Documented, performable."], ["Clarinet → BLOW EXT IN, internal levels zeroed", "Your breath excites the physics — the horn plays a body chosen by GEOMETRY and BRIGHTNESS."]]}, {"t": "got", "title": "Elements — three traps", "items": ["SPACE at minimum is a SPLIT, not silence — \"mono and weird\" usually means you're hearing one component.", "External audio competes with the internal exciters — zero BOW/BLOW/STRIKE when your instrument should be the only voice.", "The frozen reverb holds until the CV drops — a \"stuck\" wash is a held freeze, not a crash."]}]}, {"no": "13", "title": "MAKE NOISE MIMEOPHON", "idline": "A stereo, multi-zone color audio repeater: eight nested time ranges from micro-sound to a 42-second phrase, all recording at all times, with Color and Halo shaping a feedback network where every repeat is a copy that decays like a print.", "dev": "mimeophon", "blocks": [{"t": "tab", "rows": [["Zones 0–7 — always ALL recording", "Nested ranges, <2 ms to ~42 s. Audio is written into every Zone at once — switch to a bigger Zone and unearth what you played minutes ago."], ["RATE, unclocked vs clocked", "Unclocked: continuous, doppler smears pitch. Clocked at TEMPO (0.25–50 Hz): slewless crossfades between divisions, 1/1 near 12:30 — tap tempo works with just two pulses."], ["µRATE", "Dedicated doppler input, ±3V at unity. 1V/oct in Zone 0 — that's the Karplus-Strong voice. With Skew on (Zones 1–7), the right channel's response inverts: instant stereo chorus."], ["SKEW — press vs hold", "Press: L/R Rates diverge for stereo width. Hold: Ping Pong when unskewed (mono-summed, bouncing repeats) or Swap when skewed (feedback paths trade sides). The Zone Window flashes while either is on."], ["HOLD", "Freezes the repeats non-destructively — nothing enters or exits the feedback path, every other control stays live, and REPEATS is reassigned to scrub the start point."], ["COLOR · HALO", "Color unity at ~3:00; below it oil-can → BBD → tape, above it thin early-digital sizzle — and its modulation is cumulative per pass. Halo smears repeats in stereo; at max the smear itself joins the feedback."]]}, {"t": "got", "title": "Mimeophon — three traps", "items": ["FLIP in Zones 0–1 is Total Protonic Reversal (the buffer flips every 70 samples) — a distortion with its own sound, not a tidy reverse.", "RATE OUT stays HIGH at the fastest rates (Zone 0 and some of Zone 1) — there is no clock to mult once repeats reach audio rate.", "Mix fully CCW + hold FLIP+HOLD is the input-gain ritual (Blue −3 · Green 0 · Orange +3 · Red +6 dB) — stay green unless you need the boost. And Mix + Repeats both fully CCW clears all Zones (firmware mp70+): a feature, not a malfunction."]}]}, {"no": "14", "title": "MAKE NOISE MORPHAGENE", "idline": "A tape machine and a microsound lab sharing one buffer: Reels hold up to 2.9 minutes, Splices chop them at musical joints, Genes shrink the playback window to grain size — and recording always runs straight while playback mangles, so what you hear is what you get.", "dev": "morphagene", "blocks": [{"t": "tab", "rows": [["Vari-Speed — 12:00 is STOP", "Speed rises in both directions from center: forward CW, reverse CCW. Green window = 1/1 (~2:30 fwd, ~9:30 rev), baby blue = octave up, peach = octave down. Range: 12 semitones up, 26 down. Playback only — never recording."], ["Gene-Size · Slide", "Gene-Size shrinks the playback window from full Splice to sub-perceptual clicks; Genes are sized in TIME, so Vari-Speed doesn't change their length. Slide scrubs where Genes start — and still offsets the Play start point even at full-Splice size."], ["Morph", "CCW: gaps between Genes (pointillism). ~9:00: seamless loop (amber window at integers). Further: 2/1 then 3/1 overlapping instances. Past ~2:30: random upward pitch and panning."], ["CLK IN — two personalities", "Morph ≤ ~11:00 (red): Gene Shift — each pulse steps to the next Gene. Morph above 2/1 (blue): Time Stretch — the clock owns time and Vari-Speed becomes pitch-without-speed. Needs one pulse per 3.5 s or faster."], ["Organize · Shift", "Both wait for the current Splice/Gene to end before switching — musical, not glitchy. Organize's 0–5V CV range is sized for sequencers (René, Pressure Points) and always overrides Shift."], ["Record combos", "Press REC: overdub current Splice (Time Lag Accumulation, S.O.S. sets live/loop blend). Hold REC + SPLICE: record a new Splice. Hold REC + tap SHIFT: Auto-Level. Actions fire on button RELEASE."]]}, {"t": "got", "title": "Morphagene — three traps", "items": ["The card is the storage: Reels are plain 32-bit/48k stereo .wav files (mg1.wav…) and the module is ALWAYS writing to it — a flashing SHIFT button means busy, so don't pull the card or stack up deletes.", "S.O.S. decides what records: full CCW = live input only, full CW = loop only. Forgetting it after an overdub means silently recording the wrong blend — and unpatched, it doubles as a crossfader/VCA.", "TLA drift is physics, not a bug: overdubbing with Vari-Speed below 1/1 forward eventually loses the signal, and above 1/1 (or Morph past 2:30) pitches layers upward out of range. Reset to init settings for clean 1/1 playback."]}]}, {"no": "15", "title": "MAKE NOISE STREGA", "idline": "Cortini's alchemical drone box, decoded: an oscillator (Tonic/Tones) activated into a feedback delay (Time/Decay) whose filter sits INSIDE the loop, with touch plates for hand-patching and a panel that names loss (Absorb) as a musical parameter.", "dev": "strega", "blocks": [{"t": "tab", "rows": [["Tonic · Tones", "Tonic is pitch: 20Hz–10kHz coarse, plus fine and a 1V/oct input. Tones selects which flavors are activated into the experiment. The triangle core and the unused sub harmonics each get their own output jack."], ["Time · Decay · Absorb", "A feedback delay wearing robes: Time is the drip rate into the filter, Decay the iterations (a handful to infinity), Absorb how much filtered substance is diminished each pass versus presented for blending."], ["Time's inputs — the two traps", "Time Modulation is NORMALLED to the Sub Harmonics out, so the delay wobbles itself by default — that seasick character is the normalling. Time UNITY CV is full-scale ±10V and unattenuated: be careful."], ["Filter — inside the loop", "Full CW passes everything to be decayed; CCW almost nothing. Because it's in the feedback path, every iteration re-filters: echoes age and darken as they dwell (the Echo-Verb and Wow-and-Flutter patches are built on this)."], ["Agitation generator", "A looping function: Speed from ~1 minute to audio rate, Angle leaning rise against fall. Begin/End is normalled gate-high (infinite cycling) — a dummy cable stops it. Output 0–6V; Speed has its own attenuated CV."], ["Touch plates", "Squares are Gateways (destinations), circles are Bridges (sources). Touch one of each and your skin is the patch cable, pressure the depth. External audio must be activated at its source — Strength (unity→20Vpp) and External Constant carry it in; CV 1 is its DC envelope, CV 2 the loop's own feedback voltage."]]}, {"t": "got", "title": "Strega — three traps", "items": ["Level first, always: start full CCW and bring it up — the feedback paths can lunge. Same discipline before patching output back to input for the annihilation move.", "Activation only gates the INTERNAL tones. External substance ignores it: level with Strength, blend with External Constant, and shape dynamics upstream — or patch CV 1 → Activation CV so the tones follow your playing instead.", "The self-modulation is default, not damage: Time wobbling (sub-harmonics normalling) and Activation Interference feeding the experiment back into itself are the factory patch. Null the combos/attenuverters to get a clean, still delay — then choose your chaos."]}]}, {"no": "16", "title": "MAKE NOISE RENÉ", "idline": "Three channels from two clocks — X and Y snake independently while the Cartesian channel is born from their relationship — stacked 64 states deep on the Z axis. All editing is real-time and non-destructive until STORE; programming René IS the performance.", "dev": "rene", "blocks": [{"t": "tab", "rows": [["Two clocks → three sequences", "X-CLK runs X/Red and moves C/Orange horizontally; Y-CLK runs Y/Green and moves C vertically. X and Y are independent Snakes; C is interdependent — its melody and gates emerge from how the clocks interlock."], ["Knobs play from MEMORY", "16 knobs serve 3 channels × 64 states, so positions are just an input device: a turned knob registers when the sequence reaches it. SCAN (FUN page) stamps all 16 instantly — also the quick way to copy a tuning across channels."], ["ACCESS + SLEEP", "Access-off locations are either skipped (SLEEP off — shorter loop) or rested on (SLEEP on — CV freezes a clock while GATES continue). A Cartesian sleep only wakes from the axis that caused it: free long rests."], ["FUN.MOD unpatched = hands", "RESET, CLK, RUNSTP, DIR all become touch-performance buttons when nothing is patched to the MOD input. RUNSTP and DIR are mutually exclusive per channel; MOD-derived clocks always emit triggers."], ["LATCH", "Press the current channel's button again: touched locations override ACCESS and GATE and always fire gates. Never stored, survives state changes with Z.ON — the built-in improvisation layer."], ["Z axis · states", "64 states in 4 banks (state LED: blue/orange/red/green). Z-MOD steps enabled states, Z-CV addresses them absolutely — but both only listen on the State Select page unless Z.ON is engaged on Global. MESH edits many states live; Multi-Paste (hold X → Sparkle Motion) stamps copies."]]}, {"t": "got", "title": "René — three traps", "items": ["Nothing persists except STORE (Global page, bottom-right pad, 8–10 s, sequencing halts): power-cycle without it and the evening's states are gone. Corollary: Mesh/Paste chaos is always revertible to the last STORE.", "Z-MOD/Z-CV silently dead? You're not on the State Select page and Z.ON is off — that's the gate for the whole third dimension. Also: Z-CV scaling is absolute, so disabling many states leaves dead zones, same as FUN.CV.LOC.", "The C channel inherits, not owns: no Snake page, FUN options mostly come per-axis from X and Y, its axis is ¼ the CV.LOC range, and with TRIG off its gate stays high until BOTH clocks drop — tied notes by design, not a stuck gate."]}]}, {"no": "17", "title": "MAKE NOISE DPO", "idline": "Two primary oscillators wired into each other: a bidirectional sine FM bus, a Mod Bus feeding Shape/Angle/Fold, and vactrols everywhere making every response slow and organic. The voice is FINAL — everything before it is plumbing you can interrupt with a cable.", "dev": "dpo", "blocks": [{"t": "tab", "rows": [["FM Bus — bidirectional", "A's sine modulates B while B's sine modulates A, one Index as master depth, per-input attenuators (lin + expo, both VCOs) as the mix. Index past 5:00 with attenuators past ~80% overdrives the bus lines. The key to controlled FM is attenuation."], ["Core button (VCO A)", "No LED: standard triangle core. Blue: Lock — weak sync to B, corrects tuning at integer ratios without changing timbre (use when A is the FM modulator). Pink: Hard Sync — B restarts A's cycle; sweep A above B (B ≥ ~100 Hz) for harmonic rakes. Amber: LFO — the Mod Bus's favorite."], ["Follow", "Full CW: A shadows B's 1V/oct so FM/sync ratios survive melodies. Backed off: vactrol lag makes every note change briefly dissonant before sliding into ratio (the Skronky FM move). CV patched → knob becomes its attenuator."], ["Shape → Angle → Fold", "Shape morphs sine → spike (noon, with phase-reversal/AM) → glitched triangle. Angle tilts the folder asymmetric — slow modulation reads as phase-shift + deep PWM. Fold's first ~30% is a VCA; past the threshold it ADDS lower-order harmonics: Buchla additive, the anti-filter that responds like one."], ["Mod Bus", "Hardwired source: A's sine. EXT SRC interrupts it (A's saw there transforms the folder's character). Three destinations with independent normalled attenuators, one Index — dynamic, CV-able master depth."], ["Outputs are choices", "A saw: aggressive, carries sync/FM sidebands loudest, unusually strong fundamental. A tri: politer sync, better Shape-mod food. Sines: clean FM, fundamental reinforcement. B square: asymmetrical + DC-coupled — clipping fodder and X-LOCK food. FINAL: the composed voice."]]}, {"t": "got", "title": "DPO — three traps", "items": ["STRIKE and the Fold-as-VCA zone are the percussion engine: a gate snaps Fold open to 100% and back. If FINAL seems quiet or dead, check whether Fold is parked below the ~30% threshold — that region is amplitude, not timbre.", "X-LOCK is phase-reversed on purpose: summing B with the VCO that locks it cancels — that's the amplitude-modulation trick, not a wiring fault. Knock B's frequency (Expo CV) to break lock and the level comes back.", "The buses are normalled, not fixed: any cable into Expo/Lin FM or Shape/Angle/Fold CV interrupts the internal routing. Silent FM or dead timbre modulation usually means a forgotten patch cable is starving a bus destination."]}]}, {"no": "18", "title": "MI STAGES", "idline": "Six segments that are whatever the cables say: one six-stage envelope, six independent utilities, or anything between. Types give segments personalities (ramp/hold/step), patched gates draw the group borders, and position — not switches — decides which way ramps travel.", "dev": "stages", "blocks": [{"t": "tab", "rows": [["Types & colors", "RAMP green — travels between voltages, pot = curve. HOLD yellow — sits at a level, pot = duration. STEP red — glides to a level (pot = glide) and WAITS for a trigger before the envelope may continue. Colors are the firmware's own palette."], ["Groups = patched gates", "Every patched GATE jack starts a new group; unpatched segments to its right join it. Gates into 1 and 5 → a 4-segment envelope plus a 2-segment one. Re-decided automatically whenever a cable moves."], ["Position rules", "A group's first ramp rises toward 8V, its last falls to 0V; holds and steps pin the levels their neighboring ramps travel between. Envelopes are sentences spelled with segment types — there is no attack/decay switch."], ["Loops", "Hold a type button ~1s to loop one segment; press first+last buttons together to loop a span. Inside a gated group, loops cycle while the gate is HIGH and release when it drops — a sustain that undulates."], ["Single-segment utilities", "Looping ramp, no gate = LFO (pot morphs the shape). Step + gate = sample-and-hold with glide. Hold = pulse stretcher / CV delay. Six ungrouped segments = six independent tools."], ["TIME/LEVEL CV", "Each CV input modulates whatever that segment's slider means right now — time for ramps/holds, level for steps. Sliders stop at 0V, but CV can push holds/steps down to −8V. Extra outputs in a group emit 8V→0V activity ramps per segment."]]}, {"t": "got", "title": "Stages — three traps", "items": ["\"My envelope stopped moving\" is usually a red STEP doing its job: steps trap the playhead until a trigger arrives. Great for gated sequencer hybrids, maddening if you forgot which segment is red.", "Only a group's FIRST output carries the envelope — patching output 3 of a six-segment group gives you its activity ramp, not the envelope. That ramp is a feature (per-stage modulation), not a fault.", "Ouroboros is real and hardware-triggered: loop the rear daisy-chain cable back on itself and Stages becomes a 6-harmonic oscillator (slider 1 pitch, pots = ratios, sliders = levels, gates = plucks). If a used module boots up 'wrong', check the back before reflashing."]}]}, {"no": "19", "title": "MAKE NOISE QPAS", "idline": "Four 12dB analog filter cores sharing one cutoff and one resonance, with two Radiate controls spreading the peaks per stereo side — all four filter types live at their own jacks simultaneously, and the I/O normalling makes any mono/stereo combination work.", "dev": "qpas", "blocks": [{"t": "tab", "rows": [["One FREQ · one Q · four peaks", "FREQ sets the shared cutoff, Radiate-L/-R spread each side's pair of peaks around it. FREQ 1 CV is attenuverted; FREQ 2 is full-depth and unattenuated. Q is shared too — it feeds the BP outputs back into the filter inputs."], ["Radiate normalling", "Radiate-R's CV input is normalled to Radiate-L's: one modulator animates both sides, each attenuverter setting depth and polarity. Invert one for opposite stereo motion — the peaks dance apart and back."], ["Q's secret zero", "Zero resonance sits near 9:00; fully counterclockwise is NEGATIVE resonance — peaks attenuated, not accentuated. High Q with low input Level lets self-resonance overpower the signal; Level is the balance."], ["LEVEL = pre-filter expo VCA", "VCA→VCF, backwards from tradition, so resonance character survives. Linear envelopes play it naturally; exponential ones (Maths) go hyper-snappy. Doubles as input drive, and often replaces a dedicated VCA."], ["I/O normalling", "R in normalled to L; L out alone = all four peaks mixed; patch R out and they split into pairs. Every mono/stereo combination works — except Smile Pass, which is stereo-only (its shifting topology would phase-cancel in mono). A dummy cable in an R output deliberately un-mixes the L side."], ["Pings & !!¡¡", "Direct coupled and pingable: triggers into the AUDIO inputs with Q up = plucked voice (FREQ is pitch, Q is decay). The unnamed !!¡¡ inputs take clock/gate/audio into most of the circuit at once, one per stereo side, two peaks each."]]}, {"t": "got", "title": "QPAS — three traps", "items": ["Smile Pass in a mono patch = silence or comb weirdness by design — it is the one output pair with no mono normalling. If SP seems broken, take both jacks.", "\"My filter got quiet and soft\" — check Q below 9:00: that's negative resonance actively dipping the peaks, a feature that reads like a fault if you expect zero at full counterclockwise.", "The dummy-cable moves are load-bearing: LP-R with a dummy un-mixes the left output for the Feedback Distortion (BP/HP-R → FREQ 1) and Spectral Crossfader patches. If a manual patch 'does nothing', the missing dummy cable is usually why."]}]}, {"no": "20", "title": "MAKE NOISE ERBE-VERB", "idline": "A modeless reverb where every acoustic lie is a knob: Size from coffin to heavens on one sweep, Pre-Delay divorced from Size and syncable to clock, Decay past 100% into growth, and a CV output that lets the room regulate itself.", "dev": "erbeverb", "blocks": [{"t": "tab", "rows": [["Size — the defining knob", "35 cu ft to 9.3 million, always all available (no modes). Landmarks: coffin full CCW · room noon · plate 1–2:00 · hall 3:00 · ambient 4:00 · heavens full CW. Size CV + attenuverter = morphing between spaces."], ["Pre-Delay · Tempo", "7–500ms of time-before-the-walls, independent of Size (unnatural on purpose). Clock at TEMPO makes it bipolar: divisions CW, multiples CCW, 1/12–12/1 with 1/1 at noon. Its CV is UNATTENUATED unity — pre-attenuate with Maths; audio-rate modulation = metallic tones."], ["Decay — past 100%", "0–120% reflection gain, infinity full CW: over-unity means the tail GROWS. Feedback-based, so it answers slow modulation best (long Maths envelopes, lazy Wogglebug, divided Pressure Points rows)."], ["Absorb = diffusion + damping", "Full CCW 0/0 · 10:00 full diffusion, no damping · full CW full/full. Diffusion = how fast density builds (percussion loves it, vocals don't); damping = rugs-and-velvet darkening. Effect scales with Decay."], ["Internal modulation", "Depth bipolar, minimum at noon: Cyclic CCW (cascaded chorus → doppler), Ergodic CW (random room shifts → granular), SHIMMER at full CW. Speed: fast = invisible smoothing for natural sustains, slow = audible swirl; syncs to TEMPO (1/48–9000 cps). Depth at noon → Speed does nothing."], ["Reverse · Tilt · CV Out", "Reverse plays the PRE-DELAY buffer backwards (button toggles, 1.5V gate is momentary; synced buffer up to 5.46s). Tilt is the LAST stage — see-saw EQ that never touches the feedback. CV Out is an envelope follower (0–10V) of the room's own energy."]]}, {"t": "got", "title": "Erbe-Verb — three traps", "items": ["Speed 'doing nothing' means Depth is at noon — minimum modulation is the center detent of a bipolar knob, not full CCW. Choose a side (Cyclic or Ergodic) before judging Speed.", "The PRE CV input has no attenuator: a full-range LFO there doesn't gently move the walls, it seasick-pitch-bends the whole room. Route modulation through a Maths channel first, on purpose or not at all.", "Runaway infinite Decay has a built-in cure: CV OUT → Decay CV with the attenuverter inverted (or → Absorb CV) makes the reverb duck its own feedback. If the wash never blooms at all, check Level — unity is at 3:00, not fully clockwise."]}]}, {"no": "21", "title": "MAKE NOISE TEMPI", "idline": "Six clocks that are all one clock: every channel is a multiple, division, or phase-cousin of the Leading Tempo, programmed by tapping (Human) or counting (Machine), stored 64 States deep, and steered patch-lessly by René over the Select Bus.", "dev": "tempi", "blocks": [{"t": "tab", "rows": [["Human vs Machine", "Human: TAP a channel button at the rate you want (min 2 taps; resolution 100/50/25% sets how strictly it snaps). Machine: HOLD PGM_A + tap n times = ÷n, PGM_B = ×n. Fine-tune: hold the channel button, press PGM_A/B to nudge — non-integer clocks included."], ["The doubler & the reset", "During coarse programming, pressing the OPPOSING PGM button doubles the value (÷2 → ÷4 → ÷8 → ÷16 → ÷32). A single tap while holding a PGM button returns that channel to 1:1."], ["Button colors", "Blue active · Red muted · Purple mod-enabled · Pink muted+mod. Muted channels still flash their clock and accept new programming — the live-performance cueing move."], ["MOD behaviors", "Shift: clock values rotate through mod-enabled channels like a shift register (CW/CCW/Random — 'RODENT mode'). Run/Stop: gate-follows mod-enabled channels; Run/Stop ALL ('James Cigler mode') resets everything on Run — the DAW-sync mode; Alt Run ('Robert A.A. Lowe mode') inverts for disabled channels. Both enabled: Select Gate shifts, MOD runs/stops."], ["States & Mutate", "64 States in 4 Banks (LED: blue/amber/pink/white). Hold A+B: recall · store · bank-recall · Copy · Paste · MUTATE (small deviations; compound by repeating). Select CV is absolute and overrides Gate stepping. Nothing survives power-off until Store (or Bank Edit's Store All)."], ["Leading Tempo · Select Bus", "Five tempo sources: stored, external clock (locks after 2 pulses), Tempo Bus, Ch1 tap (if enabled in Clock Edit), or the State pot/CV when tap is off. On the Select Bus Tempi ONLY FOLLOWS (Bank Edit button 3, Tempo LED green) — René leads, and its State changes, Mesh, and Multi-Paste all propagate."]]}, {"t": "got", "title": "Tempi — three traps", "items": ["The factory Bank A is a rhythm library, not junk data: dividers and multipliers in powers of 2, primes, integers, evens, odds, and Fibonacci, plus a phase demo and a non-integer drift étude in State 16. Overwrite freely — the factory restore combo (power on holding PGM_A+B+5) brings it all back.", "State changes are IGNORED while any programming page is open (Mute, Mod, Human, Machine, Phase) — modulation seeming dead usually means a page was left active. Exit the page and the queued changes land.", "Self-patching outputs to MOD or the Select inputs is encouraged; self-patching to the TEMPO input is a feedback loop that races to max or min tempo (harmless but startling) unless the looped channel is 1:1."]}]}, {"no": "22", "title": "MI TIDES", "idline": "One slope generator with three time-scales, three ramp behaviors, and four ways to project itself onto four outputs — envelope, LFO bank, clocked rhythm animal, or just-intonation chord machine, chosen entirely with two buttons.", "dev": "tides", "blocks": [{"t": "tab", "rows": [["Three ranges", "RANGE button: ⅛ Hz movements (green) · 2 Hz rhythms (yellow) · 130.8 Hz tones (red). FREQUENCY spans ±4 octaves around the chosen center."], ["Three ramp modes", "Center button: AD one-shot (green, ignores gate length) · looping/cyclic (yellow — LFO or oscillator) · AR (red — rises, holds while the gate is high, releases). Colors verified from the firmware palette."], ["Four output modes", "OUT MODE button re-wires the four outputs: LED off = four different waveshapes (SHIFT/LEVEL = attenuverter) · green = amplitude distribution (SHIFT routes the signal) · yellow = four copies shifted in time/phase · red = four related frequencies (polyrhythms at LFO rates, just-intonation chords at audio; SHIFT picks ratios)."], ["The timbre trio", "SLOPE = rise/fall ratio (attack/decay in envelope modes) · SHAPE = waveform character · SMOOTHNESS = bipolar low-pass (CCW) to wavefolder (CW). All three CV-able with attenuverters."], ["Clocking", "CLOCK patched: FREQUENCY becomes a tempo ratio, 1:1 at noon; low/mid ranges phase-lock even to shuffled rhythms. TRIG says when, CLOCK says how long — both patched gives clock-synced event lengths fired on demand."], ["V/OCT — no attenuverter", "The one CV input without a knob, on purpose: exact tracking. FM is the scaled frequency input with its attenuverter. Five attenuverters serve six jacks; the dashed lines on the panel show who connects to whom."]]}, {"t": "got", "title": "Tides — three traps", "items": ["SHIFT/LEVEL 'doing something weird' means you're in a different output mode than you think — its job changes completely with the mode LED (attenuverter / router / time-shift / ratio). Read the LED first.", "Only output 1 is the 'main' signal in shapes mode — the other three are different taps of the chain, not copies. If a modulation feels wrong, check which output the cable is actually in.", "In AD mode the gate LENGTH does nothing (one-shot fires on the rising edge); if your sustain vanished, you wanted AR (red). Conversely, drones stuck 'on' usually mean looping mode with nothing patched to TRIG."]}]}, {"no": "23", "title": "MAKE NOISE ECHOPHON", "idline": "A Tempophon-inspired pitch-shifting echo with TWO feedback loops on one bipolar knob: counterclockwise regenerates through the pitch shifter (spiraling repeats), clockwise regenerates straight (honest echo) — and a Freeze chamber that turns captured bars into playable instruments.", "dev": "echophon", "blocks": [{"t": "tab", "rows": [["Feedback — bipolar, two loops", "Noon is zero. CCW: Loop 1, around the pitch shifter — every repeat shifts again, spiraling up out of audibility or down into the subsonic. CW: Loop 2, traditional repeats. Bipolar CV crossfades the two architectures, draining the line at each zero-crossing (~4Hz LFO = pronounced; audio rate = subtle resonance)."], ["Depth = the pitch index", "A VCA for ALL pitch control (knob + both CVs): 7:00 none · noon subtle chorus · full CW the whole 4-octave harmonizing range. No shifting below ~9:00 — the 'my sequence does nothing' setting. Best modulated with linear envelopes."], ["Pitch 1 vs Pitch 2", "Pitch 1: ±4V with attenuverter — the vibrato/LFO input. Pitch 2: ±2V unattenuated, full range — the sequencer/keyboard input. Pitch knob full CCW for unipolar sequencers, noon for bipolar keyboards."], ["Echo Time · Tempo", "7ms–1.7s, exponential response. Clocked at TEMPO (≥1.5V, ≥6ms): divisions 1/16–3/4 below noon, 1/1 at noon, multiples 3/2–12/1 above — bounded by the 1.7s line (12/1 needs a ≤150ms clock). Echo Clock OUT emits the echo tempo as 4ms pulses."], ["Freeze", "Closes the chamber and holds the sound: Pitch still plays it, Echo Time edits it DESTRUCTIVELY, Feedback does nothing. The button outranks the gate input. Freeze + full Depth + Pitch 2 = the captured bar as a melodic instrument at unchanged tempo."], ["Patchable feedback loop", "FB OUT → external processing → VCA → FB IN. A ModDemix for ring-modded regenerations, an Optomix as the loop's gain stage — and always SOME final attenuator, or the loop won't tame. FB IN alone: inject a secret sound that only ever appears as an echo."]]}, {"t": "got", "title": "Echophon — three traps", "items": ["Pitch CV 'not working' is almost always Depth parked below 9:00 — Depth gates every pitch source, knob included. Set it first, then sequence.", "Below 20ms of Echo Time you're not hearing 'no echo' — you're hearing a comb filter, with Feedback tuning which harmonics ring. A feature (Digicello grows a bowed voice from it), not a malfunction.", "While frozen, Feedback does nothing and Echo Time rewrites the buffer — if a frozen loop 'broke', the Echo Time knob was touched. And the Freeze gate can't unfreeze what the button froze."]}]}, {"no": "24", "title": "MAKE NOISE WOGGLEBUG", "idline": "Grant Richter's descendant of the Buchla 265 Source of Uncertainty: a feedback system where the Woggle circuit chases the Smooth/Stepped circuit, kicked along by a clock — three flavors of random CV, random gates, three misbehaving VCOs, and a documented tendency to lock up and need waking.", "dev": "wogglebug", "blocks": [{"t": "tab", "rows": [["The chase", "Stepped jumps on each clock · Smooth is its lagged shadow · Woggle quivers after both, arriving late forever (the Woggle knob sets how quickly it catches up — clockwise slower). Everything interacts; the sections are pedagogy, not isolation."], ["Ego/Id", "Unpatched: sets the range of probable values — CCW clusters them. With a signal at EGO: balances your material against the internal source, so a sequence gets randomized by degrees ('following' patches). Audio into Ego + audio-rate clock + Ego/Id full CCW = bit-crushing at the Stepped out."], ["Speed/Chaos — one knob, two jobs", "Internal clock rate AND the Smooth lag processor: slow is smooth, fast is jittery. Range 1 min/cycle to ~40Hz; the +8V-normalled Speed CV attenuator extends to ~200Hz, where the CV outs become audible noise. External Clock input separates rate from smoothness."], ["Disturb", "Manual sample-and-hold: press to sample, hold to pause the outputs. With Speed past 3:00, press-and-hold 'kills' the bug — voltages hang until release. Equal parts panic button and instrument."], ["Outputs to know apart", "INT CLK: the internal clock, immune to External Clock and Disturb — always available as a master. BURST: random gates on the system clock's grid, shaped by Stepped/Smooth/Woggle. Influence (input): one jack FMing both VCOs, feeding the Ring-Mod, and level-shifting Woggle CV."], ["Audio outs", "Smooth VCO: the new Sharktooth wave · Woggle VCO: square · Ring-Mod: Smooth × Woggle × Influence audio — digital, messy, best fed SIMPLE waveforms ('it gets messy, real fast' is the manual's own warning)."]]}, {"t": "got", "title": "Wogglebug — three traps", "items": ["Lock-up is documented behavior, not damage: the feedback system can find equilibrium and freeze the CVs while the VCOs drone. Adjust nearly any control — or press Disturb — to wake it.", "Changes are often NOT immediate: sub-circuits answer each other in turn, so a knob move can take a few clock cycles to fully land. Patience is part of the interface.", "The two clock outputs are different animals: the System Clock (and its LED) follows an external clock; INT CLK never does. Multing the wrong one is how a 'synced' patch quietly drifts."]}]}, {"no": "25", "title": "MI WARPS", "dev": "warps", "idline": "A meta-modulator: eight ways for two signals to collide — crossfade, fold, two ring mods, XOR, comparators, and a 20-band vocoder — with an internal carrier that turns it into a voice, and a firmware-verified frequency shifter hiding behind a secret handshake.", "blocks": [{"t": "tab", "rows": [["The algorithm ring", "Crossfade (constant-power) · wavefolder on the sum · diode and clean ring mod · bitwise XOR · comparators (octave-pedal flavor) · vocoder (20 envelope-follower bands). TIMBRE is the intensity dial WITHIN each mode — fade position, fold depth, formant shift."], ["INT.OSC repurposes Level 1", "Button cycles the internal carrier's waveform (LED color = which). While on, Level 1 knob/CV become the carrier's FREQUENCY at 1V/oct — not amplitude. Level 2 stays the modulator's level, with overdrive at the top."], ["Vocoder roles", "Modulator = the mouth (its 20-band analysis imposes), carrier = the voice box (what speaks). Horn into modulator, rich carrier from INT.OSC or the DPO, Timbre shifts formants without touching pitch."], ["AUX out", "The raw internal-oscillator waveform, or the plain carrier+modulator sum when the oscillator is off — untreated ingredients for parallel mixing."], ["The easter egg (firmware-verified)", "Timbre and both Level pots at zero, then step ALGORITHM to 2-4-3-6-1-5 pressing the button at each: a FREQUENCY SHIFTER with its own 10-color palette. The big knob becomes the shift; persists through power-down; repeat the handshake to exit."]]}, {"t": "got", "title": "Warps — three traps", "items": ["Level 1 'not controlling volume' means INT.OSC is on — the knob is now the carrier's pitch. The green LED is the tell.", "XOR and comparator modes sound broken with complex material on purpose — they operate on raw bits and thresholds. Feed them simple waves for pitched results, or lean into the hash.", "If the module boots into strange inharmonic behavior, the easter egg was left ON (it persists) — run the handshake again rather than reflashing."]}]}, {"no": "26", "title": "MAKE NOISE XPO", "dev": "xpo", "idline": "A stereo prismatic oscillator: one analog core split into five mono waves and three simultaneous stereo timbre engines (PWM, Vari-Timbre, wavefolding), with per-side Modulate controls that share the QPAS's one-modulator-both-sides normalling grammar.", "blocks": [{"t": "tab", "rows": [["Five mono taps", "Sine (clean FM food, fundamental glue) · triangle (the core) · saw (subtractive classic) · spike (thin, buzzy, Music-Easel lineage) · SUB (a mix of lower-octave squares — and it's normalled into the Linear FM input)."], ["Sub-harmonic FM for free", "With nothing patched to FM IN, the sub feeds it — FM Depth becomes a voltage-controlled timbre knob. Patch anything into FM IN and you take over."], ["Three stereo engines", "PWM: 0%→square→~99% per side via Modulate. Vari-Timbre: CENTER crossfades sine→saw (Buchla 158/258 style), Modulate cuts the triangle in per side. Wavefold: zero to five folds per side, Center shaping the fold point."], ["Modulate-L/R normalling", "R's CV input is normalled to L's: one LFO animates both sides, attenuverters set depth AND polarity per side — invert one for counter-breathing stereo. Same grammar as QPAS Radiate."], ["Mono = L minus R", "Take only a pair's Left jack and it carries Left summed with an INVERTED Right — modulation makes phasing, and Vari-Timbre in mono can produce the manual's 'elusive Bat waveform.'"], ["Pitch plumbing", "TWO summed V/Oct inputs (melody + transposition), expo FM with attenuverter, a distinctive 'medium sync' input (reset window between soft and hard — sweeps ripple instead of tear), and a fine-tune spanning 1.75 octaves."]]}, {"t": "got", "title": "XPO — three traps", "items": ["A 'silent' PWM output is Modulate parked at an extreme — 0% and 100% pulse width are both silence; the wave lives between.", "Wavefold outputs near Modulate full CCW are functionally silent by design — the folder's gain starts at nothing. It's a fade-in, not a fault.", "Center does nothing on the PWM pair — if the knob seems dead, you're listening to the one engine that ignores it."]}]}, {"no": "27", "title": "4MS ENSEMBLE OSCILLATOR", "dev": "enosc", "idline": "Sixteen oscillators locked to a scale: Root and Spread move them BEFORE quantization (crossfading between allowed notes, never wrong), Pitch and Detune bend AFTER — with two waveshaping stages, cross-FM, learnable scales, and a Freeze that anchors harmony while timbre keeps moving.", "blocks": [{"t": "tab", "rows": [["Pre vs post quantization", "Root (1V/oct jack, −2V to +6V) and Spread (unison → fanned) slide oscillators around the scale grid, crossfading between notes. Pitch transposes the whole grid; Detune bends its lines. Wrongness is only possible after the quantizer."], ["Between two notes", "An oscillator landing between scale notes plays BOTH, volume-weighted by proximity. The Crossfading shift feature sets how steep that blend is."], ["Shaping stages", "TWIST (Ramp · Pulsar · Crush) bends phase → WARP (Fold · Cheb · Segment) reshapes amplitude → CROSS FM (Down · All · Up) sets who modulates whom. Balance mixes root against the rest."], ["Scales as chords or timbres", "30 slots in 3 groups; notes can be spaced by ANY interval over ANY range — a scale can be an overtone series. Spread narrow = one rich waveform; wide = a chord."], ["Learn mode", "Tap Learn (red), add notes by knob (Learn+Add Note, Fine Tune, Delete Note) or by keyboard (CV→Pitch, gate→Learn). Tap to save (green flash). Hold 4s to restore factory — no undo. Exiting freezes knobs until returned to position (Freeze button flashes)."], ["Freeze & shift features", "Freeze holds a subset's PITCH (root / bottom half / odds — per Freeze Mode) while Twist/Warp/FM/Balance stay live. Hold Freeze (Shift) + turn: # Oscillators (1–16), Stereo Mode, Freeze Mode, Crossfading. Out A alone = mono sum."]]}, {"t": "got", "title": "Ensemble Oscillator — three traps", "items": ["Sound 'stuck' after Learn mode is the knob-freeze protection: turn Root and Pitch until the Freeze button flashes green — values un-freeze only when knobs pass their stored position.", "A 'detuned' ensemble that won't clean up is post-quantization Detune, not tuning — zero it before recalibrating anything.", "Holding Learn too long (4s) silently overwrites the slot with the factory scale — there is no undo; save custom scales you love to more than one slot."]}]}, {"no": "28", "title": "4MS SPHERICAL WAVETABLE NAVIGATOR", "dev": "swn", "idline": "Six wavetable channels navigating a 27-waveform cube — Depth, Latitude, Longitude painted as RGB on the light ring, Browse snaking through it all — with six type-switchable LFOs that double as envelopes and clocks, chord Spread on the Transpose knob, and recordable Spheres.", "blocks": [{"t": "tab", "rows": [["The Sphere", "27 waveforms in a 3×3×3 cube; navigation morphs continuously and wraps at the edges. Ring hue shows position: red = Depth, green = Latitude, blue = Longitude — matching colors, matching timbres."], ["Global vs local", "Every nav knob affects all channels — unless one or more channel BUTTONS are held, which scopes the turn to those channels. Fine button = small moves. Push-turn gestures: Browse = Sphere select, Depth = Dispersion, Latitude = Dispersion Pattern, Longitude = WT Spread, Transpose = chord Spread."], ["Dispersion", "Scatters the six channels in different directions from a common point — and wraps, so far enough is together again. Pattern picks the scatter geometry. Both CV-able."], ["Six LFOs, three types", "Shape (waveform out) · Gate (high above 50%) · Trigger (pulse per rising crossing — clocks, or rhythmic streams from complex shapes). LFO→VCA turns them into per-channel envelopes; Clock In syncs; audio-rate is allowed."], ["Five channel modes", "White Mute · pink Note · purple Keyboard · red CV/Gate · yellow CV/Gate/Sustain. Note mode: envelopes fire when a channel's (scale-quantized) note CHANGES — slow LFOs into 1V/oct jacks compose by drift."], ["Spheres of your own", "Sphere Recording Mode captures audio (Waveform In) into the cube; SphereEdit builds them on a computer; 12 built-in + up to 108 user. Presets store everything, loadable over the Select Bus."]]}, {"t": "got", "title": "SWN — three traps", "items": ["A knob 'doing nothing' is usually scoped: a channel button held earlier locked navigation to that channel, or the VCA/1V-oct switch has the channel jacks meaning the other thing.", "Note mode with the No-Quantization scale disables automatic envelope firing entirely — silent channels there are waiting for button presses, not broken.", "The light ring is state, not decoration: matching hues mean matching waveforms — if two channels sound identical, look before assuming a bug."]}]}, {"no": "29", "title": "DEATH BY AUDIO ROOMS", "dev": "rooms", "idline": "A stereo reverberator with six rooms — ROOM, DIGIT, PEAK, GATE, WAVE, GONG — where FREQ and DEPTH are re-hired by every mode, TIME alone keeps its job, and an ALT footswitch swaps in a whole second scene of settings.", "blocks": [{"t": "tab", "rows": [["The knob contract", "TIME = reverb time in all six modes. FREQ and DEPTH are mode-dependent: ROOM (decay tone / pre-delay) · DIGIT (delay time / feedback) · PEAK (filter freq / resonance) · GATE (reverb tone / gate time) · WAVE (mod speed / mod depth) · GONG (modulator freq / bit depth + ring mod)."], ["ALT = a second scene", "The ALT footswitch swaps the big knobs for the F·D·T mini knobs — two full settings for Freq, Depth, Time, one stomp apart. Expression control only works in ALT mode, driving Freq or Time per the side switch, with its floor set by the corresponding knob."], ["Cascading stereo", "Only IN R (marked mono): dry splits to both outputs. Add IN L: clean L/R stay on their own sides. The effected signal always cascades into an expanded stereo image — the wet field is never mono."], ["Gain to burn", "DRY and FX each run −inf to 20x (~+26 dB), independently — a parallel mixer with muscle. Wet-only sends, boosted swells, or FX-as-drive into the next pedal are all on the table."]]}, {"t": "got", "title": "Rooms — three traps", "items": ["Expression pedal 'not working' is almost always the layer: it is only active in ALT mode, and only on the parameter the side switch selects.", "FREQ or DEPTH 'doing something weird' means you are remembering a different mode's table — check the selector before the knob.", "With 20x gain on two knobs, a polite reverb can clip whatever follows it; when downstream distorts, suspect DRY/FX staging before the amp."]}]}, {"no": "30", "title": "HOLOGRAM CHROMA CONSOLE", "dev": "chromaconsole", "idline": "Four re-orderable modules — Character, Movement, Diffusion, Texture — each holding five effects, with button-pair menus (secondary, gesture, FX setup, copy/save), recordable knob loops, and a footswitch that is secretly a 30-second looper.", "blocks": [{"t": "tab", "rows": [["The grid", "Character (drive · sweeten · fuzz · howl · swell) → Movement (doubler · vibrato · phaser · tremolo · pitch) → Diffusion (cascade · reels · space · collage · reverse) → Texture (filter · squash · cassette · broken · interference). Press a button to descend effects; hold to bypass that module; FX SETUP (A+D) reorders the chain."], ["Button-pair grammar", "A+B secondary controls (teal; knobs become their gray-letter functions; hold to reset) · C+D gesture recording (white) · A+D FX setup (blue) · B+C copy/save (80 presets: 4 banks × 20, auditioning as you scroll)."], ["Gesture", "Looping knob recordings: buttons blush red while a column records; tap tempo re-clocks finished gestures, so a slow sweep can replay faster than hands. Moving a recorded knob in live mode deletes just that loop; hold C+D deletes all."], ["Capture", "Hold TAP: records while held, plays on release. Short grabs = blue sustainer pads with overlapping fades; longer = green loops. Pre/post-FX routing set in FX SETUP via MIX, saved per preset; the recording itself never saves."], ["Drift", "Movement and Diffusion effects each carry a bespoke instability control — vibrato warps toward random tape-warble, collage spawns double-speed loops, space smears pitch through the reverb. Dial the malfunction, per effect."], ["Dual bypass", "From FX SETUP, hold BYPASS: blinking-yellow modules obey the footswitch, solid-yellow ones ignore it. Double-tap BYPASS then drops the whole pedal. One pedal, two stompable halves."]]}, {"t": "got", "title": "Chroma Console — three traps", "items": ["Knobs 'doing the wrong thing' usually means a menu is open — teal is secondary, white is gesture; A+B or a BYPASS press returns to live.", "A parameter that moves by itself is a recorded gesture; grabbing the knob in live mode overwrites-by-deleting that recording — sometimes you wanted that, sometimes not.", "CAPTURE loops vanish on preset change or a single TAP press — they are ephemeral by design and are never stored with a preset."]}]}, {"no": "31", "title": "CHASE BLISS MOOD MKII", "dev": "moodmk2", "idline": "An always-listening Micro-Looper and a real-time Wet channel joined at one CLOCK — the sample rate that sets tone, loop length, and effect time at once, stepping in harmonized musical intervals.", "blocks": [{"t": "tab", "rows": [["Two channels, one clock", "Left column = Wet (Reverb · Delay · Slip). Right = Micro-Looper (Stretch · Tape · Env). Center is shared: MIX, CLOCK (2k–64k sample rate), ROUTING, PRESETS toggle. 64k→32k half-speeds the loop AND the wet effects, musically."], ["Fishing for music", "The looper has no stop command: bypassed = continuously recording, engage = keep what you just played, hold = overdub. Length comes from CLOCK. Bypassing again erases-and-rerecords — a replace function and a resampler in one."], ["Wet modes", "Reverb: TIME = decay+size, MODIFY = smear (min multi-tap delay → max washed reverb). Delay: MODIFY = feedback, piling like a looper at max. Slip: continuous auto-sampler, MODIFY = speed/direction in semitone steps. FREEZE (hold left switch): pad · looping echo · repeating tone."], ["Looper modes", "Env: audio-detected slice repeats — crank sensitivity to time-stretch by touch. Tape: speed/direction ±4x in octave steps, LENGTH shrinks the loop. Stretch: slice-crawling; MODIFY at noon freezes progress entirely."], ["What gets recorded", "Overdubs print ONLY the clean input (wet would feed back). But the always-listening state records the Wet channel regardless of routing — the Trail Catcher: flick the looper off/on to bake reverb tails into the loop."], ["The hidden layer", "Hold both footswitches: SYNC (bidirectional — loop follows wet, or wet steps to the loop), stereo width, direct micro-loop blend, tone, fade, loop length, balance, spread solo, ramp waveform. Triple-tap both switches = true bypass (red LEDs, listening pauses)."]]}, {"t": "got", "title": "MOOD MkII — three traps", "items": ["The loop that 'came out wrong' was set by CLOCK, not your punch timing — the looper keeps the most recent window, sized by sample rate.", "Wet effects audibly present during overdub are NOT being recorded — only clean input prints; capture wet sound via the always-listening state instead.", "Silence plus three red LEDs is the true-bypass state — the always-listening looper is off until you tap a footswitch to exit."]}]}, {"no": "32", "title": "CHASE BLISS BAD MOOD", "dev": "badmood", "idline": "MOOD's skeleton with mischievous fillings: Soup/Relay/Flip on the wet side, Burst/Radio/Mask in the looper, the channels cross-modulating each other, and a GLUE saturator/destroyer bonding the whole chain.", "blocks": [{"t": "tab", "rows": [["Wet modes", "Soup: resynthesizes what passes through — unnatural ambience, best with CLOCK rolled back, MODIFY pushing toward openly synthetic. Relay: pick an exact repeat count, every echo at equal volume — old and new indistinguishable. Flip: the chordcaster — 4ths/5ths/octaves spread across time by its lag."], ["Looper modes", "Burst: the loop becomes an up-to-8-step sequence (each detected 'unique sound' = a step), scrambled when playing crosses the threshold; overdubs print into the loop underneath, not the pattern you hear. Radio: five stations (Tape · Ambient · Orchestral · Shoegaze · Dance) reinterpreting one recording, MODIFY scanning, LENGTH per-station. Mask: threshold-based disguise; MODIFY at min = the pure loop."], ["Channels that interfere", "CROSS (hidden, on TIME) sets dynamic amplitude+frequency modulation; INPUT MOD picks the source — one channel shakes the other, or your input rattles both."], ["GLUE and friends", "Hold both footswitches (green LEDs): GLUE on CLOCK (end-of-chain saturator/destroyer), EQ, FADE, BLEND, SYNC (bidirectional, MOOD's grammar), SPREAD solo, BALANCE. Triple-tap both = true bypass, red LEDs."]]}, {"t": "got", "title": "Bad Mood — three traps", "items": ["Burst overdubs landing 'in the wrong place' are working as designed — you record into the underlying micro-loop while hearing the sequence built from it.", "Radio between stations is deliberately interference; sweep MODIFY until the static parts to find each station's clean spot.", "Soup sounding harsh and glittery is a CLOCK position, not a fault — the manual's own preference is CLOCK rolled back."]}]}, {"no": "33", "title": "CHASE BLISS LOST + FOUND", "dev": "lostfound", "idline": "Twelve effects behind six selectors — bidirectional MODIFY knobs choosing A or B with a null at noon — two channels routable L→R, parallel, or L←R, synced TIME subdivisions, and a hidden layer of ALT, SPILL, and GLUE.", "blocks": [{"t": "tab", "rows": [["The twelve", "Left: Reverb (Slow-verb / Useful Ambience) · Pitch (Orchestral Swell / Pitch Repeater) · Warp (Pinging Phaser / Spectral Modulator). Right: Delay (Tape Echo / Grain Tumbler) · Synth (Impulse Synthesizer / Sympathetic Resonator) · Bend (Ensemble Expander / Gen Lite). MODIFY left of noon = A, right = B, noon = nothing (GLUE alone)."], ["Routing × BLEND", "L→R series: BLEND mixes the right effect. L+R parallel: BLEND balances the channels. L←R series: BLEND mixes the left effect. SPILL (hidden) feeds the second effect in series your dry signal too."], ["Synced TIME", "Both TIME knobs step through tempo subdivisions by default — adjust freely, stay in time. Tap tempo: both switches twice, left taps, right exits; hold a switch + its TIME to set that channel's subdivision; turning TIME normally exits tap tempo."], ["Hold-bypass secondaries", "Each mode's footswitch hold does something native: reverbs FREEZE, Tape Echo/Grain Tumbler go INFINITE, phaser/Spectral PAUSE, Ensemble goes RANDOM, Gen Lite TAPE-STOPs at TIME's speed, the Resonator locks its tracked pitch."], ["ALT — the third knob", "Hidden option on TIME: diffusion for the reverbs, tape stability, chorus voice count, resonator octave, repeat count, crinkles-and-snags. Alongside it: GLUE (compressor/saturator), EQ, per-channel SPREAD."], ["SWAP dips", "L SWAP / R SWAP put one channel's six effects on both sides — two series reverbs, resonator into ensemble ('Synth Tower'), echoing synths. Power-up holds: left switch = global dry kill; right switch + MIX = per-preset wet volume."]]}, {"t": "got", "title": "Lost + Found — three traps", "items": ["MODIFY at noon is silence by design — the null between effect A and effect B, meant for hearing GLUE alone; nothing is broken.", "TIME snapping between values is the default sync behaving — it steps in subdivisions; free-run is a preference away if you want continuous sweep.", "No dry signal anywhere usually means the power-up dry-kill hold was triggered once — it is remembered globally until repeated."]}]}, {"no": "34", "title": "CHASE BLISS REVERSE MODE C", "dev": "reversemodec", "idline": "An Empress-collab tribute to the Superdelay's mode C: three echo voices moving in different directions — forward, reverse, reverse octave — split by OFFSET, mixed by BALANCE, and stepped one-by-one by a voice sequencer.", "blocks": [{"t": "tab", "rows": [["The three voices", "Forward, reverse, and a reverse octave (up or down per OCTAVE TYPE; middle position allows both, sequencer-only). BALANCE's left half solos/blends voices one at a time; its right half plays all three and re-mixes them."], ["OFFSET = second time knob", "At min all voices stack on the TIME knob's setting; turning up splits each onto its own delay time, still linked to TIME/tap. Four well-synced targets in the sweep, smooth asynchronous ground between them."], ["Footswitch quirk", "TAP/LOOP is the LEFT switch (tap tempo; hold = capture the moment and repeat infinitely). BYPASS is the RIGHT (hold = half sample rate: max time 4.19s → 8.38s, mild lo-fi, existing echoes drop to half speed). LATCH dip makes holds stick."], ["Feedback covenant", "Max FEEDBACK never runs away — stable infinite build-up or long melting decay by setting. FILTER: clockwise cuts lows, counter-clockwise cuts highs, noon is flat."], ["Modulation", "SYNC/OFF/FREE × VIB/TREM/FREQ, each with an alternate flavor on the MOD TYPE dip (chorus, plucky ramp-down trem, downward-spiral shifter). Depth and rate are hidden options (OFFSET/BALANCE while both switches held) — rate reaches audio-rate texture. SWAP dip trades the surface and hidden pairs."], ["The voice sequencer", "RUN steps continuously at a synced subdivision (16x–1/8 on TIME, hidden); ENV steps only when input is present. Default four-step cycle: forward, octave up, octave down, reverse. BALANCE-muted voices REST (silent slots) or SKIP (shorter cycle); FADE TYPE picks instant or smooth steps."], ["FEED TYPE spirals", "Octave outside the feedback loop = one steady shift; inside = every pass shifts again, echoes ascending or descending continuously. SPREAD hard-pans forward vs reverse voices; dry kill = hold TAP at power-up."]]}, {"t": "got", "title": "Reverse Mode C — three traps", "items": ["Muscle memory from the other Chase Bliss pedals will betray you: TAP is the LEFT footswitch here and BYPASS the right — holding the wrong one loops when you meant lo-fi, or vice versa.", "A 'missing' voice is usually BALANCE's left half doing its job — it solos one voice at a time; the all-three territory is the right half of the knob.", "Everything suddenly slow, grainy, and long means the half-sample-rate hold latched (LATCH dip on) — tap BYPASS rather than reaching for TIME."]}]}, {"no": "35", "title": "RIG DOCTRINE — ONE CLOCK, WARPED ON PURPOSE", "idline": "", "dev": null, "blocks": [{"t": "fig", "svg": "<svg style=\"width:100%;height:auto\" viewBox=\"0 0 660 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"IBM Plex Mono,monospace\" font-size=\"10\">\n  <rect x=\"270\" y=\"12\" width=\"120\" height=\"34\" rx=\"8\" fill=\"#1A1F27\" stroke=\"#FF8A3D\"/>\n  <text x=\"330\" y=\"33\" fill=\"#FF8A3D\" text-anchor=\"middle\">M8 · MASTER</text>\n  <g stroke=\"#8B93A1\" stroke-width=\"1.6\" fill=\"none\" stroke-dasharray=\"5 4\">\n    <path d=\"M300 46 C230 70 160 70 120 88\"/>\n    <path d=\"M360 46 C430 70 500 70 540 88\"/>\n    <path d=\"M330 46 V88\"/>\n  </g>\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\">\n    <rect x=\"52\" y=\"88\" width=\"136\" height=\"32\" rx=\"7\"/><rect x=\"262\" y=\"88\" width=\"136\" height=\"32\" rx=\"7\"/><rect x=\"472\" y=\"88\" width=\"136\" height=\"32\" rx=\"7\"/>\n  </g>\n  <g fill=\"#E9E4D6\" text-anchor=\"middle\" font-size=\"9.5\">\n    <text x=\"120\" y=\"108\">MATRIARCH · MIDI</text><text x=\"330\" y=\"108\">MOTHER-32 · MIDI</text><text x=\"540\" y=\"108\">MICROCOSM · MIDI</text>\n  </g>\n  <g stroke=\"#45D6BE\" stroke-width=\"2\" fill=\"none\"><path d=\"M330 120 V140\"/><path d=\"M330 156 H240 M330 156 H420\"/><path d=\"M330 140 V156\"/><path d=\"M240 156 V170 M420 156 V170\"/></g>\n  <g fill=\"#1A1F27\" stroke=\"#2A313C\"><rect x=\"186\" y=\"168\" width=\"108\" height=\"20\" rx=\"6\"/><rect x=\"366\" y=\"168\" width=\"108\" height=\"20\" rx=\"6\"/></g>\n  <g fill=\"#E9E4D6\" text-anchor=\"middle\" font-size=\"9.5\"><text x=\"240\" y=\"182\">MATHS (warp)</text><text x=\"420\" y=\"182\">DFAM · ADV/CLOCK</text></g>\n  <text x=\"330\" y=\"134\" fill=\"#45D6BE\" font-size=\"8.5\" text-anchor=\"middle\">gate / clock out — the CV bridge</text>\n  <g fill=\"#5A6270\" font-size=\"8.5\" text-anchor=\"middle\">\n    <text x=\"120\" y=\"132\">arp/seq subdivides · SHIFT = triplets</text>\n    <text x=\"540\" y=\"132\">grid + quantized loops</text>\n  </g>\n</svg>", "cap": "Dashed = MIDI clock, solid = CV. One brain; a bridge into voltage; elasticity inserted in the middle where you want it."}, {"t": "tab", "rows": [["Pick ONE master clock", "Everything else follows. Two conductors = drift and phantom flams you didn't write."], ["Insert Maths between clock and drums", "Division, pulse delay, or a modulated cycling EOC — straight groove in, drunken drums out. Elasticity is a device you insert, not a setting."], ["Burst fast triggers → DFAM ADV/CLOCK", "It sprints through steps — a ratchet fill made of sequence itself. The DFAM never argues; it just reads faster."], ["Leave the Microcosm unclocked (ambient)", "Its patterns float free of the grid — texture instead of rhythm. Tight vs loose is a choice, not an accident."]]}]}];

const CORE_DEVICES = [
  {
    id: "matriarch",
    name: "Moog Matriarch",
    maker: "Moog",
    kind: "Semi-modular",
    items: [
      {
        id: "loc-m-osc", kind: "locate", zone: "osc", tags: [],
        q: "Tap where you'd reach to detune oscillator 2 against oscillator 1.",
        why: "Fourth section from the left: four oscillator columns, each with OCTAVE, FREQUENCY, and WAVEFORM. Osc 2–4's frequency knobs offset against osc 1 — beating drones start right here.",
      },
      {
        id: "loc-m-filter", kind: "locate", zone: "filter", tags: [],
        q: "Tap where you'd reach to darken the entire voice.",
        why: "Dead center of the panel: the dual ladder filter with its big CUTOFF knob, two RESONANCE knobs, and SPACING. The most-grabbed knob on the instrument sits mid-panel where your hand naturally rests.",
      },
      {
        id: "loc-m-env", kind: "locate", zone: "env", tags: [],
        q: "Tap where you'd reach to make notes swell in slowly instead of snapping on.",
        why: "The ENVELOPES section — two ADSR columns side by side, labeled FILTER (left) and AMPLITUDE (right). The AMPLITUDE column's ATTACK is the front edge of every note's loudness.",
      },
      {
        id: "loc-m-delay", kind: "locate", zone: "delay", tags: ["ambient"],
        q: "Tap where you'd reach to smear the voice out into space.",
        why: "Second-to-last section on the right: the stereo analog delay, just before OUTPUT. The panel reads left-to-right like the signal flows — sources on the left, space at the end.",
      },
      {
        id: "loc-m-lfo", kind: "locate", zone: "mod", tags: [],
        q: "Tap the section that supplies the main LFO to the rest of the panel.",
        why: "MODULATION, second from the left: the primary LFO with six waveforms, plus the NOISE and S/H outputs. (A second, simpler LFO hides in the UTIL 2 strip mid-panel.)",
      },
      {
        id: "loc-m-arp", kind: "locate", zone: "arpseq", tags: [],
        q: "Tap where you'd reach to set the built-in 256-step sequencer running.",
        why: "Far left: ARP/SEQ — rate, direction, and pattern controls, with transport buttons down on the left-hand controller by the wheels. Sequencing lives at the very start of the panel.",
      },
      {
        id: "m1", kind: "mc", zone: "osc", tags: [],
        q: "With no cables patched, how many notes can the Matriarch play at once — and how?",
        options: [
          "4-note paraphonic — four oscillators share one filter/VCA path",
          "4-voice polyphonic — each oscillator has its own filter and VCA",
          "2-note duophonic — oscillators split into fixed pairs of two",
          "Monophonic — all four oscillators always stack on one note",
        ],
        a: 0,
        why: "The Matriarch is 4-note paraphonic. All four oscillators pass through the same filter and VCA path, which is why held chords swell and articulate together. Paraphony can be set to MONO, DUO, or QUAD allocation.",
      },
      {
        id: "m2", kind: "mc", zone: null, tags: [],
        q: "What does inserting a patch cable into most Matriarch input jacks do?",
        options: [
          "Breaks that jack's normalled connection and substitutes your signal",
          "Sums your signal with the internal one at unity gain — both sources feed the destination together",
          "Nothing until the corresponding routing switch is flipped",
          "Mutes that section until a matching output is also patched",
        ],
        a: 0,
        why: "The core semi-modular rule: inputs are pre-wired internally ('normalled'), and a cable interrupts that wiring. Unpatch to restore stock behavior. When a sound mysteriously changes, audit your cables first.",
      },
      {
        id: "m3", kind: "mc", zone: "env", tags: [],
        q: "The two ADSR columns are labeled FILTER and AMPLITUDE. With nothing patched, which one opens the VCAs when you play a note?",
        options: [
          "AMPLITUDE — the right column is normalled to both VCAs",
          "FILTER — the left column handles cutoff and loudness together",
          "Neither — the raw gate opens the VCAs directly",
          "Both — the two envelopes sum before reaching the VCAs",
        ],
        a: 0,
        why: "Each envelope owns one job: FILTER sweeps the cutoff, AMPLITUDE shapes loudness through the VCAs. Knowing which column you're touching tells you which ATTACK knob you're actually hearing. (Bonus: in SPLIT VCA mode, the Filter EG drives VCA 1 / left and the Amplitude EG drives VCA 2 / right.)",
      },
      {
        id: "m4", kind: "mc", zone: "filter", tags: [],
        q: "Setting the filter MODE to SERIES routes the two filters how?",
        options: [
          "High-pass into low-pass — the overlap forms a band-pass",
          "Low-pass into low-pass — a steeper 8-pole slope",
          "Low-pass into high-pass — a notch where they overlap",
          "Each filter feeds its own oscillator pair independently",
        ],
        a: 0,
        why: "SERIES chains the HP filter into the LP filter. The overlap of the two cutoffs forms a band-pass — sweep them together (SPACING sets their offset) for vocal, hollow midrange tones one ladder can't make alone.",
      },
      {
        id: "m5", kind: "mc", zone: "filter", tags: [],
        q: "Crank RESONANCE all the way up. What does the ladder filter do?",
        options: [
          "Self-oscillates — a sine tone that tracks the cutoff knob",
          "Hard-clips into a square wave at the cutoff frequency",
          "Flips into high-pass mode above three o'clock",
          "Feeds white noise back into the resonant peak",
        ],
        a: 0,
        why: "At maximum resonance a ladder filter sings on its own. With KB TRACKING up, cutoff follows the keyboard and the filter becomes a playable extra sine voice — whistles and sub-melodies for free.",
      },
      {
        id: "m6", kind: "mc", zone: "delay", tags: ["ambient", "jazz"],
        q: "Delay TIME near minimum with high feedback gives you…",
        options: [
          "Metallic comb-filter textures — repeats fuse into a ringing timbre",
          "A tight slapback with one clean, distinct repeat",
          "Silence — sub-35 ms settings cancel the dry signal",
          "An octave-up shimmer — the short delay times alias against the BBD clock into upper partials",
        ],
        a: 0,
        why: "Very short delay times stack repeats so densely they fuse into a resonant, ringing timbre. The stereo delay doubles as a tone-mangler, not just an echo — a go-to for drone color.",
      },
      {
        id: "m7", kind: "mc", zone: "mod", tags: [],
        q: "The S/H OUT jack in the MODULATION section gives you random steps — but what's the catch?",
        options: [
          "It has no internal routing — patch it out or it does nothing",
          "It only runs while the arpeggiator or sequencer is playing",
          "It needs an external noise source patched into its input first",
          "It outputs audio-rate noise, not usable control voltage",
        ],
        a: 0,
        why: "S/H samples the internal noise generator at the start of every modulation cycle — random values for free — but Moog left it fully unrouted. Patch S/H OUT to cutoff or pitch to hear it. Pro move: a gate into SYNC IN steps the S/H manually, so every key press rolls new dice.",
      },
      {
        id: "m8", kind: "mc", zone: "util1", tags: [],
        q: "The 4-jack MULT in each utilities strip exists to…",
        options: [
          "Copy one signal to several destinations without mixing",
          "Sum up to four signals into one balanced output",
          "Boost weak CV to full modular level before routing",
          "Convert incoming audio into a usable control voltage",
        ],
        a: 0,
        why: "Mults are splitters. One LFO can wobble cutoff AND pitch AND delay time at once. They don't mix — patching two outputs into a mult invites signals to fight.",
      },
      {
        id: "m9", kind: "mc", zone: "util1", tags: [],
        q: "The three ATTENUATORS (two in UTIL 1, one in UTIL 2) are most often used to…",
        options: [
          "Scale or fully invert a modulation source on the way to its destination",
          "Boost line-level external gear up to modular level",
          "Split one signal four ways like the mults do",
          "Slew incoming voltages for portamento-style glide — a lag processor by another name",
        ],
        a: 0,
        why: "They're bipolar (inverting) attenuators: fully counter-clockwise flips a signal upside down. A full-range LFO into cutoff is seasickness, not music — modulation depth control IS the patch.",
      },
      {
        id: "m10", kind: "mc", zone: "filter", tags: [],
        q: "Your LFO-to-cutoff wobble vanished right after you patched a cable near the filter. Most likely cause?",
        options: [
          "A cable broke a normalled mod path — restore it or re-patch the LFO",
          "The LFO resets to zero depth whenever a cable is inserted anywhere in its row",
          "Low resonance is masking the modulation audibly",
          "The delay's feedback loop is absorbing the LFO signal",
        ],
        a: 0,
        why: "Normalization strikes again: a cable in a filter-area input replaces whatever was internally routed there. Either restore the normal by unpatching, or take the job over explicitly with your own cable.",
      },
      {
        id: "m11", kind: "mc", zone: "delay", tags: ["ambient"],
        q: "Fastest route to an ambient bed using the Matriarch alone?",
        options: [
          "QUAD drone, slow LFO on cutoff, long stereo delay with feedback",
          "MONO stack, fast attack, delay bypassed for maximum punch",
          "DUO mode, max resonance, fast square-wave LFO on pitch",
          "QUAD mode with both envelopes set to instant attack and decay",
        ],
        a: 0,
        why: "Hold a four-oscillator chord, let a barely-moving LFO breathe through the filter, and let the stereo delay smear it wide. The Matriarch is a self-contained ambient instrument before a single module wakes up.",
      },
      {
        id: "m12", kind: "mc", zone: "osc", tags: [],
        q: "In DUO paraphony mode, the four oscillators are allocated…",
        options: [
          "In pairs — each of two held notes gets two oscillators",
          "One oscillator per note, spread across four held notes",
          "All four oscillators follow only the lowest held note",
          "Randomly reassigned to notes on every new key press",
        ],
        a: 0,
        why: "DUO splits the pool: thick two-note counterpoint, each note backed by two detunable oscillators. QUAD gives four thinner notes; MONO stacks all four on one. Related trick: the mod PITCH routing can target oscillators 1&3 or 2&4 only — vibrato on one layer of a paraphonic chord.",
      },
      {
        id: "ms1", kind: "mc", zone: "arpseq", tags: [],
        q: "The Matriarch sequencer stores…",
        options: [
          "12 sequences × 256 steps, up to four notes per step",
          "64 sequences × 32 steps, strictly one note per step",
          "8 sequences × 64 steps, chords collapsed to their root",
          "One 999-step sequence that clears at power-off",
        ],
        a: 0,
        why: "It's a paraphonic sequencer: every step can carry a full four-note chord, plus rests, ties, and ratchets — and all 12 sequences survive power-off. Most people treat it as a monosynth sequencer and never touch the chord-per-step depth.",
      },
      {
        id: "ms2", kind: "mc", zone: "arpseq", tags: ["idm"],
        q: "While recording a sequence, the REST, TIE, and RATCHET buttons let you enter…",
        options: [
          "Silent steps, legato ties across steps, and step-repeats",
          "Octave jumps, velocity levels, and per-step swing",
          "Random steps, reversed steps, and half-time steps",
          "Step mutes, pattern chains, and fill triggers",
        ],
        a: 0,
        why: "REST (blue) writes silence, TIE (green) strings steps together legato, RATCHET fires a step multiple times. Groove lives in these three buttons — a sequence of the SAME note with rests, ties, and ratchets is already a drum-machine-style pattern for the filter to chew on.",
      },
      {
        id: "ms3", kind: "mc", zone: "arpseq", tags: [],
        q: "MODE is set to SEQ and you press PLAY. What does the key you strike do?",
        options: [
          "Sets the key — the whole pattern transposes from that note",
          "Nothing — playback ignores the keyboard entirely",
          "Overwrites step one with the pressed note immediately",
          "Toggles between the pattern's stored key and concert C",
        ],
        a: 0,
        why: "The pressed note transposes the whole pattern — the sequencer is an instrument you PLAY, walking one pattern through chord changes live. DIRECTION reshuffles it further: ORD as recorded, FW/BW ping-pong (the endpoints repeat!), RND rolls dice per step.",
      },
      {
        id: "ms4", kind: "mc", zone: "arpseq", tags: ["idm"],
        q: "Matriarch is synced to your M8's MIDI clock. What does the RATE knob do now?",
        options: [
          "Selects subdivisions of the external tempo — SHIFT adds triplets",
          "Detunes against the clock for controlled drift effects",
          "Nothing — the knob is locked out while synced",
          "Scales swing amount from perfectly straight up to a full triplet shuffle feel",
        ],
        a: 0,
        why: "Free-running, RATE is 20–280 BPM. Synced (MIDI, external clock, or TAP tempo), it becomes a subdivision selector — eighths to sixteenths to triplets with SHIFT held. One knob turn re-grids the arp against the beat: an instant fill move.",
      },
      {
        id: "mh1", kind: "recall", zone: "filter", tags: [],
        q: "Free recall: name all three FILTER MODE positions and what each routing actually does.",
        ans: "HP/LP SERIES — VCF 1 becomes a high-pass feeding VCF 2's low-pass: a band-pass. LP/LP STEREO — two independent low-passes, VCF 1 → VCA 1 (left), VCF 2 → VCA 2 (right): a true-stereo path. HP/LP PARALLEL — high-pass and low-pass run side by side, summed to mono into both VCAs: the foundation of a notch filter.",
        why: "SPACING only offsets VCF 1's cutoff — so in STEREO it detunes the left ear's filter against the right (instant width), and in PARALLEL it sets how wide the notch sits. One knob, three different meanings depending on the mode switch.",
      },
      {
        id: "mh2", kind: "mc", hard: true, zone: "env", tags: ["ambient"],
        q: "VCA MODE is on SPLIT. The left channel swells in slowly but the right snaps on instantly. Which ATTACK evens them out?",
        options: [
          "The FILTER envelope's — in SPLIT it drives VCA 1, the left channel",
          "The AMPLITUDE envelope's — it keeps both VCAs in every mode",
          "The LFO's rate — SPLIT reassigns modulation to the left side",
          "Neither — SPLIT bypasses the envelopes and follows the gate",
        ],
        a: 0,
        why: "The counterintuitive routing straight from the manual: SPLIT hands VCA 1/left to the FILTER envelope and VCA 2/right to the AMPLITUDE envelope. So the 'wrong' ADSR column shapes your left ear. Once you know it, you can compose stereo call-and-response with nothing but the two envelopes.",
      },
      {
        id: "mh3", kind: "mc", hard: true, zone: "mod", tags: [],
        q: "You want a FRESH random S/H value on every key press — not free-running. The manual's trick:",
        options: [
          "Gate ARP/SEQ GATE OUT into SYNC IN with the mod RATE at minimum",
          "Patch S/H OUT back into its own input to freeze between notes",
          "Hold SHIFT while playing so each key re-rolls the generator",
          "Set the LFO to Staircase — it samples fresh noise per key",
        ],
        a: 0,
        why: "SYNC IN resets the modulation oscillator to the start of its cycle — and the S/H samples noise at every cycle start. Gate the sync, floor the rate, and your keyboard becomes the dice-roller: one new random value per note, landing exactly with the attack. Aim it at cutoff for random filter stabs that never smear.",
      },
      {
        id: "mh4", kind: "recall", zone: "arpseq", tags: ["idm"],
        q: "Free recall: the three DIRECTION settings — and the FW/BW quirk that trips people up.",
        ans: "ORD plays notes in the order entered. FW/BW plays the pattern forward then backward — and the endpoints repeat: the last note of the forward pass replays as the first note of the backward pass, and vice versa. RND plays steps in random order — including rests, ties, and ratchets, so patterns can go beautifully strange.",
        why: "The endpoint doubling means a FW/BW phrase audibly 'leans' on its top and bottom notes. If a ping-pong arp feels like it stutters at the turnaround — that's not a bug, that's the documented behavior, and you can write patterns that exploit it.",
      },
      {
        id: "mh5", kind: "mc", hard: true, zone: "mixer", tags: [],
        q: "You patched Plaits into a MIXER oscillator input. In QUAD paraphonic mode it keeps cutting out mid-phrase. Why?",
        options: [
          "Paraphonic mix gates — external inputs mute per note allocation",
          "The cable broke the mixer channel's normalled connection",
          "Plaits' output is too quiet to open the mixer channel",
          "The noise generator overrides external audio at high levels",
        ],
        a: 0,
        why: "Buried performance note: mix gates live on oscillator channels 1–4, so in 2- and 4-note modes external sources are dynamically muted just as the oscillators would be. Escape hatch: route external audio through NOISE IN instead — it replaces the noise generator, the NOISE knob becomes its level, and it sits outside the voice allocation entirely.",
      },
      {
        id: "ms5", kind: "mc", zone: "arpseq", tags: [],
        q: "The sequencer's one printed WARNING: flip MODE to REC while stopped, play a note, and…",
        options: [
          "The saved sequence in that slot is permanently overwritten from step one",
          "The note is appended to the end of the saved pattern, extending it by one",
          "Recording is refused until PLAY has armed the transport for safe capture",
          "A temporary take begins that only commits when you exit REC deliberately",
        ],
        a: 0,
        why: "Sequences auto-save to the selected location as you enter them — there is no undo. The flip side is the good news: shift to REC while the sequencer is RUNNING and each note you play replaces just that step, live. The habit worth drilling: know which slot you're in before the MODE switch moves.",
      },
      {
        id: "ms6", kind: "mc", zone: "arpseq", tags: [],
        q: "You want sequence slot 7 of the 12. How do you actually reach it?",
        options: [
          "OCT/BANK picks bank 2 (in SEQ mode), then the SEQUENCE knob picks slot 3",
          "Hold SHIFT and tap RATE through its detents until the seventh LED lights",
          "The SEQUENCE knob alone — its sweep is divided into twelve positions",
          "Press PLAY repeatedly from slot one; the location advances per press",
        ],
        a: 0,
        why: "Twelve is really 3 banks × 4 slots. The OCT/BANK switch is double-booked: in ARP mode it's the 1/2/3 octave range, but in SEQ or REC mode it selects the bank, and the four-position SEQUENCE knob picks the slot inside it. Memory survives power-off across all twelve.",
      },
      {
        id: "ms7", kind: "mc", zone: "arpseq", tags: ["idm"],
        q: "The Global Setting that turns the Matriarch into a standalone Eurorack sequencer:",
        options: [
          "Decoupling the ARP/SEQ from the internal oscillators — its CV outs keep running",
          "Doubling CV OUT to two volts per octave so that long cable runs keep calibration",
          "Switching GATE OUT into ratchet mode, one burst per step for the modular",
          "Muting the keyboard so the sequencer alone may address the voice path",
        ],
        a: 0,
        why: "The ARP/SEQ module's own patch points — CV OUT (±5V pitch), GATE OUT (+5V per note), VELOCITY OUT — always run. Decoupled, the 256-step paraphonic sequencer conducts René or the DPO while the keyboard plays the Matriarch live: two instruments in one chassis. ARP RATE/DIV IN adds CV control over the rate on top.",
      },
      {
        id: "ms8", kind: "mc", zone: "arpseq", tags: [],
        q: "HOLD's grammar in ARP mode:",
        options: [
          "Notes join the pattern while any are held; lifting all begins a fresh one",
          "The first chord is locked in until HOLD toggles off; later notes are ignored",
          "Each new note replaces the oldest, keeping the pattern a fixed length",
          "Held patterns transpose from each new note, like the sequencer's key",
        ],
        a: 0,
        why: "A latch that grows: keep a finger down and every new note enters the arpeggio; lift everything and your next notes start over. In SEQ mode a key still just sets the root. And when the arp/seq isn't running at all, HOLD quietly becomes a sustain pedal (KB Hold).",
      },
      {
        id: "ms9", kind: "mc", zone: "arpseq", tags: ["idm"],
        q: "TAP is lit (a tempo has been tapped in) and you turn RATE. You're choosing…",
        options: [
          "Note-value divisions of the tapped tempo — SHIFT adds triplets and dotted",
          "A swing percentage around the tapped grid, straight through full shuffle",
          "A fine BPM offset above or below the tap, for correcting band drift",
          "The octave count the arpeggio climbs, one through three, per pattern",
        ],
        a: 0,
        why: "Same grammar as MIDI sync, plus the dotted values. Exit tap tempo by holding TAP about a second until it goes dark — and if an external clock is detected, tapping does nothing at all; the clock outranks your finger.",
      },
      {
        id: "ms10", kind: "mc", zone: "arpseq", hard: true, tags: [],
        q: "Recording a progression of long chords, one per bar. The manual's shortcut:",
        options: [
          "SHIFT+TIE — duplicates the step tied forward, advancing once per press",
          "RATCHET at maximum — eight repeats reads back as one sustained bar",
          "Hold REST under the chord — silence entered beneath notes stretches them",
          "Double-tap TIE — the previous and next steps merge into a longer one",
        ],
        a: 0,
        why: "Each SHIFT+TIE copies the current step's notes to the next step and ties them — chords lengthen a beat per press. Related craft: mono mode enters ties straight from the keys (play a second note while holding the first), ratchets cap at eight per step, and the VOICE MODE switch at record time limits notes-per-step — QUAD to capture full four-note chords.",
      },
      {
        id: "m13", kind: "mc", zone: "filter", tags: ["ambient"],
        q: "The filter SPACING knob offsets…",
        options: [
          "VCF 1's cutoff above or below VCF 2's — otherwise the two track together",
          "Both filters symmetrically apart around the CUTOFF knob's own setting",
          "The stereo image, panning VCF 1 leftward as the knob leaves center",
          "Resonance between the two filters while their cutoffs stay identical",
        ],
        a: 0,
        why: "Only VCF 1 moves — CUTOFF drives both, SPACING detunes one against the other. What that means depends on FILTER MODE: in STEREO it's a different color per ear, in SERIES it sets the band-pass width, in PARALLEL it shapes the two-peak response. The patchbay's separate CUTOFF 1 and CUTOFF 2 inputs go further still.",
      },
      {
        id: "m14", kind: "mc", zone: "delay", tags: ["idm"],
        q: "SYNC lit on the stereo delay changes the TIME knob into…",
        options: [
          "A division picker — delay times as divisions or multiples of the clock",
          "A feedback governor — regeneration capped to one beat's decay length",
          "A freeze control — the buffer loops at tempo instead of decaying out",
          "A dry/wet fade — the delay mix pumping in time with the clock pulse",
        ],
        a: 0,
        why: "The clock can be MIDI, external, or tapped on the same button. SPACING joins in, offsetting Delay 1's time in clock divisions too. PING PONG is the third trick: Delay 1 feeds Delay 2 and back again, so repeats alternate ears for as long as feedback is applied.",
      },
      {
        id: "m15", kind: "mc", zone: "arpseq", tags: [],
        q: "Legato Glide (enabled with SHIFT + GLIDE knob rightward) restricts gliding to…",
        options: [
          "Overlapped playing — glide happens only when a new key sounds mid-hold",
          "Downward motion — descending intervals slide while rising ones step",
          "The sequencer — live keys stay stepped while patterns glide freely",
          "Small intervals — a third or less slides, larger leaps arrive instantly",
        ],
        a: 0,
        why: "Off by default; glide time itself runs from zero to roughly ten seconds. With Legato Glide on, phrasing becomes articulation: separated notes snap into place, connected notes slide — the acid-line grammar, played from the keyboard instead of programmed.",
      },
      {
        id: "m16", kind: "mc", zone: "osc", tags: [],
        q: "The oscillator SYNC buttons form a chain:",
        options: [
          "2 syncs to 1, 3 to 2, and 4 to 3 — each resets to its predecessor",
          "2 through 4 all sync to oscillator 1 as the single master reference",
          "1 syncs to the LFO while the rest follow the keyboard gate timing",
          "Any pairing works — each button cycles through the possible sources",
        ],
        a: 0,
        why: "A daisy chain, not a star: each oscillator can lock to the one before it. Sync one and sweep its FREQUENCY for the raked-harmonic tearing sound — per voice, in paraphonic modes. The rear-panel FINE TUNE knob trims the whole instrument's pitch when the chain needs a global nudge.",
      },
      {
        id: "m17", kind: "mc", zone: "env", tags: [],
        q: "MULTI TRIG off (unlit): when do the envelopes actually retrigger?",
        options: [
          "Only after ALL keys release and a new key is played — legato otherwise",
          "On every key press regardless — the button only affects the sequencer",
          "Once per clock beat at most, however many keys are being played",
          "Never while HOLD is lit — the latch owns the envelopes until freed",
        ],
        a: 0,
        why: "Off means connected playing shares one envelope — phrases breathe. On means every key press re-articulates. The manual's tip: in mono mode, turn MULTI TRIG on to eliminate legato triggering entirely so each note speaks. It's even remote-controllable (MIDI CC 95).",
      },
      {
        id: "m18", kind: "mc", zone: "output", tags: [],
        q: "The keyboard's velocity and aftertouch reach the synth engine…",
        options: [
          "Only by patching — rear-panel jacks carry them; nothing is hardwired",
          "Automatically into the VCAs — velocity maps to loudness at the factory",
          "Through MIDI alone — the analog path never sees expression signals",
          "Via the mod wheel bus, sharing the wheel's single routing amount",
        ],
        a: 0,
        why: "The rear panel is the expression patchbay: KB CV, GATE, VELOCITY, and AFTERTOUCH outs plus MOD WHL OUT, none of them pre-wired. Route velocity through a UTILITIES attenuator into cutoff and the keyboard grows touch response you designed. (The MAIN OUTs, unlike the Moog semis', accept TS and TRS cables alike.)",
      },
    ],
  },
  {
    id: "maths",
    name: "Make Noise Maths",
    maker: "Make Noise",
    kind: "Module",
    items: [
      {
        id: "loc-a-ch1", kind: "locate", zone: "ch1", tags: [],
        q: "Tap where you'd set a slow RISE for a blooming envelope on channel 1.",
        why: "Channel 1 owns the left side: RISE and FALL knobs stacked mid-panel, the LOG–EXP response knob below, CYCLE button and LED at the top corner. Channel 4 mirrors it all on the right.",
      },
      {
        id: "loc-a-out", kind: "locate", zone: "out", tags: [],
        q: "Tap where you'd grab the SUM of everything Maths is doing.",
        why: "The bottom rows are the harvest: channel outs 1–4, then OR · SUM · INV beneath them, with EOR in the bottom-left corner and EOC bottom-right. Everything above funnels down to here.",
      },
      {
        id: "loc-a-in", kind: "locate", zone: "in", tags: [],
        q: "Tap where a sequencer's gate should land to fire channel 1's function.",
        why: "Inputs run along the top: channel 1's SIGNAL and TRIG at top-left, channels 2/3 inputs mid-top, channel 4's at top-right. Top in, bottom out — Maths reads like water flowing downhill.",
      },
      {
        id: "a1", kind: "mc", zone: null, tags: [],
        q: "What are the roles of Maths' four channels?",
        options: [
          "1 & 4 generate functions; 2 & 3 attenuvert and offset",
          "1 & 2 generate functions; 3 & 4 attenuvert and offset",
          "All four are identical function generators with shared timing",
          "1–3 are CV mixers; channel 4 is the master clock",
        ],
        a: 0,
        why: "Channels 1 and 4 generate voltage functions (rise/fall shapes). Channels 2 and 3 scale, invert, and offset. Most 'Maths is confusing' moments come from forgetting which kind of channel you're touching.",
      },
      {
        id: "a2", kind: "mc", zone: "ch2", tags: [],
        q: "Channel 2's knob sits at 12 o'clock. Its output is…",
        options: [
          "Zero — attenuverters output nothing at their center position",
          "Half the input signal at normal, positive polarity",
          "The input passed through at full strength, exactly as it entered the channel",
          "The input at full strength, but inverted in polarity",
        ],
        a: 0,
        why: "The number-one Maths gotcha. Attenuverters pass nothing at noon, full-positive clockwise, full-negative counter-clockwise. 'Why is there no signal?' — check for knobs at 12 first, every time.",
      },
      {
        id: "a3", kind: "mc", zone: "ch1", tags: [],
        q: "The CYCLE button, when lit, makes a function channel…",
        options: [
          "Loop continuously — the function becomes an LFO",
          "Fire once, then hold its peak until re-triggered",
          "Jump straight to audio rate regardless of knob settings",
          "Re-trigger only on each incoming clock at TRIG",
        ],
        a: 0,
        why: "Cycle on = the function retriggers itself forever: an LFO with fully shapeable rise and fall. Cycle off = a one-shot AD envelope waiting for a trigger. Same circuit, two identities. (There's also a CYCLE jack — a gate can switch cycling on remotely.)",
      },
      {
        id: "a4", kind: "mc", zone: "ch1", tags: [],
        q: "The LOG–EXP response knob changes…",
        options: [
          "The function's curve, from logarithmic through linear to exponential",
          "The function's total length, from a few milliseconds up to several whole minutes",
          "The trigger threshold, from sensitive to gate-only",
          "The output range, from ±5 volts up to ±10 volts",
        ],
        a: 0,
        why: "Curve shape is feel: expo decays snap like plucks, log rises bloom like bowed swells, linear is even glide. Two envelopes with identical times but different curves are different instruments.",
      },
      {
        id: "a5", kind: "mc", zone: "out", tags: [],
        q: "EOR (bottom-left) and EOC (bottom-right) output…",
        options: [
          "Gates at End Of Rise and End Of Cycle — event triggers",
          "Buffered copies of each channel's audio input signal",
          "Inverted duplicates of channels 1 and 4's functions",
          "Clock-divided pitch CV derived from the cycle rate",
        ],
        a: 0,
        why: "These corners are how Maths sequences events: when channel 1 finishes rising (EOR) or channel 4 ends a cycle (EOC), a gate fires. Patch EOR into channel 4's trigger and functions start playing each other.",
      },
      {
        id: "a6", kind: "mc", zone: "out", tags: [],
        q: "What's the difference between the SUM and OR outputs?",
        options: [
          "SUM adds all channels; OR passes only the highest voltage",
          "SUM averages the channels; OR adds them with clipping",
          "SUM carries audio only; OR carries control voltages only",
          "OR outputs SUM's signal with the polarity reversed",
        ],
        a: 0,
        why: "SUM adds the four channels (with polarity from the attenuverters). OR is an analog maximum — whichever channel is highest wins. OR-ing two LFOs makes a third, stranger shape neither could make alone. INV hands you the SUM flipped.",
      },
      {
        id: "a7", kind: "mc", zone: "in", tags: [],
        q: "A gate into channel 1's SIGNAL input, with slow Rise and Fall set, produces…",
        options: [
          "An ASR — rises, sustains while the gate holds, falls on release",
          "A full rise-and-fall shot regardless of the gate's length",
          "Nothing — SIGNAL is AC-coupled and rejects gates",
          "A square wave locked to the incoming gate's rate",
        ],
        a: 0,
        why: "The SIGNAL input slews whatever enters. A gate becomes Attack-Sustain-Release; stepped CV becomes portamento; wiggled voltage becomes lag. Slew is Maths' deepest identity.",
      },
      {
        id: "a8", kind: "mc", zone: "in", tags: [],
        q: "The same gate into the TRIG input instead produces…",
        options: [
          "A complete rise-then-fall every time, whatever the gate length",
          "A sustaining envelope that holds its peak for the full duration of the incoming gate",
          "Nothing unless CYCLE is engaged on that channel",
          "A slewed copy of the gate with rounded edges",
        ],
        a: 0,
        why: "TRIG fires the full function no matter how short the pulse — a percussive AD hit. SIGNAL follows the gate; TRIG ignores its length. Choosing between those two jacks is choosing your articulation.",
      },
      {
        id: "a9", kind: "mc", zone: "ch1", tags: [],
        q: "Shrink Rise and Fall until the cycling gets very fast. Maths becomes…",
        options: [
          "An oscillator — the cycle reaches audio rate, curve shapes timbre",
          "A noise source — cycling collapses into random voltage",
          "Unstable — it mutes itself above roughly 200 Hz",
          "A clock divider — fast cycles subdivide incoming triggers",
        ],
        a: 0,
        why: "Cycle fast enough and an LFO is a VCO — the manual rates it from 25-minute cycles up to 1 kHz. It won't track a keyboard like your DPO, but as a drone or FM partner it's fully legitimate.",
      },
      {
        id: "a10", kind: "mc", zone: "ch4", tags: ["ambient"],
        q: "Patch channel 4's output into channel 1's Rise CV while both cycle. Result?",
        options: [
          "Cross-modulated quasi-chaos — organic motion that never repeats",
          "Phase-locked LFOs running at a perfect fixed ratio",
          "Both channels stall — the feedback loop cancels itself",
          "Clean audio-rate FM with a stable carrier and modulator",
        ],
        a: 0,
        why: "Self-patching is the Maths endgame: each function warps the other's timing, and the motion stops repeating. Send the SUM to a filter or Beads and the patch breathes on its own — the heart of generative ambient.",
      },
      {
        id: "a11", kind: "mc", zone: "in", tags: ["ambient"],
        q: "Marbles' stepped pitch → Maths SIGNAL in (slow slew) → Rings' V/OCT gives you…",
        options: [
          "Random melodies smeared into glissandi — gliding, not stepping",
          "Quantized arpeggios locked hard to the incoming clock",
          "Sample-and-hold steps sharpened into square transitions",
          "Nothing — Rings' V/OCT rejects slewed control voltage",
        ],
        a: 0,
        why: "Slew between random notes turns dice-rolls into a singer. Combination thinking: Marbles decides, Maths interprets, Rings speaks. The module in the middle changes the meaning of both neighbors.",
      },
      {
        id: "a12", kind: "mc", zone: "out", tags: ["idm"],
        q: "Modulate channel 4's Rise/Fall while its EOC clocks the DFAM's ADV/CLOCK input. The drums…",
        options: [
          "Drums that warp in tempo — accelerating, dragging, drunken",
          "Drums locked tighter to the grid as the function shortens",
          "Drums that stop advancing whenever the function inverts",
          "Drums transposed in pitch as the clock rate changes",
        ],
        a: 0,
        why: "EOC fires each time the function completes — so bending the function's length bends the clock itself. Elastic, humanized-to-broken drum timing is an IDM signature, and it's two cables away.",
      },
      {
        id: "as1", kind: "mc", zone: "in", tags: ["idm"],
        q: "Straight from the manual: a steady clock into channel 1's TRIG, with Rise set LONGER than the gap between pulses, turns Maths into…",
        options: [
          "A voltage-controlled clock divider — triggers landing during the Rise are ignored",
          "A clock multiplier — extra pulses are generated during each rise to fill in the gaps",
          "A random gate generator seeded by the incoming clock",
          "A swing processor that delays every alternate pulse",
        ],
        a: 0,
        why: "The RISING portion is deaf to new triggers — so long Rise = only every Nth pulse gets through. Rise sets the divisor (and it's CV-able: a voltage-controlled divider). Fall sets the output clock's width — too wide and it sticks high. Precision note: a trigger arriving during the FALL does restart the function, which is also why TRIG doubles as an LFO reset only while falling.",
      },
      {
        id: "as2", kind: "mc", zone: "in", tags: ["jazz"],
        q: "You need a trigger delayed by ~200ms (a flam, an echo hit). With one Maths channel you…",
        options: [
          "Gate into SIGNAL, Rise sets the delay, take the gate from EOR",
          "Loop the gate through SUM twice for propagation delay",
          "Gate into TRIG with Fall at its maximum setting, producing one late echo per incoming hit",
          "Use the OR output — it lags SUM by a fixed interval",
        ],
        a: 0,
        why: "Rise is literally the delay: EOR fires only when the rise completes, so gate-in → slow rise → EOR-out is a delayed copy of your trigger. The manual calls it pulse delay. Fall then sets the derived gate's width. Delay + division = Maths is a rhythm computer wearing an envelope costume.",
      },
      {
        id: "as4", kind: "mc", zone: "ch4", tags: ["ambient", "idm"],
        q: "No sequencer powered on — can Maths be the master clock for the whole rack?",
        options: [
          "Yes — cycle channel 4 and take EOC; Rise + Fall set the tempo",
          "Yes — but only via the dedicated CLOCK jack on the bus row",
          "No — its gates are too short to clock other sequencers",
          "Only at audio rate, where EOC pulses fast enough to count",
        ],
        a: 0,
        why: "A cycling function's EOC fires once per loop — that IS a clock, with hands-on tempo (Rise+Fall) and shapeable feel. Send it to Rene, the DFAM, Marbles. Then modulate the function's length and the whole rack's sense of time goes elastic. Master clocks don't have to be squares.",
      },
      {
        id: "lf-a-trig", kind: "locate", fine: true, zone: "trig1", tags: [],
        q: "Precision: tap channel 1's TRIG input — the jack that fires a complete function no matter how short the pulse.",
        why: "Top-left corner, the big labeled TRIG jack beside channel 1's SIGNAL input. TRIG = full rise-and-fall every pulse; SIGNAL = follow-the-gate. Two jacks, two articulations.",
      },
      {
        id: "lf-a-sum", kind: "locate", fine: true, zone: "sum", tags: [],
        q: "Precision: tap the SUM jack itself.",
        why: "Bottom row, dead center — OR on its left, INV on its right. SUM mixes all four channels with the attenuverters' polarity. The three-jack row under the channel outs is the whole mixing bus.",
      },
      {
        id: "lf-a-cyc", kind: "locate", fine: true, zone: "cycjack1", tags: ["ambient"],
        q: "Precision: tap the jack where an external GATE can switch channel 1's cycling on remotely.",
        why: "Left edge, bottom of the CV stack: below Rise CV, BOTH, and Fall CV sits the CYCLE jack — gate high = looping, gate low = one-shot. A sequencer deciding WHEN Maths self-cycles is arrangement-level control.",
      },
      {
        id: "lf-a-resp", kind: "locate", fine: true, zone: "resp1", tags: [],
        q: "Precision: tap channel 1's LOG–EXP response knob.",
        why: "Below the Rise and Fall knobs, with that angular Make Noise LOG and EXP silkscreen flanking it. Full left = blooming log curves, full right = snapping exponential — the feel knob.",
      },
      {
        id: "lf-a-eoc", kind: "locate", fine: true, zone: "eoc", tags: ["idm"],
        q: "Precision: tap EOC — the gate that fires when channel 4 completes a cycle.",
        why: "Bottom-right corner, mirroring EOR bottom-left. EOC is your clock output, your event chain, your drum trigger. If your finger knows this corner blind, half of Maths sequencing is muscle memory.",
      },
      {
        id: "ah1", kind: "mc", hard: true, zone: "out", tags: ["ambient"],
        q: "Two cycling LFOs: channel 1 normal, channel 4 inverted at its attenuverter. How do SUM and OR differ?",
        options: [
          "SUM dips where they cancel; OR ignores negatives and rides peaks",
          "They match — both outputs always see the same four channels",
          "OR averages the pair; SUM clips their overlap at zero volts",
          "SUM stays positive-only; OR swings the full negative range",
        ],
        a: 0,
        why: "OR is an analog maximum — negative excursions simply lose the vote, so it rides the peaks. SUM is honest arithmetic, cancellations and all. Rhythmic translation: OR of two gate streams is the union of their pulses; SUM of the same streams is a stepped staircase. Same jacks, different philosophies.",
      },
      {
        id: "ah2", kind: "recall", zone: "in", tags: ["idm"],
        q: "Free recall: the manual's clock-divider recipe — which input, which knob sets the divisor, which sets width, and the failure mode.",
        ans: "Clock into channel 1 or 4's TRIG input. RISE sets the divisor — longer rise, bigger division, and it's CV-controllable. FALL sets the output pulse width at EOR/EOC. Failure modes: width exceeding the division time sticks the output high, and a pulse landing during the FALL restarts the function early — the deafness only holds during Rise.",
        why: "It divides because the rising portion ignores fresh triggers — 'rising means deaf,' not the whole function. Aimed at musical material instead of clocks, the same behavior is your note-division and flam machine; the falling portion's open ears are the LFO-reset window.",
      },
      {
        id: "ah3", kind: "mc", hard: true, zone: "ch1", tags: ["ambient"],
        q: "How SLOW can a single Maths function officially go, end to end?",
        options: [
          "About 25 minutes end to end",
          "About 25 seconds end to end",
          "About 2.5 minutes end to end",
          "About 4 hours end to end",
        ],
        a: 0,
        why: "The spec is 25 minutes to 1 kHz — five orders of magnitude on the same two knobs. Practical use: one 25-minute function patched to Beads' density or QPAS cutoff is an entire ambient set's structure, evolving too slowly to hear moving but too surely to ignore.",
      },
      {
        id: "ah4", kind: "mc", hard: true, zone: "ch2", tags: [],
        q: "Nothing patched into channels 2 or 3 — what do their knobs output, and which channel is which?",
        options: [
          "Fixed offsets — ±10 V on channel 2, ±5 V on channel 3",
          "Fixed offsets — ±5 V on channel 2, ±10 V on channel 3",
          "Nothing — attenuverters require an input to produce output",
          "Low-level noise scaled by the knob position on both",
        ],
        a: 0,
        why: "Unpatched, an attenuverter's knob dials a constant voltage — instant transposition for a V/OCT line, bias for a filter, manual 'macro' control. The asymmetry is deliberate: ch 2's ±10V covers huge sweeps, ch 3's ±5V gives you finer resolution across a more musical range. Pick your channel to match your target.",
      },
      {
        id: "ah5", kind: "recall", zone: "ch4", tags: ["ambient"],
        q: "Free recall: your generative-chaos recipe — cross-patch two cycling functions so the motion never repeats, and name where you'd tap the result.",
        ans: "Set channels 1 and 4 cycling. Patch channel 4's output into channel 1's Rise or Fall CV — and optionally channel 1's output back into channel 4's timing. Each function now warps the other's length, so the composite never repeats. Tap SUM for the blended voltage, the individual channel outs for related-but-different motion, or EOR/EOC for chaotic gates.",
        why: "Cross-modulation is the difference between an LFO and a weather system. Ride the attenuverters on the feedback paths to sit anywhere between gentle drift and broken clock — that one gesture is most of a generative ambient performance.",
      },
      {
        id: "a13", kind: "mc", zone: "in", hard: true, tags: [],
        q: "The BOTH timing CV differs from the Rise and Fall CVs in two ways at once:",
        options: [
          "It's exponential AND inverted — positive voltage SHORTENS the function",
          "It's linear AND doubled up — a single volt moves both stages twice as far along",
          "It's quantized AND delayed — changes land at the next cycle start",
          "It's bipolar AND clamped — beyond ±2V the response goes flat",
        ],
        a: 0,
        why: "Rise and Fall CVs are linear with positive = LONGER; BOTH flips the sense and goes exponential — which makes it the natural 'faster when excited' input for envelopes that tighten under intensity. All three read ±8V and none has onboard attenuation: run hot sources through channel 2 or 3 in series first.",
      },
      {
        id: "a14", kind: "mc", zone: "out", hard: true, tags: [],
        q: "You patch a cable into channel 1's VARIABLE out and the SUM output changes. Why?",
        options: [
          "Patching a variable out REMOVES that channel from the SUM and OR buses",
          "The cable's load pulls the bus down by the channel's attenuverter amount",
          "SUM re-normalizes its gain over three channels instead of four",
          "The INV output inverts one extra channel to keep the bus balanced",
        ],
        a: 0,
        why: "The bus is built from normals, and a cable breaks them — the silent SUM-changed-when-I-patched mystery. The escape hatch: channels 1 and 4 have UNITY signal outs, pre-attenuverter and never normalled to the bus, so you can tap a function while it stays in the mix. And park unused channels 2/3 at noon (or dummy them) or their offsets ride the SUM.",
      },
      {
        id: "a15", kind: "mc", zone: "out", tags: ["idm"],
        q: "At rest — no function running — EOR and EOC sit at…",
        options: [
          "EOC HIGH at +10V (LED lit), EOR low — opposite resting states",
          "Both low — event outputs only rise for their moment, then fall",
          "Both high — they mark readiness and drop during the function",
          "EOR high and EOC low — rise-end leads, cycle-end follows",
        ],
        a: 0,
        why: "EOC idles high because 'end of cycle' is where an idle function lives — its LED glowing at rest confuses everyone once. EOR idles low and fires at the top of the rise; EOC fires at the end of the FALL. The polarity matters the moment you use them as clocks or gate logic: an idle channel 4 is already asserting a high.",
      },
      {
        id: "a16", kind: "mc", zone: "ch1", tags: [],
        q: "The manual's four-stage ADSR from two channels:",
        options: [
          "Gate to ch1 SIGNAL, ch1 EOR to ch4 TRIG, take the OR output",
          "Gate to ch4 TRIG, ch4 EOC to ch1 SIGNAL, take the SUM output",
          "Gate to ch1 TRIG, ch1 out to ch4 BOTH, take channel 4's output",
          "Gate to both TRIG inputs at once, taking the INV output inverted",
        ],
        a: 0,
        why: "Channel 1's slewed gate provides attack and release; EOR fires channel 4's decay transient at the top; OR merges them. The knob map: ch1 attenuverter = Sustain level (keep it below ch4's), ch4 Fall = Decay, ch1 Fall = Release. Four stages, five knobs, no envelope module.",
      },
      {
        id: "a17", kind: "mc", zone: "in", tags: ["jazz"],
        q: "Clarinet audio into channel 1's SIGNAL input, output taken from OR. You've built…",
        options: [
          "An envelope follower — Fall sets the response, OR keeps it positive-only",
          "A pitch tracker — the slew converts frequency into a stepped voltage",
          "A distortion — the Vari-Response curve waveshapes the audio directly",
          "A noise gate — the function only passes audio above the Rise setting",
        ],
        a: 0,
        why: "The dynamics of the playing become a control voltage: Fall is the follower's release, and OR rectifies the result. Stack the comparator on top — a ch2/ch3 offset as threshold into SUM, gate taken from EOR — and the horn's loudness now fires gates, with Rise as onset delay and Fall as gate width.",
      },
      {
        id: "a18", kind: "mc", zone: "resp1", tags: [],
        q: "Vari-Response's far clockwise reach, past ordinary exponential, is…",
        options: [
          "Hyper-exponential — and moving the curve also shifts Rise/Fall times",
          "Stepped — the curve quantizes into four fixed classic-synth shapes",
          "Logarithmic again — the sweep wraps around for modulation use",
          "S-curve — symmetric ease-in/ease-out for natural-feeling ramps",
        ],
        a: 0,
        why: "The curve knob is secretly a second timing control: the longest 25-minute cycles are only reachable in full Log, and the snappiest transients need the far Exp end. The manual's phrase for extended Log slew on pitch: East Coast portamento.",
      },
      {
        id: "a19", kind: "mc", zone: "ch4", hard: true, tags: ["idm"],
        q: "The '281 Mode' cross-patch — ch1 EOR into ch4 TRIG, ch4 EOR into ch1 TRIG — yields…",
        options: [
          "Two functions chasing 90° apart, like the classic quadrature generator",
          "One function of doubled total length, the two halves handing off to each other seamlessly",
          "A random-length function, each pass reseeding the other's timing",
          "A latched drone — the two ends assert and hold each other high",
        ],
        a: 0,
        why: "Each function fires the other at its rise's end — a self-perpetuating pair in quadrature, the Buchla 281 trick. Its chaotic sibling is the Bouncing Ball: EOR into channel 4's own Cycle jack with ch1's output into ch4's Fall CV, so every bounce lands faster than the last.",
      },
      {
        id: "a20", kind: "mc", zone: "trig1", tags: [],
        q: "A cycling Maths LFO needs a reset to lock phrases together. TRIG resets it…",
        options: [
          "Only during the falling portion — a rising function stays deaf to it",
          "At any moment — reset is unconditional, unlike ordinary triggering",
          "Only at EOC — resets queue and land at the boundary between cycles",
          "Never — cycling disables the TRIG input entirely by design",
        ],
        a: 0,
        why: "Same window as re-triggering: the Fall is interruptible, the Rise is not. Practically that means a reset clock slower than the LFO's rise always works, while fast resets can be swallowed — if a synced LFO occasionally ignores its downbeat, the rise was still in progress when the pulse arrived.",
      },
    ],
  },
  {
    id: "microcosm",
    name: "Hologram Microcosm",
    maker: "Hologram Electronics",
    kind: "Pedal",
    items: [
      {
        id: "loc-c-act", kind: "locate", zone: "knobs1", tags: [],
        q: "Tap the knob row you'd reach for to make the effect busier and denser.",
        why: "Top row: ACTIVITY · SHAPE · FILTER · MIX. Activity is the 'how much is happening' macro. The gray print under each knob is its shift-function: Shape hides Mod Freq, Filter hides Resonance, Mix hides Effect Volume.",
      },
      {
        id: "loc-c-tap", kind: "locate", zone: "foot", tags: ["idm"],
        q: "Tap where your foot goes to lock the pedal to the band's tempo.",
        why: "Bottom row: the left footswitch is TAP (and looper REC/PLAY/DUB), center is bypass, right is HOLD. Tempo is a performance control on this pedal — you set it standing up, mid-song.",
      },
      {
        id: "c1", kind: "mc", zone: "preset", tags: [],
        q: "The Microcosm's effects are organized into which four families?",
        options: [
          "Micro Loop, Granules, Glitch, Multidelay",
          "Reverb, Delay, Granular, Looper — the four DSP engines",
          "Haze, Tunnel, Mosaic, Warp",
          "Texture, Pattern, Freeze, Echo",
        ],
        a: 0,
        why: "Eleven effects across four families, four presets (A–D) each — Micro Loop: Mosaic/Seq/Glide, Granules: Haze/Tunnel/Strum, Glitch: Blocks/Interrupt/Arp, Multidelay: Pattern/Warp. The family tells you what a preset will do before you hear it: loop, granulate, chop, or echo.",
      },
      {
        id: "c2", kind: "mc", zone: "knobs1", tags: [],
        q: "The ACTIVITY knob controls…",
        options: [
          "Density and complexity of the effect — meaning shifts per preset",
          "Input sensitivity — how hard your signal drives the engine",
          "Pattern length — from single grains to full-bar phrases",
          "Envelope speed — how quickly each fragment fades in",
        ],
        a: 0,
        why: "Activity is the 'how much is happening' macro: clockwise adds complexity and variety. It works in tandem with REPEATS — Activity sets how much each preset does, Repeats sets how long it goes on. First knobs to reach for when a preset feels too busy or too subtle.",
      },
      {
        id: "c3", kind: "mc", zone: "knobs1", tags: ["ambient"],
        q: "The FILTER knob applies…",
        options: [
          "A low-pass on the effect signal — darkening grains and repeats",
          "A high-pass on the dry path — thinning your source signal",
          "A band-pass sweep tied to the modulation section",
          "Bit-depth reduction from clean down to crunchy",
        ],
        a: 0,
        why: "Darkening the wet signal is how you seat an effect behind the source instead of on top of it. Bright grains grab attention; filtered grains become atmosphere. Its shift-function is Resonance — a peak at the cutoff for extra focus.",
      },
      {
        id: "c4", kind: "mc", zone: "knobs2", tags: [],
        q: "The SPACE knob…",
        options: [
          "Reverb and delay mixed onto the effect — full clockwise is 100% wet",
          "Stereo width, from summed mono up to an exaggerated super-wide field",
          "Pre-delay on the dry path before the effect engine",
          "A pitch-shimmer layer added above the wet signal",
        ],
        a: 0,
        why: "Space is the glue stage: reverberation and delay dissolve the edges of grains and glitches into one atmosphere. Its shift-function sets Reverb Time — so you often don't need another reverb after the Microcosm unless you want Rooms doing something bigger.",
      },
      {
        id: "c5", kind: "mc", zone: "mode", tags: ["idm"],
        q: "To lock the Microcosm's rhythmic subdivisions to your OP-Z or M8 groove, you…",
        options: [
          "Sync via tap tempo or MIDI clock — TIME then picks subdivisions",
          "Match TIME by ear against the groove and lock it with SHIFT",
          "Set ACTIVITY to zero so the pattern follows the input rhythm",
          "Use the looper's quantize — it clocks the whole pedal",
        ],
        a: 0,
        why: "The SELECT button toggles the TIME knob between Subdivision and Global Tempo modes. Clocked to the sequencer, the glitch and delay families' chops become part of the beat — unclocked they float free, which suits ambient more than jungle.",
      },
      {
        id: "c6", kind: "mc", zone: "knobs2", tags: [],
        q: "The REPEATS knob governs…",
        options: [
          "Effect duration and persistence — how long material carries on",
          "The count of parallel grain voices running at once, from one up to eight",
          "Looper record length, from two seconds up to sixty",
          "The stereo ping-pong rate of the delay families",
        ],
        a: 0,
        why: "Repeats is lifespan, working in tandem with Activity. Low: gestures decay politely. High: material accumulates toward self-sustaining wash — ride it live like a mixer fader. Its shift-function sets Mod Depth.",
      },
      {
        id: "c7", kind: "mc", zone: "looper", tags: ["ambient"],
        q: "The built-in phrase looper offers…",
        options: [
          "60 seconds, with reverse, speed change, and pre/post-FX routing",
          "30 seconds, forward-only, always placed after the effects",
          "60 seconds, four independent tracks with separate levels",
          "Unlimited length, but cleared whenever presets change",
        ],
        a: 0,
        why: "A minute of loop with reverse, shift+Time speed mangling, and a PRE-FX mode that routes the loop through the effects — a Frippertronics station. Layer clarinet or modular phrases, flip them backwards, granulate the result.",
      },
      {
        id: "c8", kind: "mc", zone: "knobs1", tags: ["jazz"],
        q: "Clarinet (ribbon mic → clean preamp) into a Granules preset — MIX ~40%, FILTER dark, SPACE high — yields…",
        options: [
          "The dry phrase up front with a granular halo blooming behind",
          "A fully wet, synthetic replacement of the clarinet's tone",
          "Runaway feedback as the grains re-enter the ribbon mic",
          "Almost no effect — acoustic sources barely excite Granules",
        ],
        a: 0,
        why: "Parallel thinking: your articulation stays legible while grains shadow it. Ribbon care: they want lots of clean gain, and vintage-style ribbons can be damaged by phantom power — keep +48V off.",
      },
      {
        id: "c9", kind: "mc", zone: "knobs1", tags: ["jazz"],
        q: "For jazz settings, why keep MIX below roughly half?",
        options: [
          "It preserves articulation — the effect accompanies, not replaces",
          "Higher settings overload the pedal's input stage audibly",
          "The looper disengages whenever MIX passes the halfway point",
          "Above half, the modulation section detunes acoustic sources",
        ],
        a: 0,
        why: "In improvised music the effect is a second musician, not a costume. Fully clockwise is 100% effected signal; below ~50% wet, dynamics and tonguing survive and the Microcosm answers your phrases instead of erasing them.",
      },
      {
        id: "c10", kind: "mc", zone: "foot", tags: ["ambient", "jazz"],
        q: "The right footswitch, HOLD, does what?",
        options: [
          "Freezes a recent slice of playing into a continuous cycle",
          "Bypasses the pedal while held, for dry-signal checks",
          "Punches the looper into overdub for as long as it's held",
          "Latches the current preset against encoder changes",
        ],
        a: 0,
        why: "HOLD grabs a moment you just played and sustains it — a drone floor under your next phrase, no looper setup required. For clarinet: land a rich long tone, stamp HOLD, and improvise over yourself. (Hold it down to stop/erase loop playback.)",
      },
      {
        id: "cs1", kind: "mc", zone: "knobs2", tags: ["idm"],
        q: "In SUBDIV mode, the TIME knob's ring runs 1/4 → 1/2 → up to 8X. That means…",
        options: [
          "Pattern speed from quarter-time up to eight-times the tempo",
          "Reverb decay from a quarter-second up to eight seconds",
          "Preset morphing across eight neighboring variations",
          "Looper playback speed from quarter up to eight-times",
        ],
        a: 0,
        why: "One tempo, many grids: tap the tempo once, then ride TIME to re-grid the effect from half-time haze to double-time stutter mid-phrase. In TEMPO mode the same knob sweeps global BPM instead — smooth accelerandos, with subdivision pinned to quarters.",
      },
      {
        id: "cs2", kind: "mc", zone: "looper", tags: ["idm", "jazz"],
        q: "The looper's QUANTIZE mode…",
        options: [
          "Trims the loop to the nearest beat so loop and effects lock",
          "Pitch-corrects the loop to the nearest semitone on capture",
          "Snaps every knob to stepped values while a loop plays",
          "Limits loops to whole bars of exactly four beats",
        ],
        a: 0,
        why: "Quantize makes the looper a sequencer citizen: your captured phrase gets trimmed to the beat grid, so glitch chops and delay taps land ON it, not against it. You can still change subdivisions freely while a quantized loop runs. Unquantized remains right for rubato clarinet.",
      },
      {
        id: "cs3", kind: "mc", zone: "preset", tags: ["idm"],
        q: "Which presets make the Microcosm itself act like a sequencer of your playing?",
        options: [
          "Glitch — Arp fires sequenced runs; Blocks triggers on your audio",
          "Multidelay — Pattern re-orders taps into melodic sequences",
          "Micro Loop — Glide re-pitches loops along a stored scale",
          "Granules — Strum quantizes grains to the global tempo",
        ],
        a: 0,
        why: "ARP literally 'rearranges your playing and adds bursts of sequenced runs of recent notes' — the pedal composes with your last phrase. Feed it sparse clarinet lines or a Matriarch arp and it answers with patterns you didn't play. Sequencing isn't only CV and MIDI.",
      },
      {
        id: "lf-c-time", kind: "locate", fine: true, zone: "time", tags: [],
        q: "Precision: tap the TIME knob — the one with the subdivision ring.",
        why: "Bottom-left of the knob field, the big one with 1/4–8X printed around it and the SUBDIV/TEMPO lights beneath. Its size on the panel matches its importance: it's the rhythm brain.",
      },
      {
        id: "lf-c-quant", kind: "locate", fine: true, zone: "quantize", tags: ["idm"],
        q: "Precision: tap QUANTIZE — the looper's beat-lock button.",
        why: "In the Phrase Looper cluster, right column under BURST. Small button, big consequence: it decides whether your loop is a free-floating phrase or the rhythmic foundation everything else grids to.",
      },
      {
        id: "lf-c-hold", kind: "locate", fine: true, zone: "holdf", tags: ["ambient", "jazz"],
        q: "Precision: tap the HOLD footswitch.",
        why: "Far right of the footswitch row — STOP/ERASE printed under it. Right foot = freeze. Center = bypass. Left = tap/rec. Three switches, three reflexes worth training before a gig.",
      },
      {
        id: "chh1", kind: "mc", hard: true, zone: "looper", tags: ["idm", "jazz"],
        q: "A QUANTIZED loop is running under your set. Which move is safe mid-song, per the manual?",
        options: [
          "SUBDIV changes are safe; a global tempo change desyncs the loop",
          "Tempo changes are safe; subdivision is what locks to the loop",
          "Neither — every timing control freezes while a loop plays",
          "Both — quantize re-conforms the loop after any timing change",
        ],
        a: 0,
        why: "Subdivision changes re-grid the effects against a loop that keeps its length — safe, and a great arrangement move. A global tempo change pulls the grid out from under audio that's already recorded. Set logic: lock the tempo BEFORE you capture the foundation loop, then treat SUBDIV as your live variable.",
      },
      {
        id: "chh2", kind: "recall", zone: "preset", tags: [],
        q: "Free recall: all eleven effects, by family.",
        ans: "Micro Loop: Mosaic, Seq, Glide. Granules: Haze, Tunnel, Strum. Glitch: Blocks, Interrupt, Arp. Multidelay: Pattern, Warp. Plus the User bank for your saved presets.",
        why: "Naming them cold is the difference between scrolling the encoder hoping, and going straight to the sound you're hearing in your head. Four families, and the family alone predicts the behavior: loop it, granulate it, chop it, or echo it.",
      },
      {
        id: "chh3", kind: "mc", hard: true, zone: "mode", tags: [],
        q: "Mid-song you need the effect's master volume — a gray-label secondary function. The mechanic:",
        options: [
          "Hold SELECT — it becomes SHIFT — and turn the target knob",
          "Double-tap the knob quickly, then turn within two seconds",
          "Press and hold the preset encoder while turning the knob",
          "Hold the center footswitch and turn — bypass unlocks them",
        ],
        a: 0,
        why: "One held button turns the entire knob field into a second panel: Mod Freq under Shape, Resonance under Filter, Effect Volume under Mix, Mod Depth under Repeats, Reverb Time under Space, Fade Time under Loop Level — and Shift+Time sets looper playback speed. Twelve controls hiding under eight knobs.",
      },
      {
        id: "c11", kind: "mc", zone: "mode", tags: [],
        q: "Hold Shift + Phrase Looper for two seconds; the lights animate amber. You've entered…",
        options: [
          "Global Configuration — each of the eight knobs now opens one settings menu",
          "Firmware recovery — the pedal is waiting for a sysex file over its MIDI IN",
          "Calibration — the expression range re-learns from a full pedal sweep",
          "Preset bulk-erase — the next Selector press clears the current bank",
        ],
        a: 0,
        why: "The plumbing menu: input mode, input level, MIDI channel, MIDI thru/clock, hold style, bypass style, looper shape, and looper operation — one per knob. Exit with the bypass footswitch or the same held combo. These settings persist globally and are NOT stored inside User Presets.",
      },
      {
        id: "c12", kind: "mc", zone: "knobs1", tags: [],
        q: "Running the Microcosm stereo, or from a hot line-level source, requires…",
        options: [
          "Global Config changes — stereo input and line level are both settings, not jacks",
          "Nothing — the input auto-senses level and channel count on each power-up",
          "The right cables only — a TRS plug engages stereo and pads the level automatically",
          "A rear switch — the hardware toggle beside the input selects both at once",
        ],
        a: 0,
        why: "The input jack is one TRS MONO/STEREO socket, but it reads mono until the Global Config's input-mode menu says otherwise, and Instrument vs Line level is its own menu. Output side: the L jack alone sums to mono. Also worth knowing: it wants an isolated 9V center-negative supply with a healthy 400mA.",
      },
      {
        id: "c13", kind: "mc", zone: "foot", tags: [],
        q: "The three bypass styles on offer, and the one combination you can't have:",
        options: [
          "Buffered, buffered-with-trails, true bypass — but no trails in true bypass",
          "Buffered, true bypass, soft-mute — but no soft-mute while loops play back",
          "Trails, no-trails, momentary — but momentary only works with the looper off",
          "Analog, digital, relay — but the relay style disables the expression jack",
        ],
        a: 0,
        why: "Trails needs a live buffer to let loops and reverb fade out naturally, and true bypass routes around the pedal with relays — physically incompatible with trails, as the manual notes. Default is buffered without trails; pick your style in Global Config for how the séance should end.",
      },
      {
        id: "c14", kind: "mc", zone: "preset", tags: [],
        q: "Saving your current sound (loop included) into a User Preset:",
        options: [
          "Press-hold the Selector to copy, scroll to a slot, hold again to save there",
          "Hold Shift and tap the Selector twice — the current slot takes the settings",
          "Hold both footswitches until amber, then turn the Selector to the target",
          "Tap the Selector, then hold the looper button while the lights run blue",
        ],
        a: 0,
        why: "Sixteen slots in four color banks (red/yellow/green/blue), storing knob settings AND the loop — overdubs mixed down to one layer. You can audition a slot before overwriting it. One caveat that confuses everyone: after loading a preset, the physical knobs don't reflect the stored settings until each is moved.",
      },
      {
        id: "c15", kind: "mc", zone: "mode", tags: ["idm"],
        q: "A MIDI Start message arrives from the M8. The Microcosm…",
        options: [
          "Switches to the external clock — and Tap Tempo is disabled while it rules",
          "Starts its looper recording — transport messages map to the footswitches",
          "Ignores it until Global Config enables sync — clock is off by default",
          "Resets its subdivisions to quarter notes and waits for a tempo message",
        ],
        a: 0,
        why: "Stop hands the pedal back to its internal clock and tap works again. It speaks both directions — the Microcosm can transmit MIDI clock too — echoes IN to OUT/THRU, and listens on channel 1 unless Global Config says otherwise. This is the jungle-set glue: the M8 conducts, the glitch grid follows.",
      },
      {
        id: "c16", kind: "mc", zone: "knobs2", tags: ["ambient"],
        q: "SHAPE, the knob the panel never explains, contours…",
        options: [
          "The effect's volume and filter character — its envelope, loosely speaking",
          "The stereo width of the wet effect, from centered mono out to its full spread",
          "The grain size inside the granular family, short chips to long smears",
          "The wet signal's attack only — how abruptly each fragment fades in",
        ],
        a: 0,
        why: "It shapes how the effect's output blooms and rolls off — one knob standing in for an envelope section. Its shift-layer partner is Pitch Modulation: Mod Depth (Shift+Repeats) and Mod Rate (Shift+Shape) sweep the wet signal from subtle chorus sheen to fully detuned wobble.",
      },
      {
        id: "c17", kind: "mc", zone: "space", tags: ["ambient"],
        q: "Shift + Space steps through the reverb's four modes:",
        options: [
          "Bright Room, Dark Medium, Large Hall, Ambient — and the choice persists",
          "Spring, Plate, Hall, Shimmer — resetting to Hall at every power cycle",
          "Small, Medium, Large, Infinite — with freeze living on the fourth slot",
          "Room, Chamber, Cathedral, Reverse — ordered by decay length only",
        ],
        a: 0,
        why: "Four rooms behind one knob, surviving power-off. Worth pairing with the signal-flow fact: the Filter sits at the very end of the chain — fully clockwise it's bypassed, fully counter-clockwise it silences the whole effect, reverb included, which makes it the master tone (and kill) control.",
      },
      {
        id: "c18", kind: "mc", zone: "holdf", hard: true, tags: ["ambient"],
        q: "A HOLD pad is sustaining beautifully. You tap the Phrase Looper to record over it. Result:",
        options: [
          "The held sample is cleared — the looper locks the Hold Sampler out entirely",
          "The pad keeps sustaining underneath — the two run independent buffers",
          "The pad is bounced into the loop's first layer automatically, then freed",
          "Recording waits until the hold is released — the looper queues politely",
        ],
        a: 0,
        why: "The two share machinery: activating the Phrase Looper erases held audio and makes Hold inaccessible until the looper is cleared. Hold's virtues are its own — the held slice is continuously re-fed through the effects and survives preset and parameter changes — but it dies the moment the looper wakes. Choose which sustainer owns the song section.",
      },
      {
        id: "c19", kind: "mc", zone: "looper", tags: ["idm"],
        q: "BURST mode changes the looper's grammar to…",
        options: [
          "Record only while the footswitch is held, instant playback on release",
          "Record in one-bar windows, each new bar replacing the one before it",
          "Record continuously in the background, keeping the last four seconds",
          "Record at double speed so playback lands an octave up automatically",
        ],
        a: 0,
        why: "Fast one-layer loops with no overdubbing — sampler-style phrase grabs, not saved into User Presets unless you leave Burst first. Its sibling option LOOPER ONLY mutes the effects to make the pedal a straight looper — though Pitch Mod, Reverb, and Filter stay live, so 'straight' still has color.",
      },
      {
        id: "c20", kind: "mc", zone: "looper", tags: [],
        q: "The overdub went wrong but the underlying phrase is good. The rescue:",
        options: [
          "Hold the left footswitch — it erases only the Overdub Layer, keeping the phrase",
          "Tap the Selector twice — the most recent take peels off, one layer per double-tap",
          "Hold both footswitches — the loop rolls back to its last saved state",
          "There isn't one — overdubs print permanently the moment they record",
        ],
        a: 0,
        why: "Undo is layer-scoped: the initial phrase survives, the dub evaporates. The looper's telemetry is worth reading too — red recording, green playing, yellow overdubbing — and the button blinks through the final five seconds of the 60-second record budget so the ceiling never surprises you.",
      },
      {
        id: "c21", kind: "mc", zone: "selectbtn", tags: ["idm"],
        q: "Pressing DOWN on the Preset Selector (not turning it) does what?",
        options: [
          "Reverses the effect's playback — the indicator lights animate backwards",
          "Locks the currently loaded preset against the knobs until it's pressed again",
          "Cycles the A–D variation of whichever effect is currently running",
          "Mutes the dry signal while held, auditioning the wet path alone",
        ],
        a: 0,
        why: "Instant backwards-glitch as a performance gesture, indicated by the light direction. The A–D variations are the twist knob's other axis: within one effect they change real parameters — Mosaic's four span playback speeds from −1 to +2 octaves, and Interrupt at 100% Mix genuinely mutes the dry signal between glitches.",
      },
      {
        id: "c22", kind: "mc", zone: "preset", hard: true, tags: [],
        q: "Recalling any of the 44 effect variations or 16 User Presets remotely takes…",
        options: [
          "One MIDI Program Change — messages 1 through 60 map across all of them",
          "Two CCs — one selects the bank, the second the slot within that bank",
          "A sysex string — recall is exposed only through the editor protocol",
          "An expression sweep — the pedal maps preset slots across its range",
        ],
        a: 0,
        why: "PC 1–60 covers the whole map — the M8 can scene-change the Microcosm mid-set. The expression jack is simpler still: plug in, lights flash blue, move the knob you want to claim (seven are assignable, Loop Level included), and the mapping persists across power cycles.",
      },
    ],
  },
  {
    id: "mother32",
    name: "Moog Mother-32",
    maker: "Moog",
    kind: "Semi-modular",
    items: [
      {
        id: "loc-t-bay", kind: "locate", zone: "bay", tags: [],
        q: "Tap where the Mother-32 stops being a mono synth and becomes a modular citizen.",
        why: "The right-hand block: 32 points, 18 inputs and 14 outputs — the boxed labels are the outputs. Every internal signal worth having is exposed here.",
      },
      {
        id: "loc-t-seq", kind: "locate", zone: "seq", tags: ["idm"],
        q: "Tap where patterns are built, muted, and transposed.",
        why: "The bottom strip: step buttons 1–8 with group selectors up to 32, KB and STEP mode arrows, and the SHIFT combos that unlock everything else.",
      },
      {
        id: "loc-t-mix", kind: "locate", zone: "mix", tags: [],
        q: "Tap the knob that blends the oscillator against noise — or an external signal.",
        why: "MIX is a crossfader, not a pair of levels: VCO one way, NOISE/EXT the other. And noise is normalled to the EXT AUDIO jack — plug anything in and it takes noise's seat.",
      },
      {
        id: "lf-t-assign", kind: "locate", fine: true, zone: "assignO", tags: [],
        q: "Precision: tap ASSIGN — the output that can be twelve different things.",
        why: "Row six, far right. Setup mode reprograms it: clock, clock÷2, clock÷4, accent pulses, a fresh random voltage every step, a step-1 trigger, MIDI velocity and more. One jack, a dozen jobs.",
      },
      {
        id: "lf-t-noise", kind: "locate", fine: true, zone: "noiseO", tags: [],
        q: "Precision: tap the NOISE output.",
        why: "Row two, far left — a boxed (output) label. White noise for percussion, S&H food for Maths, or wind under a drone. Its twin lives inside the MIX knob's normalled path.",
      },
      {
        id: "t1", kind: "mc", zone: "osc", tags: [],
        q: "The VCO WAVE switch offers which two shapes — and which one does PULSE WIDTH affect?",
        options: [
          "Saw and pulse — PULSE WIDTH shapes only the pulse wave",
          "Saw and triangle — PULSE WIDTH morphs between the two",
          "Square and sine — PULSE WIDTH detunes the sine slightly",
          "Saw and pulse — PULSE WIDTH thins both waves equally",
        ],
        a: 0,
        why: "One oscillator, two personalities: buzzy full-spectrum saw, or a pulse whose width you can sweep — by hand or via the VCO MOD path with DEST on PULSE WIDTH — for that hollow, moving PWM thickness.",
      },
      {
        id: "t2", kind: "mc", zone: "mix", tags: [],
        q: "Plug Plaits into EXT AUDIO. What happens to the MIX knob's noise side?",
        options: [
          "Noise is replaced — MIX now crossfades VCO against Plaits",
          "Plaits blends with the noise at a fixed internal ratio",
          "Nothing until the VCO MOD SOURCE switch is set to EXT",
          "The VCO side of the crossfade mutes to make headroom",
        ],
        a: 0,
        why: "White noise is normalled into EXT AUDIO; a cable takes its seat. Suddenly the Mother-32 is a Moog ladder-filter processor for anything you own — the MIX knob rides your source against the internal VCO.",
      },
      {
        id: "t3", kind: "mc", zone: "filter", tags: [],
        q: "The 'PLAY THE FILTER' trick works because the ladder filter…",
        options: [
          "Self-oscillates at high resonance — KB into CUTOFF makes it track",
          "Contains a dedicated sine oscillator behind the cutoff knob",
          "Rings only in HI PASS mode, where feedback is stronger",
          "Tracks the keyboard by default, no patching required",
        ],
        a: 0,
        why: "Classic Moog move, and the manual ships it as a preset: crank RESONANCE, feed CUTOFF the keyboard CV from the patchbay, and the filter is a playable sine voice. The VCF MODE switch flips the whole character between LOW PASS and HI PASS.",
      },
      {
        id: "t4", kind: "mc", zone: "env", tags: [],
        q: "SUSTAIN switch OFF turns the envelope into…",
        options: [
          "A percussive AD shape that ignores how long you hold the gate",
          "A drone — the envelope never closes once triggered",
          "A looping envelope that retriggers itself continuously at the LFO section's rate",
          "A reversed envelope — decay first, then the attack",
        ],
        a: 0,
        why: "OFF = pluck machine: every note gets the same AD shape regardless of gate length. ON = the envelope holds at full while the gate is high, and DECAY becomes your release. One switch, two articulations — the Maths SIGNAL/TRIG choice in switch form.",
      },
      {
        id: "t5", kind: "mc", zone: "seq", tags: ["idm"],
        q: "The Mother-32 sequencer stores…",
        options: [
          "64 patterns across 8 banks, each up to 32 steps",
          "32 patterns across 4 banks, each up to 64 steps",
          "12 patterns of 256 steps with four-note chords per step",
          "8 patterns of 16 steps, cleared whenever power is lost",
        ],
        a: 0,
        why: "Sixty-four slots is a whole live set. KB mode (SHIFT+KB) plays, records, and transposes; STEP mode (SHIFT+STEP) enables, mutes, and edits steps — even while the pattern runs.",
      },
      {
        id: "t6", kind: "mc", zone: "seq", tags: ["idm"],
        q: "Marking a step with ACCENT does what, exactly?",
        options: [
          "Routes a fixed boost to VCF and VCA together — louder and brighter",
          "Raises only the VCA level for that step, by an amount the panel makes adjustable",
          "Transposes the step up an octave for extra emphasis",
          "Doubles the gate length so accented notes ring longer",
        ],
        a: 0,
        why: "Accent is wired to filter and amp together at a fixed level — the classic acid 'bark.' Combined with per-step GLIDE and RATCHET (1–4 repeats), three buttons hold most of the groove vocabulary.",
      },
      {
        id: "t7", kind: "mc", zone: "lfo", tags: ["idm"],
        q: "The TEMPO knob's three lives:",
        options: [
          "Tempo · per-step gate length · swing amount with SHIFT held",
          "Tempo · master tune · MIDI clock divisor with SHIFT held",
          "Tempo · pattern length · ratchet count with SHIFT held",
          "Tempo only — the other functions live in Setup mode",
        ],
        a: 0,
        why: "One knob: how fast, how long each note holds within its step, and how far the offbeats lean (SHIFT+rotate, 50% = straight). Gate length per step is half of what makes a bassline talk.",
      },
      {
        id: "t8", kind: "mc", zone: "bay", tags: [],
        q: "You want a fresh random voltage on every sequencer step, from the panel, no extra modules. The move:",
        options: [
          "Setup mode: ASSIGN → STEP RANDOM, a fresh ±5 V per step",
          "Patch NOISE OUT into GATE IN so pulses sample the noise",
          "Patch LFO SQ into MULT and take the divided copies",
          "Hold SHIFT + RESET — the sequencer emits random CV",
        ],
        a: 0,
        why: "The assignable jack's hidden gem: a new bipolar random value each step, in perfect time. Send it to VCF CUTOFF for stepped filter dice, or out to the rack. Clock, ÷2, ÷4, accent, step-1 trigger and the MIDI CV sources live in the same menu.",
      },
      {
        id: "t9", kind: "mc", zone: "env", tags: ["ambient"],
        q: "VC MIX with two signals at MIX 1 and MIX 2, plus a slow LFO into VC MIX CTRL, gives you…",
        options: [
          "A voltage-controlled crossfade — the LFO morphs between sources",
          "A ring modulator — the two inputs multiply into sidebands",
          "A stereo spread — MIX 1 left, MIX 2 right at the output",
          "A clock-synced switch that alternates sources per step",
        ],
        a: 0,
        why: "An automated hand on a blend knob: two textures, one voltage deciding who speaks. Crossfade two drones, two modulators, or dry-vs-processed — it's a composition tool hiding in the corner of the panel.",
      },
      {
        id: "t10", kind: "mc", zone: "seq", tags: [],
        q: "KB mode vs STEP mode — the split:",
        options: [
          "KB plays, records, transposes; STEP enables, mutes, edits steps",
          "KB handles MIDI input; STEP handles the CV patchbay",
          "KB is live-only; STEP works only with playback stopped",
          "KB writes pitch; STEP writes accent, glide, and ratchet",
        ],
        a: 0,
        why: "SHIFT+KB and SHIFT+STEP, switchable any time. The performance insight: STEP mode's live mute/unmute of steps is an arrangement tool — thin the pattern for a breakdown, refill it for the drop.",
      },
      {
        id: "th1", kind: "mc", hard: true, zone: "glide", tags: [],
        q: "Per-step glide: which half of it is actually per-step?",
        options: [
          "On/off is per step; the glide RATE itself is global",
          "Both the on/off and the rate are stored per step",
          "Rate is per step; the on/off switch is a global toggle",
          "Neither — glide always applies to every step equally",
        ],
        a: 0,
        why: "The documented trap: rotate GLIDE clockwise while editing a step and that step slides (LED 5 confirms); fully CCW turns it off. But every gliding step shares the one panel rate. Write 303-style lines accordingly — choose WHICH notes slide, then set one speed for all of them.",
      },
      {
        id: "tr1", kind: "recall", zone: "bay", tags: ["idm"],
        q: "Free recall: the ASSIGN output sources you'd actually reach for, live.",
        ans: "CLOCK (default, one pulse per step) · CLOCK÷2 and CLOCK÷4 · ACCENT (pulse on accented steps only) · STEP RANDOM (fresh ±5V each step) · STEP 1 TRIGGER (downbeat pulse) — plus MIDI velocity, aftertouch, and pitch-bend as CV.",
        why: "One reprogrammable jack is the Mother-32's whole 'rig conductor' story: it clocks the DFAM, accents Maths, randomizes a filter, or marks bar one for a reset — you just have to remember it's there and what it's currently set to.",
      },
      {
        id: "lf-t-tempo", kind: "locate", fine: true, zone: "tempoin", tags: ["idm"],
        q: "Precision: tap the input jack with four different personalities.",
        why: "TEMPO, in the patchbay. Setup mode assigns it one of four modes: Tempo CV (summed with the knob, 20–300 BPM), Single Clock Advance (the default — each rising edge steps the pattern, ratchets staying in sync), Analog Clock (PPQN configurable, overriding MIDI and internal clock alike), or Step Address CV — where the input VOLTAGE selects which step plays, no clock involved.",
      },
      {
        id: "lf-t-mult", kind: "locate", fine: true, zone: "multin", tags: [],
        q: "Precision: tap the patchbay section that comes with its own printed WARNING.",
        why: "MULT — one buffered input split to two outputs. The manual's warning is blunt: never use it backwards to mix two signals into one, it is a CV splitter ONLY. When two control signals need to become one in this rig, that job belongs to a real mixer channel, not to this convenience.",
      },
      {
        id: "t11", kind: "mc", zone: "bay", tags: [],
        q: "VCO 1V/OCT versus VCO LIN FM — the actual division of labor:",
        options: [
          "Exponential pitch tracking versus linear audio-rate FM — melody in, timbre in",
          "Coarse tune versus fine tune — octaves on one jack, cents on the other jack",
          "Internal versus external — the keyboard's private line and the rack's line",
          "Positive versus bipolar — one clips at zero while the other swings freely",
        ],
        a: 0,
        why: "1V/OCT is the exponential input where sequences and keyboards belong — 8 Hz to 8 kHz across ±5V. LIN FM is the linear input built for audio-rate modulation from another oscillator: clangorous sidebands without the pitch center walking away. Same destination, two different grammars.",
      },
      {
        id: "t12", kind: "mc", zone: "seq", tags: [],
        q: "You've edited a pattern into something great. What must happen before you switch patterns?",
        options: [
          "A save — hold SHIFT plus RUN/STOP, choose the location, confirm the same way",
          "Nothing — edits write into memory as you make them, switching is always safe",
          "A hold — keep RESET pressed during the switch so the edit buffer transfers",
          "A stop — the sequencer must be stopped or the edits merge into both slots",
        ],
        a: 0,
        why: "Unsaved changes die on pattern change — the classic Mother-32 heartbreak. Setup page 6 offers Auto Save and Write Protect modes if you want different rules, PATTERN+RESET restores a slot from memory, and SHIFT+RESET+PATTERN initializes one. Manual save, one held combo, is the habit worth drilling.",
      },
      {
        id: "t13", kind: "mc", zone: "mix", tags: [],
        q: "A phone or line-level source into EXT AUDIO sounds…",
        options: [
          "Very weak next to the VCO — the jack expects Eurorack level, ~10Vpp",
          "Distorted immediately — the jack pads modular levels, not consumer ones",
          "Fine — the input auto-ranges between consumer and modular by detection",
          "Muted until MIX moves — the crossfade must leave the VCO end to unlock",
        ],
        a: 0,
        why: "EXT AUDIO is a unity-gain modular input, so consumer line level arrives tiny against the internal oscillator — it needs amplification first. The MIX CV input is the same story in reverse: a ±5V signal sweeps the full VCO↔EXT crossfade, summing with wherever the knob sits.",
      },
      {
        id: "t14", kind: "mc", zone: "filter", hard: true, tags: [],
        q: "HI PASS mode's fine print, per the manual:",
        options: [
          "The HP response is non-resonant — raising RESONANCE reintroduces the lows",
          "The HP response inverts the envelope — CUTOFF must be set from the top down",
          "The HP response halves the slope — 24 dB in LP becomes 12 dB up high",
          "The HP response bypasses KB tracking — pitch no longer follows the notes",
        ],
        a: 0,
        why: "The ladder is a low-pass at heart, so its resonance path stays low-pass flavored — crank it in HP mode and bass sneaks back in. The manual's tricks: VCF out into EXT AUDIO turns MIX into an HP resonance control (up to self-oscillation), and HP with CUTOFF at minimum is a filter bypass for the raw VCO.",
      },
      {
        id: "t15", kind: "mc", zone: "mods", tags: [],
        q: "The VCF MOD polarity switch (+/−) changes your working method how?",
        options: [
          "Plus adds the envelope to a LOW cutoff; minus subtracts it from a HIGH one",
          "Plus routes the LFO to cutoff; minus routes it to resonance instead of it",
          "Plus modulates pre-resonance; minus modulates after the resonance stage",
          "Plus follows note pitch upward; minus mirrors the keyboard downward",
        ],
        a: 0,
        why: "The manual's tip is to set CUTOFF at the opposite extreme from your polarity: start dark and let the envelope open the filter (+), or start bright and let it carve downward (−). Same envelope, two opposite gestures — the minus side is the underused one.",
      },
      {
        id: "t16", kind: "mc", zone: "lfo", tags: ["idm"],
        q: "The LFO's actual range, per the spec:",
        options: [
          "0.1 to 350 Hz from the knob — well into audio rate, ~600 Hz with CV pushing",
          "0.05 to 30 Hz from the knob — modulation duty only, by deliberate design",
          "1 to 100 Hz from the knob — the classic vibrato-through-trill territory",
          "0.5 to 5 kHz from the knob — a second oscillator that merely lacks 1V/oct",
        ],
        a: 0,
        why: "Audio-rate FM is on the menu without any patching — both MOD SOURCE switches can drink from it. The patchbay adds dedicated LFO TRI and LFO SQ outputs for the rest of the rig, and the manual's tip of KB CV into LFO RATE makes the wobble track the keyboard like a proper synth voice.",
      },
      {
        id: "t17", kind: "mc", zone: "seq", hard: true, tags: [],
        q: "The recipe for a 303-style slide between two sequencer steps:",
        options: [
          "Tie on the source step, Glide switched on for the destination step",
          "Glide on both steps, with the second one accented to carry the bend",
          "Ratchet on the source step, halved gate length on the destination",
          "Rest between the two notes, letting glide bridge across the silence",
        ],
        a: 0,
        why: "Tie holds the gate into the next step (it is also what maximum GATE LENGTH means), and Glide on the target bends the pitch during that held gate. Related fine print: SUSTAIN must be ON for gate lengths to be audible at all, and LEDs 5–8 display glide/ratchet/accent/rest while you edit.",
      },
      {
        id: "t18", kind: "mc", zone: "seq", tags: ["idm"],
        q: "Hold (KB) and (STEP) together and press a step button 1 through 4. You just set…",
        options: [
          "Playback order — forward, reverse, pendulum, or random, per pattern",
          "Pattern length — one of four preset bar counts for the current slot",
          "Ratchet depth — how many repeats a held step will fire at maximum",
          "Bank select — which quarter of the 64 pattern slots is being addressed",
        ],
        a: 0,
        why: "Direction is a stored, per-pattern property — pendulum and random turn one melody into four. The other rotation trick lives in Step mode: the (KB)/(STEP) arrows rotate the whole pattern, moving the downbeat without rewriting a note.",
      },
      {
        id: "t19", kind: "mc", zone: "seq", hard: true, tags: ["idm"],
        q: "Swing has TWO stored parameters on this sequencer. They are:",
        options: [
          "Amount and Interval — how far notes shift, and which note value swings",
          "Amount and Phase — how far notes shift, and whether on- or off-beats move",
          "Depth and Decay — how hard the first bar swings, and how fast it relaxes",
          "Ratio and Range — the long/short proportion, and how many steps it spans",
        ],
        a: 0,
        why: "Most sequencers hard-wire the swing interval to the step rate; the Mother-32 lets you pick it — eight note values in straight, dotted, and triplet flavors, chosen with (KB)/(STEP) held while turning GLIDE. Clock division hides on the same grip via the TEMPO knob. Both store per pattern.",
      },
      {
        id: "t20", kind: "mc", zone: "bay", hard: true, tags: [],
        q: "VC MIX with NOTHING patched into it is already useful as…",
        options: [
          "A 0–5V voltage source — MIX 1 sits normalled to 0V and MIX 2 to +5V",
          "A slew limiter — the crossfade smooths whatever the knob does by hand",
          "An inverter — the output mirrors the VC MIX CONTROL input's polarity",
          "A mult — both inputs appear, buffered, at the single output together",
        ],
        a: 0,
        why: "Turn the knob, get a settable voltage — free transposition or offset for the rack. Patch one signal and it's an attenuator; patch a control voltage into VC MIX CONTROL and it's a CV-controlled crossfader or a makeshift VCA. Three utility modules hiding in one patchbay corner.",
      },
      {
        id: "t21", kind: "mc", zone: "bay", tags: [],
        q: "The RUN/STOP, RESET, and HOLD inputs respond to gates how?",
        options: [
          "High plays, holds step 1, or repeats the current step — each while high",
          "Rising edges toggle each function — the level after the edge is ignored",
          "High mutes, reverses, or doubles the tempo — momentary per function",
          "They need ±5V bipolar swings — unipolar gates only reach half the range",
        ],
        a: 0,
        why: "RUN/STOP plays at +5V and stops at 0V; RESET holds step 1 for as long as it stays high; HOLD repeats the current step until released. All three trigger at roughly +3.2V and tolerate up to +15V. With (KB)+(STEP)+RUN/STOP you can pre-arm the sequencer to wait for the first external clock.",
      },
      {
        id: "t22", kind: "mc", zone: "env", tags: [],
        q: "VCA MODE switched to ON means…",
        options: [
          "Audio flows with no gate at all — the drone switch, envelope bypassed",
          "The envelope inverts — notes duck the level instead of opening it up",
          "The VCA doubles its gain — headroom for quiet external audio sources",
          "The LFO takes the VCA — tremolo replaces the envelope's articulation",
        ],
        a: 0,
        why: "ON is how the Mother-32 drones. Its neighbor rule: SUSTAIN ON makes overlapping notes legato (no retrigger), SUSTAIN OFF retriggers the envelope for every note — the difference between a phrase that breathes and one that pecks.",
      },
      {
        id: "t23", kind: "mc", zone: "midi", hard: true, tags: [],
        q: "Recording a sequence over MIDI, hitting a key hard (velocity 96+) writes…",
        options: [
          "An Accent on that step — velocity crosses into the accent threshold",
          "A Ratchet on that step — high velocity maps to the repeat function",
          "A louder step level — velocity records as a per-step volume amount",
          "Nothing different — the sequencer ignores velocity entirely on entry",
        ],
        a: 0,
        why: "A tidy bridge from the M8: play accents in from the controller instead of programming them after. Also worth knowing: Program Change 1–64 selects patterns and 71–86 selects ASSIGN modes remotely, and pitch-bend depth is settable from 0 to 12 semitones via RPN.",
      },
      {
        id: "t24", kind: "mc", zone: "bay", tags: [],
        q: "Pulling the Mother-32 out of its case and into the Eurorack: the fit is…",
        options: [
          "60HP drawing 230mA from +12V only — the −12V rail goes untouched",
          "84HP drawing 150mA from both rails — a full row in a standard case",
          "60HP drawing 400mA from +12V and −12V evenly — plan the supply",
          "48HP drawing 230mA from +5V — it requires the third rail installed",
        ],
        a: 0,
        why: "The synth is a Eurorack module wearing a stand: unscrew the panel, connect the 10-pin ribbon, and it joins the case with an unusually polite power draw — all of it on the positive rail. Useful math when the three cases are already near their supply budgets.",
      },
    ],
  },
  {
    id: "dfam",
    name: "Moog DFAM",
    maker: "Moog",
    kind: "Semi-modular",
    items: [
      {
        id: "loc-d-vel", kind: "locate", zone: "velrow", tags: ["idm"],
        q: "Tap the row that decides each step's volume, punch, AND decay feel.",
        why: "The bottom knob row. Velocity feeds the VCA's amplitude and the VCA envelope's decay time — so it's not just 'how loud' but 'how long and how hard.' This row IS the groove.",
      },
      {
        id: "loc-d-pitch", kind: "locate", zone: "pitchrow", tags: [],
        q: "Tap the row that tunes each of the eight steps.",
        why: "The upper knob row — huge range per knob, routed to the oscillators by the SEQ PITCH MOD switch. Tiny moves are musical; big moves are percussion design.",
      },
      {
        id: "lf-d-adv", kind: "locate", fine: true, zone: "advclock", tags: ["idm"],
        q: "Precision: tap ADV/CLOCK — where an external pulse marches the sequencer forward.",
        why: "Patchbay row seven, right column. One step per pulse, no questions asked. The manual name-drops the Mother-32 as the clock source; Maths bending that clock is the Elastic Engine patch.",
      },
      {
        id: "lf-d-pitchout", kind: "locate", fine: true, zone: "pitchO", tags: [],
        q: "Precision: tap the PITCH output — the row's CV, offered to the outside world.",
        why: "Bottom-right corner of the bay, next to TRIGGER and VELOCITY outs. The eight pitch knobs are a CV sequencer for the whole rack, not just for the DFAM's own oscillators.",
      },
      {
        id: "d1", kind: "mc", zone: "pitchmods", tags: [],
        q: "Flip HARD SYNC to ON and sweep VCO 2 FREQUENCY. You hear…",
        options: [
          "Timbre morphs while VCO 2's pitch stays chained to VCO 1",
          "The oscillators drift apart faster as the knob moves",
          "VCO 2 mutes — sync gates it off below the master",
          "A slow phaser sweep as the two waves beat against sync",
        ],
        a: 0,
        why: "Same physics as the Matriarch: the synced oscillator resets with every master cycle, so its frequency knob sculpts waveshape instead of pitch. Same trap, too — tune VCO 2 below VCO 1 and it can't finish a cycle: little to no sound.",
      },
      {
        id: "d2", kind: "mc", zone: "pitchmods", tags: [],
        q: "SEQ PITCH MOD has three positions. What does VCO 2 (only) unlock?",
        options: [
          "The pitch row plays VCO 2 while VCO 1 holds its tuning",
          "The sequence reverses direction on oscillator 2 only",
          "VCO 2 doubles the row's pitches an octave higher",
          "VCO 1 mutes so the melody line stands alone",
        ],
        a: 0,
        why: "VCO 1&2 = both oscillators follow the row. OFF = the row lets go of the oscillators entirely. VCO 2 = the split-brain setting: a stable fundamental under a sequenced harmony line. Percussion synth, secretly a duophonic composer.",
      },
      {
        id: "d3", kind: "mc", zone: "vca", tags: [],
        q: "The VCA EG switch: FAST vs SLOW is precisely…",
        options: [
          "1 ms versus 100 ms attack time on the VCA envelope",
          "Two decay curves — exponential fast, linear slow",
          "1 ms versus 10 ms attack across all three envelopes",
          "Snappy versus soft resonance behavior in the filter",
        ],
        a: 0,
        why: "Exact numbers from the manual — and 1 ms is the same attack the VCO and VCF envelopes always use. The documented bonus: SLOW on a sequenced bass subtly fakes glide. One switch moves the DFAM between drum machine and melodic voice.",
      },
      {
        id: "d4", kind: "mc", zone: "velrow", tags: ["idm"],
        q: "Turning a step's VELOCITY knob down does what, beyond volume?",
        options: [
          "It also shortens the VCA envelope's decay — tighter, not just softer",
          "Nothing further — velocity maps purely to loudness",
          "It also detunes that step downward, in exact proportion to the velocity level set",
          "It closes the filter for that step by a fixed amount",
        ],
        a: 0,
        why: "Velocity feeds both the VCA's amplitude and the VCA EG's decay time. That coupling is why the row shapes 'rhythm and feel,' in the manual's own words — ghost notes come out short AND quiet, accents long AND loud, like a real drummer's hand.",
      },
      {
        id: "d5", kind: "mc", zone: "transport", tags: [],
        q: "Sequencer stopped. ADVANCE vs TRIGGER:",
        options: [
          "ADVANCE steps silently; TRIGGER fires the current step's sound",
          "ADVANCE fires the step it lands on; TRIGGER is silent",
          "Both fire their steps — ADVANCE just moves first",
          "ADVANCE erases the current step; TRIGGER re-records it",
        ],
        a: 0,
        why: "The sound-design loop: ADVANCE to the step you want, dial its pitch and velocity, TRIGGER to audition, repeat. Eight steps tuned in a minute without the pattern ever running.",
      },
      {
        id: "d6", kind: "mc", zone: "filter", tags: [],
        q: "VCF EG AMOUNT turned counter-clockwise from center does…",
        options: [
          "A negative envelope — the filter ducks on each hit",
          "Nothing — the knob's range begins at its center detent",
          "An inverted audio phase through the filter stage",
          "A slower decay applied only to accented steps",
        ],
        a: 0,
        why: "The (−)/(+) markings mean bipolar: positive = the classic opening sweep, negative = a darkening bite that swallows the attack. The VCO EG AMOUNTs are bipolar too — downward pitch drops are how kicks get made.",
      },
      {
        id: "d7", kind: "mc", zone: "mixer", tags: [],
        q: "The NOISE/EXT LEVEL knob controls…",
        options: [
          "White noise in the mix — or an external source once patched",
          "A noise gate threshold on the final output stage",
          "The filter's self-noise level at high resonance",
          "Random timing jitter applied to the sequencer's master clock for human feel",
        ],
        a: 0,
        why: "Same Moog normalling pattern as the Mother-32: noise holds the seat until a cable claims it. Snares and hats live on this knob — or route the Matriarch in and the DFAM's envelopes chop IT per step.",
      },
      {
        id: "d8", kind: "mc", zone: "transport", tags: ["ambient"],
        q: "Tempo way down, VCA EG on SLOW, long VCA decay, gentle pitch row: the DFAM is now…",
        options: [
          "A melodic eight-note pattern instrument — mallets, bells, pulses",
          "Unstable — the envelopes need fast settings to close",
          "A drone box — the sequencer disengages at slow tempos",
          "A sample-and-hold voice clocked by its own trigger row's slowed-down pulses",
        ],
        a: 0,
        why: "Nothing about the architecture says 'drums' except the presets you imagine. Two oscillators, a ladder filter, three envelopes, and an eight-step brain make a gorgeous slow arpeggiator — the ambient quest hiding inside the percussion box.",
      },
      {
        id: "dh1", kind: "mc", hard: true, zone: "bay", tags: ["idm"],
        q: "SEQ PITCH MOD set to OFF. The pitch row is now useless — true or what?",
        options: [
          "False — PITCH OUT still carries the row's stepped CV",
          "True — OFF disconnects the row everywhere including the jack",
          "False — but only VELOCITY OUT stays live, not PITCH",
          "True unless an external clock is driving ADV/CLOCK",
        ],
        a: 0,
        why: "The manual's own calibration note relies on this: OFF (or VCO 2) decouples the row from VCO 1 for clean external control. Flip it around and the row becomes pure output — PITCH, VELOCITY, and TRIGGER jacks turn the DFAM into a knob-per-step sequencer for Rings, the Matriarch, anything.",
      },
      {
        id: "dr1", kind: "recall", zone: "filter", tags: [],
        q: "Free recall: the DFAM's three envelopes — what each DECAY knob shapes, and the attack rule.",
        ans: "VCO EG → pitch sweep (depth set per-oscillator by the bipolar EG AMOUNT knobs, time by VCO DECAY). VCF EG → brightness contour (bipolar VCF EG AMOUNT, time by VCF DECAY). VCA EG → loudness (VCA DECAY, also scaled per step by velocity). Attacks are all fixed at 1 ms — except the VCA EG's switchable 100 ms SLOW mode.",
        why: "Three decays is the whole percussion voice: pitch-drop length is the 'knock,' filter decay is the 'snap,' amp decay is the 'ring.' Once those map to your hands, you can dial a kick, a tom, or a zap in seconds without hunting.",
      },
      {
        id: "d9", kind: "mc", zone: "bay", tags: [],
        q: "The VCF MOD input holds a monopoly. Which one?",
        options: [
          "It is the ONLY direct CV route to the filter cutoff on the whole patchbay",
          "It is the ONLY input that reaches both oscillators and the filter at once",
          "It is the ONLY input wired before the mixer instead of after the sequencer",
          "It is the ONLY bipolar input — every other jack reads unipolar voltages",
        ],
        a: 0,
        why: "Patching it replaces noise as the filter's modulation source, and the NOISE/VCF MOD knob becomes the attenuator for whatever you patched — set it to maximum for full external control of cutoff. The manual's own move: VCO 2 into VCF MOD, the filter-FM heart of the FM Toys and Talking Drum presets.",
      },
      {
        id: "d10", kind: "mc", zone: "bay", tags: ["idm"],
        q: "The three DECAY CV inputs read ±5V and sum with their knobs. Best knob position for CV control:",
        options: [
          "Center — a middle setting leaves the widest swing in both directions",
          "Minimum — the CV then owns the entire decay range without any panel offset",
          "Maximum — decays can only be pulled shorter, never pushed longer",
          "Anywhere — the inputs replace the knobs the moment a cable lands",
        ],
        a: 0,
        why: "Voltage-controlled decay is the DFAM's quiet headline: hats that tighten and bloom per step, kicks whose ring rides an LFO. The manual's Quick Hats preset is the two-cable version — PITCH out into VCA DECAY in, so the pitch row you're not using for melody becomes a per-step decay sequencer.",
      },
      {
        id: "d11", kind: "mc", zone: "filter", tags: [],
        q: "RESONANCE past 3 o'clock in low-pass mode turns the filter into…",
        options: [
          "A playable sine oscillator — self-oscillation as a fourth sound source",
          "A band-pass response — the ladder's poles fold into a moving peak",
          "A noise gate — the feedback path clamps anything below the cutoff",
          "A ring modulator — the feedback multiplies against the input signal",
        ],
        a: 0,
        why: "The 4-pole, 24dB/oct ladder switches LP/HP and sweeps 20Hz–20kHz. In HP mode the rules shift: self-oscillation arrives only at maximum resonance near 1kHz cutoff. Related recovery checklist when the DFAM goes silent: cutoff parked at an extreme is suspect number one, right after the patchbay.",
      },
      {
        id: "d12", kind: "mc", zone: "bay", tags: ["idm"],
        q: "TRIGGER in versus TRIGGER out, correctly stated:",
        options: [
          "In fires all three EGs without advancing; out pulses +5V on every note",
          "In advances one step per pulse; out echoes the ADV/CLOCK input signal",
          "In restarts the sequence from step 1; out gates high while notes sound",
          "In mutes the current step while high; out reports the step's velocity",
        ],
        a: 0,
        why: "The input (normalled to the sequencer clock) hits at the current step's velocity — ratchets and rolls without moving the pattern. The ~1ms output pulse is a clock for the rest of the rig, and the two-DFAM recipe uses it directly: TRIGGER out into the second unit's ADV/CLOCK, pressing RUN/STOP on the SECONDARY unit first so it's armed when the clock arrives.",
      },
      {
        id: "d13", kind: "mc", zone: "bay", hard: true, tags: [],
        q: "For the VCO CV inputs to track a sequencer at true 1V/oct, the recipe is…",
        options: [
          "FREQUENCY and EG AMOUNT knobs centered, with SEQ PITCH MOD set to OFF",
          "FREQUENCY at minimum and EG AMOUNT at maximum, HARD SYNC engaged",
          "Both oscillators tuned to unison first, then the pitch row all zeroed",
          "Nothing special — the inputs are calibrated independently of the panel",
        ],
        a: 0,
        why: "The inputs SUM with everything the panel is doing, so accurate tracking needs the panel neutral: detented center on FREQUENCY and EG AMOUNT, and the internal sequencer disconnected from pitch. Do that and the DFAM is a two-voice 1V/oct synth for René or the Matriarch's sequencer.",
      },
      {
        id: "d14", kind: "mc", zone: "transport", tags: ["idm"],
        q: "The TEMPO knob's actual span:",
        options: [
          ".7Hz to 700Hz — roughly 10 BPM to ten thousand, well into audio rate",
          "1Hz to 100Hz — a drum-machine range, deliberately capped for groove",
          "5 to 500 BPM in detented steps — musical values, no continuous sweep",
          "20 to 300 BPM matching the Mother-32 — family alignment by design",
        ],
        a: 0,
        why: "At the top of the range the sequencer itself becomes an audio-rate modulation source — the Sequencer As An Oscillator trick. The TEMPO CV input sums ±5V with the knob, and the Swing Time preset patches PITCH or VELOCITY out into TEMPO in so each step sets its own length. RUN/STOP's jack is a plain gate: +5V runs, 0V halts.",
      },
      {
        id: "d15", kind: "mc", zone: "vca", tags: [],
        q: "Connecting the DFAM's 1/4\" output to a mixer: which cable?",
        options: [
          "TS — a TRS cable into a line input phase-cancels to a weak whisper",
          "TRS — the output is balanced and TS throws away half the signal",
          "Either — the output stage senses the load and rewires to match it",
          "TRS with the ring grounded — the spec splits the difference safely",
        ],
        a: 0,
        why: "The jack is TRS for headphones only; line applications want a TS instrument cable, per the manual's printed warning. Same family fine print as its siblings: no power switch — plugged in means on — and the analog engine deserves warm-up minutes before you trust its tuning.",
      },
      {
        id: "d16", kind: "mc", zone: "oscs", tags: [],
        q: "The 1→2 FM knob is easy to underrate because…",
        options: [
          "Hard sync masks it — the FM speaks far more clearly with sync OFF",
          "It only works above C4 — low carriers reject the linear modulation",
          "It needs a patch cable — the knob is inert until the input is fed",
          "It is post-filter — the cutoff must open before FM becomes audible",
        ],
        a: 0,
        why: "VCO 1 linearly modulates VCO 2, with results — springy, clangorous, bell-like — depending on both pitches. Engage HARD SYNC and the sync keeps snapping VCO 2 back into alignment, eating the sidebands. The 1→2 FM AMT CV input (0–8V) sums with the knob for envelope-swelled FM hits.",
      },
      {
        id: "d17", kind: "mc", zone: "oscs", tags: [],
        q: "Triangle versus square on the VCO WAVE switches, as drum-design vocabulary:",
        options: [
          "Triangle is warm and odd-harmonic for toms; square is hollow for kicks",
          "Triangle is bright and buzzy for hats; square is smooth for deep subs",
          "Triangle carries even harmonics for bells; square is pure fundamental",
          "Triangle is louder and rounder; square is quieter with sharper attack",
        ],
        a: 0,
        why: "Triangle's weak odd overtones read organic — toms, marimbas, 80s electronic drums. Square, with no even harmonics, is hollow and aggressive — deep kicks and metallic FM food. The square genuinely sounds louder at the same level; that's the harmonic content, not a fault.",
      },
      {
        id: "d18", kind: "mc", zone: "bay", tags: [],
        q: "The VCA EG, VCF EG, and VCO EG output jacks carry…",
        options: [
          "Copies of the three internal envelopes — decay- and velocity-shaped CV",
          "Fixed-length trigger pulses timed to each envelope's completion point",
          "The envelopes' inverses — ducking signals for sidechain-style patches",
          "Raw gate signals — high for each envelope's duration, 0 to 5 volts",
        ],
        a: 0,
        why: "Three free decay envelopes for the rest of the rack, already shaped by the velocity row and the decay knobs — the DFAM as modulation source even when its voice is silent. The VCO 1 and VCO 2 direct outs (±5V) extend the same idea: drum oscillators moonlighting as LFOs or FM sources.",
      },
      {
        id: "d19", kind: "mc", zone: "mixer", tags: [],
        q: "The mixer's two personalities, chosen by level:",
        options: [
          "Low settings keep headroom and dynamics; high settings clip aggressively",
          "Low settings gate the quiet steps away; high settings compress down the peaks",
          "Low settings favor VCO 1's channel; high settings rebalance toward 2",
          "Low settings run clean mono; high settings widen into pseudo-stereo",
        ],
        a: 0,
        why: "Gain staging IS the drum tone: velocity dynamics survive at moderate levels and flatten into clipped aggression at the top. EXT AUDIO fine print matches the Mother-32's — unity gain, expecting ~10Vpp Eurorack level, so line sources arrive weak — and the NOISE LEVEL CV input can deliberately clip the noise VCA.",
      },
      {
        id: "d20", kind: "mc", zone: "velrow", tags: [],
        q: "The VELOCITY input jack, when patched, does what to the knob row?",
        options: [
          "Overrides it — the external 0–5V now sets all three EGs' amplitudes",
          "Sums with it — external voltage rides on top of each step's setting",
          "Scales it — the CV multiplies the row, preserving relative accents",
          "Gates it — steps only sound while the external voltage stays high",
        ],
        a: 0,
        why: "The row is a normalled default; a cable replaces it, letting Maths or Marbles write the dynamics while the DFAM keeps the pitches. Its neighbor VCA CV (0–8V) is additive with the VCA EG and will clip on purpose — a drive input wearing a level-control disguise.",
      },
      {
        id: "d21", kind: "mc", zone: "bay", tags: [],
        q: "Moving the DFAM into a Eurorack case: the transplant facts are…",
        options: [
          "60HP at 230mA from +12V only — the negative rail stays untouched",
          "84HP at 300mA split across both rails — nearly a full row consumed",
          "60HP at 500mA from ±12V — a heavy neighbor for a small supply",
          "48HP at 230mA from +5V — the case needs its third rail populated",
        ],
        a: 0,
        why: "Same story as the Mother-32 and Subharmonicon: unscrew the panel, 10-pin ribbon, done — a politely powered 60HP module. With all three semis in cases, the whole Moog wing draws only from +12V, which is worth knowing when budgeting the three cases' supplies.",
      },
      {
        id: "d22", kind: "mc", zone: "filter", hard: true, tags: ["idm"],
        q: "The Filter As An Oscillator preset makes the pitch row play the FILTER by…",
        options: [
          "Self-oscillating the ladder and patching PITCH out into VCF MOD in",
          "Sweeping cutoff from the VCO EG with resonance riding the velocity",
          "Hard-syncing the filter's feedback loop to VCO 1's square output",
          "Running the noise source through maximum resonance as an exciter",
        ],
        a: 0,
        why: "Resonance past self-oscillation gives a sine; VCF MOD (knob at maximum) is its only CV door; the pitch row supplies the melody — the drum machine grows a whistling third voice. Its sibling preset pushes TEMPO into audio rates so the sequencer itself becomes a waveshaping oscillator.",
      },
    ],
  },
  {
    id: "subh",
    name: "Moog Subharmonicon",
    maker: "Moog",
    kind: "Semi-modular",
    items: [
      {
        id: "loc-sh-rhythm", kind: "locate", zone: "rhythm", tags: ["ambient"],
        q: "Tap where the polyrhythms are born.",
        why: "The POLYRHYTHM section: four rhythm generators, each dividing the master clock by 1–16, each assignable to Sequencer 1, Sequencer 2, or both via the buttons beneath. This little block is the Rhythmicon's ghost.",
      },
      {
        id: "loc-sh-quant", kind: "locate", zone: "oscs", tags: [],
        q: "Tap the section holding the button that can retune the whole instrument into just intonation.",
        why: "QUANTIZE sits mid-panel among the oscillators: 12-ET · 8-ET · 12-JI · 8-JI. The JI modes tune scale steps to pure integer ratios — the same math the subharmonics already speak.",
      },
      {
        id: "lf-sh-clk", kind: "locate", fine: true, zone: "sseq1clk", tags: ["idm"],
        q: "Precision: tap SEQ 1 CLK — the pulse that fires whenever sequencer 1 advances.",
        why: "Patchbay row seven. Because a sequencer here can be advanced by multiple rhythm generators at once, this jack emits the polyrhythm itself — a clock no ordinary divider could produce. Send it to the DFAM or Maths.",
      },
      {
        id: "sh1", kind: "mc", zone: "oscs", tags: [],
        q: "Each SUB FREQ knob tunes its subharmonic oscillator by…",
        options: [
          "Dividing the parent VCO's frequency by an integer, 1 to 16",
          "Multiplying the parent VCO's frequency by an integer harmonic",
          "Detuning in equal-tempered semitones below the parent",
          "Selecting fixed chord tones from the quantizer's scale",
        ],
        a: 0,
        why: "Subharmonics are the undertone series: VCO÷2 is an octave down, ÷3 a twelfth below, ÷4 two octaves. Because the subs are locked integer divisions of their parent, chords built from them are automatically, physically in tune with it.",
      },
      {
        id: "sh2", kind: "mc", zone: "oscs", tags: ["ambient"],
        q: "Why do the JI (just intonation) quantize modes suit this instrument so unusually well?",
        options: [
          "JI uses the same integer ratios the subharmonic dividers already do",
          "JI runs the rhythm generators at mathematically exact divisions",
          "JI widens the SEQ OCT range for bigger melodic leaps",
          "It doesn't — ET keeps the subs from drifting over time",
        ],
        a: 0,
        why: "The subs are ratios by construction; 12-ET's tempered intervals beat gently against them. Flip to 12-JI or 8-JI and the sequenced pitches land on the same pure ratios — chords fuse into single, organ-like tones. It's the instrument agreeing with itself.",
      },
      {
        id: "sh3", kind: "mc", zone: "rhythm", tags: ["idm"],
        q: "Assign RHYTHM 1 (÷2) and RHYTHM 2 (÷3) both to Sequencer 1. The sequencer now advances…",
        options: [
          "On the union of both pulse streams — a 2-against-3 pattern",
          "Only on pulses where both rhythms coincide exactly",
          "At the average of the two division rates, smoothed",
          "On rhythm 1 only — the lower-numbered generator wins",
        ],
        a: 0,
        why: "Every assigned rhythm generator's pulse advances the sequencer, so overlapping divisions interleave into patterns with a long repeat cycle. Four steps of pitch, stepped by compound time — melody and rhythm stop being separate decisions.",
      },
      {
        id: "sh4", kind: "mc", zone: "oscs", tags: [],
        q: "The SEQ ASSIGN buttons under each sequencer decide…",
        options: [
          "Which oscillators that sequencer's pitch drives — VCO, SUB 1, SUB 2",
          "Which rhythm generators are allowed to advance that sequencer",
          "Whether the sequencer runs forward, backward, or pendulum",
          "Which envelope each sequencer step re-triggers on advance",
        ],
        a: 0,
        why: "Sequence just the subs and the fundamental drones while undertones dance beneath it. Sequence only the VCO and the subs ride along as moving ratios. SEQ OCT (±1/±2/±5) sets how far each step knob can reach.",
      },
      {
        id: "sh5", kind: "mc", zone: "envs", tags: [],
        q: "The Subharmonicon's envelope section is…",
        options: [
          "Two Attack/Decay pairs — one for the VCF, one for the VCA",
          "One shared ADSR routed to filter and amp together",
          "Three decay-only envelopes, like its sibling the DFAM",
          "Two ADSRs with a shared attack and independent decays",
        ],
        a: 0,
        why: "Twin AD envelopes fire on every sequencer trigger. VCF EG AMT is bipolar — negative values duck the filter per note, the same reverse-bite trick as the DFAM. Long attacks at slow tempos turn the whole machine into swelling chords.",
      },
      {
        id: "shh1", kind: "mc", hard: true, zone: "oscs", tags: [],
        q: "The VCO WAVE switch's MIDDLE position is a documented special case. What happens there?",
        options: [
          "SUB 1 and SUB 2 both switch to sawtooth output",
          "The VCO mutes, leaving only the two subs sounding",
          "Both subs double to the parent oscillator's octave",
          "The subs swap waveforms with the parent oscillator",
        ],
        a: 0,
        why: "The outer positions set the family's waves conventionally; the middle sneaks both subs into sawtooth — brighter, buzzier undertones under the fundamental. A three-position switch hiding a third timbre most owners never find.",
      },
      {
        id: "sh6", kind: "mc", zone: "bay", tags: ["ambient"],
        q: "SEQ 1/2 CV and CLK outputs on the patchbay mean the Subharmonicon can…",
        options: [
          "Export its polyrhythmic clock and quantized pitch to other gear",
          "Receive external sequences that override its own internal step values entirely",
          "Sync its rhythm generators to incoming MIDI only",
          "Mirror the VCO outputs for external filtering chains",
        ],
        a: 0,
        why: "The rarest thing this box makes isn't a sound — it's TIME. SEQ CLK pulses carry the union-of-divisions rhythm; SEQ CV carries quantized pitch. Aim them at Rings or the DFAM and the whole rack starts thinking in ratios.",
      },
      {
        id: "shr1", kind: "recall", zone: "rhythm", tags: ["ambient", "idm"],
        q: "Free recall: the polyrhythm recipe, start to finish.",
        ans: "Set two (or more) RHYTHM generators to different divisions of the clock (÷1–÷16). Assign them to the same sequencer — it advances on the union of their pulses. Set QUANTIZE to a JI mode so the stepped pitches lock with the subharmonic ratios. Then perform: re-assign rhythms live, RESET on the downbeat, ride the sub levels.",
        why: "The manual itself frames this as a performance instrument: changing rhythm assignments and mix levels in real time IS the piece. The architecture generates the complexity; you steer it.",
      },
      {
        id: "sh7", kind: "mc", zone: "envs", tags: ["idm"],
        q: "Turn VCF EG AMT counterclockwise from center. Each note now…",
        options: [
          "DUCKS the filter — a negative envelope closes it per hit for a reverse-bite attack, the DFAM's same trick",
          "Opens the filter twice as far on every note — the boosted range the manual refers to as its 'overdrive bias' mode",
          "Bypasses the envelope entirely so the cutoff knob alone shapes every note statically",
          "Triggers both sequencers at once from the filter's zero-crossings, a documented easter egg",
        ],
        a: 0,
        why: "Negative envelope amount inverts the articulation: instead of a bright attack that darkens, you get a swallowed attack that blooms. On subharmonic drones it reads as the chord chewing its own downbeats — free rhythm from the filter section.",
      },
      {
        id: "sh8", kind: "mc", zone: "oscs", tags: ["ambient"],
        q: "SEQ OCT switches the sequencers' step reach between…",
        options: [
          "±1, ±2, or ±5 octaves — from tight melodic motion to register-leaping sequences",
          "Major, minor, or chromatic scale masks applied ahead of the quantizer's JI tables",
          "2, 3, or 4 steps per sequence, trading length for the polyrhythm generators' resolution",
          "Forward, reverse, or pendulum playback order for both sequencers simultaneously",
        ],
        a: 0,
        why: "The same four knobs write a gentle two-octave line or a five-octave gesture depending on this switch — and since each sequencer can drive any combination of the VCO and subs via SEQ ASSIGN, wide reach on one sequencer against narrow reach on the other is instant counterpoint.",
      },
      {
        id: "lf-sh-rhycv", kind: "locate", fine: true, zone: "srh1", tags: ["idm"],
        q: "Precision: tap the jack that puts the polyrhythm engine under external control.",
        why: "RHYTHM 1 input, patchbay row six. A ±5V control signal here drives the RHYTHM 1 knob's value — the integer 1–16 dividing the tempo — with the knob centered for best range. All four generators have one, so an LFO or sequencer can rewrite the polyrhythm itself while it plays.",
      },
      {
        id: "lf-sh-vco1", kind: "locate", fine: true, zone: "svco1", tags: [],
        q: "Precision: tap the pitch input that secretly feeds two oscillators.",
        why: "VCO 1's 1V/oct input — normalled onward to VCO 2 until a cable enters the VCO 2 jack, so one melody line transposes the whole voice by default. The CV sums with the FREQ knob and the sequencer steps, and each SUB has its own CV input too, shifting the divisor with its knob centered.",
      },
      {
        id: "sh9", kind: "mc", zone: "bay", tags: ["idm"],
        q: "The clock hierarchy, highest authority first:",
        options: [
          "MIDI clock, then the analog CLOCK input, then the internal TEMPO knob",
          "The analog CLOCK input, then MIDI clock, then the internal TEMPO knob",
          "The internal TEMPO knob, then MIDI, then analog — the knob always wins",
          "Whichever arrived most recently — the three sources trade seniority",
        ],
        a: 0,
        why: "The internal clock spans a huge 20–3,000 BPM and runs at 1 PPQ — until MIDI clock appears, when the box switches to 4 PPQ and reads sixteenths. One trap for rig sync: the CLOCK output only runs while PLAY is lit, so a stopped Subharmonicon conducts nothing.",
      },
      {
        id: "sh10", kind: "mc", zone: "seqs", hard: true, tags: [],
        q: "You want raw, UNQUANTIZED CV at the SEQ jacks while the oscillators stay in scale. The move:",
        options: [
          "Hold QUANTIZE until its LED flashes — the jacks decouple, the panel doesn't",
          "Set QUANTIZE to its all-LEDs-off state — the jacks free up while the voice holds",
          "Patch through the VCA jack — that path taps the sequence pre-quantizer",
          "Impossible — the quantizer sits ahead of both the jacks and the voice",
        ],
        a: 0,
        why: "A hidden but documented mode, with a twin: hold SEQ OCT until ITS LED flashes and the jacks output a full ±5V regardless of the panel's octave-range setting. Both holds decouple what the rack receives from what the internal voice obeys — the difference between exporting the melody and exporting the gesture.",
      },
      {
        id: "sh11", kind: "mc", zone: "bay", tags: [],
        q: "How much of the voice can leave the patchbay as individual signals?",
        options: [
          "All six sources — VCO 1, VCO 2, and every sub has its own audio output",
          "Two mixes — one output per VCO with its subs pre-summed underneath it",
          "One mix — only the post-filter voice output leaves; the rest is internal",
          "Four subs only — the VCOs stay internal to protect the filter feed",
        ],
        a: 0,
        why: "Six 10Vpp outs mean any undertone can leave home — filter one sub through the QPAS while the rest stay in the ladder. The modulation exports match: VCF EG and VCA EG outs (0–8V), CLOCK out mirroring the active source, and a 1ms TRIGGER pulse on every envelope hit.",
      },
      {
        id: "sh12", kind: "mc", zone: "envs", tags: [],
        q: "An EG is mid-Attack when a new trigger lands. It…",
        options: [
          "Ignores it — neither envelope retriggers during its own Attack stage",
          "Restarts from zero — every trigger always wins over a running stage",
          "Queues it — the retrigger fires the moment the Attack completes",
          "Skips to Decay — the interrupted Attack collapses into the fall",
        ],
        a: 0,
        why: "Documented behavior, and audible at speed: fast polyrhythms with slow attacks drop hits, which is either a bug or a humanizer depending on your intent. Ranges: attack 1ms–10s, decay 5ms–10s; a trigger completes Attack then Decays, while a gate holds at maximum until it ends.",
      },
      {
        id: "sh13", kind: "mc", zone: "oscs", hard: true, tags: ["ambient"],
        q: "The WAVE switch's MIDDLE position is the odd one. What is it?",
        options: [
          "Square VCO with SUB 1's sawtooth normalled in as the PWM source",
          "A saw-square blend at fixed 50% — the compromise voicing setting",
          "Triangle output — the hidden third waveform between the two poles",
          "Square VCO with the LFO normalled in as a slow, fixed PWM source",
        ],
        a: 0,
        why: "One oscillator animating its own square's width with its own undertone's saw — the manual's route to string timbres, with the movement speed set by how deep the sub divides. The VCO PWM patchbay input overrides that normal, and PWM is only audible on square: UP is all square, DOWN all saw.",
      },
      {
        id: "sh14", kind: "mc", zone: "transport", tags: [],
        q: "The EG button has three states. The third — held until blinking — exists for…",
        options: [
          "Tuning — gates hold open so every oscillator and step can be tuned",
          "Latching — the envelopes cycle freely as LFOs until pressed again",
          "Muting — both envelopes bypass so the raw drone reaches the VCA",
          "Recording — subsequent NEXT presses write gate lengths per step",
        ],
        a: 0,
        why: "In the Held state the EGs complete their attacks and stay open, and NEXT steps the sequence manually — the precision-tuning workflow, one sustained step at a time (NEXT never retriggers the EGs). Related grammar: TRIGGER restarts the EGs when they're on but acts as a gate-hold when off, and holding RESET freezes step 1 while the rhythm generators keep firing.",
      },
      {
        id: "sh15", kind: "mc", zone: "vcf", tags: [],
        q: "The CUTOFF CV input's reach, with the knob centered:",
        options: [
          "About ±5 octaves of sweep across the filter's 20Hz–20kHz span",
          "About ±1 octave of trim — fine motion around the panel setting",
          "The full span but stepped — the CV quantizes to octave jumps",
          "Downward only — CV closes the ladder but cannot open it further",
        ],
        a: 0,
        why: "It's the classic 4-pole, −24dB/oct Moog ladder underneath: resonance feeds output back to input and self-oscillates at maximum with low cutoff — the whistle that turns the box into a third oscillator. Center the knob and the CV input owns nearly the whole range.",
      },
      {
        id: "sh16", kind: "mc", zone: "rhythm", hard: true, tags: ["idm"],
        q: "MIDI CC 113 quietly reshapes every polyrhythm by switching…",
        options: [
          "The advance logic — OR (any pulse steps) versus XOR (coincidences cancel)",
          "The division base — integer dividers versus dotted musical note values",
          "The generator count — four independents versus two synchronized pairs",
          "The reset rule — cycle-complete resync versus free-running divisions",
        ],
        a: 0,
        why: "Values 0–63 select OR — the union advance the panel teaches — and 64–127 select XOR, where two generators landing on the same pulse cancel it into silence. Same four dividers, a different rhythm: holes appear exactly where the polyrhythm is most agreed. A one-CC trick from the M8.",
      },
      {
        id: "sh17", kind: "mc", zone: "bay", tags: ["idm"],
        q: "The manual's own Moog-family sync patch for the DFAM:",
        options: [
          "Subharmonicon CLOCK out into the DFAM's ADV/CLOCK input",
          "Subharmonicon VCA out into the DFAM's TRIGGER input directly",
          "DFAM VELOCITY out into the Subharmonicon's CLOCK input jack",
          "MIDI from the Subharmonicon's THRU port into the DFAM's input",
        ],
        a: 0,
        why: "And the deeper versions: clock the DFAM from a SEQ CLK or the TRIGGER out instead, and the drum machine inherits the polyrhythm rather than the pulse. The Mother-32's ASSIGN out into CLOCK in runs the family the other direction. In the rack it's a 60HP module drawing 360mA, all from +12V.",
      },
      {
        id: "sh18", kind: "mc", zone: "levels", tags: [],
        q: "Pushing the six LEVEL knobs toward maximum does what to the mixer?",
        options: [
          "Drives it into warm distortion — moderate settings keep the sum clean",
          "Triggers a limiter — the sum stays polite no matter how hot it runs",
          "Collapses the stereo image — extreme levels sum the subs to center",
          "Nothing tonal — levels only balance; the drive lives in the filter",
        ],
        a: 0,
        why: "Six sources into one bus is a gain-staging instrument: the mixer is the Subharmonicon's drive pedal, and how hard the undertones lean on it is a timbre decision. Clean stacked-organ chords at moderate levels, growling fused mass at the top.",
      },
      {
        id: "sh19", kind: "mc", zone: "oscs", hard: true, tags: [],
        q: "Hold the OSC 1 and OSC 2 buttons until the QUANTIZE LEDs flash. TEMPO now adjusts…",
        options: [
          "Global fine tune, ±50 cents — stored and restored across power cycles",
          "Master clock trim, ±5 BPM — a vernier under the coarse tempo knob",
          "Quantizer root, ±6 semitones — re-rooting both scales at once",
          "PWM depth for both VCOs — the hidden third axis of the WAVE switch",
        ],
        a: 0,
        why: "Fine Tune mode: center is no change, clockwise sharpens up to 50 cents, counter-clockwise flattens. Press QUANTIZE to exit. Because it persists through power-off, a forgotten offset is also the classic 'why is this thing always slightly sharp' mystery — worth checking before recalibrating anything.",
      },
    ],
  },
  {
    id: "labyrinth",
    name: "Moog Labyrinth",
    maker: "Moog",
    kind: "Semi-modular",
    items: [
      {
        id: "loc-l-seq", kind: "locate", zone: "seq", tags: ["ambient"],
        q: "Tap where patterns live, mutate, and get rescued.",
        why: "The bottom strip: two 8-bit sequencers with BIT FLIP and BIT SHIFT, the CORRUPT knobs that mutate them, CHAIN SEQ for 16 steps, and BUFFER — the save/recall lifeline.",
      },
      {
        id: "loc-l-folder", kind: "locate", zone: "folder", tags: [],
        q: "Tap the West-Coast stage — where a pure sine grows teeth.",
        why: "The wavefolder: VCW FOLD creases the wave into new harmonics, VCW BIAS skews the folds asymmetric, and the ORDER switch decides whether folding happens before, after, or beside the filter.",
      },
      {
        id: "lf-l-order", kind: "locate", fine: true, zone: "order", tags: [],
        q: "Precision: tap ORDER — the three-position architecture switch.",
        why: "Between folder and filter: VCW→VCF (fold then smooth), VCF→VCW (filter then crease — the filter's output gets folded), or PARALLEL (both paths side by side, resolved by BLEND). One switch, three different instruments.",
      },
      {
        id: "l1", kind: "mc", zone: "oscs", tags: [],
        q: "Labyrinth's two oscillators are…",
        options: [
          "A sine VCO (20 Hz–5 kHz) and a triangle Mod VCO (LO–1.3 kHz)",
          "Two matched sawtooth VCOs a fixed fifth apart",
          "A square VCO with a dedicated sub-octave divider",
          "A triangle VCO paired with a digital wavetable modulation oscillator",
        ],
        a: 0,
        why: "A deliberately pure pair: the sine has nothing to hide until the folder gives it harmonics; the triangle Mod VCO reaches from LFO territory into audio-rate FM (MOD→VCO FM AMT). Turn a SEQ AMT fully up to QTZ and that oscillator's sequence snaps to the quantizer's scale.",
      },
      {
        id: "l2", kind: "mc", zone: "folder", tags: [],
        q: "Why does a wavefolder pair so well with a sine oscillator specifically?",
        options: [
          "A sine has no harmonics — folding creates them from nothing",
          "Sines carry more energy, so folds stay louder and cleaner",
          "The folder's diodes conduct only on smooth waveforms",
          "It doesn't — saws fold into richer spectra than sines",
        ],
        a: 0,
        why: "Folding creases the waveform back on itself, minting new harmonics as it goes — the West Coast answer to filtering's East Coast subtraction. VCW BIAS offsets the fold asymmetrically for even harmonics; EG1/CV AMT is bipolar, so envelopes can fold OR un-fold per note.",
      },
      {
        id: "l3", kind: "mc", zone: "filter", tags: [],
        q: "The FILTER MODE knob does what — and what's unusual about it?",
        options: [
          "It morphs continuously between low-pass and band-pass — a state-variable",
          "It switches LP/HP in two hard steps — the same topology as the Mother-32's ladder",
          "It selects among four ladder slopes, 6 to 24 dB per octave",
          "It cross-fades the filter against the wavefolder's output",
        ],
        a: 0,
        why: "Labyrinth breaks the family tradition: a state-variable filter whose response is a knob position, not a switch — and it's CV-able territory between vowels. Halfway settings are where the interesting animals live.",
      },
      {
        id: "l4", kind: "mc", zone: "blendout", tags: ["ambient"],
        q: "BLEND, with ORDER set to PARALLEL, crossfades between…",
        options: [
          "The wavefolder path against the filter path — two parallel voices",
          "The left output against the right for stereo width",
          "Sequencer 1's voice against sequencer 2's voice",
          "The dry oscillator mix against the fully processed end of the signal chain",
        ],
        a: 0,
        why: "This is the 'parallel generative' in the name: the same material goes down two roads — creased vs. smoothed — and BLEND (a CV input on the bay) decides the mixture moment to moment. Each path has its own VCA; EG-modulated blend is timbre that breathes.",
      },
      {
        id: "l5", kind: "mc", zone: "seq", tags: [],
        q: "Flipping a bit ON (BIT FLIP at the write head) does what?",
        options: [
          "Stores a fresh random −5 to +5 V value in that bit",
          "Writes the current quantizer root note into that bit",
          "Copies the previous bit's voltage forward one slot",
          "Mutes that bit — flipping ON is how rests are made",
        ],
        a: 0,
        why: "Each SEQ is 8 bits; ON bits hold random voltages, OFF bits are rests. A red LED write head chases the play head — BIT FLIP edits wherever it currently sits, and BIT SHIFT rotates the whole pattern. You don't write notes; you cultivate them.",
      },
      {
        id: "l6", kind: "mc", zone: "seq", tags: ["ambient"],
        q: "The CORRUPT knob's noon position is a documented boundary. Below vs above:",
        options: [
          "Below noon only voltages mutate; above noon bits also flip",
          "Below noon SEQ 1 mutates; above noon SEQ 2 joins in",
          "Below noon changes are reversible; above noon they commit",
          "Below noon is off entirely; above noon randomizes everything",
        ],
        a: 0,
        why: "The most elegant probability control in the rig: you can let melodies drift while the groove holds (below noon), or let the pattern's very skeleton dissolve (above). Generative music with a seatbelt — and the seatbelt has two notches.",
      },
      {
        id: "l7", kind: "mc", zone: "seq", tags: ["ambient"],
        q: "You've corrupted your way into a beautiful pattern and fear losing it. The BUFFER button…",
        options: [
          "Hold to save the pattern; short-press to recall it instantly",
          "Short-press to save; hold three seconds to clear memory",
          "Hold to freeze corruption; short-press to re-seed the bits",
          "Hold to copy SEQ 1 into SEQ 2; short-press to swap them",
        ],
        a: 0,
        why: "Save the keeper, then push CORRUPT as far as you dare — one tap teleports back. This save/mutate/recall loop is the intended performance: the manual walks it as the core workflow, not a rescue feature.",
      },
      {
        id: "l8", kind: "mc", zone: "seq", tags: ["idm"],
        q: "CHAIN SEQ plus the BIT SHIFT + ADVANCE combo give you…",
        options: [
          "A 16-step chained sequence, with the write head offset from playback",
          "Two synced 8-step loops automatically trading bars back and forth every cycle",
          "A 16-step sequence that plays forward then backward",
          "An 8-step loop whose write head follows one step behind",
        ],
        a: 0,
        why: "Chaining welds both 8-bit SEQs into 16 steps. Offsetting the write head means your flips land N steps ahead of what's sounding — you compose a bar into the future, live. Time travel, four buttons wide.",
      },
      {
        id: "lh1", kind: "mc", hard: true, zone: "seq", tags: [],
        q: "Why does turning SEQ CV RANGE never push the pattern out of key?",
        options: [
          "Range attenuates BEFORE the quantizer — output stays in scale",
          "The knob steps in octaves, so intervals stay diatonic",
          "It does drift out of key once range passes three o'clock",
          "The quantizer re-tunes the oscillators, not the sequence",
        ],
        a: 0,
        why: "Attenuate-then-quantize is the documented signal order: RANGE sets how far the random voltages reach, the quantizer folds every result into scale. Wide range = dramatic leaps, narrow = close intervals — always in key. Set the quantize scale via the button combos.",
      },
      {
        id: "l9", kind: "mc", zone: "egs", tags: ["idm"],
        q: "EG TRIG MIX, swept between SEQ1 and SEQ2, controls…",
        options: [
          "Which sequencer's triggers fire the envelopes — and the blend between",
          "The balance of EG1's output against EG2's at the VCAs",
          "Attack-versus-decay weighting shared by both envelopes",
          "How strongly incoming MIDI velocity scales both of the envelope amounts at once",
        ],
        a: 0,
        why: "The two SEQs can run different lengths, shifts, and corruption — TRIG MIX decides whose pulse animates the voice. Ride it live and the articulation migrates between two rhythmic worlds without touching either pattern.",
      },
      {
        id: "lr1", kind: "recall", zone: "seq", tags: ["ambient"],
        q: "Free recall: the Labyrinth generative loop, as a repeatable ritual.",
        ans: "Flip a few bits ON in each SEQ (random voltages land in them). Set SEQ CV RANGE and the quantize scale — output stays in key regardless of range. Raise CORRUPT below noon: melodies drift, rhythm holds. Hear a keeper? HOLD BUFFER to save. Push CORRUPT past noon to dissolve the rhythm too — then short-press BUFFER to come home.",
        why: "Cultivate, constrain, corrupt, capture, return. That five-verb loop is the whole instrument — everything else on the panel is timbre for whatever the loop grows.",
      },
      {
        id: "lf-l-bf1", kind: "locate", fine: true, zone: "lbf1", tags: ["idm"],
        q: "Precision: tap the jack that lets the rack rewrite the sequence.",
        why: "BIT FLIP 1, in the patch bay. A high gate here flips the state of whatever bit sits at the write head — so an external rhythm, or Labyrinth's own EG2 self-patched in (the manual's tip), mutates the pattern while it plays. Generative sequencing with the mutation source of your choosing; SEQ2 has its own twin.",
      },
      {
        id: "lf-l-seqcv", kind: "locate", fine: true, zone: "lseq1cv", tags: [],
        q: "Precision: tap where Labyrinth's melody leaves the module.",
        why: "SEQ1 CV out. It carries the voltage at the play head AFTER the CV RANGE scaling and AFTER the internal quantizer — ±5V, already in scale. That makes Labyrinth a quantized random-melody sequencer for anything in the rack; SEQ1 TRIG beside it fires on every ON bit, and SEQ2 has the same pair.",
      },
      {
        id: "lf-l-clk", kind: "locate", fine: true, zone: "lclk1", tags: ["idm"],
        q: "Precision: tap the top of the clock normalling chain.",
        why: "CLOCK 1. The internal clock (or MIDI clock, when present) is normalled here, and CLOCK 1 is in turn normalled into CLOCK 2 — so one patched cable at CLOCK 1 re-clocks both sequencers, while patching each separately makes them polymetric. Patched clocks always override MIDI.",
      },
      {
        id: "lf-l-umix", kind: "locate", fine: true, zone: "lumix1", tags: [],
        q: "Precision: tap the hidden utility mixer's first input.",
        why: "U MIX 1 — normalled to the RING MOD, its level set by the U MIX 1 LVL knob, joined by a unity-gain U MIX 2 and a shared output. It's DC-coupled, so it mixes CV as happily as audio. The manual's ideas: submix something into one signal path, or split the two oscillators into a duophonic instrument.",
      },
      {
        id: "l10", kind: "mc", zone: "bay", tags: [],
        q: "The patch bay's normalling scheme, in one map:",
        options: [
          "EG1 feeds the FOLD and CUTOFF CV inputs; EG2 feeds both VCA CV inputs",
          "EG1 feeds both VCA CV inputs; EG2 feeds the FOLD and CUTOFF CV inputs",
          "Both EGs feed the filter alone; the wavefolder is modulated only by hand",
          "The MOD VCO feeds every CV input until a cable replaces it per jack",
        ],
        a: 0,
        why: "That's why the two attenuators matter: EG1/CV AMT shapes whatever drives fold and cutoff (envelope by default, your cable when patched), while EG2 is the articulation envelope for both paths' VCAs. Every patched cable breaks its normal — the bay is a rewiring of the instrument, not an add-on.",
      },
      {
        id: "l11", kind: "mc", zone: "bay", hard: true, tags: ["idm"],
        q: "Chained mode, but you want SEQ2 marching to a different clock. Possible?",
        options: [
          "Yes — chained SEQs still take independent clocks, ranges, and offsets",
          "No — chaining welds both of the sequencers onto whatever clock CLOCK 1 receives",
          "Only via MIDI — external analog clocks are ignored while chained",
          "Only at even divisions — the chain enforces a shared master grid",
        ],
        a: 0,
        why: "The manual's framing: chained mode gives you 'two 16-step sequencers that share steps,' not one fused machine. Each SEQ keeps its own CLOCK input, CV RANGE, and (via BIT SHIFT 2) play-head offset — so a chained pair can still run polymetric against itself. BIT SHIFT 2 + RESET snaps the offset back.",
      },
      {
        id: "l12", kind: "mc", zone: "bay", tags: [],
        q: "A gate into the TRIGGER input fires…",
        options: [
          "Both envelopes — unless EG2 TRIG is patched, which narrows it to EG1",
          "EG1 only — EG2 answers exclusively to its own dedicated trigger jack",
          "Whichever envelope decayed last — the input alternates for interplay",
          "The sequencers — it advances both SEQs one step per rising edge",
        ],
        a: 0,
        why: "The default mirrors the panel TRIGGER button: both EGs at once. Patch EG2 TRIG and the two envelopes become separately playable — pluck articulation from one rhythm, VCA hits from another. The RESET input, next door, restarts the play heads but preserves any write-head offset you've set up.",
      },
      {
        id: "l13", kind: "mc", zone: "bay", hard: true, tags: [],
        q: "Hold BUFFER + RESET while powering on. You've entered…",
        options: [
          "Global Settings — two options: RESET-also-recalls-buffer, and CV polarity",
          "Factory restore — every sequence and setting returns to its original shipped state",
          "Calibration — the oscillators retune against the internal reference",
          "Demo playback — the factory patterns cycle until any control moves",
        ],
        a: 0,
        why: "Only two globals exist, shown on the BITS LEDs: whether the RESET jack merely resets or also RECALLS the buffer (a gate then reloads your saved sequence — scene recall from the rack), and whether the SEQ CV outs run bipolar ±5V or unipolar 0–5V. Both matter for how the rest of the rig reads Labyrinth.",
      },
      {
        id: "l14", kind: "mc", zone: "blendout", tags: [],
        q: "Running Labyrinth's 1/4\" output to a mixer line input: the cable rule is…",
        options: [
          "TS only — a TRS cable phase-cancels the output into near silence",
          "TRS only — the output is balanced and TS drops one whole leg",
          "Either works — the jack detects the plug and adapts its wiring",
          "TRS with a ground lift — the sleeve carries a control signal",
        ],
        a: 0,
        why: "The jack is wired for headphones (TRS) or an instrument cable (TS) — feed a balanced line input through TRS and the two legs cancel. A documented warning, not folklore. Also from setup: there's no power switch, and the analog voice deserves a few minutes of warm-up before you trust its tuning.",
      },
      {
        id: "l15", kind: "mc", zone: "seq", tags: [],
        q: "The quantizer bank holds how much, and how do you browse it?",
        options: [
          "16 modes on the bit LEDs — BIT SHIFT + BIT FLIP steps up, + LENGTH down",
          "8 modes on the bit LEDs — RESET + BIT FLIP cycles through them in order",
          "4 modes on dedicated LEDs — CHAIN SEQ held down exposes the selector",
          "12 modes in a hidden menu — CORRUPT past noon while stopped unlocks it",
        ],
        a: 0,
        why: "Unquantized plus 15 scales, from Chromatic, Major (the factory default), and the minors through Whole Tone, Hirajoshi, chord scales like Maj7 and Min11, a Hang Drum tuning, and Quads — the red LED shows the current mode on the 16 bit LEDs. The scale choice is arguably the biggest single knob on how the generative output feels.",
      },
      {
        id: "l16", kind: "mc", zone: "seq", tags: [],
        q: "Send Labyrinth a MIDI Note On. What happens depends on transport:",
        options: [
          "Running: the quantizer root transposes. Stopped: it also fires a note",
          "Running: the note is ignored. Stopped: the sequence steps once forward",
          "Running: the tempo nudges toward the note. Stopped: nothing happens",
          "Running: a bit flips at the write head. Stopped: the buffer reloads",
        ],
        a: 0,
        why: "With any scale active, Note On re-roots both SEQs' quantized CVs — chord changes over a generative pattern, from the M8 or a keyboard. Stopped, notes also trigger, so Labyrinth becomes keyboard-playable. MIDI clock takes over automatically and hands back to the internal clock after five silent seconds; patched CLOCK 1/2 outranks it.",
      },
      {
        id: "l17", kind: "mc", zone: "oscs", tags: [],
        q: "Push a mixer channel past 12 o'clock and it saturates — with one exception:",
        options: [
          "RING MOD — every other channel overdrives, that one stays clean",
          "NOISE — its level is capped ahead of the bus to protect the mix",
          "MOD VCO — it enters the mixer after the saturation stage entirely",
          "VCO — the primary voice is padded so melody survives the drive",
        ],
        a: 0,
        why: "The mixer is a drive stage in disguise: every channel past noon adds grit except the ring mod's sum-and-difference clang. NOISE has its own character knob — NOISE TONE tilts the spectrum from low-heavy counter-clockwise to bright clockwise, a variable-color noise source for the rack via the bay.",
      },
      {
        id: "l18", kind: "mc", zone: "egs", tags: [],
        q: "Labyrinth's two envelopes are, by design…",
        options: [
          "Decay-only percussive shapes — no attack stage, ~10ms to over 5 seconds",
          "Full ADSRs — the panel exposes only the decay while the bay adds the rest of it",
          "Looping AD ramps — envelope or LFO depending on the decay setting",
          "One ADSR and one AR — articulation and amplitude split the formats",
        ],
        a: 0,
        why: "Instant attack, variable release — drum-machine genes. EG2 is the amplitude envelope for BOTH signal paths' VCAs; EG1 handles fold and cutoff. And TRIG MIX has fine print: between its extremes, one sequencer's triggers arrive at lower velocity — the two are only equal at noon.",
      },
      {
        id: "l19", kind: "mc", zone: "seq", hard: true, tags: ["idm"],
        q: "Four transport combos worth drilling — which list is real?",
        options: [
          "LENGTH wraps 8→1→8; LENGTH+RESET restores 8; BIT SHIFT+RESET un-rotates; holding BIT FLIP inverts every bit",
          "LENGTH counts 1→16 and stops; LENGTH+RESET zeroes it; BIT SHIFT+RESET saves; holding BIT FLIP clears every bit",
          "LENGTH doubles per press to 64; LENGTH+RESET halves; BIT SHIFT+RESET reverses playback; holding BIT FLIP resamples",
          "LENGTH follows the clock div; LENGTH+RESET detaches it; BIT SHIFT+RESET swaps SEQs; holding BIT FLIP mutes them",
        ],
        a: 0,
        why: "Also: ADVANCE is disabled while the transport runs (step through patterns stopped, not live), RUN/STOP does not reset the play head, and BIT SHIFT only rotates bits within the current LENGTH — a shortened sequence rotates as its short self. Hold-BIT-FLIP's full inversion is the one-gesture 'photo negative' of a pattern.",
      },
      {
        id: "l20", kind: "mc", zone: "oscs", tags: ["ambient"],
        q: "Cranking MOD→VCO FM AMT never pulls the patch out of tune because…",
        options: [
          "The FM is thru-zero — the tonal center is preserved at any depth",
          "The quantizer sits after the FM — every deviation snaps to scale",
          "The FM is exponential and symmetric — sharp and flat average out",
          "The MOD VCO hard-syncs to the VCO before it is allowed to modulate",
        ],
        a: 0,
        why: "Thru-zero FM keeps the carrier's center honest, so FM AMT is a fearless timbre control. The related tuning ritual: pull a SEQ's CV RANGE fully counter-clockwise, tune VCO FREQUENCY to your root, then open RANGE — the bipolar sequence spreads around that root, still in the quantizer's scale.",
      },
      {
        id: "l21", kind: "mc", zone: "seq", hard: true, tags: [],
        q: "BUFFER saves more than the notes. The full inventory:",
        options: [
          "Bit states, quantize mode, write-head offsets, lengths, and chain status",
          "Bit states and lengths only — settings always reload to their defaults",
          "Everything including knob positions — a full scene snapshot per slot",
          "Two slots' worth of bit states — one per sequencer, saved separately",
        ],
        a: 0,
        why: "One slot, but a deep one — recall restores the whole sequencing setup, not just pitches. Hold BUFFER+RESET for a second (while running) to clear all sequence data and start clean. Pair with the Global Setting that lets the RESET jack recall the buffer, and saved scenes become gate-recallable from the rack.",
      },
      {
        id: "l22", kind: "mc", zone: "filter", tags: [],
        q: "Cranking this filter's RESONANCE differs from the Mother-32's ladder how?",
        options: [
          "The lows survive — the state-variable design doesn't thin the bass out",
          "The lows vanish faster — steeper slope trades body for a sharper peak",
          "It can't self-oscillate — the resonance path is clamped below unity",
          "It tracks pitch automatically — resonance rides the sequencer's CV",
        ],
        a: 0,
        why: "A documented design note: no low-end penalty for high resonance, unlike the ladder lineage. The filter runs ~20Hz–20kHz, and the per-step modulation wiring is tidy: SEQ2 AMT sends its sequence to VCF CUTOFF while SEQ1 AMT feeds VCW FOLD — one sequencer animating each half of the parallel voice.",
      },
    ],
  },
  {
    id: "marbles",
    name: "MI Marbles",
    maker: "Mutable Instruments",
    kind: "Random sampler",
    items: [
      {
        id: "loc-mb-outs", kind: "locate", zone: "outs", tags: ["ambient"],
        q: "Tap the row where all seven of the module's decisions leave for the rack.",
        why: "The bottom strip: t1–t3 (random gates), Y (a free slow random voltage), and X1–X3 (random CVs). Everything above this row exists to shape what these seven jacks say.",
      },
      {
        id: "loc-mb-dv", kind: "locate", zone: "dejavuK", tags: ["ambient"],
        q: "Tap the knob that turns raw randomness into a loop — and a loop back into randomness.",
        why: "DEJA VU, top center. It's the module's soul: the probability of recycling past decisions instead of rolling new ones. Marbles is a Turing Machine that learned manners.",
      },
      {
        id: "mb1", kind: "mc", zone: "rate", tags: ["idm", "jazz"],
        q: "The t section generates random rhythms. What do t BIAS and JITTER control there?",
        options: [
          "BIAS sets the odds between t1 and t3; JITTER runs timing from robotic to random",
          "BIAS sets gate length 1–99%; JITTER spreads the gates unevenly across the outputs",
          "BIAS sets the clock division; JITTER detunes the master rate against the clock",
          "BIAS mutes t1 or t3 outright; JITTER doubles up pulses at random moments",
        ],
        a: 0,
        why: "BIAS's exact meaning follows the t mode: fairness of the coin toss, extremity of the random ratios, or the kick/snare balance. JITTER runs the timing from metronome to a drummer losing an argument. Gate length IS on these knobs — but only while HOLDING the mode button: BIAS then sets 1–99%, JITTER randomizes it, and t2 keeps its fixed 50% duty cycle.",
      },
      {
        id: "mb2", kind: "mc", hard: true, zone: "dejavuK", tags: ["ambient"],
        q: "DEJA VU at exactly 12 o'clock does what — and how do you know?",
        options: [
          "Locks the loop completely — no fresh randomness — and the t/X buttons blink",
          "Splits behavior — t locked, X still random — shown by one lit button",
          "Sets a 50% chance of recycling any value, LEDs steady",
          "Resets the loop to step one and holds, LEDs dark"
        ],
        a: 0,
        why: "The knob is two instruments: 7-to-12 o'clock raises recycle probability from 0 to 1 (noon = a sealed loop, buttons blinking to tell you). Past noon, a second probability grows: random JUMPS within the locked loop, until 5 o'clock plays pure permutations of your material. Order, then order shuffled.",
      },
      {
        id: "mb3", kind: "mc", zone: "length", tags: [],
        q: "The LENGTH knob's printed loop sizes — and the trick between them:",
        options: [
          "1 to 16 steps, with 5, 7, 10 and 14 hiding between the graduations",
          "2 to 32 steps in powers of two only",
          "1 to 8 steps, doubled up to 16 by holding the DEJA VU button while turning",
          "4 to 64 steps, halved when externally clocked"
        ],
        a: 0,
        why: "The odd lengths are the point: a 7-step loop of locked randomness against 4/4 material phases like a Reich piece. Set LENGTH between the printed numbers deliberately — the manual documents exactly which in-between values exist.",
      },
      {
        id: "mb4", kind: "mc", zone: "spread", tags: [],
        q: "SPREAD fully clockwise turns X1–X3 into…",
        options: [
          "Random GATES — only the minimum and maximum voltages remain possible",
          "One constant voltage, repeated identically across all three of the X outputs",
          "Perfectly uniform noise across the whole range",
          "Copies of the Y output at three phases"
        ],
        a: 0,
        why: "The full journey: fully CCW a constant voltage; noon a bell curve; 2 o'clock uniform across the range; then extremes grow likelier until, fully CW, only min and max exist — CV outputs become coin-flip gates. One knob from drone to Bernoulli.",
      },
      {
        id: "mb5", kind: "mc", hard: true, zone: "steps", tags: ["ambient"],
        q: "STEPS turned clockwise from noon does something unusual for a 'smoothness' knob:",
        options: [
          "Quantizes to a scale, then progressively strips notes until only the root remains",
          "Adds portamento between the quantized steps, stretching longest at fully clockwise settings",
          "Doubles the step rate against the incoming clock",
          "Freezes the current voltage and ignores new clocks"
        ],
        a: 0,
        why: "Noon is classic S&H steps; counter-clockwise melts toward smooth random curves. But clockwise enters the quantizer — and keeps going, thinning the scale note by note. Full CW, every output is the root: a knob that sweeps from melody to modulation to monotone.",
      },
      {
        id: "mb6", kind: "mc", zone: "xbias", tags: [],
        q: "X BIAS is described as 'the probabilistic equivalent of an offset.' Meaning:",
        options: [
          "It skews the ODDS toward low or high voltages — it doesn't shift outputs",
          "It adds a fixed DC offset, summed into the outputs just after the quantizer stage",
          "It transposes the quantizer's root note up or down",
          "It compresses the range symmetrically toward center"
        ],
        a: 0,
        why: "A regular offset moves every value; BIAS moves the dice. The range stays the same — high outcomes just become more (or less) likely. Modulate it slowly and a melody's center of gravity drifts without a single 'wrong' transposition.",
      },
      {
        id: "mb7", kind: "mc", zone: "xmode", tags: [],
        q: "The X MODE button changes how X1, X2 and X3 relate. One documented mode:",
        options: [
          "X2 follows the panel while X1 and X3 take OPPOSITE values",
          "X1 leads while X2 and X3 echo it, each arriving exactly two steps late",
          "All three average together onto X2 only",
          "The outputs rotate roles on every loop restart"
        ],
        a: 0,
        why: "The manual's example: with STEPS fully clockwise, X2 goes smooth while X1 and X3 stay stepped — 'different flavors of random from the 3 outputs. Diversity is fun!' One generator, three personalities, zero extra modules.",
      },
      {
        id: "mb8", kind: "mc", zone: "cvrow", tags: ["idm"],
        q: "What clocks the X voltages?",
        options: [
          "The t section's own outputs — or a common external clock",
          "Only an external clock at the dedicated X CLOCK jack; X is unclocked otherwise",
          "A fixed internal timer independent of everything",
          "The DEJA VU CV input's rising edges"
        ],
        a: 0,
        why: "By default the random rhythms clock the random voltages — the two halves are married, so gates and their pitches share one sense of time. Patch the X CLOCK input and you can divorce them: steady pitches under chaotic gates, or vice versa.",
      },
      {
        id: "mbr1", kind: "recall", zone: "dejavuK", tags: ["ambient"],
        q: "Free recall: the Marbles loop ritual — from fresh dice to a mutating melody you control.",
        ans: "Let it roll fresh (DEJA VU fully CCW). Hear something promising? Sweep DEJA VU to 12 o'clock — the loop seals (buttons blink). Set LENGTH, including the odd in-betweens like 7. To evolve it: nudge BELOW noon so occasional fresh values leak in, then return to noon to re-seal. Push PAST noon to shuffle the loop's order without new material. STEPS clockwise keeps everything in scale throughout.",
        why: "It's the Labyrinth's corrupt-and-buffer philosophy with knobs instead of buttons: leak, listen, lock. The module never needed you to write a melody — it needed you to recognize one.",
      },
      {
        id: "mb9", kind: "mc", zone: "rate", hard: true, tags: ["idm"],
        q: "DEJA VU below noon versus past noon — two different kinds of not-quite-loop:",
        options: [
          "Below noon LEAKS fresh random values into the loop; past noon keeps the values but SHUFFLES their order",
          "Below noon slows the clock and past noon speeds it — Deja Vu doubles as the rate's fine trim",
          "Both directions just change loop length; the printed LENGTH values interpolate between detents",
          "Past noon disables the loop entirely, which is why the buttons stop blinking there",
        ],
        a: 0,
        why: "Noon is the sealed loop. Counterclockwise, the material itself slowly mutates — a melody that erodes. Clockwise, the notes stay but the sequence re-deals them — same vocabulary, new sentences. Two distinct kinds of variation on one knob, either side of the lock.",
      },
      {
        id: "mb10", kind: "mc", zone: "cvrow", hard: true, tags: ["idm"],
        q: "External processing mode (button under the X section) makes Marbles sample…",
        options: [
          "The SPREAD CV input whenever an X output needs a value — outside CV, inside rules",
          "Its own Y output routed back into the X generator, closing a purely internal feedback loop",
          "The DEJA VU CV as audio-rate noise, replacing the internal randomness source",
          "The t-section gates as voltages, converting its rhythm into a stepped melody",
        ],
        a: 0,
        why: "Your sequence in, Marbles' grammar out: BIAS becomes transposition and SPREAD its range. The easter egg stacks three conditions — green diversity, external clock, external CV — and the module becomes a shift register: X2 is X1 delayed one tick, X3 is X2 delayed. The range LED going dark in this mode is normal, not a fault.",
      },
      {
        id: "mb11", kind: "mc", zone: "dvbtn", tags: [],
        q: "The two lit buttons flanking DEJA VU exist so the loop can…",
        options: [
          "Apply to t and X independently — locked rhythm under fresh melody, or reversed",
          "Be armed in advance — a queued lock that engages exactly on the next downbeat",
          "Run at two lengths — one loop size for gates and a separate one for voltages",
          "Cross-copy sides — pressing both writes the melody's loop into the rhythm",
        ],
        a: 0,
        why: "Scope buttons: rhythm looping while the melody never repeats is one press away, and vice versa. The other essential gesture: a rapid double-press on a scoped button RESEEDS a locked loop — a fresh deal without touching the knob. That's the move that keeps a sealed loop from going stale mid-set.",
      },
      {
        id: "mb12", kind: "mc", zone: "steps", hard: true, tags: [],
        q: "Programming your own scale into one of the six slots works by…",
        options: [
          "Holding the external-mode button 2s, then playing a ~50-note jam into it",
          "Sweeping STEPS slowly while a reference scale plays into the clock input",
          "Sending a MIDI sysex bank through the adapter behind the front panel",
          "Tuning each of sixteen sliders in a hidden edit page under DEJA VU",
        ],
        a: 0,
        why: "Patch a keyboard's CV and gate to SPREAD and X CLOCK, hold the button until the scale LED blinks, and jam — fifty notes or more recommended. How OFTEN you play each note sets the carving order, so STEPS strips your scale down through its own hierarchy (play evenly to disable carving). Hold 2s again in record mode to restore factory. Scale slots cycle via a 2s hold on the range button.",
      },
      {
        id: "mb13", kind: "mc", zone: "tmode", tags: ["idm"],
        q: "The t-mode button cycles three ways of dealing gates to t1 and t3:",
        options: [
          "Coin toss per pulse, random mult/div ratios, or kick/snare-style alternation",
          "Euclidean fills, binary countdown patterns, or a stored clave-template selection",
          "Even split, weighted split, or a strict every-other-pulse distribution",
          "Straight copies, swung copies, or gates thinned by a fixed probability",
        ],
        a: 0,
        why: "Mode one tosses BIAS's weighted coin at every t2 pulse. Mode two multiplies and divides t2 by random ratios — BIAS at the extremes reaches wilder ratios. Mode three alternates with kick/snare regularity. Same three knobs, three different drummers.",
      },
      {
        id: "mb14", kind: "mc", zone: "length", hard: true, tags: [],
        q: "LENGTH set to 8, DEJA VU locked, X unclocked externally. The three X outputs loop…",
        options: [
          "Eight values EACH, at their own pace — three polyrhythmic cycles, not one",
          "One shared eight-step cycle — all three advancing together on each t2 pulse",
          "Eight, sixteen, and thirty-two values respectively, nested by output",
          "Eight values total across the three, dealt round-robin as t fires them",
        ],
        a: 0,
        why: "LENGTH counts per-decision, not per-pattern: each output recycles its own last N values at whatever rate it's being asked for values. Since t1 and t3 fire at different rates, the loops phase against each other. Want one true global loop? Self-patch t2 into X CLOCK so all three X outputs step together.",
      },
      {
        id: "mb15", kind: "mc", zone: "outs", tags: ["ambient"],
        q: "Y, the seventh output, is configurable even though it has no knobs. How?",
        options: [
          "Hold the diversity button and turn RATE, SPREAD, BIAS, or STEPS to reshape it",
          "It clones whichever X output was most recently patched, settings included",
          "A long press on both DEJA VU scope buttons opens its four-page editor",
          "It reads the SPREAD CV input directly, so external voltage defines it",
        ],
        a: 0,
        why: "By default Y is a smooth ±5V wander clocked at 1/16 of X2 — but the hold-combo gives it its own rate (1/64 to 1 of X2), spread, bias, and steps. It is deliberately immune to DEJA VU, which makes it the module's own modulation source: the manual suggests patching Y right back into Marbles' CV inputs.",
      },
      {
        id: "mb16", kind: "mc", zone: "rate", tags: [],
        q: "With an external clock patched into t CLOCK, the RATE knob becomes…",
        options: [
          "A division/multiplication control over the incoming clock, CV included",
          "Inert — external clock takes full authority until the cable is pulled",
          "A swing control, sliding the off-beats against the incoming grid",
          "A slew on tempo changes, smoothing jumps in the external rate",
        ],
        a: 0,
        why: "Free-running, RATE reads 120 BPM at noon and the range button steps ÷4/×4. Clocked, the same knob (and its CV) re-grids the external pulse by musical ratios — and JITTER now humanizes the EXTERNAL clock, which is how Tempi's grid gains a drummer's hands.",
      },
      {
        id: "mb17", kind: "mc", zone: "dejavuK", hard: true, tags: ["ambient"],
        q: "DEJA VU just past 11 o'clock, not yet at noon, gives you…",
        options: [
          "A loop that slowly mutates — mostly recycled, occasionally replaced",
          "A loop with swing — recycled values landing slightly off the grid",
          "A shortened loop — the length halves once per full cycle played",
          "A reversed loop — the memory replays its values back to front",
        ],
        a: 0,
        why: "The knob has a virtual notch at noon (the sealed loop), and the neighborhood below it is the sweet spot for evolving-but-recognizable patterns. Micro-tricks worth owning: LENGTH 1 with the knob past noon freezes the outputs entirely, and SPREAD, BIAS, and STEPS still reshape a locked loop — the notes are frozen, their voltages aren't.",
      },
    ],
  },
  {
    id: "plaits",
    name: "MI Plaits",
    maker: "Mutable Instruments",
    kind: "Macro-oscillator",
    items: [
      {
        id: "loc-p-models", kind: "locate", zone: "models", tags: [],
        q: "Tap where you choose which of sixteen synthesizers this module is today.",
        why: "The center LED column and its two buttons: each button cycles a bank of eight models. Green bank: pitched synthesis. The second bank — red — is noise and percussion.",
      },
      {
        id: "lf-p-aux", kind: "locate", fine: true, zone: "auxj", tags: [],
        q: "Precision: tap AUX — the output that isn't the main one.",
        why: "Bottom right, beside OUT. Every model renders a VARIANT here — a different mix, a sub-product, a related signal. Two simultaneous flavors of the same voice; running both into a crossfader is a free extra dimension.",
      },
      {
        id: "p1", kind: "mc", zone: "models", tags: [],
        q: "Plaits' model banks are organized as:",
        options: [
          "Two banks of eight — the second bank focused on noisy and percussive sounds",
          "Four banks of four models, grouped chronologically by synthesis era and lineage",
          "One bank of sixteen, scrolled with a long press",
          "Three banks of eight unlocked by firmware level"
        ],
        a: 0,
        why: "Sixteen engines, one module: virtual-analog through speech through modal physics in green; kicks, snares, hats, particles and noise in red. The macro-oscillator premise: many synthesizers, three knobs each.",
      },
      {
        id: "p2", kind: "mc", zone: "freq", tags: [],
        q: "The FREQUENCY knob's range is:",
        options: [
          "8 octaves by default — narrowable to 14 semitones for precision",
          "2 octaves fixed, extended only by V/OCT",
          "8 octaves fixed, with no alternative range",
          "±7 semitones around a center note set by the V/OCT input's incoming voltage"
        ],
        a: 0,
        why: "Eight octaves is for exploring; fourteen semitones is for TUNING. The narrow mode turns a twitchy full-range knob into a musician's fine-tune — worth setting once and forgetting on a melodic voice.",
      },
      {
        id: "p3", kind: "mc", zone: "io", tags: ["idm"],
        q: "The manual lists TRIG's 'four percussive purposes.' Three of them are:",
        options: [
          "Fires the internal envelope, excites the physical models, strikes the internal low-pass gate",
          "Resets the oscillator's phase, mutes the AUX output, and latches the currently selected model in place",
          "Advances the model bank, gates OUT, samples FREQUENCY",
          "Syncs to MIDI, resets MORPH, opens the LEVEL input"
        ],
        a: 0,
        why: "One jack turns an oscillator into an instrument: envelope, excitation, and LPG strike all at once (the fourth job is a sample-and-hold of modulation). The LPG strike steps aside if LEVEL is patched — external dynamics take over.",
      },
      {
        id: "p4", kind: "mc", hard: true, zone: "attens", tags: ["idm"],
        q: "TRIG is patched. The TIMBRE CV jack is empty. What is the TIMBRE attenuverter now doing?",
        options: [
          "Setting how much the INTERNAL envelope modulates timbre — reset it to noon or the envelope takes over",
          "Nothing — attenuverters are inert without a cable",
          "Acting as a fine-tune for the FREQUENCY knob",
          "Scaling the incoming trigger's velocity into loudness — taller gate voltages strike the low-pass gate harder"
        ],
        a: 0,
        why: "Straight from the manual, warning included: with TRIG patched, unpatched attenuverters route the internal decaying envelope to their parameter. Forget this and a 'dead' knob mysteriously animates your sound — or your sound refuses to sit still. Noon is off.",
      },
      {
        id: "p5", kind: "mc", zone: "io", tags: ["ambient"],
        q: "Patching the LEVEL input changes what?",
        options: [
          "External CV takes over the internal low-pass gate — your envelope, your dynamics",
          "It sets the output volume of AUX only",
          "It becomes a second V/OCT input, summed with the first for stacked transposition",
          "It gates the model-selection CV"
        ],
        a: 0,
        why: "LEVEL is the handoff jack: TRIG's built-in strike bows out and whatever you patch — a Maths function, a sequencer's velocity lane — shapes loudness and brightness together, LPG-style. Plaits stops being self-contained and joins the rack.",
      },
      {
        id: "p6", kind: "mc", zone: "cvins", tags: ["idm"],
        q: "While MODEL CV is being modulated, the LED column shows:",
        options: [
          "Steady = the model playing now; slow-blinking = the center the buttons still adjust",
          "A bargraph of the incoming CV's voltage, sweeping up and down the LED column like a level meter",
          "All banks flashing until the CV stops",
          "Only the destination model, buttons locked out"
        ],
        a: 0,
        why: "Two LEDs, two truths: where the CV has taken you, and where home is. The buttons keep moving the blinking center even mid-modulation — so you can steer WHICH neighborhood the CV explores, live.",
      },
      {
        id: "p7", kind: "mc", zone: "harm", tags: ["ambient"],
        q: "HARMONICS, TIMBRE and MORPH mean…",
        options: [
          "Different things per model — three macro axes whose roles the engine defines",
          "Fixed roles on every model: overtone level, filter cutoff, and wavetable scan position",
          "The same three filter parameters on every model",
          "Coarse, medium and fine versions of one timbre control"
        ],
        a: 0,
        why: "The macro-oscillator contract: every engine exposes its three most musical dimensions on the same three knobs. Chords voicing on one model, bow pressure on another, formants on a third. Learning Plaits = learning what the trio means SIXTEEN times.",
      },
      {
        id: "pr1", kind: "recall", zone: "io", tags: ["idm"],
        q: "Free recall: TRIG's four jobs, and the attenuverter trap that comes with patching it.",
        ans: "TRIG fires the internal decaying envelope, excites the physical/percussive models, strikes the internal low-pass gate (unless LEVEL is patched), and samples-and-holds modulation. The trap: once TRIG is patched, any attenuverter whose CV jack is EMPTY becomes an internal-envelope amount — leave one off noon and the envelope silently modulates that parameter. Reset to 12 o'clock to disarm.",
        why: "One cable changes the meaning of three knobs. That's either a bug that haunts you or the fastest percussion-design workflow in the rack — depending entirely on whether you can recite this card.",
      },
      {
        id: "p8", kind: "mc", zone: "io", tags: ["ambient"],
        q: "Mult OUT and AUX into a crossfader (or X-Pan). What have you gained?",
        options: [
          "A free extra timbral axis — every model's main voice fading against its own variant under CV control",
          "Twice the level into the mixer, useful headroom since Plaits runs quieter than the DPO",
          "Stereo width — OUT and AUX are the left and right halves of an encoded stereo image",
          "Nothing — AUX mirrors OUT exactly on most models, so the crossfade sits silent at both ends",
        ],
        a: 0,
        why: "AUX is never a copy — it's each model's alter ego (the sub, the noise, the raw layer). Crossfading between the pair is a fourth macro knob the panel doesn't have, and with the fader CV'd it becomes per-note timbre articulation on top of HARMONICS/TIMBRE/MORPH.",
      },
      {
        id: "p9", kind: "mc", zone: "models", tags: [],
        q: "Hold the FIRST model button and turn TIMBRE, then MORPH. You're shaping…",
        options: [
          "The internal LPG — VCFA-to-VCA response, then ringing and decay time",
          "The model bank order — which eight sounds the button steps through",
          "The AUX output's character — filter color, then its send amount",
          "The stereo image — output width first, then the pair's balance",
        ],
        a: 0,
        why: "TIMBRE sweeps the LPG's response from filter-and-amp (VCFA) to plain VCA; MORPH sets ringing plus the internal envelope's decay — four yellow LEDs display the value. Two catches: the knob has to catch up to its old position afterward, and the settings only WRITE to memory when you next change models with a button press.",
      },
      {
        id: "p10", kind: "mc", zone: "level", tags: ["idm"],
        q: "On the red-bank percussion and physical models, the LEVEL input becomes…",
        options: [
          "An accent control — those models bypass the LPG with their own envelopes",
          "A choke input — high voltage cuts a ringing hit short, drum-machine style",
          "A pitch-bend depth — level maps onto the strike's frequency drop",
          "Inactive — the red bank ignores it until a cable fills the TRIG jack",
        ],
        a: 0,
        why: "The rule behind several mysteries: physical and drum models carry their own decay envelope and filter, so TRIG never strikes the LPG there — and LEVEL, having no LPG to open, modulates accent instead. Same jack, two meanings, decided by which bank is lit.",
      },
      {
        id: "p11", kind: "mc", zone: "voct", tags: [],
        q: "The V/OCT input's range around the coarse-knob root is…",
        options: [
          "Asymmetric — three octaves down, seven up, from wherever FREQUENCY sits",
          "Symmetric — five octaves in each direction from the panel's setting",
          "Fixed absolute — C0 to C8 regardless of the knob, which only trims",
          "Two octaves total — the narrow window that keeps tracking accurate",
        ],
        a: 0,
        why: "−3/+7 means the coarse knob chooses which slice of pitch space your sequencer addresses: park FREQUENCY low and a 0–5V sequence stays playable instead of shrieking. It's the practical answer to 'where should this knob live' when René drives the pitch.",
      },
      {
        id: "p12", kind: "mc", zone: "freq", tags: [],
        q: "Plaits makes odd clicking sounds with nothing seemingly wrong. The classic cause:",
        options: [
          "The FREQUENCY range was left on its lowest setting — sub-audio cycles click",
          "The LPG decay is set past its stable maximum and is re-triggering itself",
          "A stray MODEL CV is sweeping the banks faster than the engine can load",
          "The output DC-coupling switch inside is set for CV use, not audio use",
        ],
        a: 0,
        why: "The range setting hides under button 2 + HARMONICS: eight narrow ranges (C0±7 semitones up through C7±7) and, with all LEDs lit, the full C0–C8 spread. Left parked at the C0 range, the 'oscillator' spends much of the knob in LFO territory — hence clicks. Narrow ranges exist for precise by-hand melodies.",
      },
      {
        id: "p13", kind: "mc", zone: "modelcv", hard: true, tags: [],
        q: "MODEL CV with a cable also in TRIG: when do model changes actually land?",
        options: [
          "Only on trigger receipt — the CV is sampled once per incoming trigger",
          "Continuously — the CV sweeps banks in real time regardless of TRIG",
          "On zero crossings of the CV, so sweeps step cleanly between models",
          "Only between notes — changes wait for the internal envelope to close",
        ],
        a: 0,
        why: "Trigger-sampled model selection means every note can wear a different synthesis engine with no mid-note glitching — a sequencer selecting per-step models is a legitimate Plaits technique, not an accident. Unpatch TRIG and the CV goes back to continuous scanning.",
      },
      {
        id: "p14", kind: "mc", zone: "harm", hard: true, tags: ["jazz"],
        q: "In the speech model, pushing HARMONICS past 11 o'clock unlocks…",
        options: [
          "Word banks — MORPH scans whole words, and TRIG utters them one at a time",
          "Formant freeze — the currently spoken vowel holds while the pitch keeps tracking",
          "Reverse phonemes — the syllable buffer plays its segments backward",
          "A vocoder input — AUX becomes an analysis input for external audio",
        ],
        a: 0,
        why: "Below that threshold HARMONICS crossfades formant filtering, SAM, and LPC vowels; past it, the module starts talking. The attenuverters get new jobs in word mode: FM's controls intonation, MORPH's controls speaking speed. TRIG-uttered words from a Marbles gate is exactly as strange as it sounds.",
      },
      {
        id: "p15", kind: "mc", zone: "models", tags: ["ambient"],
        q: "Plaits' mini-Rings model differs from the real Rings by…",
        options: [
          "Polyphony caps and a fixed 25% excitation point — the processor is smaller",
          "Tuning only — the model is identical but limited to equal temperament",
          "Missing sympathetic strings — only the modal resonator made the port",
          "Requiring TRIG — it stays silent without an explicit strike, unlike Rings",
        ],
        a: 0,
        why: "Three voices in inharmonic-string mode, one voice with 24 partials in modal mode, and no excitation-position control. Still a beautiful resonator in a pinch — and with TRIG unpatched it self-excites gently, keeping the always-sounding character the family is known for.",
      },
      {
        id: "p16", kind: "mc", zone: "io", tags: [],
        q: "TRIG mysteriously stopped working after some button fumbling. Likeliest story:",
        options: [
          "Calibration mode was entered by accident — with TRIG patched, it mislearned",
          "The trigger input's protection diode has latched up and needs a full power cycle",
          "The internal envelope was set to zero decay, making hits inaudible",
          "The LPG setting drifted to full VCA, which mutes triggered strikes",
        ],
        a: 0,
        why: "Both buttons pressed together enters calibration, which expects precise 1.000V and 3.000V at V/OCT with everything unpatched — stumble in with cables connected and the tuning (and apparent trigger behavior) goes strange. The other LED diagnostic: two model LEDs lit with nothing patched points at stray MODEL CV or a sagging −12V rail.",
      },
      {
        id: "p17", kind: "mc", zone: "morph", tags: ["idm"],
        q: "The two-op FM model's MORPH knob holds three FM flavors:",
        options: [
          "Braids' WTFM at one end, feedback FM at the other, classic FM at noon",
          "Linear at one end, exponential at the other, through-zero at noon",
          "Sine carriers at one end, saw carriers at the other, square at noon",
          "One operator at one end, four operators at the other, two at noon",
        ],
        a: 0,
        why: "A history lesson on one knob: counter-clockwise digs up Braids' WTFM character, clockwise pushes into unstable feedback FM, and the center is the clean two-operator sound. Green-bank knob maps reward study — the VA model's narrow-pulse/wide-notch corner can even silence one oscillator entirely to isolate the other.",
      },
    ],
  },
  {
    id: "beads",
    name: "MI Beads",
    maker: "Mutable Instruments",
    kind: "Granular processor",
    items: [
      {
        id: "loc-bd-seed", kind: "locate", fine: true, zone: "seedj", tags: ["idm"],
        q: "Precision: tap SEED — where your pulses become grain generation.",
        why: "Bottom row, beside FREEZE. Patch triggers here and grains fire on YOUR rhythm instead of the internal timer — Marbles t1 into this jack is randomness granulating audio in time with itself.",
      },
      {
        id: "loc-bd-freeze", kind: "locate", fine: true, zone: "freezej", tags: ["ambient"],
        q: "Precision: tap the FREEZE gate input.",
        why: "Bottom row. A gate here does what the button does — hold the buffer — which means an envelope, a sequencer, or a Matriarch ENV END OUT can decide when time stops. Freezing under CV control is an arrangement tool.",
      },
      {
        id: "bd1", kind: "mc", zone: "quality", tags: [],
        q: "Press-and-HOLD the quality selector button does what?",
        options: [
          "Restarts the automatic input-gain calibration",
          "Cycles through the three buffer lengths",
          "Erases the recording buffer instantly",
          "Locks the current quality against CV changes"
        ],
        a: 0,
        why: "Beads listens and sets its own input gain — hold the button to make it re-listen after you change instruments or levels. For your clarinet chain: hold A, play a healthy phrase at performance volume, and the module calibrates to YOU. That's the sound-check.",
      },
      {
        id: "bd2", kind: "mc", hard: true, zone: "freeze", tags: ["ambient"],
        q: "You FREEZE a gorgeous chord and leave it frozen for over ten seconds. Documented consequence:",
        options: [
          "The buffer is backed up — and restored the next time the module powers on",
          "The freeze slowly degrades, tape-style, until silence",
          "The buffer clears to protect the converters",
          "Nothing special happens — freeze has no documented time-dependent behavior at all"
        ],
        a: 0,
        why: "A ten-second freeze is a save command: power the rack down, come back tomorrow, and the chord is still there waiting. Your best frozen moment can open the next session — an heirloom drone.",
      },
      {
        id: "bd3", kind: "mc", zone: "mixrow", tags: [],
        q: "The three small mix controls are:",
        options: [
          "FEEDBACK (limiting flavored by the quality setting) · DRY/WET · REVERB",
          "INPUT GAIN · OUTPUT LEVEL · STEREO WIDTH — the standard utility trio on granular processors",
          "FEEDBACK · DELAY TIME · SHIMMER",
          "DRY/WET · TONE · NOISE GATE"
        ],
        a: 0,
        why: "Feedback's character changes WITH the quality mode — clean brickwall limiting at high fidelity, tape-style saturation at low. So the quality button isn't just resolution: it decides how the module misbehaves when you push it. The reverb glues whatever survives.",
      },
      {
        id: "bd4", kind: "mc", hard: true, zone: "iorow", tags: ["ambient"],
        q: "Leave BOTH audio inputs unpatched for ten seconds. Beads…",
        options: [
          "Granularizes internally stored Plaits wavetable buffers — it becomes a standalone synth",
          "Mutes its outputs and blinks, waiting for signal",
          "Self-patches its feedback path into the empty buffer — building a slowly thickening internal drone",
          "Plays a calibration sine at 1 kHz"
        ],
        a: 0,
        why: "The documented easter egg: 'Beads loses patience' and grains a collection of raw Plaits wavetables. The control map shifts: FEEDBACK selects among the 8 waveform banks, DRY/WET balances the raw oscillator against its granulated self, FREEZE halts the grain envelopes — and the PITCH CV jack is always 1V/oct on the root note here, whatever its attenurandomizer says.",
      },
      {
        id: "bd5", kind: "mc", zone: "iorow", tags: [],
        q: "Only the L output is patched. What happens — and what randomizes the stereo field when both are used?",
        options: [
          "L carries the mono sum; randomized grain parameters also randomize each grain's PAN",
          "R's signal is lost; pan is always center",
          "The module halves its grain count to save DSP",
          "L carries only the dry signal path; hearing the wet grains requires the R jack to be patched as well"
        ],
        a: 0,
        why: "Mono-safe by design — and in stereo, chaos is spatial: any randomness in a grain's parameters spreads it across the field. The wider your randomization, the wider your image, for free.",
      },
      {
        id: "bdr1", kind: "recall", zone: "quality", tags: ["jazz", "ambient"],
        q: "Free recall: the Beads clarinet ritual — from sound-check to a bed you can play over.",
        ans: "Hold the quality button and play at performance volume — auto-gain calibrates to you. Choose the quality for its feedback character (clean limiting vs tape grit). Play a rich phrase, FREEZE at the bloom; hold the freeze past ten seconds if it deserves to survive power-off. Balance DRY/WET so the horn leads, add REVERB to glue, and ride FEEDBACK for how long the past keeps singing.",
        why: "Calibrate, choose your flavor of misbehavior, capture, balance. Ten minutes of this and Beads stops being an effect and starts being the other musician — the same promise as the Microcosm's HOLD, one layer deeper in the rack.",
      },
      {
        id: "bd6", kind: "mc", zone: "quality", hard: true, tags: ["idm"],
        q: "A feedback patch that purred at high quality snarls after you switch to a lower quality. Why?",
        options: [
          "Feedback's character is tied to the quality mode — clean brickwall limiting at high fidelity, tape saturation at low",
          "Lower quality modes raise the internal gain staging by 6 dB, quietly pushing the same feedback setting past unity",
          "The buffer cleared during the mode switch, so the feedback now recirculates fresh silence",
          "The seed rate doubled when the sample rate halved, so grains overlap twice as densely",
        ],
        a: 0,
        why: "The quality button is a misbehavior selector, not just a resolution knob: the same feedback amount that stayed politely limited in hi-fi mode saturates and folds in lo-fi. Choose the mode for how you want the module to fail, then set feedback for how close to failure you fly.",
      },
      {
        id: "bd7", kind: "mc", zone: "freeze", tags: ["ambient"],
        q: "Patching a slow envelope or sequencer gate into the FREEZE input turns freezing into…",
        options: [
          "An ARRANGEMENT tool — the patch decides when time stops and resumes, no hands needed",
          "A volume duck — the gate lowers the wet mix while high, the documented sidechain trick",
          "A grain-size modulator — freeze length maps onto SIZE while the gate stays open",
          "A buffer reset — each gate clears and re-arms the recording, like a looper's undo",
        ],
        a: 0,
        why: "A gate at FREEZE does exactly what the button does, which means any part of the rig can conduct the freezing: a Matriarch envelope's end, a divided clock, a René gate. Freeze on the phrase boundaries and the granulator breathes with the music instead of with your free hand.",
      },
      {
        id: "bd8", kind: "mc", zone: "attens", tags: ["ambient"],
        q: "An attenurandomizer with NO cable in its CV jack is doing what?",
        options: [
          "Adding internal randomization — peaky spread one way from noon, uniform the other",
          "Nothing at all — the four small knobs only ever scale whatever voltages actually arrive",
          "Slewing its parameter — the position sets glide time between manual moves",
          "Mixing its neighbors — each bleeds a set amount of adjacent CV into its own",
        ],
        a: 0,
        why: "The signature control. With a cable patched: clockwise from noon adds external modulation, counter-clockwise adds CV-controlled randomization. Unpatched: an independent internal random source, with a peaky distribution (values clustered mid-range) toward CCW and a uniform one toward CW. Every grain parameter can drift on its own.",
      },
      {
        id: "bd9", kind: "mc", zone: "time", tags: [],
        q: "TIME, with FREEZE off, chooses…",
        options: [
          "Which age of buffer audio grains replay — most recent CCW, oldest CW",
          "How long the buffer records before wrapping — short CCW, minutes CW",
          "The grain playback rate multiplier — half speed CCW, doubled at CW",
          "The stereo spread of replay heads — centered CCW, widening toward CW",
        ],
        a: 0,
        why: "It shifts the replay heads away from the record head. Its row-mates: PITCH spans ±24 semitones with virtual notches at useful intervals; SIZE plays a 30ms micro-grain at 11 o'clock, stretches to 4 seconds clockwise, and plays grains REVERSED counter-clockwise; SHAPE morphs the envelope from clicky rectangles to slow swells, independent of direction.",
      },
      {
        id: "bd10", kind: "mc", zone: "shape", hard: true, tags: ["ambient"],
        q: "Turn PITCH mid-cloud and you hear a trail of differently pitched grains, not a sweep. Because…",
        options: [
          "Parameters are read once at each grain's birth and held for its whole life",
          "The knob is stepped in semitones, so sweeps land as discrete audible jumps",
          "Randomization overrides manual moves until its attenurandomizer is zeroed",
          "The engine crossfades old and new settings across one full buffer length",
        ],
        a: 0,
        why: "True for TIME, SIZE, SHAPE, and PITCH alike, modulation included: values are sampled at grain start and never touched again — a change only reaches the NEXT grain. That per-grain memory is why Beads sounds like weather instead of like a filter sweep.",
      },
      {
        id: "bd11", kind: "mc", zone: "seedb", tags: ["idm"],
        q: "The three grain-generation modes, and how you reach them:",
        options: [
          "Latched (hold SEED 4s), clocked (patch SEED input), gated (short SEED press)",
          "Soft (quality button), firm (hold FREEZE), strict (both buttons held down)",
          "Free (the default), synced (patch DENSITY CV), manual (hold the M button)",
          "Sparse, dense, and burst — chosen by which third of DENSITY's sweep is used",
        ],
        a: 0,
        why: "Latched is the power-on default — continuous generation, the SEED button glowing and breathing. Patch a clock while latched and DENSITY is repurposed: probability from 0 to 100% clockwise, divider from 1/16 to 1 counter-clockwise. Unlatch with a short press and grains fire only while SEED is held or its gate is high.",
      },
      {
        id: "bd12", kind: "mc", zone: "density", tags: [],
        q: "DENSITY at 12 o'clock, latched mode. You hear…",
        options: [
          "Silence — noon generates no grains; rate rises turning either way from it",
          "A steady C3-period stream — noon is the calibrated middle of the sweep",
          "One grain per second exactly — the reference rate all modes measure from",
          "The dry input untouched — noon passes signal until the knob is moved",
        ],
        a: 0,
        why: "Counter-clockwise from noon generates at a constant rate, clockwise at a randomly modulated one, and either extreme reaches the period of a C3 note. Past that, at audio-rate density, the DENSITY CV input turns into exponential 1V/oct FM on the grain rate — the granulator quietly becomes an oscillator.",
      },
      {
        id: "bd13", kind: "mc", zone: "cvrow", tags: ["idm"],
        q: "To play grain melodies from a sequencer at 1V/oct, the manual's setting:",
        options: [
          "PITCH attenurandomizer fully CW — its CV input then tracks volt-per-octave",
          "PITCH attenurandomizer at noon — the neutral spot where tracking is exact",
          "Hold M and press SEED — the pitch CV flips from free scaling to calibrated",
          "Any position works — the pitch input is always calibrated to the volt scale",
        ],
        a: 0,
        why: "The documented patch ideas are a rig curriculum: a ramp-down LFO or decaying envelope into TIME CV scrubs the buffer — timestretching; a fast arpeggio into PITCH plays each grain at a random note of the chord; a sequencer's CV into TIME with its gate into SEED sequences slices — phonemes from speech included.",
      },
      {
        id: "bd14", kind: "mc", zone: "size", hard: true, tags: ["idm"],
        q: "SIZE fully clockwise (∞), FREEZE off. Beads is now…",
        options: [
          "A delay — DENSITY sets the base time, TIME picks a multiple of that base",
          "A looper — the whole buffer repeats at unity while new input overdubs in",
          "A drone — one endless grain sustains while the buffer stops being written",
          "A freeze — the same state as the button, entered from the knob end instead",
        ],
        a: 0,
        why: "Never-ending grains act as delay taps. Tap SEED or clock its input and the base time syncs — DENSITY then picks subdivisions, binary ones counter-clockwise of noon, wider ratios clockwise. Engage FREEZE and delaying becomes slicing: one base-time slice loops and TIME selects WHICH slice. PITCH adds rotary-head shifting (bypassed at noon); SHAPE tempo-gates the repeats — keep it fully CCW for plain echoes.",
      },
      {
        id: "bd15", kind: "mc", zone: "quality", tags: [],
        q: "The three recording qualities, in the manual's own metaphors:",
        options: [
          "Cold digital (Clouds' character), sunny 48kHz tape, and scorched cassette",
          "Studio, broadcast, and battlefield — falling bandwidth and rising drama",
          "Crystal, amber, and rust — one per decade of emulated sampler history",
          "Mint, worn, and broken — a single medium at three stages of its decay",
        ],
        a: 0,
        why: "Quality picks the emulated medium — and with it the feedback-limiting flavor. The cold digital setting deliberately reproduces the sonic character of Clouds, this module's ancestor. One lock worth knowing: while FREEZE is engaged, Beads refuses to change quality or stereo/mono — frozen audio keeps its medium.",
      },
      {
        id: "bd16", kind: "mc", zone: "mixrow", tags: [],
        q: "The small button by the mix row exists to…",
        options: [
          "Assign the shared CV input among FEEDBACK, DRY/WET, and REVERB",
          "Mute the wet path while held — a spill-free check of the dry line",
          "Merge the stereo outputs to mono for the small-system patch cases",
          "Meter the input level on the LEDs while a calibration is running",
        ],
        a: 0,
        why: "Hold it and turn a knob to set that destination's CV amount; the LEDs under the knobs display the modulation received. It has one more secret: hold it and press SEED to emit a grain TRIGGER from the R output (a cable must sit in R) — the documented explanation for mystery pops on one channel, and a free grain-clock for the rig.",
      },
      {
        id: "bd17", kind: "mc", zone: "quality", hard: true, tags: ["jazz"],
        q: "Auto-gain keeps breathing hiss up between phrases. The manual's fix:",
        options: [
          "Hold the quality button and turn FEEDBACK — manual gain, memorized after",
          "Hold FREEZE while playing loudly — calibration locks onto that ceiling",
          "Patch a dummy cable into IN R — stereo sensing disables the auto stage",
          "Turn the reverb send down — the AGC is hearing the tail as fresh input",
        ],
        a: 0,
        why: "The automatic gain runs +0 to +32dB, re-adapts for five seconds whenever a patch changes, and will happily amplify the 'silence' of a quiet source into hiss. The manual override is remembered until a long press on the quality button hands control back to the automatics — sound-check insurance for the horn.",
      },
      {
        id: "bd18", kind: "mc", zone: "fbk", hard: true, tags: [],
        q: "FEEDBACK seems dead. Before blaming the knob, the manual says check…",
        options: [
          "Whether TIME sits high, grains are sparse, or attenurandomizers are extreme",
          "Whether the R output carries the grain trigger instead of an audio signal",
          "Whether QUALITY changed since freezing — older media cannot recirculate",
          "Whether DRY/WET is parked below noon, muting the recirculation path first",
        ],
        a: 0,
        why: "Chaotic settings mask recirculation. The verification patch, knob by knob: DRY/WET full CW, SIZE at noon, DENSITY at 9 o'clock, SHAPE at 2 o'clock, TIME fully CCW, PITCH at 11 or 1 o'clock, attenurandomizers at noon — each grain then pitch-shifts and re-enters, building an inharmonic chord. Feedback is also at its most obvious in delay mode, SIZE fully CW.",
      },
    ],
  },
  {
    id: "rings",
    name: "MI Rings",
    maker: "Mutable Instruments",
    kind: "Resonator",
    items: [
      {
        id: "loc-rg-io", kind: "locate", zone: "iorow", tags: ["ambient"],
        q: "Tap the row where one cable can be an entire performance.",
        why: "STRUM, V/OCT, IN, ODD, EVEN. The manual's own take-home: patch just a CV into V/OCT and Rings strums itself on every note change, using its internal exciter — a complete voice from a single connection.",
      },
      {
        id: "loc-rg-model", kind: "locate", zone: "model", tags: [],
        q: "Tap the button that chooses which physics you're playing.",
        why: "Top right: modal resonance (band-pass modes of plates and bars), sympathetic strings (comb-filter strings that answer each other, sitar-style), and the modulated/inharmonic string.",
      },
      {
        id: "rg1", kind: "mc", zone: "iorow", tags: ["ambient"],
        q: "Nothing patched into IN, nothing into STRUM. What happens when your sequencer changes notes at V/OCT?",
        options: [
          "Rings detects the note change, strums itself, and synthesizes its own excitation",
          "Silence — Rings needs at least an audio input to resonate",
          "A continuous drone at each new pitch, with no strum or attack transient at all",
          "Only every other note sounds, alternating voices"
        ],
        a: 0,
        why: "The normalization chain: no STRUM → note changes (or IN transients) trigger strums; no IN → a filtered pulse or noise burst is synthesized per resonator type. The design goal was explicit — playable from one CV cable.",
      },
      {
        id: "rg2", kind: "mc", zone: "poly", tags: [],
        q: "Setting polyphony to 4 means…",
        options: [
          "Four sequential notes overlap without cutting each other's tails — chords come from strumming fast",
          "Four separate CV inputs activate for true simultaneous four-note polyphonic control, one voice per jack",
          "The resonator splits into four detuned copies",
          "Latency increases fourfold for the extra voices"
        ],
        a: 0,
        why: "No hidden jacks appear — voices rotate per strum, so rapid note sequences ring together like a strummed chord (the manual name-checks Braids' PLUK lineage). Trade-off: harmonics may thin at higher polyphony to fit the DSP budget.",
      },
      {
        id: "rg3", kind: "mc", zone: "struct", tags: [],
        q: "STRUCTURE with the modal resonator controls…",
        options: [
          "The frequency ratios between partials — the perceived material: plate, bar, string",
          "The number of active voices, one to four",
          "Stereo width between ODD and EVEN outputs",
          "The attack sharpness of the internal exciter's pulse, from soft mallet to hard pluck"
        ],
        a: 0,
        why: "One knob reshapes the physics: with sympathetic strings it retunes the string ratios (with notches at octaves and fifths); with the inharmonic string it dials modulation and detune. Same knob, three different laws of nature.",
      },
      {
        id: "rg4", kind: "mc", zone: "pos", tags: [],
        q: "POSITION at dead center produces a distinctly 'hollow' tone because…",
        options: [
          "Even harmonics cancel by symmetry — the physical-modeling cousin of a square wave's PWM",
          "The exciter is muted at center",
          "Both outputs phase-invert against each other",
          "The damping filter peaks exactly at that setting, notching the fundamental's even partials"
        ],
        a: 0,
        why: "Strike a string exactly at its middle and the even modes can't form. Sweep POSITION and you get the phaser-like comb of a pick sliding along a string — modulation destination number one on this module.",
      },
      {
        id: "rg5", kind: "mc", hard: true, zone: "attens", tags: [],
        q: "The FREQUENCY attenuverter with nothing patched into its CV jack is secretly…",
        options: [
          "A fine-tune — the input is normalized to 1/12 V, so the attenuverter sweeps ±1 semitone",
          "Inactive, like any unpatched attenuverter",
          "A coarse transpose in whole-octave steps, matching the FREQUENCY knob's printed detents",
          "The internal exciter's level control"
        ],
        a: 0,
        why: "Documented normalization: 1/12 V sits at the jack, so the attenuverter scales within a semitone — the fine-tune the panel doesn't otherwise have. (During calibration you insert a half-patched cable specifically to defeat this.)",
      },
      {
        id: "rg6", kind: "mc", zone: "iorow", tags: [],
        q: "Only the ODD output is patched. You hear…",
        options: [
          "Everything — with one jack, both signals mix into it; two jacks split odd/even",
          "Only half of the harmonic series, permanently — the even partials need their own jack",
          "Nothing until EVEN is also patched",
          "The dry exciter signal alone"
        ],
        a: 0,
        why: "Mono-safe like Beads. With both patched: odd vs even partials (modal) or dephased components (strings) — and in polyphony, odd- vs even-numbered voices. Two jacks turn one resonator into a stereo ensemble.",
      },
      {
        id: "rg7", kind: "mc", zone: "bright", tags: ["ambient"],
        q: "BRIGHTNESS low versus high simulates…",
        options: [
          "Wood or nylon versus glass or steel",
          "Small practice rooms versus cathedrals",
          "Slow strums versus fast strums",
          "Old strings versus new strings"
        ],
        a: 0,
        why: "It's two filters in one sweep: a low-pass on the exciter (closed at 8 o'clock, open by noon), then the damping of the high modes across the rest. DAMPING sets how LONG it rings — under 100 ms to about 10 seconds; BRIGHTNESS sets what it's MADE of.",
      },
      {
        id: "rgr1", kind: "recall", zone: "iorow", tags: ["ambient"],
        q: "Free recall: the one-cable Rings performance, and what each normalization is doing for you.",
        ans: "Patch a single CV — Marbles X1, a sequencer lane — into V/OCT. Rings detects each note change and strums itself (STRUM's normalization), and synthesizes a pulse or noise burst as the excitation (IN's normalization). Set polyphony to 2 or 4 so tails overlap; strum fast for chords. Both output jacks for stereo; one for the mono mix. FREQUENCY attenuverter = fine-tune while its jack is empty.",
        why: "The whole module is designed around graceful degradation: every missing cable is replaced by intelligence. Know the chain and you know exactly which cable to ADD when you want manual control back.",
      },
      {
        id: "rg8", kind: "mc", zone: "iorow", tags: ["jazz"],
        q: "You patch a quiet line-level source straight into Rings' IN and barely anything happens. The reason:",
        options: [
          "The audio input expects MODULAR levels — a quiet source barely tickles the modes; add gain upstream",
          "IN only accepts triggers and short impulses; sustained audio needs the STRUM input instead",
          "The polyphony setting is stealing the input's energy, splitting it across four silent voices",
          "DAMPING is too low, so the modes ring out before the exciter can accumulate any energy",
        ],
        a: 0,
        why: "A resonator answers energy: whisper at it and it whispers back. The fix is a preamp or VCA stage before IN — the same lesson as the Morphagene's Auto-Level and the Erbe-Verb's 3:00 unity, spelled differently: know each box's idea of 'loud enough.'",
      },
      {
        id: "rg9", kind: "mc", zone: "iorow", hard: true, tags: ["ambient"],
        q: "You patch a cable into STRUM and the module goes quiet. What law did you just invoke?",
        options: [
          "Patching an input DISABLES the corresponding internal intelligence — you took over strum duty and sent nothing",
          "STRUM mutes the outputs by design whenever a cable is present — an anti-pop protection measure built into the jack",
          "The cable shorted V/OCT's normalling, dropping the resonator's pitch below the audible range",
          "Polyphony reset to one voice, and that voice is waiting for the tail of the previous note",
        ],
        a: 0,
        why: "Rings' magic is a chain of smart normalizations — V/OCT changes trigger internal strums, IN gets an internal exciter — and every cable you add politely fires one of those brains. Silence after patching means a job transferred to you that you haven't started doing yet.",
      },
      {
        id: "rg10", kind: "mc", zone: "struct", tags: ["ambient"],
        q: "Modal mode 'sounds out of tune' on most STRUCTURE settings because…",
        options: [
          "Only one position is purely harmonic — the pot has a virtual notch there",
          "STRUCTURE detunes the fundamental itself as the partial ratios spread",
          "The exciter's noise component masks the fundamental at wide settings",
          "Modal mode ignores the quantized coarse knob and tracks V/OCT alone",
        ],
        a: 0,
        why: "The frequency always tracks your CV faithfully — but a non-harmonic spectrum reads as bell-pitch, ambiguous by nature. Find the virtual notch and the spectrum snaps harmonic; everywhere else you're playing a tuned bell, which is a feature once you stop calling it a bug. (Same physics, same notch, as Elements' GEOMETRY.)",
      },
      {
        id: "rg11", kind: "mc", zone: "freq", tags: [],
        q: "The FREQUENCY coarse knob moves in…",
        options: [
          "Semitone steps across five octaves — hand transposition stays in tune",
          "Continuous sweep across eight octaves — the attenuverter quantizes",
          "Whole-tone steps across four octaves — fine tuning lives on V/OCT",
          "Octave detents with free travel between, like an oscillator range",
        ],
        a: 0,
        why: "Quantized coarse plus the hidden fine-tune (the FREQUENCY attenuverter with nothing in the FREQUENCY CV jack) covers tuning by hand; V/OCT covers the sequencer. Five octaves of range decides where to park the knob so a 0–5V melody lands in the register you want.",
      },
      {
        id: "rg12", kind: "mc", zone: "poly", hard: true, tags: [],
        q: "Rings hisses and rings continuously with NOTHING patched. The documented cure:",
        options: [
          "Reset the normalization detector — a specific both-buttons LED sequence",
          "Recalibrate the V/OCT jack — its 1V reference has drifted below the noise floor",
          "Lower BRIGHTNESS below noon — the exciter self-oscillates above it",
          "Power-cycle twice within five seconds to clear the input latches",
        ],
        a: 0,
        why: "The detector that senses which jacks are patched can wedge, leaving the internal exciter running. The ritual: unpatch everything, hold both buttons until the first LED blinks orange, release; hold both again until both blink red; then two short presses on the first button. Obscure, but it beats an RMA.",
      },
      {
        id: "rg13", kind: "mc", zone: "attens", tags: [],
        q: "After calibration, the FREQUENCY attenuverter no longer fine-tunes. What happened?",
        options: [
          "A calibration step was botched — the procedure also stores that knob's role",
          "A cable is half-inserted in FREQUENCY CV, converting it to an attenuator",
          "The firmware disables fine-tune whenever the polyphony is set above one",
          "Nothing — fine-tune only works in the red (Karplus-Strong) string model",
        ],
        a: 0,
        why: "The secret handshake: hold both buttons two seconds, send 1V (a C2), press the polyphony button, send 3V (a C4), press again — red LEDs mean it failed. Skipping or fumbling the confirm steps is precisely what breaks the attenuverter's fine-tune behavior, and re-running the procedure correctly restores it.",
      },
    ],
  },
  {
    id: "elements",
    name: "MI Elements",
    maker: "Mutable Instruments",
    kind: "Modal voice",
    items: [
      {
        id: "loc-el-space", kind: "locate", zone: "space", tags: ["ambient"],
        q: "Tap the knob that ends in a frozen cathedral.",
        why: "SPACE, bottom right of the resonator row: from split outputs, through widening stereo miking, into algorithmic reverb — and at maximum, a high CV freezes the tail entirely. One knob from mono to infinity.",
      },
      {
        id: "loc-el-ext", kind: "locate", fine: true, zone: "blowin", tags: ["jazz"],
        q: "Precision: tap the BLOW external input — where your clarinet enters the physics.",
        why: "Left column, below GATE. External audio here joins the excitation path: your breath and articulation become what strikes and bows the virtual structure. The resonator plays whatever you feed it.",
      },
      {
        id: "el1", kind: "mc", zone: "bow", tags: [],
        q: "Elements' three exciter families are…",
        options: [
          "BOW (friction), BLOW (air/noise), STRIKE (percussion) — mixed by their level knobs",
          "PLUCK, HAMMER, and SCRAPE — three momentary gesture models, selectable one at a time",
          "SINE, SAW, NOISE — classic oscillator sources",
          "TAPE, GRAIN, IMPULSE — sample-based excitation"
        ],
        a: 0,
        why: "Modal synthesis splits sound into HOW you excite and WHAT resonates. The three exciters run simultaneously — a breathy bowed attack with a mallet transient is just three knobs up at once. Physical impossibilities welcome.",
      },
      {
        id: "el2", kind: "mc", zone: "mallet", tags: [],
        q: "Sweeping the MALLET knob morphs through…",
        options: [
          "Hammer/mallet/stick samples, physical mallet models, plectrums, then bouncing particles",
          "Sixteen velocity curves for the strike",
          "Room sizes for the strike's ambience",
          "Metal, wood, rubber, and felt EQ presets applied over a single fixed hammer strike sample"
        ],
        a: 0,
        why: "One knob is an entire percussion cabinet — and it ends in physics-simulated particles raining on the surface. FLOW does the equivalent for BLOW: a wavetable scan through colors of noise (LFO it for turbulent air).",
      },
      {
        id: "el3", kind: "mc", zone: "geo", tags: [],
        q: "GEOMETRY travels through which structures, in order?",
        options: [
          "Plates → strings → bars/tubes → bells/bowls",
          "Strings → plates → springs → membranes",
          "Small → large versions of one plate",
          "Harmonic → subharmonic → chaotic tunings"
        ],
        a: 0,
        why: "The essential resonator parameter: geometry and stiffness of the vibrating structure. Pair it with BRIGHTNESS (wood/nylon ↔ glass/steel) and you're choosing an instrument that has never existed, per note if you CV it.",
      },
      {
        id: "el4", kind: "mc", hard: true, zone: "space", tags: ["ambient"],
        q: "SPACE at maximum, then a very high CV into its input. Documented result:",
        options: [
          "The reverb tail FREEZES — it stops decaying, so you can overdub layers into chords",
          "The output hard-clips as a deliberate warning that the reverb's feedback has crossed unity gain",
          "The stereo field collapses to mono",
          "The resonator re-tunes an octave down"
        ],
        a: 0,
        why: "The manual's own suggestion: freeze the cathedral, keep playing, and notes pile into standing chords. Gate that CV rhythmically and you have a performable infinite-hold — the Microcosm's HOLD move, grown into architecture.",
      },
      {
        id: "el5", kind: "mc", zone: "space", tags: [],
        q: "SPACE at its MINIMUM does something unexpected for a 'reverb' knob:",
        options: [
          "One output carries the exciter, the other the resonator — a component split for external mixing",
          "It mutes the wet path entirely, dry only",
          "It sums the entire voice to the left output, freeing the right jack to act as a headphone monitor feed",
          "It bypasses the resonator completely"
        ],
        a: 0,
        why: "Fully CCW isn't 'no space' — it's a patch point: raw excitation on one jack, pure resonance on the other. Send the exciter to Beads and the resonator to Rooms and one voice becomes two instruments.",
      },
      {
        id: "el6", kind: "mc", zone: "extins", tags: ["jazz"],
        q: "Feeding your clarinet into the EXT INs means…",
        options: [
          "Your playing becomes the excitation — the modal structure resonates to your breath and articulation",
          "The clarinet is simply mixed dry alongside the synthesized voice, the two sharing the output VCA",
          "Elements auto-tunes itself to the clarinet's pitch",
          "The internal exciters get louder to compete"
        ],
        a: 0,
        why: "This is Elements' second life: a resonator you play THROUGH. Long tones bloom into bowed glass; staccato tonguing strikes the bar. GEOMETRY chooses what instrument your horn is wearing tonight.",
      },
      {
        id: "el7", kind: "mc", zone: "contour", tags: [],
        q: "CONTOUR shapes…",
        options: [
          "The envelope of the exciter gesture — how the bow/blow/strike energy rises and falls per gate",
          "The master output EQ tilt",
          "The reverb's early reflections",
          "The pitch envelope applied to each note's attack — a short chirp that rises into the sustained fundamental"
        ],
        a: 0,
        why: "The gesture knob: percussive stabs at one end, slow swelling bows at the other. With GATE and STRENGTH patched from the rack, CONTOUR is the difference between a struck bell and a bowed one — same structure, different hand.",
      },
      {
        id: "elr1", kind: "recall", zone: "geo", tags: ["jazz", "ambient"],
        q: "Free recall: the clarinet-into-Elements ritual — horn to frozen cathedral.",
        ans: "Clarinet → preamp → BLOW EXT IN (phantom off for the ribbon). Zero the internal BOW/BLOW/STRIKE levels so only your audio excites. Choose the instrument: GEOMETRY for structure, BRIGHTNESS for material, DAMPING for ring. Play — long tones bloom, articulation strikes. SPACE past noon for the hall; at maximum, hit its CV input hard and the tail freezes: overdub yourself into a chord, then release.",
        why: "It's the deepest version of the accompanist idea in your rig: not an effect ON the clarinet but a body the clarinet inhabits. The freeze turns one horn into a choir of its own past.",
      },
      {
        id: "el8", kind: "mc", zone: "bow", tags: ["ambient"],
        q: "Raise BOW, BLOW, and STRIKE together. What kind of instrument results?",
        options: [
          "An impossible one — a breathy, bowed sustain with a mallet transient, all exciting one resonator",
          "The three cancel — bow and blow are phase-opposed by design, and strike splits the difference",
          "Three separate voices in unison, one per exciter, each with its own copy of the resonator",
          "A feedback loop — the exciter bus saturates and the module self-oscillates like a filter",
        ],
        a: 0,
        why: "Physical modeling's cheat over physics: a real string is bowed OR struck, but here all three energies pour into the same body simultaneously. The mix of exciters is as much the sound's identity as the resonator's GEOMETRY — orchestration inside a single note.",
      },
      {
        id: "el9", kind: "mc", zone: "mallet", tags: ["jazz"],
        q: "An LFO into FLOW does what to the blown exciter?",
        options: [
          "Scans through colors of noise like a wavetable — turbulent, shifting air instead of one static breath",
          "Changes only the blowing loudness — FLOW is the breath's VCA, per the exciter block diagram",
          "Detunes the resonator against the exciter, the wind-instrument equivalent of pulling a slide",
          "Gates the reverb's input so the air arrives in rhythmic puffs synced to the LFO",
        ],
        a: 0,
        why: "FLOW is the air's spectrum, and modulating it is weather: the breath component swirls from dark rush to thin hiss while the pitch holds still. Under a clarinet at the EXT IN it reads as a second, synthetic breath circling the real one.",
      },
      {
        id: "el10", kind: "mc", zone: "extins", tags: ["jazz"],
        q: "EXT IN 1 versus EXT IN 2 — the actual difference for your clarinet:",
        options: [
          "IN 1 is articulated like breath — diffused, enveloped, VCA'd; IN 2 is raw into the resonator",
          "IN 1 is mono into the left channel and IN 2 into the right — a plain stereo pair of audio inputs",
          "IN 1 is line level with padding and IN 2 modular level — the same path either way",
          "IN 1 excites the string models only, while IN 2 is reserved for the modal ones",
        ],
        a: 0,
        why: "IN 1 rides the blow path — diffusion, then the CONTOUR envelope, then the STRENGTH VCA — so external audio gets gated and shaped like an exciter: phrases, not drones. IN 2 skips all of it, straight into the resonator, always sounding. Articulated horn = IN 1; continuous drone through the body = IN 2.",
      },
      {
        id: "el11", kind: "mc", zone: "excv", tags: [],
        q: "The STRENGTH CV input is best described as…",
        options: [
          "A VCA on the excitation — 3dB per volt, up to ±15dB of boost or cut",
          "A resonator drive — positive voltage overloads the model into rattle",
          "A crossfade between the three exciters, swept bottom to top by CV",
          "A brightness tilt on whichever exciter is currently the loudest one",
        ],
        a: 0,
        why: "This is the velocity input the panel never labels as one: Marbles' Y or a sequencer's accent lane into STRENGTH gives per-note dynamics across every exciter at once. Positive boosts, negative attenuates — expression as voltage, ahead of the physics.",
      },
      {
        id: "el12", kind: "mc", zone: "coarse", tags: [],
        q: "COARSE and FINE divide the pitch job how?",
        options: [
          "COARSE steps semitones across 5 octaves; FINE sweeps ±2 semitones freely",
          "COARSE sweeps continuously; FINE steps in precise one-cent increments",
          "COARSE picks the octave only; FINE covers the twelve semitones within",
          "COARSE tracks V/OCT scaling; FINE trims the resonator's stretch factor",
        ],
        a: 0,
        why: "Semitone quantization on COARSE means by-hand transposition lands in tune; FINE handles the beating and detune work between. The FM CV input is the second modulation path, and its attenuverter has an exponential taper — barely off center is a whisper of depth, which is exactly what vibrato wants.",
      },
      {
        id: "el13", kind: "mc", zone: "posE", tags: ["ambient"],
        q: "POSITION at dead center makes the tone go hollow because…",
        options: [
          "Even harmonics cancel by symmetry — the square-wave/PWM effect in physics form",
          "The exciters collide in antiphase there, thinning the drive into the model",
          "The two virtual microphones sit coincident, collapsing the stereo image",
          "The model damps its fundamental at center, leaving overtones exposed",
        ],
        a: 0,
        why: "Striking the exact middle of a string mutes every even mode — the same math as a 50% pulse wave, which is why the knob feels like PWM or a phaser's comb. Moving off-center re-voices the instrument continuously: one more axis of instrument design, and a prime CV destination.",
      },
      {
        id: "el14", kind: "mc", zone: "geo", hard: true, tags: [],
        q: "Elements 'won't tune right' on most GEOMETRY settings. The manual's explanation:",
        options: [
          "Only one GEOMETRY position is truly harmonic — marked by a virtual notch",
          "The resonator retunes only at note-on, so knob moves land a note late",
          "GEOMETRY detunes by design past noon; the lower half tracks correctly",
          "V/OCT is ignored in modal mode; tracking belongs to the string models",
        ],
        a: 0,
        why: "Inharmonic spectra — bells, plates, buckets — track your CV perfectly yet read as ambiguous pitch, like naming the note of a cymbal. The single harmonic position has a virtual notch so your fingers can find it. Everything else isn't mistuned; it's a bell being a bell.",
      },
      {
        id: "el15", kind: "mc", zone: "timbres", tags: [],
        q: "The three small TIMBRE knobs, one per exciter, control…",
        options: [
          "Bow granularity, blow granulation rate, and strike brightness/speed",
          "Bow tuning offset, blow filter slope, and strike stereo placement",
          "Attack times for each exciter's own private amplitude envelope",
          "How much of each exciter bleeds directly to the main output jack",
        ],
        a: 0,
        why: "Each family gets a material control: the bow's smoothness versus scratch, the pitch and grain rate of the breath noise, the speed and brightness of the mallet's impact. Combined with MALLET and FLOW, the exciter section is its own synthesizer before the resonator ever speaks.",
      },
      {
        id: "el16", kind: "mc", zone: "bow", tags: [],
        q: "BOW is 'more than a mere gain,' says the manual, because raising it…",
        options: [
          "Simulates bow pressure — the sound gets brighter and noisier, not just louder",
          "Extends the bow stroke's travel length, holding the excitation open longer per gate",
          "Widens the contact area, exciting more of the resonator's lower modes",
          "Adds rosin squeak samples layered above the synthesized friction noise",
        ],
        a: 0,
        why: "Press harder, get grit — the physical model responds like the physical act. STRIKE has its own fine print: past 2 o'clock the percussive signal starts BLEEDING straight onto the main output as well as into the resonator, which is where the extra bite on hard hits comes from.",
      },
      {
        id: "el17", kind: "mc", zone: "play", tags: [],
        q: "Holding the PLAY button is exactly equivalent to…",
        options: [
          "A positive gate at GATE — strike fires, and the envelope unveils bow and blow",
          "A latched drone switch — the resonator self-oscillates until pressed again",
          "A calibration tap — one press per reference voltage during the procedure",
          "A SPACE freeze — the reverb tail holds for as long as the button is down",
        ],
        a: 0,
        why: "Gate-high does two things at once: the strike generator fires its impulse immediately, while the CONTOUR envelope progressively opens the bow and blow paths. PLAY is just that gate under a thumb — audition button, ratchet source, and (held five seconds with all attenuverters at minimum) the calibration handshake.",
      },
      {
        id: "el18", kind: "mc", zone: "contour", tags: [],
        q: "CONTOUR's envelope actually shapes…",
        options: [
          "Bow and blow only — strike keeps its own percussive envelope regardless",
          "All three exciters equally — one master articulation for the voice",
          "The resonator's decay — it is DAMPING's fine control, not an envelope",
          "The reverb send — SPACE's bloom rides it while the dry stays steady",
        ],
        a: 0,
        why: "The knob interpolates preset shapes — short ADs lengthening into slow ADSRs, fading into quick ARs — applied to the sustaining exciters. Strike is impulsive by nature and needs no envelope. Worth re-learning if you assumed one knob articulated everything: the mallet hits on the gate, the breath and bow bloom after it.",
      },
      {
        id: "el19", kind: "mc", zone: "pitchio", hard: true, tags: [],
        q: "After calibrating Elements, the manual says to move one attenuverter. Why?",
        options: [
          "All-at-minimum plus a held PLAY is the calibration handshake — don't leave it armed",
          "The stored tracking slope references the attenuverter positions from calibration time",
          "A parked attenuverter row confuses the normalization detector at boot",
          "The final calibration constant only writes on the next attenuverter move",
        ],
        a: 0,
        why: "The procedure: attenuverters to 7 o'clock, hold PLAY five seconds, feed 1V, press PLAY, feed 3V, press PLAY. Leave the row parked at minimum and an idle five-second PLAY hold — a drone gesture — re-enters calibration by accident and mislearns from whatever is patched. One nudged knob is the safety.",
      },
    ],
  },
  {
    id: "mimeophon",
    name: "Make Noise Mimeophon",
    maker: "Make Noise + soundhack",
    kind: "Stereo multi-zone color audio repeater",
    items: [
      {
        id: "loc-mp-hold", kind: "locate", fine: true, zone: "holdb", tags: ["ambient"],
        q: "Precision: tap HOLD — the button that stops time without destroying it.",
        why: "Bottom center, ringed by its own spiral. HOLD freezes the repeats non-destructively: no sound enters or exits the feedback path, but every other control stays live, so you can Zone-travel and re-Color a loop and always come back to it intact.",
      },
      {
        id: "loc-mp-mu", kind: "locate", fine: true, zone: "mu", tags: [],
        q: "Precision: tap the µ (microRate) input.",
        why: "Bottom of the center column, marked only by the µ glyph. This is the dedicated doppler input — unattenuated, ±3V — and in Zone 0 it tracks 1V/oct, which is how the Mimeophon moonlights as a Karplus-Strong voice.",
      },
      {
        id: "loc-mp-tempo", kind: "locate", fine: true, zone: "tempo", tags: ["idm"],
        q: "Precision: tap TEMPO — the unlabeled jack wearing concentric circles.",
        why: "Bottom-left cluster, top jack. Clock it (0.25–50 Hz) and Rate stops being a knob that smears pitch and becomes a division/multiplication selector. Two pulses are enough to establish a tempo — it even works as tap tempo.",
      },
      {
        id: "mp1", kind: "mc", zone: "zonectl", tags: [],
        q: "What is a Zone, and what is the module doing with the Zones you're NOT in?",
        options: [
          "One of 8 nested time ranges — and audio is always being written into ALL of them",
          "One of 8 separate, isolated buffers — only the currently selected Zone is ever being recorded into",
          "A preset slot storing knob positions",
          "A stereo width setting from mono to super-wide"
        ],
        a: 0,
        why: "Zones run from under 2 ms (Zone 0) to almost 42 s (Zone 7), each nested inside the next. Because everything is written to every Zone all the time, switching up to a big Zone can unearth what you played minutes ago — the module remembers more than it plays.",
      },
      {
        id: "mp2", kind: "mc", zone: "rate", tags: [],
        q: "Turning RATE smears pitch, doppler-style. When does Rate movement become clean, pitch-free switching?",
        options: [
          "When a clock is patched to TEMPO — Rate then crossfades between divisions with no doppler",
          "When Repeats sits below noon, where the buffer is short enough to hide the pitch smears",
          "Never — doppler is inherent to the tape-style design; clean switching is what Zones are for",
          "When both FLIP and HOLD are lit, which freezes the read head and lets Rate jump freely",
        ],
        a: 0,
        why: "Unclocked, Rate is continuous and tape-like: changes leave pitch traces in the repeats. Clocked, the Mimeophon switches between tempo divisions via slewless crossfade — instant, doppler-free. Same knob, two personalities; µRate stays continuous either way, so you keep doppler on tap.",
      },
      {
        id: "mp3", kind: "mc", zone: "repeats", hard: true, tags: ["ambient"],
        q: "REPEATS goes from one echo up past ∞. Engage HOLD, and the same knob now does what?",
        options: [
          "Sets the START POINT of the held repeat within the current Zone",
          "Nothing at all — the Repeats knob is locked out while the HOLD light is lit",
          "Sets output volume of the held loop",
          "Crossfades between held and live signal"
        ],
        a: 0,
        why: "While HOLD is engaged, repeat count is meaningless — nothing new is being written. So the knob is reassigned: it scrubs the start point of the frozen material. Freeze a phrase, then turn REPEATS to walk through different slices of it.",
      },
      {
        id: "mp4", kind: "mc", zone: "color", tags: [],
        q: "Where does COLOR sit when you want repeats closest to uncolored — and what lives on either side?",
        options: [
          "~3:00 is unity; darker echo/BBD/tape territory below it, thin sizzling early-digital above",
          "Noon is unity; a low-pass filter opens to the left and a high-pass filter opens to the right",
          "Fully clockwise is unity; everything below rolls off highs the way generations of tape do",
          "Unity moves with the current Zone — larger rooms shift the neutral point clockwise",
        ],
        a: 0,
        why: "The manual's map: darkest oil-can echo, warm BBD, mid-crunch BBD, tape, crisp clean, then thin early-digital sizzle. Unity at about 3:00 — so most of the knob's travel is flavors of degradation, and Color modulation is cumulative: it keeps re-filtering each pass through the feedback loop.",
      },
      {
        id: "mp5", kind: "mc", zone: "halo", tags: ["ambient"],
        q: "HALO is named for a printing flaw — excess ink bleeding around printed edges. At maximum, the halos do something extra:",
        options: [
          "They get injected into the feedback path along with the repeats — echoes of the blur of echoes",
          "They switch from stereo to mono, gathering the smear into the center for the final build",
          "They mute the dry signal entirely, a wet-only mode the manual calls 'full halo'",
          "They hard-pan alternately left and right, doubling as a ping-pong effect at the extreme",
        ],
        a: 0,
        why: "Halo smears sound around the edges of each repeat in stereo. Push it toward max and the smear itself enters the feedback network for further copying — echoes of the blur of echoes. Color sets the halo's timbre, so the two knobs are always in conversation.",
      },
      {
        id: "mp6", kind: "mc", zone: "color", hard: true, tags: ["idm"],
        q: "SKEW: press versus HOLD the button. What's the difference?",
        options: [
          "Press skews L/R Rates apart; hold engages Ping Pong (unskewed) or Swap (skewed)",
          "Press is a momentary skew that relaxes on release; holding latches the same amount permanently",
          "Press skews the rates; holding resets the skew to zero and re-syncs the two channels",
          "Press affects Rate only; holding transfers the skew amount onto Color for tilted repeats",
        ],
        a: 0,
        why: "Pressed, one channel's Rate rises while the other falls — instant stereo divergence. Held with channels unskewed, you get Ping Pong: inputs sum to mono and repeats bounce L↔R. Held while skewed, you get Swap: the feedback paths trade sides. The Zone Window flashes to tell you either is on.",
      },
      {
        id: "mp7", kind: "mc", zone: "gates", hard: true, tags: ["idm"],
        q: "FLIP in Zones 0 or 1 doesn't give tidy reversed audio. The manual's name for what you get instead:",
        options: [
          "Total Protonic Reversal — the buffer flips every 70 samples",
          "Retrograde Cascade — repeats reverse one Zone at a time",
          "Mirror Fold — the stereo field inverts",
          "Phase Collapse — the channels cancel"
        ],
        a: 0,
        why: "In medium and large Zones, FLIP plays your material backwards. In the two smallest, reversing every 70 samples is a distortion all its own — Total Protonic Reversal — and audio-rate gates into FLIP IN there turn it into a mangler you can sculpt with Color and Halo.",
      },
      {
        id: "mp8", kind: "mc", zone: "io", tags: [],
        q: "The input-gain ritual: Mix fully counterclockwise, then hold FLIP + HOLD together. The Zone Window shows:",
        options: [
          "Blue −3dB · Green unity · Orange +3dB · Red +6dB",
          "A VU meter of the input level",
          "The firmware version as a color code",
          "Nothing — gain is set by an internal trimmer"
        ],
        a: 0,
        why: "Four gain options, color-coded, monitored live while you hold both buttons; release to keep your pick. The manual's advice is to stay at unity (green) unless a boost or cut is genuinely needed — boosted modular-level signals will clip. Since firmware mp82 the setting survives power-off.",
      },
      {
        id: "mp9", kind: "mc", zone: "io", tags: ["jazz"],
        q: "Only the L[M] input is patched. What's happening on the R side?",
        options: [
          "R is normalled to L — mono in, and Skew/Halo/Ping Pong render it stereo out",
          "The R channel stays silent until patched; the Mimeophon treats every input strictly independently",
          "R auto-generates an inverted copy of L for width, the same trick the Erbe-Verb's outputs use",
          "The module halves its rate resolution to process the single channel at double quality",
        ],
        a: 0,
        why: "Mono-to-stereo is the default posture: one cable in, both outputs live. Skew splits the repeat rates, Halo smears the space between them. Or run dual-mono — a second signal into R with Skew for two independent delay lines that share one set of knobs.",
      },
      {
        id: "mpr1", kind: "recall", zone: "gates", tags: ["ambient", "idm"],
        q: "Free recall: the tempo-locked dub ritual — from clock to wash and safely back.",
        ans: "Mult your system clock to TEMPO so Rate becomes clean division-picking (1/1 near 12:30). Zone 3–5, Repeats around noon, Color and Halo to taste — then ride REPEATS toward full clockwise and past ∞ so the feedback blooms into a wash, and ease it back down before it swallows the mix. FLIP for a backwards passage; HOLD to freeze the best bar and Zone-travel with it, Repeats scrubbing the start point.",
        why: "Every panel section gets touched: clock discipline from TEMPO, structure from Zone/Rate, danger from Repeats, character from Color/Halo, and the two time-machine buttons. It's the Strega chain's time half — dirt first, then this, and the repeats echo finished sound.",
      },
      {
        id: "mp10", kind: "mc", zone: "zonectl", hard: true, tags: ["idm"],
        q: "Why does jumping Zones mid-groove never throw the echoes out of time?",
        options: [
          "Every Zone's range is exactly 2, 4, or 8 times its neighbor's, and adjacent Zones overlap — repeats land on related divisions",
          "The Zones quietly resync to the next downbeat whenever the Zone knob or its CV crosses a boundary, per the sync appendix",
          "It does throw them out of time — the trick is riding µRate to bend the repeats back into the pocket",
          "Zone changes crossfade over exactly one repeat, so the old echo always hands off to the new one",
        ],
        a: 0,
        why: "The ranges are engineered: Zones 2–7 each overlap their neighbor by 50%, and every boundary is a power-of-two relationship. Zones 0 and 7 are the wild ones — each spans 16× (Zone 0 is a 4-octave Karplus playground) where the middle Zones span 4×. Time travel with a seatbelt.",
      },
      {
        id: "mp11", kind: "mc", zone: "io", tags: ["idm"],
        q: "Dual-mono: a drum bus into L, a synth into R, taking both outputs separately. What still leaks between them?",
        options: [
          "Halo and Ping Pong — both push some repeats of each input to the OPPOSITE output; Skew stays clean per side",
          "Nothing — the two channels are fully isolated, which is what makes the dual-mono patch reliable",
          "Everything — the two inputs are summed to mono ahead of the buffer; any apparent separation is an illusion of panning",
          "Only the dry signals cross over; the wet paths are hard-panned by the output mixer design",
        ],
        a: 0,
        why: "The manual blesses dual-mono — two delay lines sharing one set of knobs, with Skew giving each side its own Rate — but warns that Halo's stereo smear and Ping Pong's bouncing deliberately cross the streams. Isolation purists keep both off; everyone else calls the bleed glue.",
      },
      {
        id: "mp12", kind: "mc", zone: "gates", tags: ["idm"],
        q: "The RATE Output jack, with SKEW engaged, emits…",
        options: [
          "An OR of both channels' clocks — a dual divider/multiplier for the rack",
          "The left channel's clock alone — the right one stays internal to it by design",
          "A random pulse stream, dithered between the two channel rates",
          "A gate held high while the two rates disagree, low when aligned",
        ],
        a: 0,
        why: "The delay clocks the system back: 0/8V pulses at the current Rate, and with the channels skewed you get two interleaved tempos on one jack. Documented self-patches: Rate Out into FLIP In for auto-reversing repeats, Rate Out into TEMPO In to cancel its own doppler. One caveat — at Zone 0 and fast Zone 1 rates the pulses blur into a stuck HIGH.",
      },
      {
        id: "mp13", kind: "mc", zone: "rate", tags: ["idm"],
        q: "Clocked via TEMPO, where does 1/1 sit on the RATE knob — and what surrounds it?",
        options: [
          "About 12:30 — ×2 at full CCW down to /2 at full CW, fractions between",
          "Fully CCW — divisions only from there, doubling with each detent up",
          "Exactly noon — with ±3 octaves of pure powers of two on either side",
          "Wherever the clock arrived — the knob re-centers on each new tempo",
        ],
        a: 0,
        why: "The in-between ratios are the good stuff: 1¼, 1⅓, 1½, 1⅔, 1¾ against the beat, with Zones shifting the whole map by powers of two. TEMPO even auto-selects the most appropriate Zone — and an established tempo PERSISTS after the clock stops, until the Rate knob itself is moved. That persistence is what makes tap tempo work.",
      },
      {
        id: "mp14", kind: "mc", zone: "zonectl", hard: true, tags: ["ambient"],
        q: "The actual Karplus-Strong recipe, per the manual:",
        options: [
          "Zone 0, Rate full CW, pluck into L — Repeats sets decay, pitch CV to µRate",
          "Zone 7, Rate at noon, noise into R — Halo sets decay, pitch CV to Zone",
          "Zone 0, Rate full CCW, sine into L — Color sets decay, pitch CV to Rate",
          "Zone 1, clocked fast, click into R — Mix sets decay, pitch CV to Repeats",
        ],
        a: 0,
        why: "A Maths pluck excites the micro-buffer, Repeats around 1:00 is the string's decay, and µRate tracks 1V/oct in Zone 0 — a playable plucked string. The pro flourish: mult the pitch CV into Color as pseudo keyboard tracking, so higher notes get brighter the way real strings do.",
      },
      {
        id: "mp15", kind: "mc", zone: "rate", tags: ["ambient"],
        q: "The µRate input changes personality by Zone:",
        options: [
          "1V/oct in Zone 0, linear elsewhere — and Skew inverts it on the right",
          "1V/oct everywhere — Zone only rescales the buffer, never the tracking",
          "Linear in Zone 0, exponential above — matching each Zone's time span",
          "Disabled in Zone 0 to protect tuning; active in Zones 1 through 7",
        ],
        a: 0,
        why: "Zone 0 is where melodies live (hence Karplus tuning); Zones 1–7 read µRate linearly — and with Skew on, the right channel sees it INVERTED. That inversion is the manual's stereo-chorus recipe: a slow bipolar LFO (≤10Hz) into µRate, Skew engaged, channels detuning in opposite directions.",
      },
      {
        id: "mp16", kind: "mc", zone: "io", tags: [],
        q: "With a signal patched into MIX CV, the Mix knob becomes…",
        options: [
          "The attenuator for that CV — a combo pot, like the FM depth on the XPO",
          "A minimum-mix floor sitting beneath whatever the control voltage requests above it",
          "Inert — the CV owns the crossfade until the cable comes back out",
          "A lag control, slewing the CV's moves for click-free mix changes",
        ],
        a: 0,
        why: "The jack is normalled to 8V, which is why the knob works alone. The housekeeping gesture nearby (mp70 firmware onward): Mix AND Repeats both fully counter-clockwise clears every Zone's buffer at once — the between-songs eraser for a module that is otherwise always recording.",
      },
      {
        id: "mp17", kind: "mc", zone: "rate", tags: [],
        q: "You toggle SKEW off, yet the channels stay skewed. Because…",
        options: [
          "Skew persists once set — clear it by toggling SKEW with Rate unmodulated",
          "The button only disarms NEW skew; existing offsets decay over a minute",
          "A µRate signal is holding the offset; unpatching it re-locks the pair",
          "Zone 0 latches skew permanently; other Zones release it when toggled",
        ],
        a: 0,
        why: "Unlit SKEW means Rate moves both channels in tandem again — WITH the frozen offset baked in, which is sometimes exactly the wide setting you wanted to keep. The deliberate clear: toggle SKEW on and off while Rate sits unmodulated. Fine print: in Zones 0–1 one side can bottom out its rate before the knob's minimum.",
      },
      {
        id: "mp18", kind: "mc", zone: "zonectl", tags: ["ambient"],
        q: "In Zone 0's feedback territory, loud input transients can do something unexpected:",
        options: [
          "SUPPRESS the ringing as well as excite it — dynamics steer the feedback",
          "Detune the resonance briefly sharp for a moment while the small buffer overloads",
          "Freeze the buffer briefly, exactly as if HOLD had been tapped",
          "Trip Ping Pong on their own, bouncing the transient hard left",
        ],
        a: 0,
        why: "The micro-buffer's feedback interacts with what enters it — a hit can damp the previous ring, so envelope-shaping the input becomes an expressive control, not just gain staging. Nearby settings worth having: Filter-Verb (Zone 0, Repeats and Rate CCW, Mix CW, Color+Halo as filter-plus-air) and Flip the Script (FLIP held, vocals reversed but keeping their cadence).",
      },
    ],
  },
  {
    id: "morphagene",
    name: "Make Noise Morphagene",
    maker: "Make Noise + soundhack",
    kind: "Tape & microsound machine",
    items: [
      {
        id: "loc-mg-eosg", kind: "locate", fine: true, zone: "eosg", tags: ["idm"],
        q: "Precision: tap EOSG — the gate output that tells the rest of the rack where the loop is.",
        why: "Bottom center. It fires at the end of every Splice or Gene, so it speeds up as Gene-Size shrinks or Morph rises. Since Gene length is a function of time, not samples, it stays a steady clock even while you bend Vari-Speed.",
      },
      {
        id: "loc-mg-play", kind: "locate", fine: true, zone: "play", tags: [],
        q: "Precision: tap the PLAY gate input.",
        why: "Bottom-left, wearing the triangle. Normalled HIGH, which is why everything loops by default. The check happens at the end of each Gene or Splice — gate low and playback stops there; a fresh gate retriggers from the start point, which is wherever SLIDE says it is.",
      },
      {
        id: "loc-mg-sos", kind: "locate", fine: true, zone: "sosk", tags: ["ambient"],
        q: "Precision: tap S.O.S. — the knob that decides what gets recorded.",
        why: "Top center. Full counterclockwise records only the live input; full clockwise plays back only the loop. Everything between is Sound-On-Sound layering — and unpatched live input turns it into a voltage-controlled crossfader or a VCA for the loop.",
      },
      {
        id: "mg1", kind: "mc", zone: "varispeed", tags: [],
        q: "Where does Vari-Speed play back at ORIGINAL speed and pitch?",
        options: [
          "~2:30 going forward, ~9:30 in reverse — the activity window lights green at both",
          "12:00 exactly — dead center is unity, mirroring the Vari-Speed of classic tape decks",
          "Fully clockwise — it only slows down from there",
          "Anywhere — speed is set by the clock input, not the knob"
        ],
        a: 0,
        why: "12:00 is a full stop (red window), and speed rises in either direction from there — forward clockwise, reverse counterclockwise. Green marks 1/1, baby blue an octave up, peach an octave down. Range is lopsided on purpose: about 12 semitones up but 26 down.",
      },
      {
        id: "mg2", kind: "mc", zone: "varispeed", hard: true, tags: ["ambient"],
        q: "You overdub while playback runs reversed and an octave down. What lands in the recording?",
        options: [
          "Exactly what you heard — recording runs at constant speed, so audible playback mods get baked in",
          "The dry input only — modulation never records, which is what makes overdubs safe to improvise",
          "Nothing — recording is disabled whenever Vari-Speed is off 1/1, to protect the splice grid",
          "The new audio pitched inversely, so it lands correct when playback returns to normal speed",
        ],
        a: 0,
        why: "Recording and playback are independent: recording always runs at constant speed and direction, so whatever mangling you're hearing is preserved. The manual calls it two machines in one box — a modulated player and a straight recorder. What you hear is what you get.",
      },
      {
        id: "mg3", kind: "mc", zone: "genesize", tags: [],
        q: "Gene-Size defines the Gene in units of…",
        options: [
          "Time — so the Gene's length is independent of Vari-Speed",
          "Samples — so that faster playback yields proportionally shorter Genes",
          "Splices — it subdivides by marker count",
          "Percent of the Reel"
        ],
        a: 0,
        why: "A Gene is a constant slice of time, not a sample count. Crank Vari-Speed and the Gene still lasts as long — which is why EOSG can clock your rack while playback speed is being modulated, and why Genes can cut across the source's rhythm to make new ones.",
      },
      {
        id: "mg4", kind: "mc", zone: "morphz", tags: ["ambient"],
        q: "The Morph journey, counterclockwise to clockwise:",
        options: [
          "Gaps between Genes → seamless at ~9:00 → 2 and 3 overlapping Genes → random pitch-UP and panning past ~2:30",
          "Dry → chorus → flanger → reverb — the classic modulation-effects ladder, advancing one effect per quarter turn",
          "Forward → reverse → random direction — Morph is the playback-direction lottery knob",
          "Mono → stereo → randomly panned — a width control that happens to live in the tape section",
        ],
        a: 0,
        why: "Fully counterclockwise is pointillism — silence between Genes. Around 9:00 they loop seamlessly (opposing activity window turns amber at integers). Keep going and instances stack 2/1, then 3/1, then the module starts randomly pitching Genes upward and spreading them across the field.",
      },
      {
        id: "mg5", kind: "mc", zone: "clocks", hard: true, tags: ["idm"],
        q: "A clock at CLK IN does two very different jobs, split by the Morph knob. What are they?",
        options: [
          "Morph low: Gene Shift — clock steps through Genes · Morph high: Time Stretch — Vari-Speed becomes pitch without speed",
          "Morph low: the clock synchronizes recording start points — bar-aligned · Morph high: the clock re-syncs playback restarts — to the next downbeat",
          "It always simply retriggers the current Splice — the Morph knob only shapes the retrigger's fade",
          "Morph low: halves the incoming rate · Morph high: doubles it, a clock modifier for the EOSG",
        ],
        a: 0,
        why: "With Gene-Size below full Splice: Morph at ~11:00 or lower (red window) makes each pulse jump to the next Gene — Synchronous Granulation. Morph above 2/1 (blue window) enters Time Stretch, where the clock owns the timeline and Vari-Speed turns into a pitch control that doesn't change speed.",
      },
      {
        id: "mg6", kind: "mc", zone: "organize", tags: [],
        q: "You turn ORGANIZE mid-phrase. When does the newly-selected Splice actually start?",
        options: [
          "When the current Splice or Gene reaches its end — Organize is patient by design",
          "Instantly, cutting the current audio mid-word the way the Shift button's gate input does",
          "On the next pulse at CLK IN, which is what the manual means by 'quantized navigation'",
          "Only once you also press Shift to confirm — Organize alone just previews the target",
        ],
        a: 0,
        why: "Organize (and Shift) wait for the end of the current Splice/Gene, firing the EOSG on the way out — that's what keeps re-organized loops musical instead of glitchy. Its CV range is 0–5V on purpose: sized for sequencers like René or Pressure Points. And the knob always overrides Shift.",
      },
      {
        id: "mg7", kind: "mc", zone: "buttons", tags: [],
        q: "Record into a brand-new Splice at the end of the Reel — versus overdubbing into the current one. The moves:",
        options: [
          "New Splice: hold REC, press SPLICE · Current Splice (Time Lag Accumulation): just press REC",
          "New Splice: double-tap REC quickly · Current: hold REC through one full loop of playback",
          "New Splice: press SPLICE alone at the loop point · Current: press REC exactly twice",
          "Both need SHIFT held first — the record combos all live behind the shift layer",
        ],
        a: 0,
        why: "Plain REC on an existing Splice is Time Lag Accumulation — layering onto the loop as it replays, with S.O.S. deciding the live/loop blend. Hold-REC-press-SPLICE appends a fresh Splice instead. Single-button actions trigger on RELEASE, which is what lets the combos exist without misfires.",
      },
      {
        id: "mg8", kind: "mc", zone: "buttons", tags: [],
        q: "Your source is way too quiet for the modular world. The Morphagene's built-in fix:",
        options: [
          "Hold REC, press SHIFT — Auto-Leveling analyzes the input and normalizes the gain",
          "Trim the input gain pot on the rear PCB, the one adjustment the manual sends you inside for",
          "Record the source eight times with S.O.S. at noon; the layers sum up to modular level",
          "There is none — the Morphagene expects you to level everything upstream at the mixer",
        ],
        a: 0,
        why: "There's no analog input gain at all: leveling is a measurement. Hold REC and tap SHIFT while sound plays — keep holding for a 'rolling listen' — and the module normalizes toward 10Vpp. Re-run it whenever you swap between line and modular sources, or the mic ritual gets ruined by a whisper-quiet capture.",
      },
      {
        id: "mg9", kind: "mc", zone: "shiftsd", hard: true, tags: [],
        q: "What exactly lives on the microSD card?",
        options: [
          "Reels as mg1.wav…mgw.wav — 32-bit float 48kHz stereo, ≤2.9 min, splice markers as standard .wav markers",
          "A proprietary .mrp database that only the module can read, which is why backups need the copy ritual",
          "Just settings and calibration; the audio itself lives in internal flash and never leaves the module",
          "Rendered stems of each Splice as separate files, one folder per Reel, ready for the DAW",
        ],
        a: 0,
        why: "Reels are ordinary .wav files (FAT32 card, root directory) and Splice markers are standard .wav markers — Reaper or Audacity can build or edit them. The module is ALWAYS writing your latest takes to the card, and a flashing SHIFT button means the card is busy: not the moment to pull it.",
      },
      {
        id: "mgr1", kind: "recall", zone: "buttons", tags: ["ambient", "jazz"],
        q: "Free recall: capture a phrase and grow it into a new instrument — the full Morphagene ritual.",
        ans: "Auto-Level first (hold REC, tap SHIFT while playing). Record the phrase — hold REC, press SPLICE for a fresh Splice. Chop it: tap SPLICE at musical moments to drop markers. Explore: Organize picks the chunk, Gene-Size shrinks the window into grains, Slide scrubs, Morph stacks and smears, Vari-Speed bends speed and direction. When the mangling sings, hold REC + press SPLICE again — the performance prints into a new Splice, because what you hear is what you get. Reset to the init settings for clean 1/1 playback of your new sound.",
        why: "It's the whole machine in one loop: tape moves (record, splice, overdub) feeding microsound moves (genes, slide, morph), then the output recaptured as source. The clarinet phrase you played this morning comes back as a texture you couldn't have written.",
      },
      {
        id: "mg10", kind: "mc", zone: "io", hard: true, tags: ["ambient"],
        q: "During Sound-On-Sound, playback can run in REVERSE while you record. What does that make possible?",
        options: [
          "Two sounds playing in opposite directions in one Splice — it records forward while playing you backward",
          "Nothing — engaging record forces playback forward, which is why reverse overdubs need two passes",
          "Automatic palindrome loops — the machine mirrors whatever you record into a forward-back pair",
          "It erases the previous layer; reverse playback and S.O.S. layering are mutually exclusive",
        ],
        a: 0,
        why: "The Morphagene never records in reverse — but it happily plays in reverse while recording, so your new forward layer lands on top of a backwards one. Overdub against a reversed, pitched-down copy of yourself and the Splice contains both time directions at once.",
      },
      {
        id: "mg11", kind: "mc", zone: "buttons", hard: true, tags: ["idm"],
        q: "Patch EOSG back into the SPLICE gate input. The manual endorses this — with a warning. What happens?",
        options: [
          "Automatic quasi-random micromontage — each window's end drops a new marker; watch the 300-Splice cap and uneven pileups",
          "A feedback screech — the gate output couples into the audio path through the splice bus",
          "A perfectly regular grid of markers, exactly one per Gene — the documented preparation step for Time Stretch mode",
          "Nothing — the Splice input ignores the module's own outputs to prevent exactly this patch",
        ],
        a: 0,
        why: "Self-patching the end-of-gene gate into the splice-marker input makes the machine chop itself while Slide and Organize wander — instant, evolving micromontage. The caveat is bookkeeping: 300 Splices maximum, and markers can crowd one end of the Reel. Perform it, then prune.",
      },
      {
        id: "mg12", kind: "mc", zone: "cvout", tags: ["ambient"],
        q: "The Morphagene's CV OUT jack carries…",
        options: [
          "An envelope follower — 0–8V rising with the audio outputs' loudness",
          "The current Splice position as voltage, one full sweep per Splice",
          "A copy of the Morph knob's value, for ganging a second module",
          "End-of-Gene ramps at all times, regardless of the options file",
        ],
        a: 0,
        why: "The tape machine describes its own dynamics: patch it downstream (Echophon Freq, Erbe-Verb Depth) so effects breathe with the material, or straight back into the Morphagene's own CV inputs for self-listening feedback. Higher Morph steadies the reading; the cvop option can repurpose the jack into a Gene-timed ramp.",
      },
      {
        id: "mg13", kind: "mc", zone: "buttons", tags: [],
        q: "The Splice-marker surgery kit, correctly listed:",
        options: [
          "Shift+Splice merges with the next; held 3s it deletes ALL markers; Shift+REC deletes the audio",
          "Shift+Splice splits at the playhead; held 3s it duplicates the Splice; Shift+REC undoes one edit",
          "Shift+Splice reverses the Splice; held 3s it normalizes levels; Shift+REC bounces to a new Reel",
          "Shift+Splice arms crossfading; held 3s it re-sorts the markers; Shift+REC prints the Gene stack",
        ],
        a: 0,
        why: "Plus the nuclear option — Shift+hold REC 3 seconds clears the whole Reel. Two safety rules: the deletes are BLOCKED while a clock sits in the Play input, and never edit while the Shift button is flashing (the SD card is busy; interrupting can lose material). Prune between takes, not during them.",
      },
      {
        id: "mg14", kind: "mc", zone: "reel", tags: [],
        q: "Reel Mode — hold Splice, press REC — turns Organize into…",
        options: [
          "A Reel selector across up to 32 on the card — with its CV unpatched",
          "A page selector for the options.txt file's eight firmware settings",
          "A crossfader auditioning two Reels before committing to either",
          "A per-Reel gain trim, matching levels across the whole library",
        ],
        a: 0,
        why: "The library layer: S.O.S. clockwise previews the highlighted Reel, the pink/white-flashing final slot creates a NEW Reel on exit, and Shift+REC in Reel Mode deletes one. The stealth backup: mounting an SD card copies the current Reel onto it. No card at all means one Reel and no Reel Mode.",
      },
      {
        id: "mg15", kind: "mc", zone: "clocks", tags: ["idm"],
        q: "With a clock in CLK IN, pressing REC makes the button strobe. It's telling you…",
        options: [
          "Recording is armed and waiting for the next pulse — bar-tight punch-in",
          "The clock is too fast for Time Stretch and is being internally halved",
          "The SD card is buffering; recording begins when the strobe settles",
          "Record and Play are both clocked, which the firmware disallows",
        ],
        a: 0,
        why: "Clock-quantized recording: start AND stop land on pulses, which is how live loops come out bar-length without rehearsal. The REC gate input (≥2.5V) toggles recording remotely for full automation. Time Stretch has its own clock bounds: one pulse per 3.5 seconds or faster, compression topping out near 18Hz.",
      },
      {
        id: "mg16", kind: "mc", zone: "varispeed", hard: true, tags: ["ambient"],
        q: "During Sound-on-Sound layering (TLA), forward Vari-Speed BELOW unity gradually…",
        options: [
          "Erodes the signal — each generational pass loses material until it fades",
          "Sharpens the signal — the repeated interpolation passes add correlated energy",
          "Stacks sub-octaves — every pass folds a copy an octave further down",
          "Widens the stereo field — the layers decorrelate a little per pass",
        ],
        a: 0,
        why: "Tape-loop physics in firmware: off-unity playback during overdub re-records the material shifted, and generations drift out of the machine's range — at extremes (Vari-Speed off 1/1 or Morph past ~2:30) layers pitch themselves into oblivion. Also: only the Splice active when recording STARTS gets written during TLA.",
      },
      {
        id: "mg17", kind: "mc", zone: "shiftsd", hard: true, tags: [],
        q: "The options.txt setting that matters most in a pitched rig — vsop — gives you…",
        options: [
          "1V/oct Vari-Speed tracking, once the attenuverter is calibrated for it",
          "Instant Organize response, skipping the wait for the Splice to end",
          "Smoothed Gene windows, trading transient snap for cleaner clouds",
          "Swapped record combos, so new-Splice recording can be automated",
        ],
        a: 0,
        why: "Melodies played on tape speed — René sequencing the Morphagene's pitch. The others on the card are real too (omod IS instant Organize, gnsm IS smooth windows, rsop IS the swapped combos), and two more deserve note: inop=1 turns the module into a single-repeat granular delay, and mcr1–3 retune Morph's stacked-Gene chord from its default octave/fifth ratios — negatives play Genes reversed.",
      },
      {
        id: "mg18", kind: "mc", zone: "slide", tags: [],
        q: "SLIDE responds sluggishly on a two-minute Splice because…",
        options: [
          "It shuttles like real tape — travel time scales with the distance covered",
          "Long Splices page from the SD card — seek latency piles onto every move",
          "The knob's range compresses, so small turns map to tiny position shifts",
          "Morph steals its CV bandwidth once the Splice exceeds a minute",
        ],
        a: 0,
        why: "Slide is a transport, not a pointer — it physically winds to the new position. The manual's working advice: keep Splices under ~10 seconds for granular playing so Slide (and EOSG timing, which it also offsets even at full-Splice Gene-Size) responds like an instrument instead of a freight elevator.",
      },
    ],
  },
  {
    id: "strega",
    name: "Make Noise Strega",
    maker: "Make Noise + Alessandro Cortini",
    kind: "Audio alchemical experiment",
    items: [
      {
        id: "loc-st-subout", kind: "locate", fine: true, zone: "subout", tags: ["ambient"],
        q: "Precision: tap the Sub Harmonics output — the tap for what the experiment didn't use.",
        why: "Top center-left, under the pulse glyph. Sub harmonics not consumed by the Time/Filter experiment surface here — and this same signal is what Time Modulation is normalled to, which is why the delay wobbles itself before you've patched anything.",
      },
      {
        id: "loc-st-begin", kind: "locate", fine: true, zone: "agbegin", tags: [],
        q: "Precision: tap the Agitation BEGIN/END input — where the perpetual motion can be stopped.",
        why: "Bottom-right, in the agitation box, ringed by circles. It's normalled to gate-high, so the agitation function cycles forever by default. A gate takes command — and a dummy cable is the documented off-switch for the perpetual motion.",
      },
      {
        id: "loc-st-cv2", kind: "locate", fine: true, zone: "cv2", tags: ["idm"],
        q: "Precision: tap CV 2 — the experiment reporting on itself.",
        why: "Bottom-left corner, second jack. A ±5V DC feedback signal derived from the Time/Filter circuit: the machine's own self-observation, ready to be patched back into any input for instability that the manual's patches lean on.",
      },
      {
        id: "st1", kind: "mc", zone: "tonestonic", tags: [],
        q: "TONIC versus TONES — who does what?",
        options: [
          "Tonic is pitch (20Hz–10kHz coarse, plus fine and 1V/oct) · Tones selects WHICH flavors get activated into the experiment",
          "Tonic is the master volume of the internal voice · Tones is its pitch, quantized to the overtone series",
          "They're simply coarse and fine tuning of one oscillator — the alchemical names disguising an utterly standard pair of controls",
          "Tonic sets the filter's key-tracking amount · Tones sets the filter's resonance character",
        ],
        a: 0,
        why: "One oscillator core, two questions: how high (Tonic) and which character (Tones). The triangle core and the unused sub harmonics each get their own output jack, so the 'discarded' flavors are still patchable substance.",
      },
      {
        id: "st2", kind: "mc", zone: "timedecay", tags: ["ambient"],
        q: "The manual's alchemy, decoded: TIME, DECAY, and ABSORB are —",
        options: [
          "Delay time (the drip rate into the filter) · feedback iterations, a handful to infinity · how much filtered substance is lost each pass",
          "Attack, decay, and sustain segments of the output envelope — a standard ADSR wearing alchemical ceremony robes · nothing more",
          "Three flavors of reverb size — small chamber, mid hall, and endless cavern, crossfaded",
          "LFO rate, LFO depth, and LFO offset for the module's single internal modulator",
        ],
        a: 0,
        why: "Strip the mysticism and it's a feedback delay: Time sets the rate substances drip into the filter, Decay sets how many times they go around, Absorb decides what each pass surrenders to the earth. The poetry is the interface; the circuit is an echo with opinions.",
      },
      {
        id: "st3", kind: "mc", zone: "timedecay", hard: true, tags: [],
        q: "Two things are true about TIME's modulation inputs. Which pair?",
        options: [
          "Time Modulation is normalled to the Sub Harmonics out (self-wobble by default) · Time UNITY CV is full-scale and unattenuated",
          "Both inputs are attenuated and normalled to ground · the pair is summed onto one internal bus before reaching the delay line's core",
          "Time Mod accepts only clock pulses for sync · Unity is the 1V/oct input for playing the delay as a voice",
          "They're duplicates at different sensitivities · the manual keeps both only for patch-cable convenience",
        ],
        a: 0,
        why: "The default patch is the module modulating its own delay time with its own sub harmonics — the seasick character IS the normalling. And the Unity input bypasses every attenuator at ±10V full scale; the manual's entire safety briefing is two words: be careful.",
      },
      {
        id: "st4", kind: "mc", zone: "filterz", tags: ["ambient"],
        q: "FILTER sits inside the feedback loop, not after it. Consequence:",
        options: [
          "Each iteration gets re-filtered, so repeats darken cumulatively — Filter CCW from noon makes the echo age as it dwells",
          "It only shapes the dry signal on its way in; the feedback path taps off ahead of the filter stage and never revisits it",
          "It has no audible effect once Decay is high, because the feedback gain swamps the filter's slope",
          "It hard-mutes below 9:00 — the manual's 'almost no substances pass' means a gate, not a slope",
        ],
        a: 0,
        why: "Full CW passes all substances through to be decayed; CCW passes almost nothing. Because it's in the loop, every pass compounds — the Echo-Verb patch turns this into a dark reverb that keeps dwelling and dimming after the tones stop, and the Wow-and-Flutter patch calls Filter and Absorb the age and quality of the 'tape.'",
      },
      {
        id: "st5", kind: "mc", zone: "activation", tags: [],
        q: "ACTIVATION governs how the Strega Tones enter the experiment. What does external audio need?",
        options: [
          "To be activated at its SOURCE — Activation only gates the internal tones; external substance rides in via Strength and External Constant",
          "Nothing special — everything reaching the External Substance input is automatically activated by a dedicated internal envelope follower",
          "A gate patched at the 1V/oct input, which doubles as the external-audio activation trigger",
          "Activation above noon at all times, or the external path stays closed regardless of Strength",
        ],
        a: 0,
        why: "Activation Constant continuously pours tones in; Activation Interference lets the Time/Filter experiment reach back and influence its own input — the module feeding itself again. Your clarinet, though, must arrive already 'activated': shaped upstream, leveled by Strength, blended by External Constant.",
      },
      {
        id: "st6", kind: "mc", zone: "agitation", tags: ["idm"],
        q: "The gold plates: squares versus circles.",
        options: [
          "Squares are Gateways (destinations), circles are Bridges (sources) — touch one of each and your body patches them",
          "Squares are outputs you can tap audio from with a damp finger; circles are purely decorative etching",
          "They're capacitive volume controls — each plate sets the level of the section it sits nearest to",
          "All the plates are one touch surface; where you touch just sets modulation depth, not routing",
        ],
        a: 0,
        why: "Skin is the patch cable: bridge a circular source to a square gateway and you're injecting agitation by hand, with pressure as depth. The manual's Touch Activation patch runs the whole instrument this way — one hand on the Activation gateway, the other wandering the bridges.",
      },
      {
        id: "st7", kind: "mc", zone: "external", hard: true, tags: [],
        q: "The documented STRENGTH-based ring-mod trick:",
        options: [
          "Patch Strength Out to Activation CV In — the external signal's energy amplitude-modulates the tones",
          "Patch CV 1 to the Filter CV with the attenuverter inverted — that spectral clash is the ring mod",
          "Max out Strength until the input stage folds over; the foldback products are the ring modulation",
          "Patch Tones Out back into External In and let the two oscillators multiply in the input mixer",
        ],
        a: 0,
        why: "Strength runs unity (CCW) to massive gain (CW, up to 20Vpp), and its output is patchable audio. Sent to Activation CV, your source multiplies against the tones — ring-mod flavor from a witch's kitchen. The tamer sibling: CV 1 (the DC envelope of your input) to Activation CV, so the tones follow your playing's loudness.",
      },
      {
        id: "str1", kind: "recall", zone: "timedecay", tags: ["ambient", "idm"],
        q: "Free recall: the Strega séance — from silence to controlled annihilation and back.",
        ans: "Level full CCW first, then bring it up — always. Set the drone: Tonic for pitch, Tones for flavor, Activation Constant pouring it in. Open Time and Decay until the echoes dwell, pull Filter CCW from noon so each pass darkens, and let Absorb decide what survives. Feed the horn in through Strength with External Constant up. Play the gold plates — square gateway plus circle bridge — for hand-agitation. For the final act, patch output back to input and let the feedback bloom; ride Blend and Decay to pull it back from annihilation before it swallows everything.",
        why: "It's the dirt half of the Strega-into-Mimeophon chain: this box makes the finished, decaying, haunted sound, and the repeater downstream copies it like generations of tape. Cortini's instrument rewards exactly this — slow hands, high Decay, and the nerve to let it almost fall apart.",
      },
      {
        id: "st8", kind: "mc", zone: "agitation", tags: ["ambient"],
        q: "The Agitation generator's SPEED covers what range — and what keeps it cycling forever?",
        options: [
          "About one minute per cycle up to audio rate (~1kHz) — and Begin/End is normalled gate-high, so it self-loops until a cable intervenes",
          "0.1 to 10 Hz only, and it free-runs solely while a clock present at Begin/End defines the cycle — remove that clock and the function halts",
          "Audio rates only — the agitation generator is really the module's second oscillator in disguise",
          "One cycle per power-on unless retriggered; the spiral graphic marks it as a one-shot function",
        ],
        a: 0,
        why: "Geological to audible on one knob, with Angle leaning the rise against the fall. The normalled-high Begin/End is why it never stops by default — a gate takes command of when agitation happens, and the manual's dummy-cable trick is the plain off-switch.",
      },
      {
        id: "st9", kind: "mc", zone: "external", tags: ["jazz"],
        q: "How do you SET the right Strength for your instrument, by eye?",
        options: [
          "Watch the CV 1 LED — set Strength so the LED follows your playing's loudness; CV 1 is the input's DC envelope",
          "Turn Strength up until the output audibly distorts, then back it off a quarter turn — the manual's rule of thumb",
          "Hold the Activation gateway plate while playing; the tones' response is the calibration reference",
          "There's a hidden meter mode — hold no controls and the touch plates display level in sequence",
        ],
        a: 0,
        why: "The manual's own method: CV 1 is an envelope follower on your signal, and its LED is therefore a level meter for free. Bonus trick from the same page: patch CV 1 to Activation CV and the internal tones swell with your clarinet's dynamics — the drone breathes when you do.",
      },
      {
        id: "st10", kind: "mc", zone: "agitation", tags: ["ambient"],
        q: "The Agitation Function OUT jack carries…",
        options: [
          "A 0–6V DC function — the looping AD that animates most Cortini patches",
          "A trigger burst at each Begin/End crossing, for clocking neighbors",
          "An audio-rate copy of the interference wave, ready for FM duty",
          "The touch plates' pressure as voltage, summed across all plates",
        ],
        a: 0,
        why: "The witch's own modulator, finally patched somewhere: agitation into Filter CV is the getting-started routing, the slow churn under 'Welcome'-era Cortini motion. Gate semantics matter — a HIGH at Begin/End doesn't just run the function, it SUSTAINS the level while held (it's normalled high). Speed CV is attenuated, ±5V.",
      },
      {
        id: "st11", kind: "mc", zone: "resultz", tags: [],
        q: "Patch a CV into BLEND or ABSORB and the knob you were turning becomes…",
        options: [
          "The attenuator for that CV — combo pots, with unipolar 0–5V and 0–10V ranges",
          "A bias floor the CV rides on top of, adding rather than scaling",
          "Inert until the cable leaves again — the external voltage takes over full command",
          "A lag control smoothing the incoming voltage's sharpest moves",
        ],
        a: 0,
        why: "Same combo-pot grammar as the XPO and Mimeophon — the Make Noise house style. Blend reads 0–5V, Absorb 0–10V, both unipolar; an envelope into Blend rides dry-to-wet per note, and a slow function into Absorb makes the decay itself breathe. Note the contrast with Time's UNITY input, which is full-scale ±10V and deliberately unattenuated.",
      },
      {
        id: "st12", kind: "mc", zone: "tonestonic", hard: true, tags: [],
        q: "Tonic Modulation INTERFERENCE, with nothing patched into its jack, sets…",
        options: [
          "How hard the Time/Filter experiment FMs the oscillator — self-influence",
          "The crossfade blend between the core and the sub outputs at the Tones stage",
          "A fixed vibrato from a hidden LFO, in the classic chorus range",
          "The fine-tune's range, widening the Tonic knob's sweep window",
        ],
        a: 0,
        why: "Another combo control: unpatched, the delay experiment reaches back and modulates its own oscillator — the source of the instrument's seasick pitch character. Patch an external modulator (AC-coupled) and the knob becomes ITS depth instead. The Tones CV input, nearby, is fully bipolar at ±10V with an attenuverter.",
      },
      {
        id: "st13", kind: "mc", zone: "timedecay", tags: ["idm"],
        q: "The manual's 'Rhythm' patch gets a kick drum out of Strega by…",
        options: [
          "Letting the sub-VCO modulate the VCO — Activation then adds hi-hat parts",
          "Clocking Absorb with fast gates, so the decay chops itself rhythmically",
          "Gating the External Strength at tempo, pumping the whole voice",
          "Squelching the filter with the touch plates in a fixed pattern",
        ],
        a: 0,
        why: "The sub-harmonic's normalled path into Time Modulation runs deep enough to make percussion: the sub thumps the VCO into a kick-like pattern while the Activation knob mixes in a hissy hi-hat layer. Sarah Belle Reid's 'Melted Rhythm Machine' goes further — TONIC becomes the tempo control, with Time smearing trace rhythms around it.",
      },
      {
        id: "st14", kind: "mc", zone: "resline", tags: [],
        q: "Modular Out versus the Line/Headphone jack:",
        options: [
          "Mono TS at 10Vpp versus stereo TRS at 3Vpp — one Level rules both",
          "Identical signals — the second jack just adds isolation for stage use",
          "Pre-filter versus post-filter taps of the same mono signal path",
          "Dry versus wet — the line jack skips the Time/Filter experiment",
        ],
        a: 0,
        why: "The instrument speaks two dialects: rack-hot mono for the Eurorack case, polite stereo for headphones and interfaces — with a single Level knob governing both (hence the level-down-first ritual). Feeding the pedals from Modular Out re-raises the level handshake: attenuate before the Chase Bliss inputs.",
      },
      {
        id: "st15", kind: "mc", zone: "external", tags: ["jazz"],
        q: "A dummy cable in EXTERNAL IN, Strength up past 9 o'clock, free end in your fingers:",
        options: [
          "Your body joins the circuit — touching the tip injects you and any Bridge you touch",
          "The input mutes itself safely — dummy patch cables ground out the whole external stage",
          "The activation envelope opens fully, reading the cable as unity",
          "Hum cancellation engages, nulling whatever the plates pick up",
        ],
        a: 0,
        why: "The External path is AC-coupled and hungry (unity to ~20Vpp of gain on Strength), so a fingertip's hum becomes signal — and bridging your hand between the free tip and a touch Bridge folds your skin into the alchemy. The most Strega possible way to play a clarinet: don't. Touch the machine.",
      },
      {
        id: "st16", kind: "mc", zone: "agitation", tags: [],
        q: "Strega was designed alongside the 0-CTRL, per the manual, which pairs them by…",
        options: [
          "Pressure Out opening Activation and Filter; Clock firing the Agitation gate",
          "MIDI over the rear program header, mapping the eight touch plates across directly",
          "A dedicated expander bus behind the panel, mirroring all eight knobs",
          "Audio only — the 0-CTRL has no CV that Strega's inputs understand",
        ],
        a: 0,
        why: "Same form factor, shared power off one adapter via the included Y-cable, and the Lightbath playbook: touch the 0-CTRL's plates like a keyboard while Pressure gesturally opens Strega's Activation and Filter; its Strength row can steer Agitation speed. Rig translation: René's gates and the Wogglebug's CVs speak the same language into the same jacks.",
      },
    ],
  },
  {
    id: "rene",
    name: "Make Noise René",
    maker: "Make Noise",
    kind: "3D Cartesian sequencer",
    items: [
      {
        id: "loc-rn-zcv", kind: "locate", fine: true, zone: "zcv", tags: ["idm"],
        q: "Precision: tap Z-CV — the input for the third dimension.",
        why: "Top center, white box. Z addresses the 64 stored STATEs — entire compositions, knobs and all programming included. It only listens on the State Select page unless you've engaged Z.ON on the Global page, which is the classic 'why is my CV doing nothing' moment.",
      },
      {
        id: "loc-rn-cg", kind: "locate", fine: true, zone: "cg", tags: [],
        q: "Precision: tap the C-GATE output — the third sequence you didn't program directly.",
        why: "Top right corner, past the orange stripe. The Cartesian channel is born from the relationship between the X and Y clocks — X moves it horizontally, Y vertically — so its gate stream is interdependent where X-G and Y-G are independent.",
      },
      {
        id: "loc-rn-store", kind: "locate", fine: true, zone: "storep", tags: [],
        q: "Precision: tap STORE — the only pad whose work survives a power cycle.",
        why: "Bottom-right pad of the Global page (enter States with ◄+►, then press C). It breathes red, takes 8–10 seconds, and is the one thing that stops René from sequencing. Everything else — Mesh, Multi-Paste, Latch — is non-destructive until this pad says otherwise.",
      },
      {
        id: "rn1", kind: "mc", zone: "iorow", tags: [],
        q: "Two clocks in, three sequences out. How?",
        options: [
          "X-CLK runs the X channel and moves C horizontally · Y-CLK runs Y and moves C vertically — C is born from their relationship",
          "The third channel carries its own hidden internal clock, phase-locked to whichever input arrived first",
          "Z-MOD is the third clock — the three channels map one-to-one onto the three clock-capable inputs",
          "It's really only two sequences · the C-channel outputs are a buffered mult of X — mixed with an attenuated copy of Y's stepped voltage",
        ],
        a: 0,
        why: "X/Red and Y/Green are independent Snake sequences. C/Orange is the Cartesian one: each X pulse steps it sideways, each Y pulse steps it up or down, and its CV and gates emerge from how the two clocks interlock. Polyrhythmic clocks in, three interlocking melodies out.",
      },
      {
        id: "rn2", kind: "mc", zone: "knobs", tags: [],
        q: "You switch to the Y channel and the knobs don't match what's playing. Why — and what's the instant fix?",
        options: [
          "René plays from MEMORY; a knob registers when turned and reached — SCAN on the FUN page stamps all 16 at once",
          "The knobs are disabled in Y mode; the green channel is CV-programmed only, per the Cartesian design",
          "You must hold the Y button while turning each knob, which is why programming feels slow at first",
          "Knob values are global across all three channels; what you hear is X's tuning — bled straight through into the Y channel",
        ],
        a: 0,
        why: "Sixteen knobs serve three channels times 64 states, so the hardware positions are just an input device — each channel's values live in memory until you overwrite them. Turning a knob registers the change when the sequence next visits that location; SCAN writes the whole panel in one gesture.",
      },
      {
        id: "rn3", kind: "mc", zone: "pads", tags: [],
        q: "A location is ACCESS-off. SLEEP decides what happens when the sequence gets there:",
        options: [
          "SLEEP off: skip past it, shortening the loop · SLEEP on: the CV rests there a clock while the GATES keep going",
          "SLEEP mutes the whole channel for that step — CV and gates both — like a rest written into the score",
          "SLEEP reverses the sequence direction at that location and lights the pad red as a warning",
          "SLEEP has no interaction with ACCESS; it governs how long the module idles before the screensaver",
        ],
        a: 0,
        why: "Seek versus sleep. Skipping turns 16 steps into any loop length; sleeping keeps the timing grid intact but freezes the melody while rhythm continues — and on the Cartesian channel a sleep can only be woken by the axis that caused it, which can make gorgeous long rests.",
      },
      {
        id: "rn4", kind: "mc", zone: "pads", hard: true, tags: ["idm"],
        q: "Nothing is patched to X-MOD. What do the FUN.MOD pads (RESET · CLK · RUNSTP · DIR) do now?",
        options: [
          "They become performance buttons — manual reset, manual clock advance, stop/start, and direction flip by touch",
          "Nothing — the FUN.MOD row is strictly a routing matrix and needs a signal at MOD to matter at all",
          "They flash an error pattern until a cable arrives, since MOD options without a source are invalid",
          "They reprogram the Snake pattern, one of the sixteen paths per pad, exactly like the SNAKE page",
        ],
        a: 0,
        why: "Every MOD behavior has a hands-on fallback: unpatched, the pad itself is the gate. That turns the FUN page into a play surface — tap CLK to nudge the sequence, RUNSTP to hold it, DIR to run it backwards. One constraint: RUNSTP and DIR are mutually exclusive per channel.",
      },
      {
        id: "rn5", kind: "mc", zone: "navrow", tags: ["ambient"],
        q: "Press the currently-selected channel's button a second time. You've entered:",
        options: [
          "LATCH — touched locations override ACCESS and GATE, always fire gates, and the grid becomes a playable keyboard",
          "The firmware version display — the grid shows the version number in binary across the sixteen pads",
          "A panic mode that clears the channel's programming after a three-second hold, sparkling to confirm",
          "The Snake editor — each pad audition-plays one of the sixteen patterns until you confirm with C",
        ],
        a: 0,
        why: "Latch is the improvisation layer: whatever you touch plays, gates guaranteed, programming ignored but untouched. It survives state changes with Z.ON, so you can solo over a sequenced stack of states non-destructively — and it's never stored, so nothing you do here is permanent.",
      },
      {
        id: "rn6", kind: "mc", zone: "pads", tags: [],
        q: "On the QUANT page, what happens if you select NO octave range on the top row?",
        options: [
          "Quantization turns off — full range and resolution, ideal for sequencing timbre or time instead of pitch",
          "The channel is muted until an octave is chosen, because the quantizer needs a range to scale into",
          "It defaults to a single octave centered on middle C, the same fallback the 1V/oct inputs use",
          "The notes snap chromatically — all twelve pitches active, which is the widest musical setting",
        ],
        a: 0,
        why: "The top row is both range (1–4 octaves) and the quantizer's on-switch; the bottom three rows choose which of the 12 notes survive. No range selected means raw, maximum-resolution CV — the manual's own suggestion for driving non-pitch destinations. Changing range redistributes the knob values, not transposes them.",
      },
      {
        id: "rn7", kind: "mc", zone: "pads", hard: true, tags: [],
        q: "MESH versus Multi-Paste on the M-Paste page:",
        options: [
          "Meshed states receive your edits live as you make them · Multi-Paste (hold X until the sparkle) stamps the current state onto them once",
          "Mesh copies only the knob values between enabled states · Multi-Paste copies only the page programming, and deliberately never the knobs themselves",
          "They're two names for one command — the manual uses Mesh for the gesture and Paste for the result",
          "Mesh works on whole banks at a time · Multi-Paste works on single states within the current bank",
        ],
        a: 0,
        why: "Enable states red on this page and they're 'meshed' — a change made anywhere lands on all of them, a matrix for editing variations in parallel. Hold the X pad and the current state pastes over the enabled ones (tri-color Sparkle Motion confirms). Both are non-destructive: Revert restores what was last STOREd.",
      },
      {
        id: "rn8", kind: "mc", zone: "iorow", hard: true, tags: ["idm"],
        q: "With TRIG off, the Cartesian gate arrives at a gate-enabled location and does something no simple sequencer does:",
        options: [
          "It stays high until BOTH the X and Y clocks are low — tied notes and variable gate lengths from plain clocks",
          "It always emits a fixed ten-millisecond trigger, which is why the manual calls the channel percussive",
          "It doubles the incoming clock rate, firing on both the rising and falling edges of either input",
          "It inverts — high becomes low — so the Cartesian gate is the rhythmic negative of the X output",
        ],
        a: 0,
        why: "The C gate is a combination of both clock inputs, so overlapping X and Y pulses stretch it — even if the channel wanders through gate-off locations meanwhile. Two dumb square waves in, phrased legato out. TRIG on reduces it to rising edges if you want it tight again.",
      },
      {
        id: "rnr1", kind: "recall", zone: "pads", tags: ["ambient", "idm"],
        q: "Free recall: from empty grid to a bank of sequenced sequences — the full René ritual.",
        ans: "Clock X and Y from related divisions of the rig's one clock. Tune the 16 knobs, shape the loop on ACCESS, give it rhythm on GATE, mark a few GLIDE steps, then QUANT: pick the scale notes, set an octave range. Check the Cartesian channel — it's already composing from your two clocks. Save: ◄+► into States, C for Global, press STORE and wait out the sparkle-red 8 seconds. Then variations: M-Paste the state across a bank, tweak each copy (a different key, a different Snake, a different ACCESS shape), enable them on Select State, and let Z-MOD step the bank — sequencing sequences, with Latch on top for hands.",
        why: "This is the rig-doctrine module: one clock, warped on purpose, becomes three interlocked melodies times 64 recallable worlds. It's also the answer to 'why not just use a linear sequencer' — nothing linear gives you the C channel or the Z axis.",
      },
      {
        id: "rn9", kind: "mc", zone: "pads", hard: true, tags: ["jazz"],
        q: "FUN.CV.ADD does something no ordinary CV input does. What?",
        options: [
          "It adds the CV to the current location's value and THEN quantizes — an in-scale transposer that can't play a wrong note",
          "It doubles the sequence length by interleaving CV-derived locations between the programmed ones",
          "It bypasses the channel's quantizer entirely, which is precisely what makes it the module's single free-pitch input",
          "It averages the CV with the knob value, splitting the difference for gentle detune effects",
        ],
        a: 0,
        why: "CV plus knob value, then through the QUANT page's scale: shift the whole melody or ornament single notes and everything stays in key. Its sibling FUN.CV.S&H is the same idea sampled on the MOD input's edges — and the two are mutually exclusive per channel, like RUNSTP and DIR.",
      },
      {
        id: "rn10", kind: "mc", zone: "pads", hard: true, tags: ["idm"],
        q: "FUN.CV.LOC addresses locations by voltage. Two fine-print rules:",
        options: [
          "The scaling is ABSOLUTE (access-off locations become dead zones), and each Cartesian axis gets one QUARTER the range",
          "The scaling is relative to the ACCESS count, so disabling pads compresses the CV range to fit what remains",
          "It only responds to quantized CV, and the C channel needs both axes patched before either one moves",
          "It wraps at the grid edges, so an overdriven CV walks the sequence around the torus indefinitely",
        ],
        a: 0,
        why: "Voltage maps to position regardless of what's enabled — disable half the ACCESS page and half your CV range points at silence. And since an axis is only four cells against a Snake's sixteen, the same sweep that walks X across the whole grid nudges C by four. Same jack, different geometry.",
      },
      {
        id: "rn11", kind: "mc", zone: "navrow", hard: true, tags: ["idm"],
        q: "GBL.BUS set to LEAD, with a following Tempi on the same bus. What does the Tempi mirror?",
        options: [
          "State changes, Mesh, Multi-Paste, AND Store — the whole scene workflow",
          "State changes only — all edits and stores remain strictly local to each module",
          "Clock and reset only — the bus is a timing rail, not a state rail",
          "Nothing until Z-MOD fires — the bus transmits solely on that edge",
        ],
        a: 0,
        why: "The Select Bus rides the power header's INT.CV line (up to ~20 modules; leave it FREE if other gear uses that line for CV/gate). One press on the following Tempi's A/B holds its rhythm steady across Z-sequenced state changes — melody scenes flip while the groove refuses to. Pasting René State 1 even pastes Tempi State 1.",
      },
      {
        id: "rn12", kind: "mc", zone: "pads", tags: [],
        q: "v133's gate ties: with TRIG on, a location with Gate AND Glide both enabled…",
        options: [
          "Holds the gate high until a non-Glide location arrives — ties and slurs",
          "Fires a doubled trigger — one pulse on arrival and a second one at departure",
          "Stretches its trigger to the incoming clock's full pulse width",
          "Mutes its gate and bends pitch only — glide consumes the event",
        ],
        a: 0,
        why: "Same note tied across locations is a tie; different notes under one held gate is a slur — variable-length notes from a trigger-style sequencer. And because length depends on how many Glide locations the path crosses IN A ROW, different Snakes and Cartesian patterns produce different rhythms from the same programmed State.",
      },
      {
        id: "rn13", kind: "mc", zone: "xclk", hard: true, tags: ["idm"],
        q: "FUN.MOD.CLK merges an axis's CLK and MOD inputs. The documented trick it enables:",
        options: [
          "Hold CLK high to MASK the MOD input — muting extra pulses on demand",
          "Swap the two inputs live, so MOD becomes the master without repatching",
          "Sum both into a doubled clock, halving the effective sequence length",
          "Use MOD as a clock inverter, stepping the pattern on falling edges",
        ],
        a: 0,
        why: "Combined, CLK reads as a variable-width gate while MOD adds rising-edge pulses between clocks — ratchets — and a held-high CLK gates them out. The C channel inherits MOD behavior per axis but ignores FUN.MOD.DIR entirely (as it does FUN.CV.ADD and S&H — the Cartesian channel plays by its own rules).",
      },
      {
        id: "rn14", kind: "mc", zone: "navrow", tags: [],
        q: "GBL.Z.RESET engaged means every state change also…",
        options: [
          "Resets all three channels to their starting access location",
          "Stores the outgoing state before the incoming one is loaded",
          "Re-syncs Tempi over the bus, restarting its six clock outputs",
          "Clears any latches, returning the pads to programmed access",
        ],
        a: 0,
        why: "Scene changes land on the downbeat instead of mid-phrase — and touching the CURRENT state pad becomes a manual reset gesture. With Z.ON off and Z.RESET on, the Z-MOD jack turns into a pure global reset input. Housekeeping neighbors: pad 13 loads a Default init state, pad 16 Reverts everything to the last STORE.",
      },
      {
        id: "rn15", kind: "mc", zone: "xcv", tags: [],
        q: "FUN.CV.SNAKE turns the channel's CV input into a Snake-pattern selector. Its fine print:",
        options: [
          "Selection is continuous, the attenuator limits reach, and disabling keeps the current pattern",
          "Selection is clock-stepped, the attenuator sets direction, and disabling reverts the pattern",
          "Selection is one-shot per gate, the attenuator scales octaves, and disabling clears it",
          "Selection is random per cycle, the attenuator sets probability, and disabling freezes it",
        ],
        a: 0,
        why: "Continuous means an LFO glides through patterns rather than stepping them — and there's no revert on disable, so whatever pattern the CV last chose sticks. For STEPPED snake-sequencing the manual's workaround is structural: Multi-Paste one snake per State and step States with Z-MOD.",
      },
      {
        id: "rn16", kind: "mc", zone: "pads", tags: [],
        q: "On the State Select page, holding the Left cursor while touching a state pad…",
        options: [
          "Disables that state — Z motion skips it, and one must always stay enabled",
          "Copies that state onto the clipboard, ready for a Multi-Paste stamp on release",
          "Renames its bank color among the four available LED palettes",
          "Locks it against Store, protecting the scene from accidents",
        ],
        a: 0,
        why: "Curating which of the 64 states Z-MOD may visit. A second press of the Y button shows the bank view (blue/orange/red/green). One geometry caveat carried over from CV.LOC: Z-CV scaling is absolute, so disabled states and banks become dead zones in the CV sweep rather than closing the gap.",
      },
      {
        id: "rn17", kind: "mc", zone: "cg", hard: true, tags: [],
        q: "Latch exactly ONE location and the Cartesian channel behaves differently from X/Y:",
        options: [
          "C's gates fall silent while X and Y keep firing at the clock rate",
          "C keeps firing while X and Y stop — the axes need two locations",
          "All three channels stop — a single latch always halts the module",
          "C plays the latched note at double rate, once per axis clock",
        ],
        a: 0,
        why: "The C channel needs two or more latched locations to produce gates — which turns the quirk into a documented performance move: silence the Cartesian voice completely without stopping any clock, then release the latch and it re-enters in time. The flashing channel button is the reminder a latch is active.",
      },
      {
        id: "rn18", kind: "mc", zone: "knobs", tags: [],
        q: "GLIDE time is measured differently per channel:",
        options: [
          "Clock-relative on X and Y, but a constant time on the Cartesian channel",
          "Constant on X and Y, but clock-relative on the Cartesian channel",
          "Clock-relative on all three — faster clocks always shorten the slide",
          "Constant on all three — the printed times hold at any clock rate",
        ],
        a: 0,
        why: "X/Y glides scale with the tempo, so slides keep their musical proportion when the clock changes; C's glide is absolute, so it lengthens relative to slower clocks. With SLEEP skipping locations, held steps inherit the held location's glide setting — part of why sleep-heavy patterns feel elastic.",
      },
      {
        id: "rn19", kind: "mc", zone: "storep", hard: true, tags: [],
        q: "René's per-channel calibration listens to your VCO — via which unlikely jack?",
        options: [
          "The X-CLK input — you patch the oscillator's waveform INTO it as audio",
          "The Z-CV input — reserved for reference voltages during the procedure",
          "The channel's own CV output, jumpered back with a stackable cable",
          "No jack — calibration is knob-entered against the internal tuner",
        ],
        a: 0,
        why: "Global page, hold Left plus pad 13/14/15 (X/Y/C): the module reads the VCO's pitch from X-CLK while you tune until the second button row lights, confirm, and wait the couple of minutes it takes. Then the step everyone forgets: STORE — or the new tracking table evaporates with the session.",
      },
    ],
  },
  {
    id: "dpo",
    name: "Make Noise DPO",
    maker: "Make Noise",
    kind: "Dual complex oscillator",
    items: [
      {
        id: "loc-dp-final", kind: "locate", fine: true, zone: "final", tags: [],
        q: "Precision: tap FINAL — the output where the DPO's actual voice lives.",
        why: "Top row, rightmost of VCO B's outputs. This is VCO B after the whole Timbre chain — Shape, then Angle, then Fold. The raw sine and square taps skip all of it; FINAL is the composed sound, and it's what the mult in the black case usually carries.",
      },
      {
        id: "loc-dp-strike", kind: "locate", fine: true, zone: "strike", tags: ["idm"],
        q: "Precision: tap STRIKE — percussion hiding in an oscillator.",
        why: "Bottom right, wearing the spiral. A gate here snaps the Fold circuit briefly open to 100%, then it falls back — an accent, a pluck, a drum transient. Same vocabulary as the Optomix's Strike: the West Coast way of articulating without an envelope.",
      },
      {
        id: "loc-dp-xlock", kind: "locate", fine: true, zone: "xlock", tags: [],
        q: "Precision: tap X-LOCK — VCO B's one external allegiance.",
        why: "Center, below B's frequency knob. A hard-edged wave from another VCO (square is ideal) weakly phase-locks B to it, correcting small tuning errors at integer ratios without changing B's timbre. It's phase-REVERSED, so summing B with the locking VCO gives controllable cancellation — an amplitude-mod trick straight from the manual.",
      },
      {
        id: "dp1", kind: "mc", zone: "fmbus", tags: [],
        q: "The FM Bus, in one sentence:",
        options: [
          "Bidirectional sine FM — A modulates B while B modulates A, one Index as master depth, per-input attenuators as the blend",
          "A one-way path from A into B only — the classic modulator/carrier pair, with the Index as the carrier's level",
          "An external FM router — the bus carries whatever arrives at EXT SRC to both oscillators' linear inputs at once",
          "A fixed-depth vibrato circuit tuned for subtle motion; serious FM is meant to be patched by cable",
        ],
        a: 0,
        why: "Both sines ride the bus in both directions simultaneously — you can have different amounts of linear and expo FM each way. Past 5:00 on the Index with attenuators beyond ~80%, the bus lines overdrive into extreme cross-modulation. The manual's own advice: the key to controlled FM is attenuation.",
      },
      {
        id: "dp2", kind: "mc", zone: "acv", tags: [],
        q: "The core button cycles VCO A through LED colors. What are they?",
        options: [
          "None: standard · Blue: Lock (weak sync to B) · Pink: Hard Sync to B · Amber: LFO",
          "None: muted · Blue: sine core · Pink: saw core · Amber: triangle core selection",
          "None: standby · Blue: octave down · Pink: octave up · Amber: unison with VCO B",
          "None: free · Blue: quantized pitch · Pink: sequenced pitch · Amber: held pitch",
        ],
        a: 0,
        why: "Lock is the subtle one: A gently resets to match B near integer ratios, cleaning up FM tuning without adding harmonics — for when A is the modulator. Hard Sync is the loud one: B restarts A's cycle, and sweeping A's frequency above B rakes through harmonics. Amber turns A into the Mod Bus's favorite LFO.",
      },
      {
        id: "dp3", kind: "mc", zone: "follow", tags: ["jazz"],
        q: "FOLLOW below full clockwise doesn't just weaken tracking — it does something musical. What?",
        options: [
          "A lags behind B's pitch changes — each new note gets a moment of detuned dissonance before sliding into ratio",
          "A transposes down one octave per hour of lag, the vactrol equivalent of tape slowing as it stretches",
          "A mutes until B settles on a stable pitch, which is why staccato playing sounds gated at low Follow",
          "A tracks in reverse — rising melodies on B walk A downward until the knob returns to full",
        ],
        a: 0,
        why: "Full clockwise, A obediently shadows B's 1V/oct so FM and sync ratios survive a melody. Backed off, the vactrol lag means every note change briefly breaks the ratio — the manual's Skronky FM patch rides exactly that squelch. Patch the Follow CV and the knob becomes its attenuator.",
      },
      {
        id: "dp4", kind: "mc", zone: "shape", tags: [],
        q: "SHAPE's journey from counterclockwise to clockwise:",
        options: [
          "Sine → Spike (noon) → Glitched Triangle, with phase reversal and AM lurking around the noon zone",
          "Sine → Square → Saw, the classic waveform tour, with pulse width narrowing across the second half",
          "Clean → overdriven → destroyed: a gain sweep whose midpoint matches the FM bus overdrive threshold",
          "Low-pass → band-pass → high-pass, a filter morph applied ahead of the folder's first stage",
        ],
        a: 0,
        why: "Each stop feeds the folder differently: sine is the classic Buchla folder food (smooth, glitch-free folds), spike is thin and resonant — folding it feels almost anemic, but it reads like high-pass filtering — and glitched triangle gives the folder fat to chew plus a strong harmonic for Angle to animate. The noon-zone phase reversal drops and flips folds under modulation.",
      },
      {
        id: "dp5", kind: "mc", zone: "foldz", hard: true, tags: [],
        q: "The FOLD knob's dirty secret about its first 30% of travel:",
        options: [
          "It's acting as a VCA — actual wave-folding only starts past the first threshold near 30%",
          "It's a bass boost — the first folds add only sub-harmonic energy below the fundamental's octave",
          "Nothing audible happens until noon, a dead zone the manual attributes to the vactrol's slow rise",
          "It only works on the square wave — sine and spike shapes pass the first third untouched",
        ],
        a: 0,
        why: "Below ~30%, Fold is amplitude — which is why Strike (which slams Fold open) makes percussion, and why Fold CV can double as a crude VCA. Past the threshold, folding adds LOWER-order harmonics: the Buchla additive move, the opposite of filtering, yet it responds to envelopes and LFOs just like a filter sweep.",
      },
      {
        id: "dp6", kind: "mc", zone: "angle", tags: ["ambient"],
        q: "What does ANGLE actually do, and what's the recommended way to modulate it?",
        options: [
          "It tilts the folding to one side of the wave-cycle — and SLOW modulation reads as phase-shift plus deep PWM",
          "It pans the FINAL output left and right — and FAST modulation is the documented tremolo recipe",
          "It detunes B against A in cents — and audio-rate modulation is where the manual says it sings",
          "It rotates which output jack carries FINAL — and clocked modulation steps it in rhythm",
        ],
        a: 0,
        why: "Angle injects into the folder at a node that pushes the circuit asymmetric. With spike or glitched triangle up, a slow LFO walks the added harmonics across the whole wave-cycle — the manual's pick for animating bass lines and adding shimmer up top. Fast modulation smears what slow modulation articulates.",
      },
      {
        id: "dp7", kind: "mc", zone: "modbus", tags: [],
        q: "The Mod Bus's source is hardwired to VCO A's sine. How do you change the entire character of Shape/Angle/Fold modulation at once?",
        options: [
          "Patch anything into EXT SRC — it interrupts the internal routing; A's saw there changes the folder's whole character",
          "You can't — the Mod Bus source is hardwired at the board level, which is why EXT SRC feeds only Fold",
          "Hold the core button for two seconds until the Index LED blinks, then the bus listens to VCO B instead",
          "Turn all three destination attenuators past noon together; the bus then re-normals to the triangle",
        ],
        a: 0,
        why: "One jack swaps the bus's blood supply. The manual specifically recommends A's saw — more aggressive, and the Fold circuit loves it. Each destination (Shape, Angle, Fold) has its own normalled attenuator, so one Index knob rides three independent modulation depths, dynamically via the Index CV.",
      },
      {
        id: "dp8", kind: "mc", zone: "outs", hard: true, tags: [],
        q: "Why would you grab A's SAW instead of its sine or triangle?",
        options: [
          "It carries Hard Sync and FM sidebands with the most presence — the most aggressive tap, with an unusually strong fundamental",
          "It's the only truly bipolar output on VCO A, and therefore the one tap able to drive the Mod Bus without a DC offset stage",
          "It tracks 1V/oct more tightly than the other shapes, since it's tapped after the temperature compensation",
          "Nothing special — it's a standard analog sawtooth included for subtractive patching convenience",
        ],
        a: 0,
        why: "It's derived from the triangle core, so it's not a normal saw — stronger fundamental than usual. Sync and FM artifacts ride it loudest; triangle makes sync audible but polite; sine keeps FM sidebands unobscured and strengthens fundamentals in a blend. And B's square is asymmetrical and DC-coupled on purpose: asymmetric clipping fodder and the right food for another DPO's X-LOCK.",
      },
      {
        id: "dp9", kind: "mc", zone: "outs", tags: [],
        q: "The little LED between the two banks of outputs is flashing slower and slower. What's happening?",
        options: [
          "The two VCOs are approaching a simple ratio — unison, octave, fifth — it's the beat-frequency indicator",
          "The module is overheating — throttling its reference oscillator — with the blink rate as the warning",
          "A clock at Strike is being divided down and echoed on the LED for visual metronome duty",
          "VCO B is nearing the bottom of its range where the LED doubles as a sub-audio frequency counter",
        ],
        a: 0,
        why: "It blinks at the phase difference between A and B, so tuning intervals by eye works: slow the blink to a crawl and you're in tune. In LFO mode it moonlights as the rate indicator. Faster flashing = more beating = more distance from a musical ratio.",
      },
      {
        id: "dpr1", kind: "recall", zone: "foldz", tags: ["ambient", "idm"],
        q: "Free recall: the animated-voice ritual — one sequence in, a living timbre out.",
        ans: "Sequence into B's 1V/oct, monitor FINAL. Follow full clockwise so A keeps the ratio. Put A in LFO mode (amber) and set the Mod Bus Index to taste — A's sine now breathes through Shape, Angle, and Fold together, and because A tracks B, the wobble speed follows the melody's pitch. Mult the sequencer's gate to STRIKE for articulation. Keep the FM Bus low or closed; when you want teeth, raise the Index and let a touch of bidirectional FM roughen the note-changes — or back Follow off to 3:00 for the skronk. Shape near noon, Angle slow, Fold riding just past the 30% threshold: that's the sweet spot where everything animates at once.",
        why: "It's the manual's Animated Lead and Wobble Bass fused into one habit: the DPO plays itself through its own buses, and your one sequence controls pitch, tempo-of-timbre, and articulation simultaneously. This is the module the black case is built around — everything else in that row is seasoning for FINAL.",
      },
      {
        id: "dp10", kind: "mc", zone: "bcv", hard: true, tags: ["ambient"],
        q: "The X-LOCK amplitude-modulation trick ends with a move: how do you bring the volume BACK?",
        options: [
          "Knock VCO B out of lock — a push at its Expo CV breaks the phase-reversed cancellation and the level returns",
          "Turn up the Fold control past its VCA zone; the folder's added harmonics escape the cancellation notch",
          "Unplug the X-LOCK cable at the exact zero-crossing — mid-cycle removal leaves the phases frozen apart",
          "You can't; the patch is one-way by design, which is why the manual files it under drones",
        ],
        a: 0,
        why: "Locked and phase-reversed, B cancels against the VCO that locks it when the two are summed — quiet on purpose. Modulating B's frequency breaks the lock, cancellation collapses, and the sound swells back in. An envelope into Expo CV turns destructive interference into a dynamics control.",
      },
      {
        id: "dp11", kind: "mc", zone: "outs", tags: [],
        q: "For modulating SHAPE via the Mod Bus's EXT SRC, the manual prefers VCO A's TRIANGLE over its sine. Why?",
        options: [
          "The triangle's narrower peaks let the Shape circuit breathe — deeper modulation before it saturates",
          "The triangle is 3 dB hotter than the sine at the bus, so the same Index setting reaches further",
          "Sine waves can't enter the Mod Bus at all; the normalization filters them as DC by mistake",
          "The triangle tracks the tempered scale while the sine drifts, keeping timbre shifts in tune",
        ],
        a: 0,
        why: "Each tap has a modulation personality, not just a sound: triangle for Shape depth, saw for a completely different Fold character through EXT SRC, sine for clean FM. Choosing the waveform IS choosing how the timbre section behaves under modulation.",
      },
      {
        id: "dp12", kind: "mc", zone: "acv", hard: true, tags: [],
        q: "Patch a cable into VCO A's Expo FM input and something else silently changes:",
        options: [
          "The FM Bus loses that route — the jack was normalled to the bus's sine",
          "The 1V/oct input quietly rescales to compensate for the newly added modulation",
          "The Index knob doubles its range to keep both paths addressable",
          "The Linear FM input mutes until the Expo cable is removed again",
        ],
        a: 0,
        why: "Both VCOs' Expo AND Linear FM inputs are normalled to the internal FM Bus, so patching either interrupts the sine cross-modulation you may have been enjoying. More plumbing: Linear FM is AC-coupled with a 10V range, and the two INDEX CV inputs are bipolar ±4V attenuVERTERS — unlike the unipolar destination attenuators around them.",
      },
      {
        id: "dp13", kind: "mc", zone: "vcob", tags: ["idm"],
        q: "The factory Bass Drum patch builds a kick from the DPO by…",
        options: [
          "Sine A into Optomix, Wogglebug stepped random into A's Linear FM, clock to Strike",
          "Square B into the Optomix, René CV into B's Expo FM, the clock straight to X-Lock",
          "FINAL out into Optomix, Maths into the Fold CV, EOC firing the Mod Bus",
          "Triangle A into Optomix, Tempi ÷2 into Follow, gates riding the Angle CV",
        ],
        a: 0,
        why: "The vactrol does the drum physics: clock strikes the Optomix, the sine thumps, and the stepped random at Linear FM (attenuator ~noon) re-flavors every hit. The upgrade move: a gate into FM INDEX CV adds a dynamic FM bite per hit. Its sibling Strike Force maps pressure to EXT SRC — louder AND more damped the harder you press.",
      },
      {
        id: "dp14", kind: "mc", zone: "vcoa", tags: [],
        q: "The manual's hard-sync sweet spot:",
        options: [
          "VCO B at 100Hz or higher, then sweep A upward from around 100Hz",
          "Both VCOs below 60Hz, letting the reset harmonics sit above them",
          "VCO A fixed at 440Hz while B sweeps down through the octaves",
          "Either VCO anywhere — sync quality is independent of registers",
        ],
        a: 0,
        why: "Roughly A2 and up for the master keeps the raked harmonics in singing range as A sweeps. Worth pairing with the tuning geography: coarse tune spans 9.5 octaves (12Hz–6kHz), fine covers 1.75, and the 1V/oct inputs are optimal within ±5V — plenty of room to put both oscillators exactly where sync wants them.",
      },
      {
        id: "dp15", kind: "mc", zone: "modbus", tags: [],
        q: "Standard mode (no Lock, no Sync) keeps a slightly loose ratio between the VCOs. The manual treats this as…",
        options: [
          "A charm — the drift animates the FM the way vintage dual oscillators did",
          "A fault — the factory calibration procedure exists to remove it completely",
          "A mode bug — Lock mode was added later specifically to patch it",
          "A temperature artifact — it disappears once the module warms up",
        ],
        a: 0,
        why: "The 259 lineage again: two free cores breathing against each other is the character, and Lock (blue) exists for when you want arithmetic instead of charm. Choosing between Standard's looseness, Lock's ratios, and Sync's raking is choosing the FM's personality before any knob moves.",
      },
    ],
  },
  {
    id: "stages",
    name: "MI Stages",
    maker: "Mutable Instruments",
    kind: "Segment generator",
    items: [
      {
        id: "loc-sg-g1", kind: "locate", fine: true, zone: "g1", tags: [],
        q: "Precision: tap GATE 1 — the jack that draws the borders.",
        why: "Second jack row, far left. Gates aren't just triggers here: every PATCHED gate jack starts a new group, and unpatched segments to its right belong to it. The patch cables are the architecture — where you plug decides what the module IS.",
      },
      {
        id: "loc-sg-b1", kind: "locate", fine: true, zone: "b1", tags: [],
        q: "Precision: tap segment 1's TYPE button.",
        why: "The small button under the LED. Each press cycles the segment's personality — green RAMP, yellow HOLD, red STEP. Hold it one second to loop that segment; press the FIRST and LAST buttons of a span together to loop the whole stretch.",
      },
      {
        id: "loc-sg-o1", kind: "locate", fine: true, zone: "o1", tags: ["ambient"],
        q: "Precision: tap OUT 1 — where a group's envelope actually emerges.",
        why: "Bottom row, far left. Only the FIRST output of a group carries the composed envelope. The remaining outputs of that group aren't silent, though — each emits an 8V→0V ramp while its segment is active: free per-stage envelopes riding along.",
      },
      {
        id: "sg1", kind: "mc", zone: "typerow", tags: [],
        q: "The three segment types, their colors, and what the top pot does for each:",
        options: [
          "RAMP green (pot = curve) · HOLD yellow (pot = duration) · STEP red (pot = glide)",
          "RAMP red (pot = rate) · HOLD green (pot = level) · STEP yellow (pot = probability)",
          "All three types share one color — the LED's brightness shows the segment's level instead",
          "Green fast (pot = trim) · yellow medium (pot = trim) · red slow (pot = trim)",
        ],
        a: 0,
        why: "One slider, one pot, one button per segment — but the meaning shifts with the type. A ramp travels between voltages with an adjustable curve; a hold sits at a level for a time; a step glides to a level and then WAITS for a trigger before letting the envelope continue. The colors come straight from the firmware's palette.",
      },
      {
        id: "sg2", kind: "mc", zone: "gaterow", tags: [],
        q: "You patch gates into jacks 1 and 5, nothing else. What have you built?",
        options: [
          "Two independent envelopes: a four-segment one (1–4) and a two-segment one (5–6)",
          "One six-segment envelope with two trigger points — gates merely add restart locations mid-shape",
          "Nothing usable yet — all six gate jacks must be patched before any segment will respond",
          "A five-step sequencer with its reset wired to the second gate, per the grouping diagram",
        ],
        a: 0,
        why: "Groups form at patched-gate boundaries. Six segments can be one lush six-stage envelope, six independent one-segment utilities, or anything between — and the module re-decides automatically every time you add or remove a gate cable.",
      },
      {
        id: "sg3", kind: "mc", zone: "typerow", hard: true, tags: ["ambient"],
        q: "A loop inside a gated envelope (say, looping the middle segments of an ADSR-ish shape) behaves how?",
        options: [
          "It cycles while the gate is HIGH, then escapes into the release when the gate drops — an undulating sustain",
          "It loops forever from the first gate onward, until one of the looped buttons is pressed a second time",
          "It only loops while the gate is LOW, pausing on the sustain plateau whenever a key is held down",
          "Loops ignore gates entirely; gating a looped span is the documented way to get silence",
        ],
        a: 0,
        why: "Loop-while-high is what turns a static sustain into motion: the looped span breathes as long as the key is down, then the tail plays out. Mark loops with a one-second hold on one button, or first+last pressed together for a span.",
      },
      {
        id: "sg4", kind: "mc", zone: "sliders", tags: [],
        q: "One segment, RAMP type, looping, with NO gate patched. What is it?",
        options: [
          "A free-running LFO — the pot morphs its shape and the slider sets the rate",
          "A broken envelope that arms itself but never fires, since looping requires a gate to define the cycle",
          "A fixed voltage source — the slider's value passes straight through, with the pot as a fine trim",
          "A random generator — the loop picks a fresh target voltage each cycle, slewed by the pot",
        ],
        a: 0,
        why: "This is the dissolve-into-utilities trick: single looping ramp = LFO, single step with a gate = sample-and-hold with glide on the pot, single hold = a pulse stretcher/CV delay. Six segments with no grouping = six independent tools from one 14HP module.",
      },
      {
        id: "sg5", kind: "mc", zone: "cvrow", tags: [],
        q: "What does a TIME/LEVEL CV input actually modulate?",
        options: [
          "Whatever the slider currently means — time for ramps and holds, level for steps — and CV can push holds and steps to −8V",
          "Always pitch at exactly one volt per octave, so that any segment can drive an oscillator in tune with no external scaling needed",
          "The segment's TYPE — enough voltage flips a ramp into a hold, then a hold into a step, in order",
          "Only the loop rate of that segment, and nothing at all on segments that aren't looping",
        ],
        a: 0,
        why: "CV shadows the slider's job, so the same jack is an attack-time modulator on one segment and a sequencer-value input on another. The spec detail worth knowing: sliders stop at 0V, but CV modulation lets hold and step segments swing negative to −8V.",
      },
      {
        id: "sg6", kind: "mc", zone: "pots", hard: true, tags: [],
        q: "How does Stages decide which way a RAMP travels?",
        options: [
          "Position rules: a group's first ramp rises toward 8V, its last falls to 0V, and holds/steps pin the levels between",
          "The pot sets direction continuously — counterclockwise ramps fall, clockwise ramps rise, noon holds flat",
          "Ramps alternate automatically, up then down then up, so any group always ends where it started",
          "A long press on the type button flips the current segment's direction and lights the LED white",
        ],
        a: 0,
        why: "There's no attack/decay switch — geometry is the grammar. Ramp-hold-ramp reads as attack, sustain, release; put a step in the middle and the envelope waits there for a trigger. Once the position rules click, any classic envelope is just a sentence you spell with segment types.",
      },
      {
        id: "sg7", kind: "mc", zone: "outrow", tags: ["idm"],
        q: "The Ouroboros easter egg: how do you summon it, and what does Stages become?",
        options: [
          "Loop the rear daisy-chain cable back on itself — Stages becomes a 6-voice harmonic oscillator (slider 1 pitch, pots pick ratios, sliders set levels, gates ping)",
          "Hold all six type buttons down through a full power cycle — the module then reboots into the hidden oscillator bank, with the six sliders acting as a drawbar organ",
          "Patch OUT 6 into GATE 1 on the front panel and press the first and last buttons together to confirm the loop",
          "It requires the alternative firmware; the stock module has no easter egg, only the color-blind palette",
        ],
        a: 0,
        why: "The chain connector on the back normally links multiple Stages into one long module; loop it into itself — the snake eats its tail — and the firmware detects the paradox and switches personalities. Channel 1's pot fine-tunes around middle C; unpatched channels drone, gated ones become plucked partials. Verified straight from the firmware source.",
      },
      {
        id: "sgr1", kind: "recall", zone: "sliders", tags: ["ambient", "jazz"],
        q: "Free recall: build the breathing pad envelope, then dissolve it into a toolbox.",
        ans: "Gate into GATE 1 only: six segments, one group. Spell it — ramp up (curve on the pot), hold at the peak, ramp down to a shoulder, then loop two middle segments so the sustain undulates while the key is held; last ramp falls to zero for the release. Sliders sculpt the levels and times; the extra outputs give per-stage activity ramps to animate the filter and the space. Then dissolve: pull the gate, patch gates into several jacks, retype the segments — an LFO here, a sample-and-hold there, a step sequencer across three — and the envelope you built becomes six utilities without a single module swap.",
        why: "Stages is the rig's shape-shifter: the same six channels are one instrument or six depending on where the cables sit. Knowing the grammar — types, groups, loops, position rules — means never being one envelope short again.",
      },
      {
        id: "sg8", kind: "mc", zone: "gaterow", tags: ["idm"],
        q: "A single red STEP segment with a gate patched is secretly which classic utility?",
        options: [
          "A sample-and-hold with built-in slew — it captures the value at each trigger, and the pot glides every jump",
          "A clock divider — each incoming trigger advances an internal counter, and the slider sets the division",
          "A VCA for gates — the trigger passes through scaled by the slider's position at that moment",
          "A one-shot pulse stretcher whose output width tracks the pot, from ten milliseconds to a full second",
        ],
        a: 0,
        why: "Random voltage in, trigger clocking it, glide smoothing the staircase: the lag-processed S&H patch that usually takes two modules, in one segment — five more still free. The step's level CV can even swing to −8V under modulation, below what the slider alone reaches.",
      },
      {
        id: "sg9", kind: "mc", zone: "typerow", tags: ["ambient"],
        q: "You own one Stages but crave twelve segments. The hardware answer:",
        options: [
          "Chain multiple Stages via the rear connector — they discover each other and act as one long module",
          "There's a 12-segment firmware mode, toggled by holding the first and last buttons during power-on",
          "Impossible — six segments is a hard hardware limit, which is why groups exist in the first place",
          "Link them over MIDI through the TIME/LEVEL jacks, which double as a TRS data port on boot",
        ],
        a: 0,
        why: "The daisy-chain link is the same bus the Ouroboros easter egg abuses: modules ping their neighbors on boot and merge into a single segment chain, so an envelope can span two panels. One module is a toolbox; two are an instrument with a wingspan.",
      },
      {
        id: "sg10", kind: "mc", zone: "typerow", hard: true, tags: [],
        q: "Your Stages envelope is stuck cycling forever. The two documented traps:",
        options: [
          "The loop ends on the LAST segment, or a STEP segment sits inside the loop",
          "The loop crosses a group boundary, or two loops overlap on one segment",
          "The gate cable is carrying DC offset, or the loop was defined while the gate sat high",
          "A HOLD segment leads the loop, or the chain cable dropped mid-envelope",
        ],
        a: 0,
        why: "Escape happens by proceeding past the loop's end — so a loop ending at the final segment has nowhere to go, and a STEP inside a loop waits for a trigger that can't arrive from within. Both are from the manual's own 'Important' fine print. The exit either way: hold the loop's start or end button to disable it.",
      },
      {
        id: "sg11", kind: "mc", zone: "gaterow", tags: [],
        q: "A jack with NO cable attached, parked in a GATE input, is a documented tool for…",
        options: [
          "Splitting a group — the dummy detaches the segments to its right",
          "Muting a group — an empty jack reads as a permanently low gate",
          "Latching a group — the envelope holds its last value while parked",
          "Testing a group — the jack's presence forces one complete cycle",
        ],
        a: 0,
        why: "Groups are defined by the PRESENCE of jacks, not signals — so a dummy cable turns a six-segment envelope into a four-segment ADSR plus two free segments, or splits the panel into three self-looping ADs (dummies in 1, 3, 5). The companion habit: patch from RIGHT to left, so the leftmost segments stay free for LFOs and utilities.",
      },
      {
        id: "sg12", kind: "mc", zone: "sliders", tags: ["idm"],
        q: "A looping single RAMP with its GATE input patched becomes…",
        options: [
          "A clock-synced LFO — the slider picks divisions from 1/4× up to 4×",
          "A gated LFO — running while high, frozen at its last value while low",
          "A one-shot per pulse — each gate edge fires exactly one full cycle",
          "An envelope again — looping is only honored with the gate unpatched",
        ],
        a: 0,
        why: "Unpatched, the slider sets free-run rate; patched, it re-grids the incoming tempo. And the pot swaps to a proper LFO waveform menu — variable-slope saw/triangle, sine, variable trapezoid — instead of the envelope's curve shapes. A tempo-locked LFO in one segment, five segments still free.",
      },
      {
        id: "sg13", kind: "mc", zone: "pots", tags: [],
        q: "An independent HOLD segment leads two lives, decided by its GATE jack:",
        options: [
          "Patched: a pulse generator. Unpatched: a CV delay with the pot as time",
          "Patched: a sample-and-hold. Unpatched: a fixed offset from the slider",
          "Patched: a gate stretcher. Unpatched: a slew limiter on the CV input",
          "Patched: a clock divider. Unpatched: a manual momentary CV button",
        ],
        a: 0,
        why: "With a gate: slider sets the pulse voltage, pot the duration — and looping makes the pulse follow the gate length. Without: the slider's voltage arrives late by the pot's delay, a delayed-action CV source even with nothing patched in. Small segment, four utilities.",
      },
      {
        id: "sg14", kind: "mc", zone: "pots", tags: [],
        q: "An interior RAMP whose end level isn't pinned by its neighbors gets that level from…",
        options: [
          "Its own pot — the explicit fallback rule in the level geometry",
          "The previous segment's slider, extended forward one position",
          "Zero volts — undetermined levels always resolve to the floor",
          "The group's first segment, which sets a reference for the rest",
        ],
        a: 0,
        why: "Rules 1–3 handle the first ramp (to 8V), the last (to 0V), and neighbors of HOLD/STEP; rule 4 hands anything else to the pot. That's the mechanism behind multi-break-point envelopes — an AD1D2SR with two different decay plateaus is just interior ramps with pot-set landing points.",
      },
      {
        id: "sg15", kind: "mc", zone: "b1", hard: true, tags: [],
        q: "Press and hold a SINGLE-segment group's type button for about three seconds. You get…",
        options: [
          "A hidden fourth segment type, announced by a rainbow LED",
          "A factory reset of that segment's pot and slider positions",
          "The color-blind LED palette, toggled for the whole module",
          "A latched gate on that segment until the button is held again",
        ],
        a: 0,
        why: "The alt type exists only for single-segment groups (grouped, it reverts to RAMP) — a firmware-verified extra beyond the printed manual. The color-blind palette is real too, but its gesture is different: hold segment 1's button during POWER-ON, after which types read as flicker/steady/dim-blink instead of green/yellow/red.",
      },
      {
        id: "sg16", kind: "mc", zone: "gaterow", tags: [],
        q: "Connecting or disconnecting the rear 3-pin chain cable safely requires…",
        options: [
          "The system powered OFF — the manual is explicit about this one",
          "Only that both modules share a bus board and a ground reference",
          "Holding both end-modules' first buttons during the connection",
          "Nothing special — the chain link is hot-pluggable by design",
        ],
        a: 0,
        why: "The one hardware warning in the manual. A software cousin worth knowing from the firmware: pulling a GATE cable takes about two seconds to actually break up the groups — the pause before segments re-form isn't your patch misbehaving, it's the debounce.",
      },
    ],
  },
  {
    id: "qpas",
    name: "Make Noise QPAS",
    maker: "Make Noise",
    kind: "Quad peak stereo filter",
    items: [
      {
        id: "loc-qp-sp", kind: "locate", fine: true, zone: "spl", tags: ["ambient"],
        q: "Precision: tap the SMILE PASS output — the filter type QPAS invented.",
        why: "Fourth jack down in the left output column. Smile Pass changes its topology as the cutoff moves, keeping output level roughly constant across the sweep — the subtle-filtering output. One rule: it's stereo ONLY; its outputs are deliberately not normalled for mono because the complex response would phase-cancel.",
      },
      {
        id: "loc-qp-ping", kind: "locate", fine: true, zone: "pingl", tags: ["idm"],
        q: "Precision: tap a !!¡¡ input — the jack Make Noise wouldn't name.",
        why: "The big-ringed jack in each Radiate section's bottom row. Clock, gate, or audio here reaches into most of the circuit at once — occasional excitement and accents, or continuous extra harmonics. Each !!¡¡ touches two peaks, one per stereo side. The manual's whole spec is: reward for experimentation.",
      },
      {
        id: "loc-qp-freq2", kind: "locate", fine: true, zone: "freq2", tags: [],
        q: "Precision: tap FREQ 2 — the cutoff input with no seatbelt.",
        why: "Bottom of the center column, under FREQ 1. FREQ 1 goes through the attenuverter; FREQ 2 is un-attenuated, full depth, always. Melodic or audio-rate cutoff modulation goes here while FREQ 1 stays free for an envelope with its own depth control.",
      },
      {
        id: "qp1", kind: "mc", zone: "freqz", tags: [],
        q: "The architecture in one line: what do the four filter cores share, and what splits them apart?",
        options: [
          "All four share one FREQ and one Q — the two RADIATE controls spread each side's pair of peaks around the shared cutoff",
          "Each core has its own cutoff, and FREQ is a macro that drags all four along at fixed offsets you set once",
          "Two cores are permanently low-pass and two high-pass; the output jacks just mix them in different ratios",
          "They share nothing — QPAS is four separate filters that happen to live behind a single panel",
        ],
        a: 0,
        why: "One cutoff, one resonance, four peaks — and all four filter types (LP/BP/HP/SP) are available simultaneously from their own jacks, each output carrying two peaks. Radiate is what turns a static filter sweep into something that breathes: it's the distance between peaks, per stereo side.",
      },
      {
        id: "qp2", kind: "mc", zone: "radl", tags: ["ambient"],
        q: "One LFO into the Radiate-L CV input, nothing in Radiate-R CV. What happens on the right side?",
        options: [
          "It's modulated too — R's CV input is normalled to L's — and inverting one attenuverter makes the sides move oppositely",
          "Nothing happens on the right; the two Radiate circuits are fully independent, which is why there are two knobs",
          "The right side copies the left exactly and permanently — stereo motion needs a second modulation source",
          "The LFO is blocked until both inputs are patched; a half-patched pair mutes Radiate as a safety",
        ],
        a: 0,
        why: "The normalling is the stereo-animation shortcut: one modulator, both sides, with each side's attenuverter setting depth AND polarity. Same settings = the peaks breathe together; invert one = the stereo field pulls apart and back. That's the 'peaks dancing around each other' in the module's own description.",
      },
      {
        id: "qp3", kind: "mc", zone: "qz", hard: true, tags: [],
        q: "Where is ZERO resonance on the Q knob?",
        options: [
          "Around 9:00 — below that is NEGATIVE resonance, where the peaks are attenuated instead of accentuated",
          "Fully counterclockwise, like every other filter — the whole sweep from there adds resonance smoothly",
          "At noon exactly, with symmetric boost to the right and an identical mirrored boost to the left",
          "There is no zero; the QPAS always self-oscillates a little, which is the analog character",
        ],
        a: 0,
        why: "The counterclockwise zone actively dips the peaks — a notch-ish, softened character no ordinary resonance knob reaches. Mechanically, Q feeds the Band Pass outputs back into the filter inputs; crank it with low input Level and the resonance can end up louder than the signal, which is exactly what the Level control is there to balance.",
      },
      {
        id: "qp4", kind: "mc", zone: "levelz", tags: [],
        q: "The LEVEL section is a VCA — but placed where, and with what response?",
        options: [
          "BEFORE the filter (VCA→VCF), exponential — a linear envelope plays it naturally; a Maths exponential one goes hyper-snappy",
          "After the filter and linear — the classic chain, chosen so that resonance can never overload the final output amplifier stage",
          "It's a passive attenuator with no CV response at all; the jack beside it is only a signal input",
          "It's an input compressor that levels whatever arrives, which is why QPAS has no drive control",
        ],
        a: 0,
        why: "Backwards from the classic VCF→VCA chain on purpose: the filter's character (especially resonance) isn't being choked by a VCA after the fact, and in many patches it replaces a dedicated VCA entirely. It also doubles as input drive — the balance point between signal and self-resonance.",
      },
      {
        id: "qp5", kind: "mc", zone: "outs", tags: [],
        q: "Mono source, one cable out of LP Left only. What's in that cable?",
        options: [
          "All four peaks mixed — patching the Right output too would split them into two pairs",
          "Just one core's output; the other three stay silent until their own jacks are patched",
          "Nothing at all — QPAS requires both outputs of a pair to be patched before either passes audio",
          "The dry input, unfiltered — a single patched output bypasses the cores as a safety default",
        ],
        a: 0,
        why: "The I/O normalling makes every combination work: L input only feeds all four cores; L output only sums all four peaks; add the R cables and everything splits into true stereo. The exception is always Smile Pass — stereo only. And a dummy cable in an R output is itself a patching tool: it un-mixes the L side.",
      },
      {
        id: "qp6", kind: "mc", zone: "ins", tags: ["idm"],
        q: "Patch a bare trigger stream into the AUDIO input with Q above 11:00. QPAS becomes:",
        options: [
          "A plucked voice — each trigger pings the filters; FREQ is the pitch, Q the decay, and FREQ sequences into melody",
          "Muted — triggers aren't audio, and the input stage's AC coupling strips anything that isn't a waveform",
          "A clock divider — the four cores fire in rotation, one per trigger, at a quarter of the incoming rate",
          "An envelope follower — the trigger rate is converted to a voltage that sweeps the cutoff up and down",
        ],
        a: 0,
        why: "QPAS is direct coupled and pingable — the low-pass-gate move without a Strike input. Radiate full counterclockwise keeps the ping simple; opening it splits the pluck into detuned partials. A heavily-attenuated sine into FREQ 1 adds FM-style bite to each pluck, per the manual's own recipe.",
      },
      {
        id: "qp7", kind: "mc", zone: "freqcv", hard: true, tags: [],
        q: "The manual's Feedback Distortion patch: dummy cable in LP-Right, then what?",
        options: [
          "Patch BP or HP Right BACK into FREQ 1 — the filter modulates its own cutoff with its own output, liquid metal to decayed rust",
          "Patch FREQ 2 into FREQ 1 with a stackable cable, letting the two CV inputs short together into chaos",
          "Leave everything unpatched, max the Q, and let the four peaks intermodulate acoustically inside the module",
          "Patch LP Left back into the R audio input, folding the filtered signal through the opposite side's pair of cores a second time",
        ],
        a: 0,
        why: "The dummy cable un-mixes the outputs so the feedback tap differs from what you monitor; the FREQ 1 attenuverter and Radiate-R then set how nasty the self-modulation gets, with Q as the intensity dial. Same trick underlies the Spectral Crossfader patch: dummy in LP-R, mix LP-L against HP-R, and FREQ crossfades between two voices.",
      },
      {
        id: "qpr1", kind: "recall", zone: "radl", tags: ["ambient", "jazz"],
        q: "Free recall: the transient-resonator ritual — QPAS and Morphagene as one instrument.",
        ans: "Morphagene outputs into both QPAS inputs, its CV OUT into Q CV with the attenuverter clockwise — now the reel's own dynamics push the resonance, so every transient in the splice grows a ringing tail. FREQ below noon to pick where the tails bloom, monitor HP or LP to choose their color. Then animate: one slow LFO into Radiate-L CV, both attenuverters set opposite, so the four peaks pull apart across the stereo field as the splices play. When the material goes quiet, send the clock to the !!¡¡ inputs to keep the filter twitching in rhythm.",
        why: "Straight from the manual's Transient Resonator idea, tuned for this rig: the tape machine supplies both the audio and the modulation, and QPAS turns dynamics into resonance. It's the missing link between the Morphagene's chopped material and the Mimeophon's time — filter the splices, then repeat the rings.",
      },
      {
        id: "qp9", kind: "mc", zone: "levelz", hard: true, tags: [],
        q: "Q is cranked and the output is ALL scream, no source. Which knob is the cure — and why does it work?",
        options: [
          "LEVEL — with high Q, a lower input level lets self-resonance overpower the signal; Level sets that balance",
          "FREQ — detune the cutoff away from the input's strongest harmonic and the screaming stops immediately",
          "Radiate — spreading the peaks apart divides the resonant energy across frequencies until it dissipates",
          "There is no cure but lowering Q; resonance and input level are independent circuits on this filter",
        ],
        a: 0,
        why: "Because the VCA sits BEFORE the filter, input level and resonance are on a see-saw: quiet input, loud ringing; hot input, drive and body. Level is therefore two controls in one — an envelope destination and the mix knob between your sound and the filter's own voice.",
      },
      {
        id: "qp10", kind: "mc", zone: "outs", tags: ["ambient"],
        q: "The Spectral Crossfader patch: two voices in L and R, dummy in LP-R, mix LP-L with HP-R. What does FREQ become?",
        options: [
          "A crossfader between the two voices — sweeping the cutoff hands the spectrum from one source to the other",
          "A pitch control for both voices at once, tracking them in parallel while the dummy cable holds the split",
          "A stereo balance control — the cutoff position pans the mix between the left and right output pairs",
          "Nothing unusual — it's still just a cutoff; the patch's magic is entirely in the dummy cable",
        ],
        a: 0,
        why: "Voice 1 lives below the cutoff (LP-L), voice 2 above it (HP-R); moving FREQ moves the border between their territories. One knob performs a mix decision and a timbre decision simultaneously — the QPAS as DJ mixer, from the manual's own patch page.",
      },
      {
        id: "qp11", kind: "mc", zone: "ins", tags: [],
        q: "Mixing a VCO's dry sine alongside its QPAS-filtered self: the manual's safe routes are…",
        options: [
          "Mix PRE-filter, or post-filter through an INVERTING mixer — plain mixing cancels",
          "Mix post-filter at carefully matched levels — the cores are phase-linear by design",
          "Mix through the !!¡¡ inputs, which exist exactly for parallel dry paths",
          "Never mix — the QPAS is wet-only and parallel paths need a second filter",
        ],
        a: 0,
        why: "Filters rotate phase, so a naive dry-plus-wet sum thins exactly the frequencies you wanted to reinforce. Pre-QPAS mixing has a bonus: the internal exponential VCA then rides BOTH signals. Post-QPAS, an inverting mixer (a spare attenuverter counts) flips the wet back into agreement.",
      },
      {
        id: "qp12", kind: "mc", zone: "freqz", tags: [],
        q: "The QPAS cores' slope:",
        options: [
          "12dB per octave — the gentler of the two classic synth slopes",
          "24dB per octave — full ladder steepness on all four outputs",
          "6dB per octave — single-pole, which is why Smile Pass is subtle",
          "Variable — Q steepens the slope alongside the resonant peak",
        ],
        a: 0,
        why: "The one hard spec in the manual's filter-basics chapter: 12dB/oct cores, which is why the QPAS reads as painterly rather than surgical — four gentle slopes with eight peaks beats one steep cliff for stereo animation. The Mother-32 and DFAM ladders are the 24dB counterexamples in this rig.",
      },
    ],
  },
  {
    id: "erbeverb",
    name: "Make Noise Erbe-Verb",
    maker: "Make Noise + soundhack",
    kind: "Modeless voltage-controlled reverb",
    items: [
      {
        id: "loc-ev-revgate", kind: "locate", fine: true, zone: "revgate", tags: ["idm"],
        q: "Precision: tap the REVERSE gate input — time travel on a trigger.",
        why: "Left edge, under the green LED. A gate here reverses momentarily (the button toggles it instead); it needs only 1.5V, so nearly anything in the rig can drive it. What plays backwards is the Pre-Delay buffer — so the Pre-Delay knob is secretly the reverse-length control.",
      },
      {
        id: "loc-ev-cvout", kind: "locate", fine: true, zone: "cvoutj", tags: [],
        q: "Precision: tap CV OUT — the reverb reporting its own energy.",
        why: "Bottom-left corner with the amber LED. An envelope follower on the algorithm itself, 0–10V: louder wash, higher voltage. The manual's signature self-patch sends it back into Decay CV with the attenuverter inverted, so the reverb automatically reins itself in when feedback runs away.",
      },
      {
        id: "loc-ev-precv", kind: "locate", fine: true, zone: "precv", tags: [],
        q: "Precision: tap the PRE CV input — the one with no seatbelt.",
        why: "In the bottom CV row. Pre-Delay's CV is unity gain with NO attenuator — the manual's own advice is to pass your modulator through a Maths channel first. Fast sweeps pitch-shift the space; audio-rate modulation turns the room into gorgeously metallic tones.",
      },
      {
        id: "ev1", kind: "mc", zone: "sizez", tags: [],
        q: "SIZE runs from 'coffin' to 'heavens.' What makes that unusual for a reverb?",
        options: [
          "The full range — 35 cubic feet to 9.3 million — is live at all times; no modes fence it in",
          "It crossfades among six fixed room algorithms — coffin, room, plate, hall, ambient, heaven — with dead zones between the presets",
          "It's a pre-delay macro: bigger sizes automatically add proportionally more pre-delay, the way real rooms behave in nature",
          "It only takes effect at higher Decay settings, since small rooms can't sustain an audible tail",
        ],
        a: 0,
        why: "Most reverbs bury size inside an algorithm and clamp its range per preset. Modeless means room-at-noon, plate at 1–2:00, hall at 3:00, ambient at 4:00 are just landmarks on one continuous knob — and Size CV (with its attenuverter) morphs between spaces as a performance gesture.",
      },
      {
        id: "ev2", kind: "mc", zone: "tiltz", tags: [],
        q: "What happens to PRE-DELAY when a clock is patched to TEMPO?",
        options: [
          "It becomes bipolar around noon — clock divisions clockwise, multiples counterclockwise, 1/12 up to 12/1",
          "Nothing — the Tempo input synchronizes only the internal modulation Speed, never the Pre-Delay or the Reverse buffer",
          "It quantizes to whole bars of the incoming clock, rounding every knob position to the nearest downbeat",
          "It's disabled, and the knob becomes a second Size control scaled to the clock period",
        ],
        a: 0,
        why: "Unclocked it's 7–500ms of time-before-the-walls, deliberately independent of Size (tiny room miles away, huge room at your ear). Clocked, the first reflections land on musical divisions — 'nowhere in nature is the trajectory of sound synchronized to a machine,' the manual notes, approvingly. Reverse syncs the same way.",
      },
      {
        id: "ev3", kind: "mc", zone: "decayz", tags: ["ambient"],
        q: "DECAY reaches 120% reflection gain. What does past-100% mean, and what modulates this parameter best?",
        options: [
          "The tail GROWS instead of settling (infinity at full clockwise) — and being feedback-based, it answers slow modulation best",
          "The input stage soft-clips as a warning (a built-in limiter) — and it responds best to audio-rate modulation",
          "The output level doubles (a make-up gain stage) — and it responds identically at every modulation speed",
          "The dry path is removed (wet-only operation) — and it accepts only clocked, stepped modulation",
        ],
        a: 0,
        why: "Over-unity feedback keeps pumping energy back into the algorithm, so the room swells rather than fades. And unlike Size or Pre-Delay, Decay's response is slow by nature — long Maths envelopes, Wogglebug's lazier voltages, or a divided Pressure Points sequence move it more musically than fast LFOs.",
      },
      {
        id: "ev4", kind: "mc", zone: "decayz", hard: true, tags: [],
        q: "ABSORB is two acoustic parameters on one knob. What's the travel?",
        options: [
          "Full CCW: no diffusion, no damping · 10:00: full diffusion, no damping · full CW: both at maximum",
          "Full CCW: full damping, no diffusion · 10:00: an equal blend of the two · full CW: full diffusion, no damping",
          "Full CCW: fully dry signal · 10:00: an even half-wet mix · full CW: fully wet signal",
          "Full CCW: darkest tone · 10:00: flat, neutral response · full CW: brightest tone",
        ],
        a: 0,
        why: "Diffusion is how fast echo density builds — high suits percussion (a 'live' room), low keeps voices intelligible. Damping is the rugs-and-velvet parameter, eating high frequencies over time for a darker, deader space. The knob sweeps through the useful combinations, and its whole effect scales with how much Decay it has to act on.",
      },
      {
        id: "ev5", kind: "mc", zone: "modz", tags: ["ambient"],
        q: "DEPTH is bipolar with minimum at noon. What lives on each side?",
        options: [
          "CCW: Cyclic — cascaded chorus into doppler swirls · CW: Ergodic — random room shifts, Shimmer at full clockwise",
          "CCW: pre-delay wobble · CW: size wobble — the same internal LFO routed to two different destinations",
          "CCW: mono modulation · CW: stereo modulation — image width is the only difference between the sides",
          "CCW: slow fixed-depth sweeps · CW: fast fixed-depth sweeps — rate and direction on one knob",
        ],
        a: 0,
        why: "This is modulation embedded inside the algorithm, not bolted on — it adds and removes energy, detunes, diffuses. A touch of it smooths resonances and tames Decay; a lot of it with infinite Decay makes ghost choirs and bowed gongs. One gotcha the manual flags: with Depth at noon, the Speed knob audibly does nothing.",
      },
      {
        id: "ev6", kind: "mc", zone: "modz", tags: [],
        q: "High SPEED versus low SPEED on the internal modulation:",
        options: [
          "High speed smooths the whole algorithm into natural sustains; low speed reads as audible chorus, evolution, swirl",
          "High speed adds grit and aliasing noise; low speed is inaudible maintenance the manual advises leaving alone",
          "Speed matters only while the Reverse buffer is engaged, where it sets the rate of the flips",
          "Low speed disables the modulation entirely; the usable range starts at about noon and runs clockwise",
        ],
        a: 0,
        why: "The fast end is invisible glue — long tails that sound real. The slow end is atypically slow for any reverb and reads as movement you can hear. Internally it runs ½–256 cycles per second, but clocked through TEMPO the range explodes to 1/48 up to 9000 — from geological to audio-rate.",
      },
      {
        id: "ev7", kind: "mc", zone: "tiltz", tags: ["jazz"],
        q: "Where does TILT sit in the algorithm, and why does that matter?",
        options: [
          "Dead last, after all feedback — it shapes the final tone without touching the reverb's energy or behavior",
          "First in the chain, pre-filtering what enters the room the way Absorb's damping works inside it",
          "Inside the feedback loop, so each pass tilts progressively further, like an EQ printed over and over",
          "In parallel with the wet path — a dry-signal EQ that never hears the reverberation at all",
        ],
        a: 0,
        why: "That placement is the whole point: unlike Absorb (which lives in the feedback and changes the room), Tilt is a see-saw EQ on the result — noon flat, counterclockwise thick and thunderous, clockwise thin and sparkly to sit under a busy mix. Modulated slowly with long Decay, it behaves like a phase shifter.",
      },
      {
        id: "ev8", kind: "mc", zone: "reversez", hard: true, tags: ["idm"],
        q: "The REVERSE recipe from the manual asks for Mix full wet, Size full CCW, Decay full CCW. Why so extreme?",
        options: [
          "Reverse plays only the PRE-DELAY buffer backwards — killing the forward room isolates the slices, whose length Pre-Delay sets",
          "Reverse needs total feedback silence to compute — any Decay at all makes the reversed buffer glitch and stutter audibly",
          "Those settings unlock a granular mode that the manual documents nowhere except this one recipe page",
          "It protects the converters, which reverse playback would otherwise drive past clipping at high Size",
        ],
        a: 0,
        why: "Reverse isn't a backwards reverb tail — it's the pre-delay buffer played in retrograde (42ms–500ms free-running, 0.1ms to 5.46 SECONDS when tempo-synced). Minimizing the actual room makes the reversed audio the star, and the LED's flicker rate shows the buffer length you've dialed.",
      },
      {
        id: "ev9", kind: "mc", zone: "io", tags: [],
        q: "Where's unity gain on the input LEVEL, and what's the trick hiding in the MIX control?",
        options: [
          "Unity at ~3:00 (beyond is drive into overload) — and Mix is a combo pot: patch a CV and the knob becomes its depth",
          "Unity at noon (beyond is clean boost) — and Mix is stepped: patch a CV and the knob snaps to eight fixed blends",
          "Unity fully clockwise (there's no drive stage) — and the Mix CV is bipolar, swinging around the knob's setting",
          "Unity is auto-sensed (no fixed point) — and Mix ignores its CV whenever audio is present at the input",
        ],
        a: 0,
        why: "Level past 3:00 is a flavor decision — analog gain, then clipping, then digital overload. The Mix combo pot is the classic Make Noise move: patch a CV and the knob becomes that signal's attenuator, which is exactly how the manual's Gated Reverb patch chops the wash with an envelope that follows your playing.",
      },
      {
        id: "evr1", kind: "recall", zone: "cvrow", tags: ["ambient", "jazz"],
        q: "Free recall: Decay Hell, domesticated — the self-regulating cathedral.",
        ans: "Start from the Hall recipe: Size 3:00, Pre-Delay 11:00, Decay around 1:00, Absorb 11:00, a little Depth. Ride Decay to the edge — the point just before the wash goes infinite. Pressure Points pressure into Decay CV, attenuverter full clockwise: pressing a touchplate now shoves the room past 100% into blooming feedback, and releasing lets it exhale back. Then install the safety net: CV OUT into Absorb CV — or into Decay CV inverted — so when the energy peaks, the reverb darkens and reins itself in automatically. Finish with Depth toward Ergodic for shimmer in the sustain, and Tilt to seat the wash under the horn.",
        why: "It's the manual's Decay Hell patch plus its own self-patching cure, using the rig's touchplates as the expression control. The reverb stops being an ending and becomes an instrument that pushes back — the Erbe-Verb argument in one patch.",
      },
      {
        id: "ev10", kind: "mc", zone: "sizez", tags: ["jazz"],
        q: "From the manual's room recipes: Size at 1:00, Pre-Delay fully counterclockwise, Depth at noon. Which classic space is this?",
        options: [
          "Plate — instant reflections, a medium-large body, no modulation: the studio vocal-and-horn classic",
          "Cathedral — the long pre-delay hides behind the huge body while heavy modulation smears the tail into a choir",
          "Spring tank — a small body with instant attack, mimicking a torsion spring's boing without the clang",
          "Gated room — the zero pre-delay is exactly what a gate needs to chop the tail on the beat",
        ],
        a: 0,
        why: "Plates are sheets of steel, not rooms — sound hits them immediately, so the recipe kills Pre-Delay entirely and parks Size just past noon. The recipes are worth memorizing as landmarks: Room is everything-at-noon, Hall pulls Size to 3:00, Heaven is everything clockwise.",
      },
      {
        id: "ev11", kind: "mc", zone: "modz", tags: ["ambient"],
        q: "Besides making choruses and shimmers, a SMALL amount of internal modulation does quiet maintenance work. What?",
        options: [
          "It smooths metallic resonances and reins in the Decay — the glue that makes long tails sound natural",
          "It raises the apparent loudness about 3 dB by widening the stereo image at the crossfeed stage",
          "It keeps the DSP clocked so mode-switching never clicks — purely technical housekeeping, never audible",
          "It shortens the pre-delay slightly, tightening the room the way early reflections do in real halls",
        ],
        a: 0,
        why: "A touch of Depth with brisk Speed breaks up the standing waves that make digital reverbs whistle on long decays. That's why the Hall and Ambient recipes all include a little Depth — the modulation you don't hear is what makes the tail believable.",
      },
      {
        id: "ev12", kind: "mc", zone: "io", tags: ["idm"],
        q: "A skinny trigger into the Erbe-Verb's TEMPO input fails to sync. The spec it missed:",
        options: [
          "At least 1.5V of amplitude AND at least 6ms of pulse width",
          "At least 5V of amplitude — the input is deliberately deaf below",
          "A 50% duty cycle — the sync engine measures both pulse edges",
          "A rising edge faster than 1V per millisecond, like the Moogs",
        ],
        a: 0,
        why: "Two requirements, and width is the one that bites: many trigger outputs are shorter than 6ms. Tempi's Clock Edit page is the in-rig fix — flip that channel from 10ms trigger to 50% clock and the sync locks. The general CV inputs here read ±5V (Mix CV unipolar 0–5V), and the audio input is AC-coupled expecting rack-level 10Vpp.",
      },
      {
        id: "ev13", kind: "mc", zone: "tiltz", tags: [],
        q: "TILT's see-saw is asymmetric on purpose:",
        options: [
          "The high band swings ±24dB against the low band's ±12dB",
          "The low band swings ±24dB against the high band's ±12dB",
          "Cut reaches twice as deep as boost on both of the bands",
          "The bands are equal — only the pivot frequency is offset",
        ],
        a: 0,
        why: "Clockwise 'thin' moves are stronger than counter-clockwise 'thick' ones — brightening the tail is a bigger gesture than darkening it, with unity at noon. Two more named recipes for the collection: Ambient (Size 4:00, Decay 2:00, Depth 2–3:00) and Shimmer (the same, but Depth fully clockwise into Ergodic sparkle).",
      },
    ],
  },
  {
    id: "tempi",
    name: "Make Noise Tempi",
    maker: "Make Noise",
    kind: "6-channel time-shifting clock",
    items: [
      {
        id: "loc-tp-tempo", kind: "locate", fine: true, zone: "tempoj", tags: [],
        q: "Precision: tap the TEMPO input — where the rig's one clock enters.",
        why: "Left side, above the purple spiral. An external clock here becomes the Leading Tempo after just two pulses; every channel is then a multiple, division, or phase-shifted cousin of it. One warning from the manual: self-patching a channel back into this jack creates a feedback loop that races to maximum or minimum tempo — unless that channel is 1:1.",
      },
      {
        id: "loc-tp-mod", kind: "locate", fine: true, zone: "modj", tags: ["idm"],
        q: "Precision: tap MOD — the gate that reaches into the clockwork.",
        why: "Right side, mid-panel. Depending on the Program Edit settings, a gate here Shifts clock values between mod-enabled channels like a shift register, or Runs/Stops them in one of three named behaviors. With both enabled at once, Shift moves to the Select Gate jack and MOD keeps Run/Stop.",
      },
      {
        id: "loc-tp-selcv", kind: "locate", fine: true, zone: "selcv", tags: [],
        q: "Precision: tap SELECT CV — the absolute authority on which State plays.",
        why: "The white-boxed jack with the combo pot beside it. CV here (0–5V) selects among 64 stored States and always overrides Select Gate stepping — the knob alone works as a manual State selector. The manual's reset trick uses both: step linearly with the Gate, then a pulse at CV yanks everything back to State 1.",
      },
      {
        id: "tp1", kind: "mc", zone: "chbtns", tags: ["jazz"],
        q: "HUMAN programming versus MACHINE programming:",
        options: [
          "Human: TAP a channel button at the rate you want · Machine: HOLD PGM_A + tap n times for ÷n, or PGM_B for ×n",
          "Human: turn the State knob to a felt tempo · Machine: let the State CV input choose every division for you",
          "Human: unquantized free tempo per channel · Machine: strict division of whatever rides the Tempo Bus",
          "Human: the six buttons play like drum pads · Machine: the outputs follow a stored Euclidean pattern table",
        ],
        a: 0,
        why: "Two philosophies, one clock: play the rhythm at the module and it interprets you (at the resolution you chose — 100% snaps to integers, 25% lets your timing breathe), or count taps and it obeys exactly. Fine-tuning bridges them: hold a channel button and press PGM_A/B to nudge it slower or faster in tiny steps — including into non-integer territory.",
      },
      {
        id: "tp2", kind: "mc", zone: "pgm", hard: true, tags: [],
        q: "You need ÷32. Nobody taps 32 times. The shortcut:",
        options: [
          "Hold PGM_A, tap the channel twice for ÷2 — then, still holding, each press of PGM_B doubles it up to ÷32",
          "Hold both PGM buttons for three seconds and the channel jumps straight to its maximum division and latches there",
          "Turn the State knob while holding the channel button — the printed 2–14 scale doubles as a divisor dial",
          "Tap the channel button with two fingers at once — simultaneous touches are deliberately counted double",
        ],
        a: 0,
        why: "The opposing PGM button is a doubler during coarse programming, in both directions (PGM_B held, PGM_A doubling multiples). And a single press while holding a PGM button resets that channel to 1:1 — the panic button for a channel that wandered off.",
      },
      {
        id: "tp3", kind: "mc", zone: "chbtns", tags: [],
        q: "The channel button colors, decoded:",
        options: [
          "Blue: active · red: muted · purple: mod-enabled · pink: muted and mod-enabled at once",
          "Blue: bank 1 · red: bank 2 · purple: bank 3 · pink: bank 4 — the buttons mirror the State LED",
          "Blue: division · red: multiple · purple: exactly 1:1 · pink: a phase-shifted channel",
          "Blue: slow clock · red: fast clock · purple: externally synced · pink: free-running",
        ],
        a: 0,
        why: "PGM_A opens the Mute page, PGM_B the Mod page; each channel button toggles its state there. The performance trick lives in red: muted channels keep flashing their programmed clock and accept NEW programming silently — cue up a rhythm change, then unmute it on the downbeat.",
      },
      {
        id: "tp4", kind: "mc", zone: "modz", hard: true, tags: ["idm"],
        q: "SHIFT, with channels 2, 3, and 5 mod-enabled, does what on each MOD gate?",
        options: [
          "The clock values rotate through the mod-enabled channels like a shift register — CW, CCW, or Random per the settings",
          "The mod-enabled channels reset to 1:1 together and re-count their divisions from the gate's rising edge onward",
          "The values randomize once, then latch until the State is stored again or the power is cycled off",
          "The enabled channels trade MUTE status — playing ones rest and resting ones play, on every gate",
        ],
        a: 0,
        why: "The rhythms trade places instead of changing — same material, new orchestration, on a gate you can send from one of Tempi's own outputs. Muted channels sit out of the rotation, at least two channels must be enabled for anything audible, and leaving the State restores the original values.",
      },
      {
        id: "tp5", kind: "mc", zone: "modz", tags: [],
        q: "The three Run/Stop personalities (and their nicknames):",
        options: [
          "Run/Stop: enabled channels follow the gate · Run/Stop ALL ('Cigler'): everything follows, resetting on Run · Alt ('Lowe'): disabled channels do the INVERSE",
          "Half ('Cigler'): gate halves the tempo · Double ('Lowe'): gate doubles it · Alt: gates alternate between the two, channel by channel",
          "Mute: the gate silences enabled channels · Solo: the gate isolates them · Alt: the gate swaps the two groups' levels",
          "Reset: the gate restarts the enabled channels from step one · Hold: the gate freezes them in place · Alt: the gate reverses their counting direction",
        ],
        a: 0,
        why: "ALL is the DAW-sync mode — a beginning and an end, everything resetting together (give it two bars of silent clock to lock first). Alt Run is call-and-response: one gate makes half the rig breathe in while the other half breathes out. A run started mid-phase KEEPS that phase offset — external phase modulation by gate.",
      },
      {
        id: "tp6", kind: "mc", zone: "selectz", tags: [],
        q: "Hold PGM_A + PGM_B together, then press button 6. What just happened?",
        options: [
          "MUTATE — a slightly-deviated copy of the previously-Copied State pastes over the selected one",
          "FACTORY RESTORE — the original Bank A rhythm library returns, silently overwriting all four banks at once",
          "GLOBAL MUTE — all six channels stop until the same three-button combination is pressed a second time",
          "TEMPO NUDGE — the Leading Tempo shifts one fine increment, for beat-matching against a DJ deck by ear",
        ],
        a: 0,
        why: "The State Edit page (hold A+B) is recall/store/copy/paste plus Mutate — Tempi's own variation generator. Mutating a 1:1 channel barely moves it; mutating a copy of a copy compounds the drift. And as everywhere in this rig's Make Noise gear: nothing survives power-off until you Store.",
      },
      {
        id: "tp7", kind: "mc", zone: "selectz", hard: true, tags: [],
        q: "On the Select Bus, who leads — Tempi or René?",
        options: [
          "René leads; Tempi only FOLLOWS — it receives State changes over the bus but never transmits them",
          "Tempi leads; as the rig's clock master it broadcasts State changes that a following René is built to obey",
          "Either can lead — a long press on PGM_A toggles which of the two modules currently owns the bus",
          "Neither leads; the Select Bus is peer-to-peer, and both modules mirror each other's changes symmetrically",
        ],
        a: 0,
        why: "The patch-less partnership: set René to LEAD and Tempi to Follow, and changing a State on René switches Tempi's clocking scenario in the same gesture — even René's Mesh and Multi-Paste operations propagate. Tempi's own State CV and Gate still work while following, as offsets around the bus's choice.",
      },
      {
        id: "tp8", kind: "mc", zone: "outs", tags: [],
        q: "Fresh from the factory, Bank A's 16 States include:",
        options: [
          "Divider and multiplier sets in powers of 2, primes, integers, evens, odds, and Fibonacci — plus a phase demo and a drift étude",
          "Sixteen empty init states, every channel at 1:1, waiting for their first Store command before they do anything",
          "The sixteen classic drum-machine grids — four-on-the-floor through breakbeat shuffles — mapped one per state slot",
          "A chromatic tuning table: each state clocks the six outputs at successive equal-tempered frequency ratios",
        ],
        a: 0,
        why: "State 2 divides by powers of two; state 3 by primes (÷2 ÷3 ÷5 ÷7 ÷11 ÷13); state 7 by Fibonacci (÷2 ÷3 ÷5 ÷8 ÷13 ÷21); states 8–13 mirror them as multipliers. State 16 sets each channel one fine-decrement apart so adjacent outputs drift in and out of phase — a phasing étude built in. All overwritable, all restorable.",
      },
      {
        id: "tpr1", kind: "recall", zone: "chbtns", tags: ["ambient", "idm"],
        q: "Free recall: one clock, warped on purpose — Tempi as the rig's conductor.",
        ans: "Master clock into TEMPO; two pulses and it's the Leading Tempo. Deal the time out: Machine-program the drum channels with held-PGM taps (doubling with the opposite button for the deep divisions), Human-tap the melodic channels at 50% resolution so they carry your feel. Send one output to René's X-CLK and a different division to Y-CLK — the Cartesian channel now composes from Tempi's arithmetic. Another division gates Echophon's Freeze for synchronized stutters. Mod-enable two channels and let a slow gate Shift their values back and forth for orchestration changes; mute a channel, quietly reprogram it, unmute on the downbeat. Store the State, Copy, Mutate into the next slot — then put René in LEAD and Tempi in Follow so one touch changes both machines' worlds at once.",
        why: "This is the doctrine chapter made hardware: every rhythm in the case is one clock viewed through different arithmetic, and Tempi is where the arithmetic lives. The Select Bus handshake with René means the sequencer and the clock distributor change scenes as a single instrument.",
      },
      {
        id: "tp9", kind: "mc", zone: "pgm", hard: true, tags: ["idm"],
        q: "The Phase page (press PGM_A + PGM_B together): what do coarse and fine adjustments actually move?",
        options: [
          "Coarse: a whole Leading-Tempo cycle · fine: a quarter cycle — and coarse shifts are nearly inaudible on integer multiples",
          "Coarse: swaps a channel's phase with its neighbor's · fine: nudges the swap point forward in millisecond steps",
          "Coarse: sets the gate width in quarter steps · fine: trims it in one-percent steps against the master clock",
          "Coarse: rotates all six outputs one jack over · fine: crossfades a channel between two adjacent jacks",
        ],
        a: 0,
        why: "Phase is where grooves stop being grids: a quarter-cycle fine shift on the snare channel is a push or drag you programmed on purpose. The subtlety trap: a channel at ×4 fires on every tempo pulse anyway, so whole-cycle offsets vanish — phase bites hardest on divisions and non-integer clocks.",
      },
      {
        id: "tp10", kind: "mc", zone: "tempoz", tags: [],
        q: "How many ways can the Leading Tempo be set — and what are they?",
        options: [
          "Five: the stored tempo, an external clock, the Tempo Bus, Channel-1 tap (if enabled), or the State pot/CV with tap off",
          "Three: an external clock, tap tempo, or the MOD input's average gate rate as measured over one full bar",
          "Two: the clock input or the State knob — every other control on the panel selects States, nothing else",
          "Four: external clock, tap tempo, MIDI over the Select Bus, and a calibration trimmer on the module's back",
        ],
        a: 0,
        why: "The module always has a tempo from somewhere — which is why it plays immediately on power-up (the stored one) and why tap tempo temporarily overrides an external clock. Knowing the priority order is knowing why the rig sped up when you tapped absent-mindedly.",
      },
      {
        id: "tp11", kind: "mc", zone: "pgm", hard: true, tags: ["idm"],
        q: "Double-press PGM A and PGM B together. The page you've opened decides…",
        options: [
          "Per-channel output width — a 50% duty clock, or a 10ms trigger",
          "Per-channel swing amount, from straight through a dotted shuffle",
          "Per-channel voltage range — 5V logic or 10V for vintage gear",
          "Per-channel polarity — pulses rising from 0V or falling from 8V",
        ],
        a: 0,
        why: "Clock Edit, the configuration layer under the performance surface. The width choice matters downstream: an Optomix or envelope reads a 50% gate very differently from a 10ms tick. Channel 1's slot also toggles Leading Tap Tempo — and with tap OFF, the State pot and CV become a voltage-controlled Leading Tempo.",
      },
      {
        id: "tp12", kind: "mc", zone: "modz", tags: [],
        q: "A gate at MOD that's an integer ratio of the Leading Tempo doubles as…",
        options: [
          "A phase-true channel RESET — divisions land back on the downbeat",
          "A tap source — each gate re-averages into the running tempo",
          "A mute toggle — the gate silences its channels while held high",
          "A shift trigger — every edge rotates the clock values one step",
        ],
        a: 0,
        why: "Run/Stop's secret second job: because restarting IS resetting, an in-grid gate re-phases channels without a tempo hiccup. Program Edit's Button 6 picks the input's grammar — Momentary (red, runs while high) versus Toggled (each rising edge flips run/stop) — which decides whether René's gates hold Tempi or bounce it.",
      },
      {
        id: "tp13", kind: "mc", zone: "outs", hard: true, tags: ["idm"],
        q: "The factory 'TEMPI Transposition' patch sequences an oscillator by…",
        options: [
          "Gating René's pitch CV through ModDemix with a ÷16 clock, summed into 1V/oct",
          "Feeding two divided clocks into SUM and quantizing the stair-step result",
          "Multing the 1:1 output into the oscillator's sync and FM at once",
          "Running the State CV into the oscillator while States hold pitches",
        ],
        a: 0,
        why: "René's quantized CV enters ModDemix's Aux; a ÷16 Tempi clock gates channel 1; the SUM output feeds the oscillator's 1V/oct — so the melody periodically jumps by whatever the channel attenuverter adds, a clocked transposer built from three modules' spare corners. Its chaotic cousin: René X-Gate into Tempi's own TEMPO input for the 'Clock Murmur' hiccup.",
      },
      {
        id: "tp14", kind: "mc", zone: "pgm", tags: [],
        q: "Which gesture persists EVERYTHING — all states and the current Leading Tempo?",
        options: [
          "Bank Edit's Store All Banks — double-press PGM A, then Button 2",
          "Any single-state Store — the tempo always rides along with it",
          "Just powering down slowly — Tempi checkpoints on the way out",
          "Holding both PGM buttons through one full Leading-Tempo cycle",
        ],
        a: 0,
        why: "The Bank Edit page (double-press PGM A) is the librarian: Button 1 cycles the four banks (blue/amber/pink/white), Buttons 4–6 copy, paste, and mutate whole banks, and Store All Banks is the one write that includes the Leading Tempo itself. Per-state Store saves that state alone — tempo not included.",
      },
      {
        id: "tp15", kind: "mc", zone: "chbtns", tags: [],
        q: "Restoring Tempi's factory states, per the manual:",
        options: [
          "Hold PGM A + PGM B + Button 5 at power-on, then press flashing Button 3",
          "Hold Buttons 1 and 6 together for ten full seconds while the module is running",
          "Remove the rear jumper and power-cycle twice within a minute",
          "Hold the Select Gate high through a full boot with no clock in",
        ],
        a: 0,
        why: "The three-finger boot combo, confirmed by the flashing red button — everything returns to the factory library and defaults (Human Resolution 50%, Shift CW, Run/Stop off). Worth doing deliberately and never accidentally: it replaces all 64 states, including anything you stored.",
      },
    ],
  },
  {
    id: "tides",
    name: "MI Tides",
    maker: "Mutable Instruments",
    kind: "Tidal modulator",
    items: [
      {
        id: "loc-td-range", kind: "locate", fine: true, zone: "rangeb", tags: [],
        q: "Precision: tap the RANGE button — three time-scales in one press.",
        why: "Top left. It moves the frequency center between ⅛ Hz (movements), 2 Hz (rhythms and modulations), and 130.8 Hz (audible tones) — green, yellow, red. The FREQUENCY knob then spans ±4 octaves around whichever center you chose. Same module, three careers.",
      },
      {
        id: "loc-td-shift", kind: "locate", fine: true, zone: "shiftk", tags: [],
        q: "Precision: tap SHIFT/LEVEL — the knob whose job depends on the output mode.",
        why: "Right side, middle row. In shapes mode it's an attenuverter on the main signal; in amplitude mode it chooses WHICH output the signal flows to; in time mode it slides the waveform's apex; in frequency mode it sets the ratio between the four outputs. One knob, four résumés — read the mode LED before judging it.",
      },
      {
        id: "loc-td-clock", kind: "locate", fine: true, zone: "clock", tags: ["idm"],
        q: "Precision: tap CLOCK — where FREQUENCY stops being absolute.",
        why: "Bottom row, second jack. With a clock here, FREQUENCY becomes a ratio control — multiples and divisions of the incoming tempo, 1:1 at noon, just like the Mimeophon's clocked Rate. In the low and middle ranges it phase-locks even to shuffled, irregular rhythms; in audio range it assumes a steady pitch.",
      },
      {
        id: "td1", kind: "mc", zone: "bigknobs", tags: [],
        q: "The center button cycles the ramp modes. What are they, and what colors?",
        options: [
          "AD one-shot (green) · looping/cyclic (yellow) · AR gated sustain (red)",
          "Sine (green) · triangle (yellow) · ramp (red) — it chooses waveform, not behavior",
          "Slow (green) · medium (yellow) · fast (red) — a second range switch by another name",
          "Free-running (green) · clock-synced (yellow) · triggered (red) — three sync relationships",
        ],
        a: 0,
        why: "The ramp mode decides what a 'cycle' means: AD fires once per trigger and ignores the gate length; AR rises, HOLDS while the gate is high, and releases; looping just goes — an LFO or, in the red range, an oscillator. Colors verified straight from the firmware's palette.",
      },
      {
        id: "td2", kind: "mc", zone: "topbtns", tags: [],
        q: "The OUTPUT MODE button re-wires what the four outputs mean. The four configurations:",
        options: [
          "Off: four different waveshapes · green: amplitude distribution · yellow: time-shifted copies · red: related frequencies",
          "Off: mono output · green: stereo pair · yellow: quad spread · red: mid-side encoded pairs",
          "Off: one octave apart · green: two · yellow: three · red: four-octave output stacks",
          "Off: all four outputs muted · green: outputs 1 and 2 live · yellow: outputs 1 through 3 live · red: all four outputs live",
        ],
        a: 0,
        why: "One generator, four projections of it. Shapes mode taps different points of the processing chain; amplitude mode turns SHIFT/LEVEL into a four-way signal router; time mode staggers the same event across four jacks; frequency mode relates the outputs by ratio. The firmware calls them GATES, AMPLITUDE, SLOPE_PHASE, FREQUENCY.",
      },
      {
        id: "td3", kind: "mc", zone: "midknobs", tags: [],
        q: "SMOOTHNESS is bipolar. What lives on each side of noon?",
        options: [
          "Counterclockwise: low-pass filtering, rounder and darker · clockwise: wavefolding, kinks and added harmonics",
          "Counterclockwise: portamento between values · clockwise: sample-and-hold stepping of the output voltage",
          "Counterclockwise: longer attack curves · clockwise: longer decay curves, symmetric around noon",
          "Counterclockwise: stereo narrowing · clockwise: widening — noon is the exact mono null",
        ],
        a: 0,
        why: "The final character stage: one knob sweeps from mellowed-out curves through untouched at noon into folded, angular territory. With SHAPE choosing the waveform's family and SLOPE setting the rise/fall ratio, these three knobs are the entire timbre vocabulary — and all three have CV inputs with attenuverters.",
      },
      {
        id: "td4", kind: "mc", zone: "botrow", hard: true, tags: ["idm"],
        q: "TRIG unpatched, CLOCK patched, looping mode. Then you also patch TRIG. What changes?",
        options: [
          "Unpatched: the cycle simply phase-locks to the clock · patched: each trigger launches an event whose duration stays clock-synced",
          "Patching TRIG disconnects CLOCK — the inputs are exclusive by design, and the most recent cable wins",
          "TRIG becomes a reset input that also re-measures the incoming clock period, doubling the accuracy of the phase lock on every hit",
          "The module jumps to audio range automatically and treats the trigger stream itself as a waveform",
        ],
        a: 0,
        why: "The two jacks answer different questions: CLOCK says how long a cycle is, TRIG says when one starts. Together they give clocked-length events fired on demand — an envelope whose attack and decay are musical durations regardless of when you hit it.",
      },
      {
        id: "td5", kind: "mc", zone: "topbtns", hard: true, tags: ["ambient"],
        q: "Frequency output mode (red LED), audio range, looping. What is Tides now?",
        options: [
          "A four-voice chord machine — the outputs related by just-intonation ratios that SHIFT/LEVEL selects",
          "A four-band filter bank — each output isolates one region of whatever spectrum arrives at the FM input",
          "A four-step arpeggiator — the outputs take turns sounding, rotating on every trigger received",
          "Silent — frequency mode functions only below audio range, per the spec table in the manual",
        ],
        a: 0,
        why: "The same mode that gives polyrhythmic LFOs at low ranges gives chords at audio rate, because both are just ratios. Mix the four outputs and SHIFT/LEVEL walks through chord voicings; the V/OCT input transposes the whole stack in tune.",
      },
      {
        id: "td6", kind: "mc", zone: "cvrow", tags: [],
        q: "Which CV input has NO attenuverter?",
        options: [
          "V/OCT — exact pitch tracking shouldn't pass through a knob; FM is the scaled frequency input instead",
          "FM — its depth is factory-fixed so the modulation ratio stays calibrated across all three ranges",
          "SHAPE — its curve is internally stepped, and an attenuverter would land between the defined shapes",
          "SMOOTHNESS — the folder stage is too sensitive for anything except full-scale control voltages",
        ],
        a: 0,
        why: "The attenuverter row serves FM, SLOPE, SHAPE, SMOOTHNESS, and SHIFT — five knobs for six jacks, and the dashed panel lines show V/OCT walking straight past. Calibrated tracking shouldn't pass through a knob; wobbly, musical frequency modulation should.",
      },
      {
        id: "td7", kind: "mc", zone: "midknobs", tags: ["jazz"],
        q: "SLOPE and SHAPE divide the waveform's design between them. Who does what?",
        options: [
          "SLOPE sets the ratio of rise to fall time · SHAPE morphs the waveform's character across both segments",
          "SLOPE sets the total event duration · SHAPE sets the octave range the wave sweeps through per cycle",
          "SLOPE sets the output level per jack · SHAPE places each output across the stereo field",
          "SLOPE picks the quantizer's scale · SHAPE detunes against that scale for slow beating effects",
        ],
        a: 0,
        why: "Slope is geometry — from sharp-attack/long-decay through symmetric to swelling reverse shapes; in envelope modes it's the attack/decay balance. Shape is personality on top of that geometry. Between them, one function covers plucks, swells, sines, and everything the rig's Maths does with two channels.",
      },
      {
        id: "tdr1", kind: "recall", zone: "botrow", tags: ["ambient", "idm"],
        q: "Free recall: one Tides, four careers in a single patch session.",
        ans: "Start green-range AD: trigger from René's gate, SLOPE for pluck-versus-swell, and it's the filter envelope. Press the ramp button to yellow looping and it's an LFO — switch the output mode to time-shift (yellow LED) and four staggered copies of the same wave animate QPAS Radiate, Erbe-Verb Depth, and the Mimeophon's µRate in cascade. Clock it from Tempi so FREQUENCY becomes a division of the rig's one tempo. Then go red range, frequency mode, looping: a four-output chord machine in just intonation, V/OCT from René, SHIFT/LEVEL choosing voicings, SMOOTHNESS folding the tone from flute to buzz. Same six knobs the whole way — only the buttons changed careers.",
        why: "Tides is the rig's shape-shifter for voltage the way Stages is for structure: envelope, LFO bank, clock animal, chord machine — all one core with different projections. Knowing the buttons IS knowing the module.",
      },
      {
        id: "td8", kind: "mc", zone: "botrow", tags: [],
        q: "AD mode, and you hold the gate down long. The envelope…",
        options: [
          "Ignores the gate's length entirely — AD fires on the rising edge; sustain-while-held is AR mode's job",
          "Sustains at the peak for as long as the gate is held — that's what the D stands for on this module",
          "Repeats the envelope over and over while the gate stays high, like a burst-gated LFO",
          "Inverts its polarity on release, producing the 'undershoot' figure documented in the manual",
        ],
        a: 0,
        why: "The classic Tides head-scratcher: 'my sustain vanished' means green mode, 'it drones forever' usually means looping with TRIG empty. AD answers the edge, AR answers the level — the ramp button is choosing which question the gate gets to ask.",
      },
      {
        id: "td9", kind: "mc", zone: "botrow", tags: ["ambient"],
        q: "Shapes mode (output LED off): outputs 2–4 carry…",
        options: [
          "Different TAPS of the processing chain — related but distinct waveshapes, not copies of output 1",
          "Identical buffered copies, provided for driving long cable runs without any voltage sag",
          "The previous three events replayed in order — a three-deep analog memory of the main output",
          "Silence until each output's own trigger arrives; in this mode they are four independent channels",
        ],
        a: 0,
        why: "Four flavors of the same event for free: patch different taps to different destinations and one gesture animates them all in family resemblance rather than unison. If a modulation feels subtly wrong, check which tap the cable is actually in — they are siblings, not clones.",
      },
      {
        id: "td10", kind: "mc", zone: "freqk", tags: [],
        q: "In envelope duty, Tides' FREQUENCY knob runs…",
        options: [
          "Backwards from a classic env-gen — clockwise means FASTER envelopes",
          "As expected — clockwise lengthens the envelope like any decay knob",
          "As a range switch — only the three detented positions are meaningful",
          "As attack only — decay time belongs entirely to the SLOPE control",
        ],
        a: 0,
        why: "It's a frequency knob at heart, so clockwise = higher frequency = shorter event — the documented, deliberate reversal that catches every first session. Once internalized it's consistent across all three ramp modes: one knob, always meaning 'rate,' never 'length.'",
      },
      {
        id: "td11", kind: "mc", zone: "rangeb", tags: ["idm"],
        q: "Push Tides into the red audio range and the knobs quietly change character:",
        options: [
          "SHAPE swaps to a contrasted palette, SLOPE goes linear for clean PWM",
          "SHAPE locks to sine for purity, SLOPE becomes a four-step waveshaper",
          "SHAPE crossfades to noise at the extremes, SLOPE gains a sub-octave",
          "Nothing changes — the ranges only move the frequency center point",
        ],
        a: 0,
        why: "The audio-range adaptations: a more timbrally distinct SHAPE palette, linear SLOPE response so slope sweeps read as smooth pulse-width modulation, and SHAPE/SMOOTHNESS ranges that narrow at high pitch to keep aliasing down. Frequency-output mode changes too — the four-output ratios snap to musical intervals for instant chords.",
      },
      {
        id: "td12", kind: "mc", zone: "rampb", hard: true, tags: [],
        q: "AR mode's exact gate contract, per the manual:",
        options: [
          "Rise to +8V from the CURRENT value on gate-high; fall from current on low",
          "Rise from zero on every gate-high; the release always starts from +8V",
          "Rise while high and hold forever — only a trigger can begin the fall",
          "Rise to +5V then decay to a half-level sustain until the gate drops",
        ],
        a: 0,
        why: "'An ADSR with null decay and 100% sustain' — and because both stages launch from wherever the output already sits, re-gating mid-release picks up smoothly instead of snapping to zero. In cyclic mode the TRIG input is different again: a phase reset that starts a fresh ascending phase.",
      },
      {
        id: "td13", kind: "mc", zone: "botrow", tags: ["idm"],
        q: "Low-range frequency mode makes four polyrhythmic LFOs — but to CLOCK other modules with them…",
        options: [
          "Keep SLOPE low, so the ramps have edges steep enough to fire triggers",
          "Keep SMOOTHNESS high, so the folded peaks punch through thresholds",
          "Keep SHAPE at noon, where the outputs are square by definition",
          "Keep SHIFT fully up, which converts the outputs to gate signals",
        ],
        a: 0,
        why: "Trigger inputs want fast edges; a lazy ramp slides under the detection threshold. Pin SLOPE toward one end and each staggered output snaps hard enough to advance a sequencer — four related clocks from one module. (And if the LED colors are hard to tell apart: holding the output-mode button during power-on switches to a flicker/steady/blink coding.)",
      },
    ],
  },
  {
    id: "echophon",
    name: "Make Noise Echophon",
    maker: "Make Noise + soundhack",
    kind: "Pitch-shifting echo",
    items: [
      {
        id: "loc-ec-fbout", kind: "locate", fine: true, zone: "fbout", tags: ["idm"],
        q: "Precision: tap FB OUT — the door out of the echo chamber.",
        why: "Top right, under Mix Out. The feedback loop is patchable: FB OUT sends the repeats to the rack, FB IN takes them back. Insert a ModDemix for ring-modded regenerations, and end the external loop with a VCA or attenuator — the manual is firm that an untamed loop is unmusical. FB OUT also skips the pitch shifter entirely.",
      },
      {
        id: "loc-ec-clkout", kind: "locate", fine: true, zone: "clkout", tags: [],
        q: "Precision: tap the Echo Clock output.",
        why: "Right edge, below the ×÷ arc. The Echophon emits its own echo tempo as 4ms pulses — clocked or free-running. It's the module completing the conversation: patch it to a Tempi input or the DFAM and the rack dances at the speed of the repeats.",
      },
      {
        id: "loc-ec-p2", kind: "locate", fine: true, zone: "p2cv", tags: ["jazz"],
        q: "Precision: tap PITCH 2 — the melodic input.",
        why: "Bottom row, third jack. Pitch 1 has the attenuverter and loves an LFO for vibrato; Pitch 2 is unattenuated (±2V, the full four octaves) and meant for sequencers and keyboards. The trick: park the Pitch knob fully counterclockwise for unipolar sequencer CV, or at noon for a bipolar keyboard.",
      },
      {
        id: "ec1", kind: "mc", zone: "fbz", tags: [],
        q: "The FEEDBACK knob is bipolar with silence at noon. What do the two directions feed?",
        options: [
          "CCW: Loop 1, around the PITCH SHIFTER — every repeat shifts again · CW: Loop 2, traditional echo repeats",
          "CCW: the left channel's repeats only · CW: the right channel's — noon splits them evenly",
          "CCW: negative (inverted) feedback · CW: positive feedback of the same single loop",
          "CCW: pre-filter regeneration · CW: post-filter regeneration through the damping stage"
        ],
        a: 0,
        why: "Loop 1 is the signature: with pitch shifted up, every regeneration climbs further — spiraling echoes that rise out of audibility, or dive subsonic with the shift down. Loop 2 is the honest tape echo. And because one bipolar knob owns both, a single CV crossfades between the two feedback architectures.",
      },
      {
        id: "ec2", kind: "mc", zone: "depthz", tags: [],
        q: "DEPTH doesn't shift pitch itself. What is it?",
        options: [
          "The index for all pitch control — a VCA for the Pitch knob and both CV inputs, from none through chorus to 4-octave harmonizing",
          "The wet/dry balance of the pitch shifter alone — a dedicated twin of the Mix knob that blends shifted against unshifted signal inside the wet path",
          "The number of pitch-shift voices layered, from a single voice up to four in unison",
          "The smoothing time of the shifter — how slowly pitch changes glide to their target"
        ],
        a: 0,
        why: "Depth scales everything pitch-related at once: at 7:00 nothing shifts no matter what the CVs say, near noon you get subtle chorusing, and full clockwise opens the whole four-octave range. Below about 9:00 there's effectively no shifting at all — the classic 'my sequence into Pitch 2 does nothing' moment.",
      },
      {
        id: "ec3", kind: "mc", zone: "echoz", tags: ["idm"],
        q: "A master clock is patched to TEMPO. The Echo Time knob now selects…",
        options: [
          "Divisions below noon (1/16 up to 3/4), 1/1 at noon, multiples above (3/2 up to 12/1)",
          "Nothing — the knob is locked out while an external clock owns the echo timing",
          "Swing amount — the clock stays fixed while the knob drags alternate repeats late",
          "The number of repeats per clock, from a single slapback up to twelve regenerations"
        ],
        a: 0,
        why: "Same grammar as the Mimeophon and Erbe-Verb: clocked, the time knob becomes arithmetic. One physical limit to know: the delay maxes at 1.7 seconds, so a 12/1 multiple needs a fast incoming clock (about 150ms or quicker) to fit.",
      },
      {
        id: "ec4", kind: "mc", zone: "freezez", hard: true, tags: ["ambient"],
        q: "While FREEZE is engaged, which controls still work — and which one turns destructive?",
        options: [
          "Pitch still plays the frozen sound · Echo Time now ALTERS the audio destructively · Feedback does nothing",
          "Feedback still builds the wash · Pitch is locked to its captured value · Echo Time does nothing",
          "Everything works normally · the freeze only stops new input from entering the chamber",
          "Nothing works — the panel is locked until Freeze is released, as the LED warns"
        ],
        a: 0,
        why: "Freeze closes the chamber: Pitch becomes a performance control over the loop (the Sliding Universal Morphagene patch — freeze a beat, Depth full clockwise, play Pitch melodically without changing tempo), Echo Time rewrites the captured audio, and Feedback is out of the circuit. One more rule: the button outranks the gate input.",
      },
      {
        id: "ec5", kind: "mc", zone: "echoz", tags: [],
        q: "Echo Time below 20 milliseconds turns the module into…",
        options: [
          "A comb filter — with Feedback choosing which harmonics get emphasized",
          "A reverb — the reflections fuse into early-room density at that scale",
          "A phaser — the short delay sweeps notches through the wet signal",
          "Silence — times under 20ms fall below the wet path's latency floor"
        ],
        a: 0,
        why: "At 7–20ms the repeats fuse into timbre, and the feedback amount tunes the resonance of the comb. Add the pitch shifter into Loop 1 down there and you're in Karplus-adjacent territory — the Digicello patch builds a bowed voice from exactly this, with Optomix strikes exciting it.",
      },
      {
        id: "ec6", kind: "mc", zone: "io", tags: [],
        q: "Where does the input LEVEL start misbehaving, and what does the manual suggest doing about the FB IN jack?",
        options: [
          "Clean for the first ~70% of travel, clipping past ~2:00 — and FB IN deserves a VCA or attenuator in front of it",
          "Clean until fully clockwise, never clipping — and FB IN should be driven as hot as possible",
          "Unity at 9:00 with digital overload after — and FB IN is padded internally, so drive is safe",
          "Auto-leveled like the Morphagene — and FB IN shares that same calibration circuit"
        ],
        a: 0,
        why: "The Level knob is the drive decision, same family as the Erbe-Verb's 3:00 unity. The FB IN advice matters because anything you patch there re-enters the chamber every repeat — the manual's other FB IN trick: send a 'secret sound' that only ever appears as an echo, never dry.",
      },
      {
        id: "ec7", kind: "mc", zone: "fbz", hard: true, tags: ["ambient"],
        q: "Bipolar modulation of FEEDBACK — an LFO swinging through noon — does something no single-loop delay can. What?",
        options: [
          "It crossfades continuously between the two feedback architectures, emptying the line each time it crosses zero",
          "It reverses the repeats' playback direction on each half-cycle of the modulating LFO",
          "It doubles then halves the echo tempo, a tremolo applied to time itself rather than level",
          "Nothing audible — feedback CV is rectified internally, so bipolar sources act unipolar"
        ],
        a: 0,
        why: "Each zero-crossing is a reset: the line drains after one echo, then refills into the OTHER loop's character. The manual's recipe: ~4Hz LFO for pronounced pumping between spiral and straight repeats; audio-rate for a subtle resonant sheen; a Pressure Points row for compositional swells of regeneration.",
      },
      {
        id: "ecr1", kind: "recall", zone: "pitchz", tags: ["idm", "jazz"],
        q: "Free recall: the Stutterphon-plus — clock-locked stutters that harmonize.",
        ans: "Master clock from Tempi into TEMPO; Echo Time below noon so the repeats run at a multiple of the groove. A Tempi division into the FREEZE gate — the chamber slams shut and reopens in rhythm, stuttering whatever just played. Depth decides the flavor: low for subtle pitch smears on each stutter, high with the Pitch knob set to an interval for frozen counter-melodies. When a stutter deserves to stay, hit the Freeze BUTTON (it outranks the gate), crank Depth, and play Pitch 2 from René — the captured bar becomes a melodic instrument at the groove's own tempo. Echo Clock out back to the rack keeps everything honest.",
        why: "It's the manual's Stutterphon patch upgraded with the rig's clock discipline: Tempi conducts, the Echophon answers in divisions, and the freeze chamber turns performance accidents into playable material. The missing link between the black case's time effects and its sequencers.",
      },
      {
        id: "ec8", kind: "mc", zone: "io", tags: [],
        q: "Patch a CV into the Echophon's MIX input and the Mix knob becomes…",
        options: [
          "That CV's attenuator — the Make Noise combo-pot convention again",
          "A wet-floor setting the CV can raise but never pull down below",
          "Unresponsive — external voltage owns the blend until unpatched",
          "A slew amount, smoothing the incoming voltage's fast moves",
        ],
        a: 0,
        why: "Unipolar 0–5V in, and the knob scales it — an envelope gating dry-to-wet per phrase, or a slow function breathing the echo in and out of the mix. Same grammar as the Erbe-Verb, Mimeophon, Strega, XPO, and DPO: on this brand, patching a jack usually re-hires the knob above it.",
      },
      {
        id: "ec9", kind: "mc", zone: "fbz", hard: true, tags: ["jazz"],
        q: "The Digicello factory patch bows a string that doesn't exist. Its ingredients:",
        options: [
          "Pink noise through Optomix into the Echophon, René to Pitch 2, Feedback at the brink",
          "A sine through ModDemix into FB IN, Wogglebug to Pitch 1, Freeze held throughout",
          "The FB OUT into Erbe-Verb and back, Tempi clocking Echo Time at 12/1 multiples",
          "White noise into both inputs, Depth at maximum, Echo Time swept by hand slowly",
        ],
        a: 0,
        why: "The gate strikes the Optomix, noise breathes into the echo, and feedback on the edge of oscillation sustains it into a bowed tone — René's CV at Pitch 2 plays the 'string,' Optomix Damp shapes the ambience, Echo Time sets the register. A cello built from four modules and no oscillator.",
      },
      {
        id: "ec10", kind: "mc", zone: "depthz", tags: ["idm"],
        q: "Pillars of Hercules' one-cable trick: mult a drum's amplitude envelope into DEPTH CV, and…",
        options: [
          "Louder hits pitch-shift deeper — dynamics become harmonic sequence",
          "Louder hits echo longer — the envelope stretches the delay line",
          "Louder hits freeze briefly — peaks trip the buffer into repeats",
          "Louder hits pan wider — the envelope drives the stereo image",
        ],
        a: 0,
        why: "Depth is the pitch-shift index, so an envelope riding it means the shift amount tracks how hard each hit lands — quiet hits repeat near-straight, accents leap by intervals. Attenuator at noon is the starting calibration. Dynamics-to-harmony with one mult, no sequencer involved.",
      },
    ],
  },
  {
    id: "wogglebug",
    name: "Make Noise Wogglebug",
    maker: "Make Noise · Richter design",
    kind: "Random voltage generator",
    items: [
      {
        id: "loc-wb-disturb", kind: "locate", fine: true, zone: "disturb", tags: ["idm"],
        q: "Precision: tap DISTURB — the button that argues with randomness by hand.",
        why: "Bottom left, ringed by spirals. It clocks the sample-and-hold manually: press to sample, hold to pause the CV outputs. When the bug races, it slows things down; when the bug sulks, it kicks the next set of values loose. And with Speed past 3:00, press-and-hold 'kills' the bug — the last voltages hang until release.",
      },
      {
        id: "loc-wb-influence", kind: "locate", fine: true, zone: "influence", tags: [],
        q: "Precision: tap INFLUENCE — one jack into the whole psyche.",
        why: "Left side, second white box. One 0–10V input with three jobs at once: it FMs both the Smooth and Woggle VCOs, feeds the Ring-Mod circuit, and level-shifts the Woggle CV. The current revision widened its reach on purpose — this is the single strongest handle an outside signal has on the bug.",
      },
      {
        id: "loc-wb-intclk", kind: "locate", fine: true, zone: "intclk", tags: [],
        q: "Precision: tap the INT CLK output — the one part of the bug that never woggles.",
        why: "Bottom right. The internal clock keeps running at its set rate no matter what the External Clock input or Disturb button are doing to the sample-and-hold — freed by design in this revision, so the Wogglebug can serve as a steady master clock even while its own randomness is being externally steered.",
      },
      {
        id: "wb1", kind: "mc", zone: "cvz", tags: [],
        q: "The system in one sentence, per the manual:",
        options: [
          "The Woggle circuit chases the Smooth/Stepped circuit, which is being kicked along by the internal clock",
          "Three independent random sources run in parallel and a crossfader picks which one reaches the outputs",
          "A noise source feeds three filters whose cutoffs are randomized once per clock by the sample-and-hold",
          "The clock divides into three phases, each phase sampling the previous phase's output in rotation"
        ],
        a: 0,
        why: "That chase is the sound: Stepped jumps on each clock, Smooth is the lagged version, and Woggle quivers after both — always arriving late, never settling. Everything interacts with everything; the sections are a teaching convenience, not separate circuits.",
      },
      {
        id: "wb2", kind: "mc", zone: "egoz", tags: ["ambient"],
        q: "EGO/ID with nothing patched into the Ego input controls what?",
        options: [
          "The range of probable values — counterclockwise makes the random voltages cluster tighter",
          "The output level of all three CV jacks — counterclockwise mutes the system entirely",
          "The blend of the two internal noise colors, from pink at one end to white at the other",
          "The probability that the Burst output fires on any given pulse of the system clock"
        ],
        a: 0,
        why: "Ego versus Id: how disciplined the randomness is. Patch something into the Ego input and the knob's job changes — it balances YOUR signal against the internal source, which is how a sequence gets randomized by degrees instead of replaced (the manual's pitch-to-voltage 'following' patches).",
      },
      {
        id: "wb3", kind: "mc", zone: "clkio", tags: [],
        q: "SPEED/CHAOS is called dual-purpose. The two jobs:",
        options: [
          "The internal clock's rate AND the lag processor feeding the Smooth CV — slower is also smoother, faster is also jitterier",
          "The clock's rate AND its pulse width — the chaos half is duty-cycle drift on the square wave",
          "The internal clock AND the external clock's divider ratio, sharing one knob between them",
          "The sample rate AND the output slew of the Stepped jack only — Smooth is fixed by design"
        ],
        a: 0,
        why: "One knob welds time to texture: 1 minute per cycle up to ~40Hz (the +8V-normalled Speed CV attenuator extends it to ~200Hz, where the CV outs become audible noise flavors). Want rate and smoothness independent? That's exactly what the External Clock input unlocks.",
      },
      {
        id: "wb4", kind: "mc", zone: "egoz", hard: true, tags: ["idm"],
        q: "Audio into EGO, clock at audio rate, Ego/Id fully counterclockwise. The Stepped output is now…",
        options: [
          "A bit-crusher — the sample-and-hold re-samples your audio into stepped, reduced grit",
          "A pitch follower — a CV tracking the audio's fundamental with stepped portamento",
          "An envelope follower — the audio's loudness contour, quantized by the clock pulses",
          "Silent — audio-rate material can't pass a sample-and-hold designed for control voltages"
        ],
        a: 0,
        why: "The manual's own recipe (and the 'Bit Crush Child Tones' patch): at audio clock rates the S&H becomes a crude, characterful downsampler. Same trick as RND STEP's audio-rate sampling — the utilities lesson and the bug agree that a sample-and-hold is secretly a lo-fi effect.",
      },
      {
        id: "wb5", kind: "mc", zone: "cvz", tags: ["ambient"],
        q: "The WOGGLE knob sets…",
        options: [
          "How quickly the Woggle CV catches the system — clockwise slows the chase, counterclockwise speeds it",
          "The depth of a vibrato applied to all three audio outputs simultaneously",
          "The mix between the Stepped and Smooth voltages appearing at the Woggle jack",
          "The decay time of the Burst output's gates, from clock-width down to triggers"
        ],
        a: 0,
        why: "Woggle CV is the signature output: a voltage that quivers and shakes after the heart of the system, its sinusoid-edged wobble tamed or freed by this knob. Attenuated onto Vari-Speed it's the manual-approved Wow & Flutter; on Radiate or Depth it's motion that never repeats.",
      },
      {
        id: "wb6", kind: "mc", zone: "outsz", tags: ["idm"],
        q: "BURST outputs what, and what makes it different from the clock outputs?",
        options: [
          "Random gates synced to the system clock — influenced by the Stepped, Smooth, and Woggle settings rather than metronomic",
          "A fixed ratchet — four gates per clock pulse, the module's only deterministic output",
          "One gate per Disturb press — the button's own dedicated output jack, provided so manual sampling can also trigger events elsewhere in the rack",
          "The external clock, cleaned and re-shaped to 10V for distribution around the rack"
        ],
        a: 0,
        why: "Burst is probability with a pulse: gates that land on the grid but not on every gridline, shaped by the state of the whole system. It's the drummer the Marbles t-section jams with — two different philosophies of random rhythm in one case.",
      },
      {
        id: "wb7", kind: "mc", zone: "audioz", hard: true, tags: [],
        q: "The Ring-Mod audio output multiplies which signals — and what does the manual admit about it?",
        options: [
          "Smooth VCO × Woggle VCO × whatever audio arrives at Influence — and its digital nature wants SIMPLE waveforms to stay musical",
          "The Stepped CV × the Smooth CV, lifted into audio range — and it only functions above 40Hz clock",
          "The Ego input × the internal clock — and it requires an external carrier to make sound at all",
          "The two clock outputs against each other — and it is deliberately never in tune with anything"
        ],
        a: 0,
        why: "'It gets messy, real fast' is the actual manual text. Sine, triangle, pulse in — clangorous but musical products out; complex material dissolves into digital hash (which the manual also endorses, with the Motown-samples dare). The Smooth VCO's Sharktooth wave is this revision's new flavor.",
      },
      {
        id: "wb8", kind: "mc", zone: "clkio", hard: true, tags: ["ambient"],
        q: "The whole Wogglebug goes quiet — CV outputs frozen, VCOs droning on one note. The manual's diagnosis:",
        options: [
          "The feedback system has LOCKED UP — a known state; adjust nearly any panel control to disturb and wake it",
          "The vactrols have saturated — power-cycle the case and let them relax for thirty seconds",
          "The external clock input is shorted — remove all cables from the CLK section to reset it",
          "The Ego input has taken priority — its signal must be removed before the bug resumes"
        ],
        a: 0,
        why: "A complex feedback system can find equilibrium and simply… stop. It's documented behavior, not damage — settings can park it there, and any knob wake-up works (Disturb is the ceremonial choice). The related habit: changes in this module are often NOT immediate, because sub-circuits answer each other in turn.",
      },
      {
        id: "wbr1", kind: "recall", zone: "cvz", tags: ["ambient", "idm"],
        q: "Free recall: give the rig its Id — the Wogglebug wired in as the resident troublemaker.",
        ans: "Tempi division into the External Clock, so the randomness lands on the grid while INT CLK stays free as a spare master. Stepped out to René's Y-CV with FUN.CV.ADD on — in-scale wrong notes, the quantizer keeping the Id honest. Smooth out, attenuated, to Erbe-Verb Decay: the room breathes on its own schedule. Woggle CV, heavily attenuated, to Morphagene Vari-Speed for true Wow & Flutter — the manual's own assignment. Burst to the Mimeophon's FLIP for backwards syllables that choose themselves. Ego gets the melody CV from René with Ego/Id near noon: the bug follows the song, wrongly, on purpose. And when it locks up mid-set — it will — one press of Disturb wakes it.",
        why: "Marbles rolls polite dice; the Wogglebug is the drunk uncle with perfect timing. Clock-synced at the input, free-running at the output, feeding every deep module a different flavor of wrong — that's the ID monster doing exactly the job Grant Richter designed it for.",
      },
      {
        id: "wb9", kind: "mc", zone: "speedz", tags: ["idm"],
        q: "The manual's Jittery Clock: CV into the Speed input, attenuator around noon, and the CLOCK OUT…",
        options: [
          "Serves the rig while its timing wobbles — attenuator sets the jitter depth",
          "Halves its rate, freeing headroom for the incoming modulation voltage",
          "Switches to bursts, one cluster of pulses per peak of the incoming CV",
          "Locks to the CV's zero crossings, becoming a slave to that waveform",
        ],
        a: 0,
        why: "A conductor with a tremor: the internal clock still drives whatever it's patched to, but its pulses drift by however much the attenuator admits — around noon is the manual's 'chaotic clock' zone. Companion tricks: a dummy cable in External Clock 'tames' or 'kicks' the bug by silencing the internal kicker.",
      },
      {
        id: "wb10", kind: "mc", zone: "egoz", tags: [],
        q: "Sequence into EGO, output taken from SMOOTH CV OUT. The Wogglebug is now…",
        options: [
          "A slew limiter — your sequence glides, with Speed/Chaos as the slew rate",
          "A quantizer — the steps snap to the bug's internal voltage lattice",
          "An inverter — Smooth mirrors the Ego input around the Id's midpoint",
          "A delay — Smooth replays the sequence one full clock cycle behind",
        ],
        a: 0,
        why: "The lag processor patch: the chase circuitry becomes portamento for OUTSIDE material, Ego/Id deciding how much of the original steppiness survives. The variation decouples further — a Maths EOR gate into External Clock separates the SAMPLE rate from the SLEW rate, S&H and lag as independent controls.",
      },
      {
        id: "wb11", kind: "mc", zone: "audioz", tags: [],
        q: "The three audio outputs' actual waveforms:",
        options: [
          "Smooth = Sharktooth, Woggle = square, Ring-Mod = digital product, all 10Vpp",
          "Smooth = sine, Woggle = triangle, Ring-Mod = analog product, all 5Vpp",
          "Smooth = saw, Woggle = pulse-width square, Ring-Mod = sum, mixed levels",
          "All three sines an octave apart, the Ring-Mod carrying the difference",
        ],
        a: 0,
        why: "The Smooth VCO's Sharktooth is this revision's new voice; the Woggle VCO speaks in squares; the Ring-Mod multiplies them (plus whatever Influence injects). Control map: the Smooth VCO answers to Ego, Ego/Id, Influence, and Speed/Chaos — the Woggle VCO adds the Woggle knob to that list.",
      },
      {
        id: "wb12", kind: "mc", zone: "cvz", tags: [],
        q: "The Wogglebug's family tree, per the manual:",
        options: [
          "A Buchla 265 'Source of Uncertainty' core, by way of Grant Richter's Wiard designs",
          "A Serge random-voltage bank, licensed and reissued in Eurorack format",
          "An EMS randomizer clone, rebuilt faithfully from the original factory schematics directly",
          "An in-house Make Noise design with no hardware ancestor at all",
        ],
        a: 0,
        why: "Richter's Wiard Wogglebugs carried the 265's uncertainty forward; this revision is pointedly 'not a clone' — the Ego input, the Burst output, and Influence feeding the Ring-Mod never existed on any prior Wogglebug. Knowing the lineage explains the philosophy: randomness as a musical instrument, not a utility.",
      },
    ],
  },
  {
    id: "warps",
    name: "MI Warps",
    maker: "Mutable Instruments",
    kind: "Meta-modulator",
    items: [
      {
        id: "loc-wp-aux", kind: "locate", fine: true, zone: "jaux", tags: [],
        q: "Precision: tap AUX — the output that isn't the algorithm.",
        why: "Bottom right, in the dark box beside the main out. It carries the internal oscillator's raw waveform, or the plain sum of carrier and modulator when the oscillator is off — the untreated ingredients, available alongside the processed dish for parallel blending.",
      },
      {
        id: "loc-wp-osc", kind: "locate", fine: true, zone: "oscb", tags: [],
        q: "Precision: tap the INT.OSC button — the carrier you didn't have to patch.",
        why: "Left side, under the green LED. Each press cycles the internal oscillator's waveform (LED color shows which); with it active, the Level 1 knob and input become FREQUENCY control at 1V/oct instead of amplitude. Warps stops being a processor and becomes a complete voice.",
      },
      {
        id: "wp1", kind: "mc", zone: "algoz", tags: [],
        q: "The big glowing ALGORITHM knob travels through eight modes. A correct partial list, in spirit:",
        options: [
          "Crossfade · wavefolder · two ring-mod flavors · bitwise XOR · comparators · a 20-band vocoder",
          "Eight filter types, from one-pole low-pass around to a resonant comb at the top",
          "Eight delay-line lengths, from flanger territory up to a one-second echo",
          "Eight wavetable banks, scanned by the Timbre knob within each bank"
        ],
        a: 0,
        why: "It's a museum of every way two signals can collide: gentle constant-power mixing, Buchla-style folding of their sum, diode and clean ring modulation, digital cruelty (XOR on the raw bits), comparator logic with octave-pedal flavor, and a genuine vocoder where the modulator's envelopes sculpt the carrier.",
      },
      {
        id: "wp2", kind: "mc", zone: "timz", tags: [],
        q: "What does TIMBRE do, given that the algorithm changes?",
        options: [
          "It's the intensity/character dial WITHIN the chosen algorithm — mix position, fold depth, formant shift, depending on the mode",
          "It's a fixed low-pass filter on the final output, identical in every single mode — the one control the algorithm ring deliberately never touches, kept for taming the harsher digital modes",
          "It detunes the internal oscillator against the carrier for beating effects",
          "It sets the dry/wet balance between the two input signals only"
        ],
        a: 0,
        why: "Same lesson as Plaits' macro knobs: the label is stable, the meaning is per-algorithm. In crossfade it's the fade position; in the vocoder it shifts formants — chipmunk to giant. Sweeping Timbre with CV while sweeping Algorithm with CV is the whole module in two cables.",
      },
      {
        id: "wp3", kind: "mc", zone: "oscz", hard: true, tags: ["ambient"],
        q: "INT.OSC is on. What happened to the LEVEL 1 knob and input?",
        options: [
          "They became FREQUENCY — 1V/oct tracking for the internal carrier — instead of amplitude",
          "They became a bit-depth control for the XOR and comparator algorithms only",
          "Nothing; Level 1 always controls the first input's amplitude regardless of mode",
          "They became a second Timbre, letting two dimensions of the algorithm move at once"
        ],
        a: 0,
        why: "The repurposing is the trap: patch a sequence into Level 1's CV with the oscillator on and you're playing melody, not riding gain. Level 2 keeps its amplitude job on the modulator — with enough range to overdrive it into the algorithms.",
      },
      {
        id: "wp4", kind: "mc", zone: "cvrow", tags: ["jazz"],
        q: "The vocoder algorithm: which input is your clarinet, and what does it do to the other?",
        options: [
          "The clarinet is the MODULATOR — its 20-band envelope analysis is imposed on the carrier, which speaks with the horn's articulation",
          "The clarinet is the CARRIER — the module extracts its pitch and re-synthesizes it with the modulator's spectrum applied",
          "Either input works identically; the vocoder averages both spectra into one hybrid",
          "Neither — the vocoder mode only listens to the internal oscillator's waveform"
        ],
        a: 0,
        why: "Modulator = the mouth, carrier = the voice box. Horn into input 2, a rich internal-oscillator saw or the DPO's FINAL as carrier, and the synthesizer phrases like a wind player. Timbre then shifts the formants without changing the pitch of either.",
      },
      {
        id: "wp5", kind: "mc", zone: "algoz", hard: true, tags: ["idm"],
        q: "The easter egg, verified from the firmware: what unlocks the hidden mode, and what is it?",
        options: [
          "With Timbre and both Level pots at zero, step ALGORITHM through positions 2-4-3-6-1-5 pressing the button at each — a frequency shifter appears, with its own color palette",
          "Hold the button through a power cycle while Timbre is at noon — an eight-voice unison mode appears, spreading across the outputs",
          "Send identical audio to both inputs for ten seconds — a self-oscillating feedback mode arms itself and the LED turns white",
          "There is no hidden mode; the LED palette is the only undocumented behavior in the firmware"
        ],
        a: 0,
        why: "The secret-handshake sequence {2,4,3,6,1,5} is literally in the source. In egg mode the big knob stops selecting algorithms and becomes the shift control — frequencies move by addition instead of ratio, so harmonic sounds go beautifully inharmonic. It persists through power-down until you repeat the handshake.",
      },
      {
        id: "wpr1", kind: "recall", zone: "iorow", tags: ["ambient", "idm"],
        q: "Free recall: Warps as the rig's marriage counselor — one session, three collisions.",
        ans: "Start honest: DPO FINAL into carrier, Plaits AUX into modulator, crossfade algorithm — a CV-controlled blend of the rig's two complex voices, Timbre as the fader. Then escalate: sweep Algorithm to the wavefolder and let their sum fold; øchd's slowest LFO on the Timbre CV keeps the folds breathing. End in the vocoder: switch INT.OSC on for a sawtooth carrier (Level 1 is now its pitch — patch René), clarinet into the modulator, and the sequencer sings with the horn's own consonants. AUX carries the untreated sum the whole time for parallel mixing on X-Pan.",
        why: "One module, three marriages between signals that never met before — and every stage of it CV-addressable. Warps is what 'meta-modulator' means: the patch decides what synthesis technique exists today.",
      },
      {
        id: "wp6", kind: "mc", zone: "cvrow", tags: [],
        q: "The two LEVEL CV inputs, with nothing patched, secretly carry…",
        options: [
          "A constant +5V — patching a CV turns each Level knob into its attenuator",
          "The internal envelope followers — levels track the inputs' own loudness",
          "Each other's signal — Level 1's CV input is normalled across into Level 2's",
          "Nothing — the knobs are the only level control until a cable arrives",
        ],
        a: 0,
        why: "That +5V normal is why the knobs behave as plain gains when unpatched. Break it with a cable and the knob becomes the attenuator for YOUR signal — a Maths envelope into Level 2 makes the modulator's gain dynamics-driven, which turns any of the eight algorithms into a touch-sensitive effect.",
      },
      {
        id: "wp7", kind: "mc", zone: "algoz", hard: true, tags: ["ambient"],
        q: "Vocoder zone, ALGORITHM knob turned fully clockwise. The modulator signal is now…",
        options: [
          "Frozen — the carrier keeps being filtered by the last formants present",
          "Doubled — analysis runs twice as fast for consonant-accurate tracking",
          "Inverted — the spectrum applies upside down, treble speaking as bass",
          "Bypassed — the carrier passes through the filterbank flat and unshaped",
        ],
        a: 0,
        why: "Within the vocoder's span, clockwise rotation lengthens the envelope followers' release — and the far end holds the spectrum entirely. Speak one vowel, freeze it, and every carrier you feed afterward wears that mouth-shape forever: the spectral-freeze drone technique, one knob past ordinary vocoding.",
      },
      {
        id: "wp8", kind: "mc", zone: "oscz", tags: [],
        q: "The internal oscillator offers two different waveform menus because…",
        options: [
          "Cross-modulation wants simple carriers; vocoding wants rich ones",
          "The LED can only display six colors, so the sets rotate by context",
          "Aliasing limits the saw to low registers, where vocoding rarely sits",
          "The frequency ranges differ — one set tracks 1V/oct, one runs free",
        ],
        a: 0,
        why: "Sine/triangle/saw serve the ring mods and folders, where a harmonically simple carrier keeps the products musical; saw/pulse/low-pass-filtered noise serve the vocoder, where the carrier is the voice box and needs harmonics to sculpt. The button cycles within whichever menu the current algorithm calls for, LED color showing the pick.",
      },
      {
        id: "wp9", kind: "mc", zone: "iorow", hard: true, tags: ["idm"],
        q: "INT.OSC is on, yet you patch something into the CARRIER audio input anyway. It now…",
        options: [
          "Phase-modulates the internal oscillator — a hidden PM synth voice",
          "Sums with the oscillator at equal gain ahead of the algorithm stage",
          "Replaces the oscillator, which keeps flashing but falls fully silent",
          "Hard-syncs the oscillator, resetting its cycle on each zero crossing",
        ],
        a: 0,
        why: "The jack gets a second job instead of going dead: audio there phase-modulates the internal oscillator (and with the noise waveform selected, an external source feeds its low-pass filter instead). DX-flavored PM timbres out of a module sold as an effect — the DPO makes a fine operator.",
      },
      {
        id: "wp10", kind: "mc", zone: "timz", tags: [],
        q: "In the XOR algorithm, TIMBRE selects…",
        options: [
          "WHICH bits of the two signals get XOR'ed against each other",
          "How many bits of resolution survive before the logic collides",
          "The crossfade between clean digital sum and the XOR'ed wreckage",
          "The clock rate of the comparison, from audio down to stepped",
        ],
        a: 0,
        why: "Timbre is a different instrument in every mode: the crossfade algorithm is constant-power with an equal blend exactly at noon; the two ring mods use Timbre as post-gain into emulated diode clipping (analog flavor) or soft clipping (digital); the comparator mode morphs through several comparison signals. Eight algorithms, eight Timbre personalities.",
      },
      {
        id: "wp11", kind: "mc", zone: "oscz", tags: [],
        q: "Warps starts cutting out in bursts — the manual calls it 'morse code.' The fix:",
        options: [
          "Recalibrate the normalization detector — hold INT.OSC ten seconds with steady CV in",
          "Re-run the easter-egg handshake, which doubles as the module's soft reset",
          "Power-cycle with both Level knobs at zero so the codec can re-latch cleanly",
          "Reflash the firmware over audio — intermittent output means corrupt tables",
        ],
        a: 0,
        why: "The detector that senses which jacks are patched can get confused and rapidly toggle the +5V normals — hence the stutter. Hold INT.OSC for 10 seconds (LEDs blink red) with a constant positive voltage in LEVEL 1 CV and it re-learns. Not a hardware fault, and no reflash needed.",
      },
    ],
  },
  {
    id: "xpo",
    name: "Make Noise XPO",
    maker: "Make Noise",
    kind: "Stereo prismatic oscillator",
    items: [
      {
        id: "loc-xp-sub", kind: "locate", fine: true, zone: "subo", tags: [],
        q: "Precision: tap the SUB output — the fifth mono wave, and secretly an FM source.",
        why: "Top row, rightmost glyph before Sync. It's a mix of multiple square waves at lower octaves — sub-harmonics for fat basslines. And it's normalled into the Linear FM input, so with nothing patched there, the FM Depth knob becomes a free voltage-controlled timbre: sub-harmonic FM.",
      },
      {
        id: "loc-xp-sync", kind: "locate", fine: true, zone: "syncj", tags: ["idm"],
        q: "Precision: tap SYNC — where another oscillator takes command of the cycle.",
        why: "Top right, wearing the squiggle. The manual calls this circuit a 'medium sync': its reset window is wider than soft sync (which barely resets) but narrower than hard sync (which always resets). Sweep the sync source's pitch and you get a rippling effect — audible peaks of hard sync and valleys of missing resets — rather than the classic uniform tearing sweep.",
      },
      {
        id: "xp1", kind: "mc", zone: "stereoz", tags: [],
        q: "The three STEREO output pairs, top to bottom:",
        options: [
          "Pulse Width Modulation · Vari-Timbre (sine→saw crossfade with triangle cut in) · Wavefolding (zero to five folds)",
          "Chorus · phaser · ensemble — three thickness effects applied to the saw core",
          "Octave-up · unison · octave-down copies of whichever mono waveform is currently selected — a three-register stack of the same core, spread across the pairs",
          "Low-pass · band-pass · high-pass filtered taps of the oscillator core"
        ],
        a: 0,
        why: "Three different timbre engines running simultaneously from one core, each in stereo: a PWM circuit (silence→square→thin pulse), the Buchla-158-style Vari-Timbre morph, and a DPO-family wavefolder. All three pairs listen to Modulate-L/R; Vari-Timbre and the folder also listen to Center.",
      },
      {
        id: "xp2", kind: "mc", zone: "modl", tags: ["ambient"],
        q: "One LFO into the Modulate-L CV, nothing in Modulate-R CV. Sound familiar?",
        options: [
          "Yes — R's CV is normalled to L's, so both sides animate from one source; it's the same stereo trick as QPAS Radiate",
          "No — the sides are strictly independent, and the right outputs stay static until patched",
          "The left side gets the LFO and the right gets an inverted copy automatically, always",
          "The LFO is ignored until both Modulate CV inputs carry the same signal"
        ],
        a: 0,
        why: "The Make Noise stereo grammar repeats across the case: one modulator in, both sides breathing, attenuverters deciding whether they breathe together or apart. Invert one side and the stereo field pulls open and closed — timbre as space.",
      },
      {
        id: "xp3", kind: "mc", zone: "centerz", tags: [],
        q: "CENTER does what, and on which outputs?",
        options: [
          "Crossfades sine→saw on BOTH Vari-Timbre outputs (and shapes the wavefolder's fold point) — PWM ignores it",
          "Pans all three stereo pairs across the field from a single knob, PWM included",
          "Sets the sub-octave divider's interval, one to three octaves below the core",
          "Trims the core's symmetry, which only matters for the triangle and sine taps"
        ],
        a: 0,
        why: "Center is the shared timbre axis of the non-PWM pairs: smooth-to-biting on Vari-Timbre (the West Coast low-pass-substitute move), simple saturated sine to crispy spikes on the folder. Modulate then cuts and animates per-side on top of whatever Center chose.",
      },
      {
        id: "xp4", kind: "mc", zone: "stereoz", hard: true, tags: ["idm"],
        q: "Take only the LEFT jack of a stereo pair. What's actually in that cable?",
        options: [
          "The Left signal SUMMED with an inverted copy of the Right — modulation makes phasing artifacts, and Vari-Timbre in mono can produce the 'elusive Bat waveform'",
          "The Left side alone, completely unchanged — mono use simply discards everything the right channel was doing, exactly like unplugging one side of any ordinary stereo output pair on a mixer",
          "A mono fold-down with the two sides averaged at equal power, like a broadcast mix",
          "The dry core waveform, since single-jack use bypasses the timbre circuits entirely"
        ],
        a: 0,
        why: "The mono normalling is deliberately weird: L minus R means modulating either side sculpts cancellations, and the manual names the prize — the Bat waveform, born of Vari-Timbre phase cancellation. Mono out of a stereo oscillator isn't a compromise here; it's a fourth timbre engine.",
      },
      {
        id: "xp5", kind: "mc", zone: "bottomctr", tags: [],
        q: "Why TWO V/Oct inputs?",
        options: [
          "They're summed with the Pitch knob — melody in one, transposition sequence in the other, the hardware version of René's CV.ADD idea",
          "One is for each stereo side — letting the left and right output pairs track two entirely different melodies from one oscillator core, per the stereo design",
          "One is calibrated for sequencers, the other buffered for keyboards with long cables",
          "The second is an octave switch input that quantizes whatever arrives to whole volts"
        ],
        a: 0,
        why: "Two summed pitch inputs = interval math without a mixer: René's melody in one jack, a slow transposition from Pressure Points or a Tempi-clocked sequence in the other. The Expo FM input with its attenuverter is the third, wilder pitch handle.",
      },
      {
        id: "xpr1", kind: "recall", zone: "monoouts", tags: ["ambient", "idm"],
        q: "Free recall: the prism patch — one core, a full stereo mix.",
        ans: "René into V/Oct 1, a slow transposition into V/Oct 2. Sub out to the mixer for the floor — and leave the FM input unpatched so FM Depth stays a sub-harmonic timbre knob; ride it like a filter. Vari-Timbre pair into QPAS L/R with Center around noon; øchd on Modulate-L CV (the normalling carries R), attenuverters set opposite so the sides breathe against each other. Wavefold pair straight to the Mimeophon for repeats that shimmer differently per side. Spike out, multed, into the Wogglebug's Ego for randomness that follows the melody's brightness. One oscillator, five simultaneous personalities, all in tune.",
        why: "The XPO is the rig's answer to 'why stereo oscillators matter': not width for its own sake, but three timbre engines whose left and right halves can disagree musically. It feeds the stereo tier — QPAS, Mimeophon, Erbe-Verb, X-Pan — from the source instead of faking width at the end.",
      },
      {
        id: "xp6", kind: "mc", zone: "fmz", tags: [],
        q: "You unpatch a cable from FM Depth CV and the growl stays. The manual's reminder:",
        options: [
          "Turn the combo pot back down — the sub-oscillator normalization is live again",
          "Power-cycle the module so that the input detector releases its held CV reading",
          "Nudge the SYNC input with any cable, which clears every latched normal",
          "Wait one full LFO cycle — the FM bus discharges through it on its own",
        ],
        a: 0,
        why: "FM Depth is a combo pot: panel control when unpatched, attenuator for your CV when patched. Pull the cable and the Sub-to-FM normalization silently returns underneath whatever the pot still says. Center works the same combo-pot way — two knobs on this panel that change jobs based on what's plugged in.",
      },
      {
        id: "xp7", kind: "mc", zone: "monoouts", tags: ["idm"],
        q: "The manual's case for modulating the QPAS from the XPO's own spare waveform outs:",
        options: [
          "The modulation stays in tune with the voice, 100% of the time, by definition",
          "Those outputs run hotter than dedicated LFO modules, so no amplifier is needed",
          "Waveform outs are phase-locked to the sync input, keeping sweeps aligned",
          "It frees the FM bus, which otherwise reserves one of the five mono jacks",
        ],
        a: 0,
        why: "When the XPO is both the voice and the modulation source, every audio-rate modulation tracks the melody perfectly — nothing to tune, ever. The Spike wave is the designated tool: thin and buzzy, it excels at 'ringing' destinations like resonant filters, adding sheen that follows the notes.",
      },
      {
        id: "xp8", kind: "mc", zone: "monoouts", tags: ["ambient"],
        q: "The five mono outputs make a good ANCHOR under the stereo pairs because…",
        options: [
          "Modulate and Center never touch them — they hold still while the pairs move",
          "They are summed post-engine, averaging out whatever the sides are doing",
          "They carry a compensated level, always 6dB above the stereo pair outputs",
          "They pass through the sync circuit, which steadies them against drift",
        ],
        a: 0,
        why: "The manual's mixing tip: blend a mono wave with an animated stereo pair and the core of the tone stays planted while the edges breathe. The related map: Center doesn't affect the PWM pair either — its territory is Vari-Timbre and the folder — so each engine has its own set of live controls.",
      },
      {
        id: "xp9", kind: "mc", zone: "monoouts", tags: [],
        q: "The five mono waveforms, matched to their documented jobs:",
        options: [
          "Sine for FM food, triangle the core, saw for subtractive, Spike for ringing filters, Sub for weight",
          "Sine for weight, triangle for FM food, saw the core, Spike for subtractive work, Sub for ringing",
          "Sine the core, triangle for subtractive, saw for ringing filters, Spike for weight, Sub for FM food",
          "Sine for subtractive, triangle for ringing, saw for weight, Spike as the hidden core, Sub for FM",
        ],
        a: 0,
        why: "Sine is nearly harmonic-free — the clean start for FM and a fundamental-strengthener under thin timbres. Triangle is the actual core. Saw brings the full harmonic set for filtering. Spike is the Music Easel-lineage buzz, the best modulator for anything that rings. All five run simultaneously at ~9–12Vpp.",
      },
      {
        id: "xp10", kind: "mc", zone: "pitchz", tags: [],
        q: "The Expo FM input's attenuverter earns its keep across which documented jobs?",
        options: [
          "Vibrato, audio-rate FM, pitch envelopes, and sync sweeps — depth AND polarity",
          "Portamento, quantization, octave switching, and independent detune spread per side",
          "Tremolo, filter tracking, envelope inversion, and stereo crossfading",
          "Clock division, waveshape morphing, sub mixing, and fine-tune trim",
        ],
        a: 0,
        why: "Bipolar depth means a rising envelope can bend pitch up or dive it down — and under sync, those expo sweeps become the classic raked-timbre gesture. If one expo input isn't enough, the second V/Oct jack can moonlight as another FM input; the two 1V/oct inputs always sum.",
      },
      {
        id: "xp11", kind: "mc", zone: "syncz", hard: true, tags: ["idm"],
        q: "While the XPO is being synced, what happens to its pitch controls as a class?",
        options: [
          "They all become timbre controls — frequency motion rakes harmonics instead",
          "They all begin quantizing themselves to the sync source's own harmonic series automatically",
          "They all disable except Fine Tune, which trims against the master",
          "They all invert their sense, since the reset now defines the fundamental's period",
        ],
        a: 0,
        why: "The sync circuit tries to match the incoming frequency, so the XPO's own pitch knob, V/Oct inputs, and FM all steer WHERE in the harmonic rake you sit rather than the perceived pitch. And because this is medium sync, sweeps ripple — peaks of hard reset, valleys of missed ones — rather than tearing uniformly.",
      },
    ],
  },
  {
    id: "enosc",
    name: "4ms Ensemble Oscillator",
    maker: "4ms · Matthias Puech",
    kind: "Polyphonic scale oscillator",
    items: [
      {
        id: "loc-en-learn", kind: "locate", fine: true, zone: "learnb", tags: [],
        q: "Precision: tap LEARN — the button that lets you invent scales.",
        why: "Top left, pink. Tap to enter Learn mode (it turns red), then build a scale note by note — hold Learn and turn Add Note, or fire notes in from a keyboard via the Pitch and Learn jacks. Tap again and it flashes green: saved, one of 30 slots, kept through power-down. Hold four seconds to restore the factory scale — no undo.",
      },
      {
        id: "loc-en-outa", kind: "locate", fine: true, zone: "outa", tags: [],
        q: "Precision: tap OUT A — and know what happens when Out B stays empty.",
        why: "Right column, top jack. Out A and B are the stereo pair; leave B unpatched and A carries the SUM of both — the sanctioned mono move. With both patched, Stereo Mode (a Shift feature) decides how the sixteen oscillators pan across the pair.",
      },
      {
        id: "en1", kind: "mc", zone: "knobrow1", tags: [],
        q: "Root and Spread act BEFORE quantization; Pitch and Detune act AFTER. Why does that order matter?",
        options: [
          "Pre-quantization moves crossfade between scale notes (never wrong); post-quantization moves bend continuously (free to be wrong)",
          "Pre-quantization controls are stepped and clicky; post ones are merely smoothed versions of the same paths",
          "It doesn't — the four controls are interchangeable, and the split is only a panel-layout convenience",
          "Pre controls affect odd-numbered oscillators and post controls affect the even-numbered ones"
        ],
        a: 0,
        why: "The architecture in one sentence: Root and Spread slide the sixteen oscillators around the scale's grid, crossfading between allowed notes — always musical. Pitch transposes the whole grid and Detune bends its lines — that's where beating and dissonance are allowed in.",
      },
      {
        id: "en2", kind: "mc", zone: "knobrow1", tags: ["ambient"],
        q: "An oscillator's pre-quantization frequency lands BETWEEN two scale notes. What do you hear?",
        options: [
          "Both notes at once, volume-weighted by proximity — the module crossfades instead of snapping",
          "The nearer note only, at full volume — standard quantizer behavior, just polyphonic",
          "Silence for that oscillator until it reaches a legal note of the current scale",
          "A pitch glide between the two notes at a rate set by the Crossfading shift feature"
        ],
        a: 0,
        why: "This is the EnOsc's signature softness: sweeping Root or Spread melts through the scale rather than stepping. The Crossfading shift feature sets how steep that melt is — from near-quantizer snap to long, chordal blur.",
      },
      {
        id: "en3", kind: "mc", zone: "knobrow3", tags: [],
        q: "TWIST and WARP each have a three-way algorithm switch. The families:",
        options: [
          "Twist: Ramp · Pulsar · Crush — WARP: Fold · Cheb · Segment",
          "Twist: Sine · Square · Saw — WARP: Soft · Hard · Wrap",
          "Twist: Low · Mid · High — WARP: Odd · Even · All",
          "Twist: FM · AM · PM — WARP: Slew · Fold · Clip"
        ],
        a: 0,
        why: "Two stages of waveshaping on sixteen sines at once: Twist bends phase (ramp skewing, pulsar windowing, sample-rate crushing), then Warp reshapes amplitude (wavefolding, Chebyshev polynomials — pure harmonic addition, and segment distortion). Cross FM sits beside them, its switch aiming FM Down, All, or Up the ensemble.",
      },
      {
        id: "en4", kind: "mc", zone: "jackfield", hard: true, tags: ["idm"],
        q: "FREEZE captures some oscillators. Which subset — and what do frozen oscillators still obey?",
        options: [
          "The Freeze Mode shift feature picks the subset (root only, bottom half, or odds) — frozen oscillators keep their PITCH but still respond to Twist, Warp, Cross FM, and Balance",
          "Always the highest eight oscillators in the current spread — and frozen oscillators then ignore every panel control and CV input until the moment they are unfrozen, holding a complete snapshot",
          "A random subset each press — and frozen oscillators respond only to the output mixer",
          "Whichever were loudest at the moment of the trigger — and they hold every parameter"
        ],
        a: 0,
        why: "Freeze is a harmonic anchor, not a full snapshot: the frozen notes hold their frequencies (a pedal-tone or drone layer) while their timbres keep evolving with the rest. Trigger it from René and the harmony gets punctuation marks.",
      },
      {
        id: "en5", kind: "mc", zone: "knobrow2", tags: ["jazz"],
        q: "The scale slots hold 30 scales in 3 groups — and the manual suggests hearing a scale two ways. Which two?",
        options: [
          "As NOTES (a chord, when several sound together) or as HARMONICS (a single rich waveform) — the difference is purely perceptual",
          "As MAJOR or MINOR — every slot stores both qualities, toggled by the group switch",
          "As WESTERN or JUST intonation — the three groups store the very same scale shapes twice, expressed in the two tuning systems, with the switch choosing which temperament is active",
          "As MELODY or RHYTHM — low slots play pitches while high slots output gates instead"
        ],
        a: 0,
        why: "Spread close and the sixteen oscillators read as one timbre built from harmonics; spread wide and they read as a chord. Since scales can space notes by ANY interval across ANY range, a 'scale' here can be an overtone series — additive synthesis by way of music theory.",
      },
      {
        id: "enr1", kind: "recall", zone: "jackfield", tags: ["ambient", "jazz"],
        q: "Free recall: teach the ensemble your chord, then play the room with it.",
        ans: "Learn mode, keyboard method: René's CV into Pitch, its gate into Learn, and step the exact chord voicing in note by note — tap Learn, it flashes green, saved. Unfreeze the flashing knobs (turn Root and Pitch back till Freeze flashes green) so nothing jumps. Now Balance up to hear all sixteen, Spread finding the voicing's width, a slow øchd LFO on Spread CV melting between inversions — crossfades, never wrong notes. Twist on Pulsar and Warp on Fold, gently, for breath. Freeze the bottom half from a Tempi division: the pedal tones hold while the top keeps moving. Out A and B into X-Pan, then the Erbe-Verb — the choir gets a room.",
        why: "The EnOsc is the rig's honest chord machine: Tides fakes one with ratios, the Subharmonicon divides its way to one, but this one holds YOUR voicing as a first-class object and makes wrongness structurally impossible upstream of Detune.",
      },
      {
        id: "en6", kind: "mc", zone: "knobrow2", tags: [],
        q: "The Cross FM switch's three routings, correctly mapped:",
        options: [
          "Up: root modulates all others. All: each modulates the next higher. Down: the highest modulates all",
          "Up: each modulates the next higher. All: everyone modulates everyone. Down: the chain runs reversed",
          "Up: the odds modulate the evens. All: both directions at once. Down: the evens modulate the odds",
          "Up: all others modulate the root. All: neighbors pair off. Down: the root modulates the highest",
        ],
        a: 0,
        why: "The jack rides ±5V against the knob. The detail with consequences: in Up, the root does all the modulating and is itself untouched — it stays a clean sine no matter how wild the ensemble gets. That clean-root guarantee is the foundation of the manual's Frozen Bass patch.",
      },
      {
        id: "en7", kind: "mc", zone: "jackfield", tags: ["ambient"],
        q: "No spare VCA, but you need articulated notes from the EnOsc. The manual's Pseudo-VCA:",
        options: [
          "Tune it barely audible, Warp switch to Fold, envelope into the Warp jack",
          "Gate into the Freeze jack, with Balance riding the same envelope inverted",
          "Envelope into Spread — unison collapses to silence between the notes",
          "Clock into the Learn jack, which mutes the ensemble between triggers",
        ],
        a: 0,
        why: "A folder at zero fold on a near-inaudible fundamental is effectively silent; the envelope's push into Fold IS the note. Variations from the same page: the Balance jack gives a cleaner articulation, the Cross FM jack an FM-flavored one — three envelope destinations standing in for the VCA you didn't have to patch.",
      },
      {
        id: "en8", kind: "mc", zone: "knobrow1", tags: [],
        q: "The three scale GROUPS enforce different rules on your notes:",
        options: [
          "12TET snaps to semitones; Octave allows any intervals but completes the octave; Free is unrestricted",
          "12TET snaps to semitones; Octave transposes every entered note into a single octave; Free adds random detune",
          "12TET spans twelve slots; Octave doubles each entered note; Free ignores the quantizer entirely",
          "12TET is western-only; Octave is just-intonation-only; Free is reserved for the factory content",
        ],
        a: 0,
        why: "Octave group's quirk is the subtle one: enter intervals that don't sum to an octave and it inserts a hidden interval to close the loop. The Scale jack selects among the 30 slots at ±5V relative to the knob, and the factory banks are worth touring — harmonic series, just ratios, 5TET and 7TET, Messiaen modes, Bohlen-Pierce, Carlos alpha and beta.",
      },
      {
        id: "en9", kind: "mc", zone: "outsz", hard: true, tags: ["idm"],
        q: "The Frozen Bass patch gives the root oscillator a life of its own via which three settings?",
        options: [
          "Stereo Mode highest (root alone on Out A), Freeze Mode highest, Cross FM Up",
          "Stereo Mode lowest (mono sum), Freeze Mode lowest, Cross FM Down throughout",
          "# Oscillators at 2, Balance fully down, and the Twist switch parked on Crush",
          "Spread at zero, Detune at maximum, and the Warp switch flipped to Segment",
        ],
        a: 0,
        why: "Three independences stack: its own output jack, its own freeze subset, and Cross-FM-Up immunity. A divided clock into the Freeze jack then holds the bass note steady in stretches while the melody voices flow over it — one module playing bassist and ensemble at once. The manual even suggests feeding Out A back into a CV jack, attenuated, for variations.",
      },
      {
        id: "en10", kind: "mc", zone: "knobrow2", tags: [],
        q: "BALANCE fully counter-clockwise makes the root oscillator louder than the rest by…",
        options: [
          "A factor of 16:1 — the far end of a sweep that equalizes at center",
          "Exactly 6dB — one comfortable mixing step above the ensemble bed",
          "A factor of 4:1 — matched to the four loudest ensemble partials",
          "Infinity — the other fifteen oscillators are hard-muted at the stop",
        ],
        a: 0,
        why: "The curve runs root-dominant 16:1 at one end, all sixteen equal at center, and only the HIGHEST oscillator audible at the other — so one knob sweeps from fundamental weight to airy top. The jack takes ±5V, which makes Balance a fine envelope destination (the Pseudo-VCA's cleaner variant).",
      },
      {
        id: "en11", kind: "mc", zone: "learnb", hard: true, tags: [],
        q: "Learn mode stores your scale as…",
        options: [
          "Intervals, not notes — the pattern replays from whatever root you set",
          "Absolute pitches, note for note — transposition happens downstream",
          "Knob positions — the scale is a snapshot of Root and Spread settings",
          "Frequency ratios locked to A440 — roots merely rename the display",
        ],
        a: 0,
        why: "Interval storage is why one saved scale works in any key. The fine print around it: set the root by entering Learn with hold-Learn+Add-Note; flip the Scale switch to 12TET mid-entry to quantize individual notes inside an otherwise free scale; and a scale only SAVES if it has at least two notes 10+ cents apart — no green flash means nothing was written.",
      },
      {
        id: "en12", kind: "mc", zone: "knobrow1", tags: [],
        q: "Dropping # Oscillators (Shift+Spread) from 16 voices to 4 makes the sound…",
        options: [
          "Thinner but LOUDER — volume normalization relaxes with fewer voices",
          "Thinner and quieter — each removed voice takes its energy with it",
          "Identical in level — the normalization holds the sum precisely flat",
          "Brighter only — the removed voices are always the lowest-pitched",
        ],
        a: 0,
        why: "Fewer voices split less normalization, so small ensembles punch. Its shift-sibling Stereo Mode (Shift+Warp) picks among three pan laws — odds/evens, low half/high half, or root/all-others, the last one enabling the root-on-its-own-jack tricks. Every shift setting persists through power-down.",
      },
      {
        id: "en13", kind: "mc", zone: "knobrow3", tags: ["ambient"],
        q: "DETUNE spreads the ensemble in a specific pattern:",
        options: [
          "The root stays put; odds bend up, evens bend down, deeper up the stack",
          "All sixteen drift randomly, re-rolled once per second for tape wobble",
          "The whole ensemble bends flat together, the root bending furthest",
          "Alternating voices trade places, swapping pitches at the detune rate",
        ],
        a: 0,
        why: "An anchored root with symmetric spread around the upper voices — small settings into the stereo outs is the instant lush-field move. Nearby: Shift+Pitch opens Fine Tune, which then LOCKS the Pitch knob until it returns to its stored position (flashing Freeze button, same knob-freeze protection as Learn), and the fine offset survives power-down.",
      },
      {
        id: "en14", kind: "mc", zone: "knobrow1", tags: [],
        q: "The Crossfading shift setting fully counter-clockwise turns the quantizer into…",
        options: [
          "A normal snap quantizer — also the trick for auditioning scales note by note",
          "A random-walk quantizer — every landing picks one of its two neighbors by coin flip",
          "A bypass — Root and Spread run unquantized until the setting returns",
          "A glide quantizer — every transition portamentos at a fixed slew rate",
        ],
        a: 0,
        why: "The three regimes: off (snap — turn Balance and Spread down and step through a scale one note at a time to hear what you built), center default (near a note plays only that note, between notes blends), and fully clockwise (both neighbors always sounding — maximum haze).",
      },
      {
        id: "en15", kind: "mc", zone: "jackfield", tags: [],
        q: "Calibrating the Pitch and Root jacks accepts tracking between…",
        options: [
          "0.7 and 1.3 volts per octave — so even 1.2V/oct gear can be matched",
          "0.95 and 1.05 volts per octave — a trim, not an alternate standard",
          "1 and 2 volts per octave — covering both major modular standards",
          "Any slope at all — the procedure measures and stores whatever it sees",
        ],
        a: 0,
        why: "Per-jack calibration: feed a C2, then a C4, and the module learns your source's actual slope within that window. Worth filing next to the two destructive facts: factory reset erases user scales irreversibly, and firmware arrives as an audio file played into the Learn jack.",
      },
    ],
  },
  {
    id: "swn",
    name: "4ms Spherical Wavetable Navigator",
    maker: "4ms",
    kind: "Six-channel wavetable synth",
    items: [
      {
        id: "loc-sw-browse", kind: "locate", fine: true, zone: "browsek", tags: [],
        q: "Precision: tap BROWSE — the knob at the center of the light ring.",
        why: "Dead center, ringed by lights. A Sphere is 27 waveforms in a 3×3×3 cube; Browse snakes a zig-zag path through the whole thing, morphing continuously. Push and TURN the same knob to switch which Sphere you're inside — twelve built-in, up to 108 of your own.",
      },
      {
        id: "loc-sw-transpose", kind: "locate", fine: true, zone: "transposek", tags: ["jazz"],
        q: "Precision: tap TRANSPOSE — and remember its hidden second function.",
        why: "Top right. Turned plainly it transposes all six channels. PRESSED and turned it's SPREAD: each click fans the channels into a different chord, drawn on the light ring in each channel's color. The whole drone tutorial lives in this one knob's two gestures.",
      },
      {
        id: "sw1", kind: "mc", zone: "navz", tags: [],
        q: "Depth, Latitude, and Longitude navigate the Sphere. How does the light ring tell you where each channel is?",
        options: [
          "By hue mixing — red amount shows Depth, green shows Latitude, blue shows Longitude, so two channels with matching colors play similar waveforms",
          "By brightness only — nearer the Sphere's center is dimmer, out at the surface is brightest",
          "By blink rate — each dimension pulses at its own tempo and the mix makes a rhythm",
          "It doesn't — the outer ring shows only the six channels' output levels in real time; position within the Sphere is displayed exclusively on the inner ring's dedicated lights"
        ],
        a: 0,
        why: "The RGB mapping makes the invisible cube readable: matching colors = matching timbres. Hold a channel's button while turning any nav knob and only that channel moves — the global-versus-local grammar that runs through the whole panel.",
      },
      {
        id: "sw2", kind: "mc", zone: "navz", hard: true, tags: ["ambient"],
        q: "DISPERSION (push-turn the Depth knob) does what to the six channels?",
        options: [
          "Navigates each in a DIFFERENT direction, as if all were moving away from one point on the Sphere — and it wraps, so keep turning and they converge again",
          "Randomizes each channel's position once per turn-click, with no way to retrace the path",
          "Copies channel A's cube position to all five other channels, at a follow rate set by how fast you turn the knob — slow turns herd them gently, fast turns snap them together",
          "Detunes the channels progressively — it's a pitch control disguised as navigation"
        ],
        a: 0,
        why: "One knob scatters the ensemble's timbres apart and — because the Sphere wraps — eventually herds them back together. Dispersion Pattern (push-turn Latitude) picks the scatter geometry, and both have CV inputs: timbral divergence on a voltage.",
      },
      {
        id: "sw3", kind: "mc", zone: "lforow", tags: [],
        q: "The six LFOs have a Type button with three personalities. What are they?",
        options: [
          "Shape (the waveform itself) · Gate (high above 50%) · Trigger (a pulse per rising crossing — a clock, or rhythmic streams from complex shapes)",
          "Sine · random · sample-and-hold, applied to all six LFOs together at once",
          "Free-running · clock-synced · one-shot — the three possible relationships each LFO can hold to the Clock input, set per channel with its button held, and stored with the preset like every other per-channel state",
          "Slow · audio · burst — three speed ranges sharing one shape memory"
        ],
        a: 0,
        why: "The LFO row is secretly a modulation-and-clock factory: shapes for smooth CV, gates for choppy VCA work, triggers as clock outs for the rest of the rack — with complex waveshapes emitting repeating rhythmic pulse patterns. LFO→VCA closes the loop internally, turning them into each channel's envelope.",
      },
      {
        id: "sw4", kind: "mc", zone: "chjacks", hard: true, tags: [],
        q: "In NOTE mode (pink buttons), the LFOs stop free-running. What fires them instead?",
        options: [
          "A channel's note CHANGING — quantized by the current scale, so continuous CV into 1V/oct plays discrete enveloped notes",
          "The Clock input only — each pulse advances every channel one envelope, sequencer-style",
          "The channel buttons only — Note mode is strictly a performance surface for fingers",
          "Audio at the Waveform In crossing a threshold, like an envelope follower per channel"
        ],
        a: 0,
        why: "The self-playing patch: six slow LFOs into six 1V/oct jacks, and each channel sings only when its wandering voltage crosses into a new scale degree — melody from drift. Pick the No-Quantization scale and the automatic firing stops; buttons only.",
      },
      {
        id: "sw5", kind: "mc", zone: "presetz", tags: ["idm"],
        q: "The Waveform In jack exists because the SWN can…",
        options: [
          "RECORD its own Spheres — capture audio into the 27-slot cube (or build them in the SphereEdit software) and navigate your own material",
          "Act as a six-channel performance mixer for external signals, summed alongside the internal oscillators with the sliders doing double duty as channel faders",
          "Hard-sync all six channels to an external oscillator patched into that jack",
          "Vocode incoming audio against the current Sphere's brightest waveform"
        ],
        a: 0,
        why: "Sphere Recording Mode turns the navigator into a collector: your DPO, your clarinet, your Wogglebug ring-mod — 27 snapshots arranged into a cube you can then morph through. Up to 108 user Spheres live alongside the twelve factory ones.",
      },
      {
        id: "swr1", kind: "recall", zone: "chbtns", tags: ["ambient", "jazz"],
        q: "Free recall: the six-voice weather system — a drone that becomes a melody and back.",
        ans: "Sliders up, Browse into a Sphere you like — push-turn to audition others. Transpose for the key, then press-and-turn: Spread fans the six channels into a chord. Dispersion (push-turn Depth) scatters their timbres apart across the cube; its CV jack gets øchd's slowest breath. LFO→VCA on, so the six channels swell independently — Gain shapes how deep. Then the turn: flip to Note mode, patch three slow LFOs into three channels' 1V/oct jacks, and those channels start composing — enveloped notes firing only when the drifting voltage crosses scale degrees — while the other three hold the chord. Tempi into Clk In keeps the LFOs honest. Out the stereo pair into the Erbe-Verb, Size at 4:00.",
        why: "The SWN is the rig's weather: six related-but-independent voices whose timbre, level, and melody all drift on separate schedules. It's the module that makes 'self-playing ambient' a patch you can actually leave running.",
      },
      {
        id: "sw6", kind: "mc", zone: "chjacks", hard: true, tags: ["idm"],
        q: "In CV/Gate mode, where does Channel B's GATE arrive?",
        options: [
          "On the Dispersion CV jack — each channel repurposes a navigation jack",
          "On a shared gate bus — one jack fans triggers to every armed channel",
          "On its own slider's jack — the level input doubles as the gate input",
          "On the Clk In jack — gates and clock share the one trigger detector",
        ],
        a: 0,
        why: "The mode borrows the CV field: Channel A takes Waveform In (Sphere CV in Sustain mode), B takes Dispersion CV, C takes Depth CV, and so on — but each gate jack only activates once a cable sits in that channel's 1V/oct jack; unpatched, the jack snaps back to its day job. Global option: with Transpose patched, Spread CV becomes a trigger firing all six envelopes at once. This is how René or the M8 plays the SWN as a six-voice synth.",
      },
      {
        id: "sw7", kind: "mc", zone: "chjacks", tags: [],
        q: "A channel jack in VCA mode reads levels how?",
        options: [
          "0V silent, +5V unity, above +5V just headroom — the slider attenuates it",
          "0V unity, negative voltages duck — the jack is a sidechain-style input",
          "0V silent, +10V doubles the level — sliders add on top of the voltage",
          "Bipolar around noon — ±5V swings the level with the slider as center",
        ],
        a: 0,
        why: "No boost past unity, and the slider scales whatever CV arrives — so six external envelopes into six channel jacks is the manual's 'dynamic melodies' patch, each voice articulated from outside. Since firmware 2.2 the sliders hide panning too: hold a Channel button and move its slider (defaults: A/C/E right, B/D/F left; the slider light flickers while position and level disagree).",
      },
      {
        id: "sw8", kind: "mc", zone: "leftcol", tags: ["idm"],
        q: "The LFO clock is a hierarchy. In order:",
        options: [
          "Base tempo, then a global divider/multiplier, then per-channel ones",
          "Per-channel tempos first, averaged into the global rate at the end",
          "Clock input or nothing — the internal base only runs unpatched",
          "One master rate, with per-channel phase as the only variation",
        ],
        a: 0,
        why: "A 2Hz base (or Clk In / LFO CV replacing it) passes through a global div/mult and then each channel's own, stepping an integer series from ÷64 up to ×32 — polyrhythms by arithmetic. Clk In wants at least 1.5V and 1ms, up to about 20Hz; push channel LFOs past ~20Hz and they step by semitones as audio oscillators.",
      },
      {
        id: "sw9", kind: "mc", zone: "presetz", tags: [],
        q: "The preset gestures, in escalating hold-length order:",
        options: [
          "Tap loads, 2-second hold saves, 6-second hold clears — each confirmed by a tap",
          "Tap saves, 2-second hold loads, 6-second hold swaps banks — no confirmation",
          "Tap previews, any hold commits, double-tap deletes — undo is automatic",
          "Tap arms, a second tap loads, holding cycles the six pages continuously",
        ],
        a: 0,
        why: "108 slots across six pages of eighteen. Fine+Preset is undo/redo — which doubles as an A/B compare against the saved state — and staging plus a double-tap makes preset changes land as live transitions. Two things presets deliberately do NOT save: the slider positions and the 1V/oct|VCA switch.",
      },
      {
        id: "sw10", kind: "mc", zone: "presetz", hard: true, tags: [],
        q: "Over the Select Bus, the SWN can…",
        options: [
          "Only receive — it loads and saves presets on command but never leads",
          "Lead or follow — whichever module powers up first claims the bus",
          "Only transmit — it broadcasts preset changes for followers to copy",
          "Mirror fully — every knob gesture is echoed to compatible modules",
        ],
        a: 0,
        why: "Receive-only, over the power bus, from a compatible leader — and René mk2 is on the compatibility list, which matters here: the same one-press state change that flips René and Tempi together can now pull an SWN preset into the scene. Caveat: not every leader can address all 108 slots.",
      },
      {
        id: "sw11", kind: "mc", zone: "navz", tags: ["ambient"],
        q: "Fine + push-turning the Transpose/Spread knob detunes the six channels…",
        options: [
          "By different amounts — outer ±3 cents, middle ±2, inner ±1 per click",
          "All identically — one cent each per click, phase-offset to avoid nulls",
          "Randomly — each click rolls fresh offsets inside a three-cent window",
          "In pairs — A/B, C/D, E/F drift apart at one shared rate per click",
        ],
        a: 0,
        why: "Spread Detuning: A and F move three cents per click, B and E two, C and D one — A/B/C flat, D/E/F sharp. Start in tune with similar waveforms and a few clicks make the lush swirling-stereo beat-frequency bed; done on similar saws it's the supersaw recipe. Plain Fine+Transpose is one cent per click, red/blue pulsing showing sharp/flat, Preset+Fine+Transpose resetting all of it.",
      },
      {
        id: "sw12", kind: "mc", zone: "rightcol", tags: [],
        q: "The Spread chord vocabulary, and the keyboard trick for reaching it:",
        options: [
          "26 preset chords — the black keys C#0 to C#5 select them via Spread CV",
          "12 preset chords — one per semitone of a full octave sweep of Spread CV",
          "64 preset chords — a bank switch under Fine pages through four sets",
          "8 preset chords — the corners of the Sphere each map to one voicing",
        ],
        a: 0,
        why: "Twenty-six voicings from unison through fifths, thirds, sixths, sevenths, ninths, and elevenths, transposing each channel by its own interval. Spread CV (0–5V) picks among them — and because of where the boundaries fall, a keyboard's black keys from C#0 to C#5 land cleanly on chord selections. Chord progressions from a sequencer track, no retuning.",
      },
      {
        id: "sw13", kind: "mc", zone: "chbtns", hard: true, tags: [],
        q: "The ONLY way to run some channels as VCAs while others track 1V/oct:",
        options: [
          "Lock channels with Fine+button, then flip the switch — locked ones ignore it",
          "Hold the switch mid-position — the upper three and lower three split",
          "Patch gates into the VCA-bound channels — the cables override the switch per jack",
          "It cannot be done — the switch is global by design, all six or none",
        ],
        a: 0,
        why: "Locking (Fine + Channel button) makes a channel deaf to ALL global knob and CV changes — except its own 1V/oct jack and the global LFO CV — so lock the channels you want to keep, flip the switch, and the panel's one global control becomes effectively per-channel. The same locking trick scopes any navigation move to a chosen subset.",
      },
      {
        id: "sw14", kind: "mc", zone: "lforow", tags: ["idm"],
        q: "Pressing LFO Speed + LFO Shape together toggles the six LFOs between…",
        options: [
          "All in-phase, or fanned 60° apart — the staggered-melody arrangement",
          "Free-running, or hard-locked onto the incoming external clock's rising edges",
          "Triangle family, or the complex rhythmic shapes bank, per channel",
          "Global control, or per-channel control of the speed and the shape",
        ],
        a: 0,
        why: "At 60° spacing (0°, 60°, 120°… across the six), same-speed LFOs fire one after another — in Note or trigger use that's a melody SEQUENCE rather than a chord. Tapping the Phase knob resyncs everything to the downbeat of an external clock, and Phase itself moves in 1/24-measure clicks for finer offsets.",
      },
      {
        id: "sw15", kind: "mc", zone: "navz", tags: [],
        q: "Feeding the SWN already-quantized CV from René, the manual recommends…",
        options: [
          "No Quantization on the SWN — two quantizers stacked produce false notes",
          "Matching scales on both devices — double quantization tightens up the tracking",
          "Semitones mode on the SWN — the safest superset of any input scale",
          "Major mode on the SWN — mismatches resolve to the nearest diatonic",
        ],
        a: 0,
        why: "Boundary disagreements between two quantizers snap notes the wrong way — that's why entering CV/Gate mode auto-selects No Quantization. The four settings, by push-turned Octave/Scale color: No Quantization (light blue), Major (pink), Harmonic Minor (orange), Semitones (dark blue). Quantize on the SWN only when the source is continuous, like an LFO.",
      },
      {
        id: "sw16", kind: "mc", zone: "navz", hard: true, tags: ["ambient"],
        q: "Sphere Recording's precision tools include which real set?",
        options: [
          "Fine+Record replaces ONE waveform; an 86.1Hz test tone aids tuning; six per-waveform FX",
          "Auto-slicing on detected transients; a 440Hz reference drone; three global-only mastering FX",
          "Overdub layering per cell; MIDI sample dump import; a single normalize pass",
          "Reverse-record mode; 12-bit vintage emulation; per-page crossfade contouring",
        ],
        a: 0,
        why: "Enter by pressing all three nav knobs; recording arms and waits for signal, grabbing 2.5 seconds at 44.1kHz. The FX rack — Wavefold, Bit Decimate, Metalizer, LPF, Gain/Normalize, Seam Smoothing — applies per-waveform, per-dimension, or globally, and Waveform Spread/Shift/Stretch re-splice the material. Tap Monitor then Browse and the whole Sphere plays OUT — shareable, even SWN-to-SWN.",
      },
      {
        id: "sw17", kind: "mc", zone: "rightcol", tags: [],
        q: "The Octave knob's 18-octave span deliberately exceeds hearing because…",
        options: [
          "The aliasing extremes reshape the Spheres into genuinely new timbres",
          "Headroom octaves protect tuning accuracy in the middle of the range",
          "The extremes are reserved for the LFO engine's audio-rate handoff",
          "Sphere recording needs ultrasonic playback for its splicing pass",
        ],
        a: 0,
        why: "Three octaves below C0 up to four above C10 — the green extremes alias on purpose, and a wavetable heard through foldback is a different instrument. Related pitch plumbing: the Transpose CV jack (0–10V, 1V/oct) doubles as an FM input best below 1kHz, and intervals set between channels survive even slamming Transpose to its limits and back.",
      },
    ],
  },
  {
    id: "rooms",
    name: "Death By Audio Rooms",
    maker: "Death By Audio",
    kind: "Stereo reverberator",
    items: [
      {
        id: "loc-rm-time", kind: "locate", fine: true, zone: "timek", tags: ["ambient"],
        q: "Precision: tap TIME — the only knob on Rooms whose job never changes.",
        why: "The oversized knob, top right. It sets reverb time in all six modes, while FREQ and DEPTH get reassigned by every mode change. The F↔T legend printed beside it belongs to the side switch: it picks which of the two — Freq or Time — an expression pedal drives while the ALT layer is engaged.",
      },
      {
        id: "loc-rm-inr", kind: "locate", fine: true, zone: "inr", tags: [],
        q: "Precision: tap the input jack labeled for mono use.",
        why: "IN R, top right of the jack row, marked 'mono.' Plug in only here and the dry signal splits to both outputs; add IN L and the clean left/right signals stay separated on their own sides instead. Either way, the effected signal always cascades into an expanded stereo image — the wet field is never mono.",
      },
      {
        id: "loc-rm-altfs", kind: "locate", fine: true, zone: "altfsk", tags: [],
        q: "Precision: tap the footswitch that swaps in a whole second set of knob values.",
        why: "The ALT footswitch, bottom right in the gray field. It toggles between the big knobs and the F·D·T mini-knob layer above it — effectively two scenes for Freq, Depth, and Time. It also arms expression control, which only functions in ALT mode with a pedal plugged into EXP.",
      },
      {
        id: "rm1", kind: "mc", zone: "freqz", tags: [],
        q: "FREQ and DEPTH carry deliberately generic names because…",
        options: [
          "They are mode-dependent — each of the six modes assigns them its own parameter pair",
          "They are master EQ bands — one fixed two-band tone stack placed after every engine",
          "They are duplicate sends — each one feeds a different side of the cascading stereo",
          "They are expression mirrors — both simply restate whatever the EXP jack receives"
        ],
        a: 0,
        why: "The panel table spells it out: ROOM gives them Decay Tone and Pre-Delay Time; DIGIT, Delay Time and Delay Feedback; PEAK, Filter Frequency and Resonance; GATE, Reverb Tone and Gate Time; WAVE, Modulation Speed and Depth; GONG, Modulator Frequency and Bit Depth/Ring Mod. Only TIME keeps one meaning everywhere.",
      },
      {
        id: "rm2", kind: "mc", zone: "modesel", tags: [],
        q: "You click the selector to 3, PEAK. FREQ and DEPTH just became…",
        options: [
          "Filter frequency and filter resonance",
          "Peak band gain and peak bandwidth",
          "Filter env depth and attack speed",
          "Filter drive level and slope select"
        ],
        a: 0,
        why: "PEAK is the resonant-filter room — the reverb heard through a sweepable, ringing filter. It sits between DIGIT (a delay-flavored verb) and GATE (tone plus gate time), and one click further lands on WAVE, where the same two knobs turn into modulation speed and depth.",
      },
      {
        id: "rm3", kind: "mc", zone: "modelist", hard: true, tags: ["idm"],
        q: "GONG, mode 6, hands DEPTH the strangest job on the pedal:",
        options: [
          "Bit depth reduction and ring modulation",
          "Gong size scaling and strike hardness",
          "Metallic decay length and inharmonicity",
          "Sub-octave blend depth and drive level"
        ],
        a: 0,
        why: "GONG pairs FREQ as Modulator Frequency with DEPTH as Bit Depth/Ring Mod — the reverb dissolving into clangorous digital wreckage. It is the pedal's noisiest corner, and the reason a 'stereo reverberator' can end a set sounding like a broken shortwave.",
      },
      {
        id: "rm4", kind: "mc", zone: "altkz", tags: [],
        q: "The three mini knobs labeled F, D, and T exist because…",
        options: [
          "ALT is a full second scene — they hold its separate Freq, Depth, and Time values",
          "Expression needs a range — they set the pedal's minimum, center, and maximum",
          "The selector is coarse — they trim each mode's character after it is chosen",
          "The LEDs need calibration — they balance indicator brightness per section"
        ],
        a: 0,
        why: "ALT 'switches between two sets of controls' — stomp it and the mini knobs replace the big ones, which makes it a two-scene pedal: verse room on the big knobs, chorus wash on the small ones. Expression rides only in ALT, steering Freq or Time per the side switch, with its floor set by the corresponding knob.",
      },
      {
        id: "rm5", kind: "mc", zone: "ioz", tags: [],
        q: "Mono source, one cable into IN R only. What does Rooms do with it?",
        options: [
          "Splits the dry signal to both outputs and cascades the reverb into full stereo",
          "Sums everything to mono at both outputs until a second input cable arrives",
          "Sends dry to OUT R alone while the reverb occupies both of the outputs",
          "Mutes the dry path entirely — that jack is a wet-only processing input"
        ],
        a: 0,
        why: "That is why IN R carries the 'mono' label. Use IN L as well and the clean signals keep their own sides — but the effected signal always cascades for the expanded image, so even a mono guitar gets a wide room behind it.",
      },
      {
        id: "rm6", kind: "mc", zone: "dryz", hard: true, tags: [],
        q: "DRY and FX are both specified '−inf to 20x gain.' The practical consequence:",
        options: [
          "Either path can boost far past unity — Rooms doubles as a serious gain stage",
          "Neither path reaches unity — both knobs only attenuate from a fixed ceiling",
          "The two knobs are linked — raising one automatically lowers its counterpart",
          "The gain survives bypass — level changes remain in effect when it is off"
        ],
        a: 0,
        why: "20x is roughly +26 dB per path, and they are independent — a parallel mixer with real muscle. Kill DRY for wet-only textures into a mixer return, or lean on FX to shove the reverb into whatever follows it as a drive. The quiet corollary: careless settings will clip the next device, not this one.",
      },
      {
        id: "rmr1", kind: "recall", zone: "timez", tags: ["ambient"],
        q: "Free recall: install Rooms as the stereo room at the end of the pedal wing.",
        ans: "Stereo feed into IN L and IN R so the incoming image keeps its sides; the wet cascade widens whatever arrives. Set the big knobs as the verse scene — ROOM mode, moderate TIME, FREQ warming the decay tone — and preload the F·D·T minis as the chorus wash, longer and brighter, one ALT stomp away. Expression pedal into EXP, side switch to T, so the ALT scene's reverb time rides underfoot. DRY near unity, FX pushed hotter for swells. And when the set needs to end in wreckage: selector to 6, GONG, DEPTH clockwise until the room ring-modulates itself apart.",
      },
    ],
  },
  {
    id: "chromaconsole",
    name: "Hologram Chroma Console",
    maker: "Hologram Electronics",
    kind: "Multi-effector",
    items: [
      {
        id: "loc-cc-tap", kind: "locate", fine: true, zone: "tapk", tags: ["ambient"],
        q: "Precision: tap the footswitch that is secretly a 30-second looper.",
        why: "TAP, bottom left. Held down it becomes CAPTURE: recording runs while you hold, playback starts on release. Short grabs loop as seamless blue-lit pads with soft overlapping edges; longer phrases play back as green-lit loops. One more press stops and deletes. Its single-press day job is tap tempo for the time-based effects.",
      },
      {
        id: "loc-cc-btnchar", kind: "locate", fine: true, zone: "btnchar", tags: [],
        q: "Precision: tap the CHARACTER button — press once versus hold.",
        why: "Leftmost of the four module buttons. One press steps down that module's five effects, the LED taking each effect's color; press and hold bypasses just that module. The same grammar runs all four buttons — and pairs of them open the menus: A+B secondary controls, C+D gesture, A+D FX setup, B+C copy/save.",
      },
      {
        id: "loc-cc-mix", kind: "locate", fine: true, zone: "mixk", tags: [],
        q: "Precision: tap the one top-row knob that belongs to no module.",
        why: "MIX, top right, outside the four column cards. It is the global wet/dry balance, and its gray-lettered secondary is OUTPUT LEVEL — boost or attenuate the whole FX output. TILT, RATE, and TIME each answer to a single module (Character, Movement, Diffusion); MIX answers to the pedal.",
      },
      {
        id: "cc1", kind: "mc", zone: "btnrow", tags: [],
        q: "The Chroma Console architecture in one sentence:",
        options: [
          "Four modules in a re-orderable chain, each holding five effects with one active",
          "Twenty independent pedals on a grid, any four of them running simultaneously",
          "A fixed path of four effects whose parameters morph between twenty presets",
          "Two stereo processor pairs that trade positions when the routing menu opens"
        ],
        a: 0,
        why: "Character (drive, sweeten, fuzz, howl, swell) → Movement (doubler, vibrato, phaser, tremolo, pitch) → Diffusion (cascade, reels, space, collage, reverse) → Texture (filter, squash, cassette, broken, interference) is only the default order — FX SETUP (A+D) lets you tap the four buttons in any sequence to re-route the chain.",
      },
      {
        id: "cc2", kind: "mc", zone: "legendz", tags: [],
        q: "Press A and B together; the lights animate teal. Every knob now…",
        options: [
          "Controls its gray-lettered secondary — drift, sensitivity, effect volumes, output",
          "Controls its primary at finer resolution — the same range spread across two turns",
          "Controls module routing — each knob drags its module to a new chain position",
          "Controls preset navigation — two knobs pick banks while two scroll the slots"
        ],
        a: 0,
        why: "That is the SECONDARY menu. Exit with A+B again or one press of BYPASS; press and HOLD A+B instead and a pulsing teal animation resets every secondary to default. The stars of the layer are the DRIFT controls — per-effect instability for Movement and Diffusion.",
      },
      {
        id: "cc3", kind: "mc", zone: "btnrow", tags: ["idm"],
        q: "GESTURE (C+D, white lights) records what — and how do you erase one knob's loop?",
        options: [
          "Looping knob movements — moving that knob later, in live mode, clears its loop",
          "Looping footswitch taps — re-entering the menu with C and D clears the pattern",
          "Looping preset changes — saving any new preset clears the recorded sequence",
          "Looping audio fragments — recording a second fragment clears out the first"
        ],
        a: 0,
        why: "Button LEDs turn red while a column's knob is being recorded. Re-enter C+D to layer more knobs, and tap tempo re-clocks finished gestures — record a sweep slowly, then speed the tempo up for motion faster than hands can turn. Hold C+D for the pulsing-white delete-all.",
      },
      {
        id: "cc4", kind: "mc", zone: "tapfs", tags: ["ambient"],
        q: "CAPTURE has two personalities, decided purely by how long you held TAP:",
        options: [
          "Short grabs loop as seamless pads (blue); longer grabs replay as phrases (green)",
          "Short holds record post-FX only (blue); long holds record the pre-FX feed (green)",
          "Short holds run at half speed (blue); long holds keep the original pace (green)",
          "Short holds make one-shot samples (blue); long holds arm continuous dubs (green)"
        ],
        a: 0,
        why: "Up to 30 seconds either way. Very short loops get soft overlapping fade edges — an instant ambient pad from a single moment. Pre/post-FX routing is real but lives in FX SETUP (turn MIX in that menu), saved per preset. Captures are never saved with presets, and one TAP press deletes them.",
      },
      {
        id: "cc5", kind: "mc", zone: "bypassfs", hard: true, tags: [],
        q: "DUAL BYPASS is configured. A single press and a double-tap of BYPASS now mean:",
        options: [
          "Press toggles only the blink-flagged modules; double-tap drops the whole pedal",
          "Press mutes the wet signal only; double-tap trades the two footswitch roles",
          "Press cycles the four modules in order; double-tap re-engages all of them",
          "Press toggles relay true bypass; double-tap commits the state to the preset"
        ],
        a: 0,
        why: "Set it from FX SETUP by holding the BYPASS switch: each button toggles between blinking yellow (this module obeys the footswitch) and solid yellow (this module is left alone). It turns one pedal into two stompable halves — say, drive always on, ambience on the switch.",
      },
      {
        id: "cc6", kind: "mc", zone: "modlists", tags: [],
        q: "DRIFT belongs to which modules, and what is it?",
        options: [
          "Movement and Diffusion — per-effect instability, tape warble to random loops",
          "Character and Texture — per-effect noise floor, faint hiss up to broken static",
          "All four modules at once — one global LFO whose depth every effect shares",
          "Diffusion alone — a stereo widener scattering repeats across the image"
        ],
        a: 0,
        why: "Each effect gets its own designed malfunction: Vibrato's drift morphs the sine into a random tape-warble wave while widening the stereo; Collage's throws random double-speed loops into the mix; Doubler's adds momentary pitch shifts; Space's smears pitch modulation through the reverb stages.",
      },
      {
        id: "cc7", kind: "mc", zone: "amtrow", hard: true, tags: [],
        q: "One module's EFFECT VOL secondary behaves differently from the other three:",
        options: [
          "Diffusion's — it trims only the wet effect level, leaving the dry path alone",
          "Character's — it trims input headroom ahead of the drives, not after them",
          "Movement's — it trims the two stereo sides separately, following the spread",
          "Texture's — it trims the global output, duplicating the MIX knob secondary"
        ],
        a: 0,
        why: "Delay taps, reverb tails, and loops can be balanced against the dry signal without touching the mix. The other three EFFECT VOLs trim their whole module's output — internal gain staging for the chain. Related but different: SENSITIVITY, Tilt's secondary, fine-tunes the calibration headroom for the drives.",
      },
      {
        id: "cc8", kind: "mc", zone: "meterz", tags: [],
        q: "Eighty presets are organized how — and what happens as you scroll across saved slots?",
        options: [
          "Four banks of twenty; saved slots go live as you pass, auditioning before you save",
          "Twenty banks of four; saved slots blink their colors but stay silent until loaded",
          "Eight banks of ten; saved slots preview for two seconds and then fall back to live",
          "Five banks of sixteen; saved slots light up white while the current sound holds"
        ],
        a: 0,
        why: "The LED bars show the slot, the buttons show the bank, and empty slots flash white as the cursor passes. A preset stores nearly everything — effects, routing, secondaries, gestures, filter style, dual bypass, capture routing, expression mapping, tapped tempo. Long-press BYPASS to browse them.",
      },
      {
        id: "ccr1", kind: "recall", zone: "tapfs", tags: ["ambient"],
        q: "Free recall: build a self-evolving ambient bed on the Chroma Console, hands eventually free.",
        ans: "Route Character early for warmth — Sweeten, modest amount. Movement to Vibrato with DRIFT well up in the secondary layer, so the pitch wobbles like tired tape. Diffusion to Space, TIME generous, its drift adding slow pitch bloom. Texture to Cassette for the final patina. Enter GESTURE with C+D and record one slow TIME sweep on Diffusion — buttons flash red while it takes — then exit and let the loop breathe on its own. Play one rich chord, hold TAP for under a second, release: a blue-lit CAPTURE pad sustains beneath everything, seamless at the edges. Save the whole scene — B+C — into a bank slot; the gesture travels with it.",
      },
      {
        id: "cc9", kind: "mc", zone: "tapfs", tags: [],
        q: "The setup step the manual says to do FIRST, before any effect: hold both footswitches until…",
        options: [
          "A purple animation — calibration, automatic from playing or manual by button",
          "A teal animation — the secondary layer must be zeroed before first use",
          "A white animation — the gesture buffer formats itself for the session",
          "An amber cycle — the pedal measures your cable runs for latency",
        ],
        a: 0,
        why: "Play a few notes and it picks one of four headroom levels (Low through Very High) automatically, or tap a button to choose manually. It's global, persists through power cycles, applies to every preset — and wants redoing when the instrument changes, which for a board fed by Strega one day and guitar the next is worth remembering.",
      },
      {
        id: "cc10", kind: "mc", zone: "legendz", tags: ["idm"],
        q: "Chroma's clock-source AUTO mode arbitrates like this:",
        options: [
          "USB clock outranks DIN; a MIDI Stop message returns it to internal",
          "DIN outranks USB, since the 5-pin jack is the performance input",
          "Whichever arrived first holds the clock until its stream stops",
          "Internal always leads; external clocks only nudge the tempo",
        ],
        a: 0,
        why: "Both ports exist — USB-C and 5-pin DIN — and AUTO prefers USB when both speak. The seven tap-synced effects (Vibrato, Phaser, Tremolo, Cascade, Reels, Collage, Reverse) all follow, so the M8's clock re-grids the whole Diffusion module. Stop from the source and the pedal gracefully falls back to its internal tempo.",
      },
      {
        id: "cc11", kind: "mc", zone: "legendz", hard: true, tags: [],
        q: "Over MIDI, Chroma Console exposes…",
        options: [
          "Primary knobs CC 64–71, secondaries 72–79, effect selects 16–19, PC 0–79 for presets",
          "One master CC per module (1–4) with paged sub-parameters behind a bank select",
          "Only preset recall and tap tempo — the knobs are analog and unreadable",
          "A sysex-only protocol shared with the Microcosm's editor application",
        ],
        a: 0,
        why: "Nearly everything is a lane: module bypasses on CC 103–106, gesture play/record on 80/81, CAPTURE on 82 (stop/play/record in thirds), tap on 93, filter mode on 84, even calibration on 94/95. The effect-select CCs step in ~22-value bands. Sequenced from the M8, the pedal becomes fully automatable — per-step effect swaps included.",
      },
      {
        id: "cc12", kind: "mc", zone: "btnrow", tags: [],
        q: "Mapping an expression pedal to a knob:",
        options: [
          "In FX SETUP, move the pedal, then move the one primary knob you want",
          "Hold the target knob's module button while sweeping the pedal twice",
          "Assign via MIDI learn — the EXP jack is a CC input in disguise",
          "It's fixed to MIX — expression always rides the wet/dry balance",
        ],
        a: 0,
        why: "The mapping menu even auto-opens when a pedal is first connected. One primary at a time (TILT, RATE, TIME, MIX, or an AMOUNT), saved per preset — so one preset's expression can sweep Diffusion TIME while another's rides MIX. Hardware fine print: TRS pedal, pot above 10kΩ recommended.",
      },
      {
        id: "cc13", kind: "mc", zone: "bypassfs", hard: true, tags: [],
        q: "Choosing True Bypass mode costs you something the buffered modes keep:",
        options: [
          "The automatic mono-to-stereo routing — relays can't split a signal",
          "The preset LEDs — the browser darkens while the relays are active",
          "Tap tempo persistence — the clock resets on every bypass toggle",
          "CAPTURE playback — loops mute whenever the pedal is bypassed",
        ],
        a: 0,
        why: "Two relays hard-wire in to out, so the smart I/O detection (either input to both outputs, both inputs to either output) can't operate while bypassed. Three modes total in Global Settings: buffered, buffered-with-trails (Diffusion rings out, no new audio in), and true bypass. Choose by rig: mono-in/stereo-out boards want a buffer.",
      },
      {
        id: "cc14", kind: "mc", zone: "amtrow", tags: [],
        q: "The three filter styles park their NEUTRAL positions differently:",
        options: [
          "LPF neutral fully CW, HPF fully CCW, TILT at center — turn away to cut",
          "All three neutral at noon — the styles only change the slope steepness",
          "LPF neutral fully CCW, HPF fully CW, TILT at center — turn toward to cut",
          "Neutral follows the calibration level, shifting with input headroom",
        ],
        a: 0,
        why: "Chosen per preset via TEXTURE AMOUNT inside FX SETUP. The logic: LPF only cuts highs (so wide open = flat), HPF only cuts lows (closed = flat), TILT trades one for the other around its center. Knowing where 'flat' lives per style is the difference between a tone control and a mystery.",
      },
      {
        id: "cc15", kind: "mc", zone: "modlists", tags: [],
        q: "PITCH and REVERSE share a knob geometry worth memorizing:",
        options: [
          "Center detent = no shift/normal speed, full left −1 octave, full right +1",
          "Full left = no effect, rising to +2 octaves across the clockwise sweep",
          "Center = +1 octave, the extremes bending down to unison either side",
          "Stepped fifths across the range, with octaves only at the two ends",
        ],
        a: 0,
        why: "Movement's PITCH glides through the range (DRIFT lo-fis it); Diffusion's REVERSE reads the same map as playback speed — half-speed/−1 oct left, double/+1 right. Two more mappings that reward study: Phaser AMOUNT adds stages from 2 up to 12, and Cascade's delay times quantize to tap-tempo subdivisions.",
      },
      {
        id: "cc16", kind: "mc", zone: "mixz", tags: [],
        q: "Feeding Chroma from the Eurorack: its input headroom tops out at…",
        options: [
          "+8dBu — hot rack signals still want attenuation on the way in",
          "+20dBu — line and modular levels both pass without any padding",
          "−10dBV — strictly instrument level, guitars and pedals only",
          "+4dBu balanced only — unbalanced sources lose six dB of range",
        ],
        a: 0,
        why: "A 24-bit/48kHz front end with real but finite headroom — +8dBu absorbs hot pedals and moderate line signals, but a 10Vpp modular send still deserves the attenuate-in handshake. The auto-routing helps the other direction: one cable in, both outs driven; both ins, either out sums to mono.",
      },
    ],
  },
  {
    id: "moodmk2",
    name: "Chase Bliss Mood MkII",
    maker: "Chase Bliss",
    kind: "Instant-looper + wet effects",
    items: [
      {
        id: "loc-md-clock", kind: "locate", fine: true, zone: "clockk", tags: [],
        q: "Precision: tap the knob the manual says 'controls everything.'",
        why: "CLOCK, dead center with the 2k–64k arc. It is MOOD's sample rate: quality and time of the Wet channel, length and resolution of the Micro-Looper, all at once. It moves in harmonized musical steps — and the MkII SMOOTH dip switch can un-step it for fluid sweeps and atonal in-betweens.",
      },
      {
        id: "loc-md-route", kind: "locate", fine: true, zone: "routetogk", tags: [],
        q: "Precision: tap the toggle that decides what the Wet channel gets to eat.",
        why: "ROUTING, the center toggle: input only, loop plus input, or Micro-Looper only. It matters solely when both channels are on — reverb on your loops while your live playing stays clean, for instance. One caveat the manual flags: the always-listening looper records the Wet channel's sound regardless of this setting.",
      },
      {
        id: "loc-md-rfs", kind: "locate", fine: true, zone: "rfsk", tags: [],
        q: "Precision: tap the footswitch that goes fishing for music.",
        why: "The right footswitch, under the loop icon. A tap alternates the Micro-Looper between recording (its bypassed, always-listening state) and playback; holding it engages overdub. The LED blinks during recording to show the current loop length — which comes from CLOCK, not from your timing.",
      },
      {
        id: "md1", kind: "mc", zone: "ledz", tags: [],
        q: "MOOD's two channels are:",
        options: [
          "An always-listening Micro-Looper and a real-time Wet channel that can process it",
          "A stereo delay and a stereo reverb sharing a single feedback path between them",
          "A recording deck and a playback deck with a crossfader deciding which speaks",
          "A clean preamp and an effects loop that trade places via the routing toggle"
        ],
        a: 0,
        why: "The panel mirrors it: left column (TIME, MODIFY, Reverb/Delay/Slip) is the Wet channel, right column (LENGTH, MODIFY, Stretch/Tape/Env) is the Micro-Looper, and the center column — MIX, CLOCK, ROUTING, PRESETS — is shared plumbing. What makes it MOOD is that the two sides feed each other.",
      },
      {
        id: "md2", kind: "mc", zone: "rfs", tags: [],
        q: "The Micro-Looper 'has no stop command.' Its actual three states:",
        options: [
          "Recording while bypassed, playing when engaged, overdubbing while held down",
          "Armed until audio appears, recording during it, looping once input goes quiet",
          "Recording, then paused, then erased — cycled in order by successive presses",
          "Playing forward, playing reversed, or frozen — set by the mode toggle position"
        ],
        a: 0,
        why: "It is never really off: bypassed means continuously recording, so engaging it keeps whatever you played most recently. Bypassing again immediately starts erasing and re-recording — which doubles as a replace function, or a resampler: flick it off and on near a reverb tail and the trail is caught in the loop.",
      },
      {
        id: "md3", kind: "mc", zone: "clockz", tags: ["idm"],
        q: "You turn CLOCK down one step, 64k to 32k. What happens?",
        options: [
          "Everything half-speeds together, musically — micro-loop and wet effects alike",
          "Resolution alone drops — pitch and speed hold steady while the grit doubles",
          "The looper halves its speed while the wet channel keeps running unchanged",
          "The wet effects stretch out while the loop holds pitch through resampling"
        ],
        a: 0,
        why: "Sample rate is tone, length, and quality in one knob, and its steps are harmonized on purpose. Keep rolling counter-clockwise and things get truly textural — aliasing, downsampling, computer noises. The exception: while overdubbing, CLOCK moves freely and your notes stay put — harmonies at different speeds.",
      },
      {
        id: "md4", kind: "mc", zone: "wettog", tags: ["ambient"],
        q: "Reverb mode's MODIFY — Smear — at minimum versus maximum:",
        options: [
          "Multi-tap delay at min, washed-out reverb at max — one knob spans the hybrid",
          "Mono at min, wide stereo at max — the smearing is spatial rather than tonal",
          "Bright at min, dark at max — a tilt filter leaning across the whole echo tail",
          "Short room at min, long hall at max — decay grows while density stays fixed"
        ],
        a: 0,
        why: "MOOD's reverb is a dense cluster of echoes that Smear softens into haze; TIME sets decay and size at once. The siblings: Delay mode's MODIFY is feedback, piling up like a looper at max; Slip continuously samples your input and replays it at a semitone-stepped speed and direction of your choosing.",
      },
      {
        id: "md5", kind: "mc", zone: "lfs", tags: ["ambient"],
        q: "Hold the Wet footswitch to FREEZE. What you get depends on the mode:",
        options: [
          "Reverb an ambient pad, Delay a looping echo, Slip a repeating synth-like tone",
          "Reverb a reversed swell, Delay a halved tempo, Slip an octave-down drone",
          "Reverb a gated burst, Delay a single repeat, Slip a stuttering eighth chop",
          "Reverb a mono collapse, Delay a wet solo, Slip an unprocessed dry bypass"
        ],
        a: 0,
        why: "Each freeze has a documented trick: frozen Reverb with MODIFY low is a percussive pattern you can smudge upward (no going back); a frozen Delay is a second micro-loop to play against; frozen Slip plus MODIFY sweeps becomes a glitchy synth spitting chromatic arcade melodies.",
      },
      {
        id: "md6", kind: "mc", zone: "looptog", tags: ["idm"],
        q: "Env, Tape, Stretch — the three looper modes, correctly summarized:",
        options: [
          "Audio-interrupted slices, speed and direction in octaves, and slow slice-crawls",
          "Envelope-shaped fades, tape-style saturation, and granular cloud processing",
          "Attack softening, wow-and-flutter emulation, and rubber-band pitch bending",
          "Ducking under playing, splice-jump editing, and formant-shifted doubling"
        ],
        a: 0,
        why: "Env repeats the current slice whenever sound is detected — crank its sensitivity and you can time-stretch by touch. Tape is the straightforward one: half-speed to 4x, forward or reverse, in octave steps, with LENGTH shrinking the loop. Stretch crawls through slices; MODIFY at noon freezes progress entirely.",
      },
      {
        id: "md7", kind: "mc", zone: "rfs", hard: true, tags: [],
        q: "Overdubbing with the Wet channel clearly audible. What actually lands in the loop?",
        options: [
          "Only the clean input — printing the wet path would build a feedback monster",
          "Only the wet signal — overdubs always record the processed sound you hear",
          "Both signals mixed — whatever reaches the outputs is what the loop keeps",
          "Nothing until release — the overdub commits in one piece when you let go"
        ],
        a: 0,
        why: "The manual is blunt: recording the Wet channel while it plays the loop would feed back — 'no thanks.' The wet sound gets into loops the other way: in the always-listening bypassed state the looper records everything, wet included. That is the Trail Catcher move — resample the reverb into the loop deliberately.",
      },
      {
        id: "md8", kind: "mc", zone: "presetz", hard: true, tags: [],
        q: "SYNC, in the hidden options, is bidirectional. The two positions:",
        options: [
          "Left: loop length follows TIME. Right: TIME steps in ratios of the loop length",
          "Left: both channels share one clock. Right: each channel free-runs on its own",
          "Left: the looper follows MIDI clock. Right: the wet side follows tap tempo",
          "Left: playback locks onto ramping. Right: ramping locks onto the downbeat"
        ],
        a: 0,
        why: "Hold both footswitches for the hidden layer: SYNC lives there beside stereo width, direct micro-loop blend, tone, fade, loop length, level balance, spread solo, and the ramp waveform. Loop-follows-wet captures rhythmic ideas neatly; wet-follows-loop turns delay times into subdivisions of your loop.",
      },
      {
        id: "mdr1", kind: "recall", zone: "clockz", tags: ["ambient"],
        q: "Free recall: a full MOOD fishing trip — from silence to a layered, degraded piece.",
        ans: "Wet channel to Reverb, Micro-Looper bypassed and silently listening. Play a phrase through the reverb, then tap the right footswitch: the loop surfaces with the ambience already baked in, because always-listening records the wet regardless of routing. Routing to loop-only so live playing stays clean over it. Hold the right switch to overdub — only the clean input prints, so no feedback spiral. Now the CLOCK ritual: roll it down a step at a time and the whole world half-speeds in harmonized drops, loop and reverb aging together into aliased haze. Finish by holding the left footswitch — the reverb freezes into a pad — and park PRESETS left to keep the scene.",
      },
      {
        id: "md9", kind: "mc", zone: "mixz", hard: true, tags: ["idm"],
        q: "Before patching the rack's CV into MOOD's EXP/CV jack, the number to respect:",
        options: [
          "0–5V only — anything higher, or ANY negative voltage, can damage the pedal",
          "0–10V unipolar — standard Eurorack envelopes connect without scaling",
          "±5V bipolar — the input is protected and centered like a modular jack",
          "0–3.3V logic level — the jack reads gates, not continuous voltages",
        ],
        a: 0,
        why: "The one hard safety rule in the pedal wing: a bipolar LFO from øchd would swing negative and hurt it — attenuate AND offset first. Cabling differs by source too: CV wants a floating-ring TRS-to-TS cable, expression a plain TRS. With no knob-dips engaged, whatever you plug in controls MIX by default.",
      },
      {
        id: "md10", kind: "mc", zone: "mixz", tags: [],
        q: "Engage a knob's ramping dip and the MIX knob immediately becomes…",
        options: [
          "The ramp SPEED — hold the left footswitch to still adjust actual mix",
          "The ramp DEPTH — how far from the knob's position the motion swings",
          "A crossfader between ramped and static values of the chosen knob",
          "Inert — mix is fixed at its last position while ramping is active",
        ],
        a: 0,
        why: "The knob's own position anchors one END of the travel (which end depends on the SWEEP B/T setting). Bounce cycles continuously — triangle by default, with the hidden-option waveform morphing through Square, Sine, Random, and Smooth Random — while Ramp moves once at power-on and stays. Automation with zero modules spent.",
      },
      {
        id: "md11", kind: "mc", zone: "presetz", tags: [],
        q: "Saving the current sound to the RIGHT preset slot:",
        options: [
          "Hold the right footswitch 3 seconds, then ADD the left for 3 more",
          "Hold both footswitches together for 3 seconds with the toggle right",
          "Flip the toggle right three times fast, then tap either footswitch",
          "Hold the right footswitch while power-cycling with the toggle right",
        ],
        a: 0,
        why: "The middle LED blinks to confirm; mirror the order for the left slot. Presets store the dip switches too, which surprises people — a SPREAD or CLASSIC setting rides along with the sounds. The toggle's middle position stays live, so the two slots bracket whatever you're currently exploring.",
      },
      {
        id: "md12", kind: "mc", zone: "routetog", tags: ["ambient"],
        q: "SPREAD ON, Delay mode, with a sound panned 30% right. The echoes now…",
        options: [
          "Ping-pong between 30% right and 30% left — mirroring your pan depth",
          "Collapse to center — spread trades imaging for diffusion density",
          "Stay put at 30% right — spread only affects the Micro-Looper side",
          "Rotate steadily around the field at the current CLOCK's step rate",
        ],
        a: 0,
        why: "SPREAD doesn't ENABLE stereo (MOOD already is); it makes the modes CREATE imaging: Reverb scatters its taps, Slip and Stretch pan smoothly, Tape plays forward right and reversed left, Env pans on threshold. MISO splits a mono input to stereo, SPREAD SOLO scopes it to one channel, and STEREO WIDTH (hidden, on TIME) sets how far it all swings.",
      },
      {
        id: "md13", kind: "mc", zone: "looptog", tags: [],
        q: "NO DUB (Refresh Mode) changes the Micro-Looper's engagement into…",
        options: [
          "A pseudo-live effect — each engage refreshes the loop, tracking tighter as CLOCK rises",
          "A permanent overdub — layers accumulate without the hold gesture",
          "A one-shot player — the loop plays once per press and then rests",
          "A reverse trigger — every engage flips the playback direction",
        ],
        a: 0,
        why: "With overdubbing surrendered, engaging just grabs the freshest window — at high CLOCK it starts feeling like a live granular effect rather than a looper. Its dip-mates: TRAILS lets echoes ring past bypass, LATCH turns the hold gestures latching, DRY KILL removes the clean signal even when bypassed (the wet/dry rig setting).",
      },
      {
        id: "md14", kind: "mc", zone: "clockz", tags: ["ambient"],
        q: "CLASSIC mode resurrects the original MOOD's misbehaviors, meaning…",
        options: [
          "CLOCK adds noise, loops deteriorate, the reverb rings, Delay TIME bends",
          "Loops double in length, the reverb gates, and Slip snaps to octaves",
          "The looper stops listening while bypassed, as the MkI's always did",
          "All hidden options lock to their MkI defaults until the dip flips",
        ],
        a: 0,
        why: "Six documented reversions: noise-full CLOCK, gradual loop decay, resonant ringy reverb trails, aliased unevenness, bendy pitch-warping Delay TIME, and Tape LENGTH chopping instead of shortening. Plus one workflow change: NO DUB in Classic MUTES the loop while overdubbing — the old record-then-hear ritual, best with LATCH off.",
      },
      {
        id: "md15", kind: "mc", zone: "wettog", tags: ["idm"],
        q: "The Self-Stretch loop trick: with Delay feedback at max and audio repeating, slowly…",
        options: [
          "Rotate TIME clockwise — a stretching effect records INTO the loop",
          "Rotate MODIFY downward — the smear prints as permanent blur",
          "Lower CLOCK one step — the halved rate bakes in as a new layer",
          "Tap the wet footswitch — each tap doubles the loop's length",
        ],
        a: 0,
        why: "Max-feedback Delay is a looper whose edits print — TIME moves become recorded stretches. Its sibling, Micro-Loop Transfer: route a micro-loop through the Delay, crank feedback to copy it, then flip routing to IN and two loops coexist. And Slip's TIME is a sampling-size control: low = instant pitch-shifter, high = trailing harmonized phrases.",
      },
      {
        id: "md16", kind: "mc", zone: "ledz", hard: true, tags: [],
        q: "Hidden options gone wrong? The factory-reset gesture for that layer:",
        options: [
          "Preset toggle left-and-back three times, then both footswitches to confirm",
          "Hold both footswitches through a power cycle until the LEDs turn white",
          "All three toggles down, then hold the right footswitch for ten seconds",
          "Tap the left footswitch nine times in a bar of the current CLOCK",
        ],
        a: 0,
        why: "Blinking lights announce the offer; both switches accept it. Worth knowing what you'd be resetting: FADE (loops decay while overdubbing — the looper-as-delay setting, inert when NO DUB is on), TONE's hi-cut for matching the original MOOD's darkness, LOOP LENGTH half/full, LEVEL BALANCE between channels, and DIRECT MICRO-LOOP's clean-blend.",
      },
    ],
  },
  {
    id: "badmood",
    name: "Chase Bliss Bad Mood",
    maker: "Chase Bliss",
    kind: "Two-channel multi-effect",
    items: [
      {
        id: "loc-bm-wettog", kind: "locate", fine: true, zone: "wettogk", tags: [],
        q: "Precision: tap the toggle that chooses between Soup, Relay, and Flip.",
        why: "The left toggle, under the wet column. Soup is the resynthesizing not-quite-reverb, Relay the delay whose repeats never fade, Flip the harmony-scattering pitch shifter. Its small print says SYNC: in the hidden options this same toggle syncs one channel to the other, in either direction.",
      },
      {
        id: "loc-bm-modl", kind: "locate", fine: true, zone: "modlk", tags: ["idm"],
        q: "Precision: tap the knob that scans Radio's five stations.",
        why: "The looper-side MODIFY, right column. In Radio mode it sweeps TAPE, AMBIENT, ORCHESTRAL, SHOEGAZE, and DANCE — five loopers interpreting the same recording — with interference between stations and a clean spot where the static parts. Its small print, BLEND, is the hidden option that mixes clean micro-loop back into wet routing.",
      },
      {
        id: "loc-bm-lfs", kind: "locate", fine: true, zone: "lfsk", tags: ["ambient"],
        q: "Precision: tap the footswitch under the waves icon.",
        why: "The left footswitch: it engages the Wet channel, and holding it freezes the current sound into an infinite repeat. Its opposite number under the cycle icon runs the Micro-Looper. Both together are a control surface: hold both for hidden options (green LEDs), triple-tap both for true bypass (red LEDs).",
      },
      {
        id: "bm1", kind: "mc", zone: "mixz", tags: [],
        q: "Bad Mood versus MOOD, in one honest sentence:",
        options: [
          "Same two-channel skeleton, different fillings — new wet modes, new loopers, Glue",
          "Same modes at heart, run darker — MOOD's engines with a distortion set in front",
          "A stereo expansion of MOOD — identical modes with spread and panning added on",
          "MOOD's hidden options promoted — toggles now select what dip switches once did"
        ],
        a: 0,
        why: "Wet becomes Soup, Relay, Flip; the Micro-Looper becomes Burst, Radio, Mask. The channels are aware of each other — CROSS lets one modulate the other — and the whole chain can pass through GLUE, an end-of-chain saturator/destroyer that gives Bad Mood its overall character.",
      },
      {
        id: "bm2", kind: "mc", zone: "wettog", tags: ["ambient"],
        q: "SOUP is pointedly not called a reverb. What it actually does:",
        options: [
          "Resynthesizes what passes through — unnatural ambience, a distant memory of you",
          "Convolves the signal with noise — a randomized room borrowed from real spaces",
          "Stacks detuned delay lines — a chorus so dense that it reads as reverberation",
          "Reverses short windows — an ambience assembled out of backwards micro-slices"
        ],
        a: 0,
        why: "It analyzes and recreates rather than reflects: TIME is decay/size, MODIFY pushes the character from plausible toward openly synthetic. And it is unusually CLOCK-dependent — the manual's own taste is CLOCK rolled back, with high settings adding sparkling artifacts instead.",
      },
      {
        id: "bm3", kind: "mc", zone: "wettog", hard: true, tags: [],
        q: "RELAY differs from an ordinary delay because…",
        options: [
          "You choose an exact repeat count, and every echo keeps the same volume as the first",
          "You choose the echo rhythm by tapping, and repeats land on the nearest division",
          "You choose a decay curve per repeat, from exponential fades to reverse swells",
          "You choose two delay times at once, and the repeats alternate between lengths"
        ],
        a: 0,
        why: "No decaying feedback means old and new echoes cannot be told apart — the manual calls it an audio illusion, a fresh spin on Frippertronics-style looping. MODIFY at max makes repeats permanent, piling like a looper. Flip, next door, is the chordcaster: 4ths, 5ths, and octaves spread across time by its lag.",
      },
      {
        id: "bm4", kind: "mc", zone: "looptog", tags: ["idm"],
        q: "BURST turns a micro-loop into…",
        options: [
          "A sequence of up to eight steps, scrambled whenever playing exceeds a threshold",
          "A cluster of overlapping grains, thickened whenever the input rises past a gate",
          "A reversed copy of itself, punched in whenever your level crosses the threshold",
          "A gated rhythm that opens on transients and closes as each phrase decays away"
        ],
        a: 0,
        why: "Every 'unique sound' detected in the loop becomes a step, and the sequencer cycles those slices at a steady pace. The strange part: overdubs record into the underlying micro-loop, not the pattern you hear — what you hear and where you record are deliberately disconnected. Muted staccato notes make the tidiest steps.",
      },
      {
        id: "bm5", kind: "mc", zone: "modlz", tags: [],
        q: "RADIO's five stations, in order across the MODIFY sweep:",
        options: [
          "Tape, Ambient, Orchestral, Shoegaze, Dance — static clears when a station tunes",
          "Tape, Chorus, Cathedral, Shoegaze, Techno — noise builds as each station drifts",
          "Vinyl, Ambient, Chamber, Slowcore, House — hum marks the gaps between them",
          "Wire, Drone, Orchestral, Grunge, Disco — the dial wraps around past the last"
        ],
        a: 0,
        why: "Five loopers, one recording, different genres: LENGTH is a different parameter per station — speed/direction for Tape, dramatic pitch-true slowdown for Ambient, number of voices for Orchestral, a frozen-moment selector for Shoegaze, and rotation speed for Dance ('club night at the circus').",
      },
      {
        id: "bm6", kind: "mc", zone: "looptog", tags: [],
        q: "MASK with MODIFY at minimum is secretly useful because…",
        options: [
          "Nothing gets masked — you hear the pure micro-loop, a clean monitor for building",
          "Everything gets masked — the loop mutes so overdubs can be placed purely by feel",
          "The masking randomizes — each pass disguises a different region of the recording",
          "The masking inverts — quiet parts transform while loud material stays intact"
        ],
        a: 0,
        why: "MODIFY is the threshold, so fully down means no disguise at all — the manual recommends exactly this spot for auditioning or precisely building a loop before taking it into the wilder modes. The favorite trick at moderate settings: mask only the transients for mysterious, ear-catching bursts.",
      },
      {
        id: "bm7", kind: "mc", zone: "timez", hard: true, tags: ["idm"],
        q: "CROSS (hidden, on TIME) plus INPUT MOD (hidden, on the loop toggle) add up to…",
        options: [
          "Dynamic modulation of one channel by the other, or of both by your own input",
          "A crossfade between the channels, its speed set by footswitch hold duration",
          "Stereo crossover filtering, with the split point assigned to a chosen source",
          "Sidechain ducking of the loop under playing, with three attack shape options"
        ],
        a: 0,
        why: "CROSS sets how much amplitude-and-frequency modulation is applied; INPUT MOD picks who does the modulating. This is the concrete form of 'the two channels are aware of each other' — the loop can shake the reverb, or your picking dynamics can rattle both channels at once.",
      },
      {
        id: "bm8", kind: "mc", zone: "clockz", tags: [],
        q: "GLUE, hiding behind the CLOCK knob in the hidden options, is…",
        options: [
          "An end-of-chain saturator and destroyer setting the pedal's overall character",
          "A loop crossfader smoothing the seam where each micro-loop wraps back around",
          "A limiter that bonds the channels by clamping them to one shared envelope",
          "A sample-rate smoother blending evenly between the stepped clock positions"
        ],
        a: 0,
        why: "Hold both footswitches (LEDs green) and each control grows a second job: GLUE on CLOCK, CROSS on TIME, EQ on the wet MODIFY, FADE on LENGTH, BLEND on the loop MODIFY, plus SYNC, SPREAD solo, INPUT MOD, and BALANCE on the toggles and MIX. Bond the channels gently or obliterate them together.",
      },
      {
        id: "bmr1", kind: "recall", zone: "ledz", tags: ["idm"],
        q: "Free recall: a Bad Mood performance built on the channels sabotaging each other.",
        ans: "Record short muted stabs into the Micro-Looper, then flip it to Burst: the loop becomes an eight-step pattern that scrambles whenever playing crosses the threshold — fills that invent themselves. Wet channel to Soup, routing to loop-plus-input, so the sequence and the live line both dissolve into synthetic ambience. Into the hidden layer: INPUT MOD set so the looper modulates the wet side, CROSS raised until the pattern audibly shakes Soup's decay, and GLUE pushed to bind the wreckage into one compressed, saturated mass. When it peaks, switch the looper to Radio and ride MODIFY between stations — the same pattern reinterpreted as tape, orchestra, shoegaze — and land on Mask, MODIFY at minimum, to let the naked loop close the piece.",
      },
      {
        id: "bm9", kind: "mc", zone: "lfs", tags: ["ambient"],
        q: "FREEZE lands differently per wet mode — and each has a documented trick:",
        options: [
          "Soup a pad, Relay a looping echo, Flip a repeating chord",
          "Soup a shimmer, Relay a halved echo, Flip a detuned drone",
          "Soup a gate, Relay a reversed echo, Flip a rising arpeggio",
          "Soup a swell, Relay a single tap, Flip a filtered cluster",
        ],
        a: 0,
        why: "The tricks: Synthetic Starter freezes Soup, waits, then engages the looper — the pad bakes into the micro-loop as a bed. 2-Track treats Relay as a second looper, freezing to PROTECT a layer while you play unrecorded. Chord Looper freezes Flip on one note, then transposes with CLOCK and re-harmonizes with MODIFY — a strange little synth.",
      },
      {
        id: "bm10", kind: "mc", zone: "clockz", tags: [],
        q: "DRY GLUE (dip) plus MIX rolled fully down turns Bad Mood into…",
        options: [
          "A standalone stereo saturator — GLUE processing with no effects at all",
          "A silent tuner path — everything mutes while the LEDs keep metering",
          "A clean buffered splitter, one input fanned to both output jacks",
          "A feedback instrument — GLUE recirculates into its own input",
        ],
        a: 0,
        why: "DRY GLUE applies the end-of-chain destroyer to the DRY path — meant for meshing wet and dry, but with MIX at zero it's just a characterful stereo crusher on whatever passes through. Dip-mates worth knowing: SMOOTH un-steps the CLOCK knob, and HALF cuts loop length to match the original MOOD's response.",
      },
      {
        id: "bm11", kind: "mc", zone: "mixz", tags: [],
        q: "The MIDI jack, with a plain normally-open TS footswitch plugged in, becomes…",
        options: [
          "A remote engage for the Wet channel — it takes control automatically",
          "A tap-tempo input, quantizing the loop length to your foot",
          "A preset stepper, advancing left-live-right on each press",
          "A freeze pedal, holding whichever channel last made sound",
        ],
        a: 0,
        why: "Tabletop insurance — no MIDIbox needed for that one job. The full MIDI story does need the Chase Bliss MIDIbox (TRS conversion), which then reaches everything: clock sync, hidden options, even the dip switches. And the CV rule is the same as its sibling: 0–5V only, negative voltage can damage the pedal.",
      },
      {
        id: "bm12", kind: "mc", zone: "mixz", tags: [],
        q: "Ramping engaged on a knob, but you still need to set the actual wet/dry blend. The move:",
        options: [
          "Hold the left footswitch while turning MIX — it briefly means mix again",
          "Double-tap the right footswitch to toggle MIX between its two jobs",
          "Set MIX before engaging the dip — the blend freezes at that value",
          "Use the hidden options layer, where MIX always keeps its old role",
        ],
        a: 0,
        why: "The ramping dip hands MIX to ramp SPEED, and the footswitch-hold is the escape hatch. The rest of the grammar matches the family: the ramped knob's position anchors one end of the travel per the SWEEP setting, bounce cycles continuously, plain ramp moves once at power-on.",
      },
      {
        id: "bm13", kind: "mc", zone: "presetz", tags: [],
        q: "What rides along inside a saved Bad Mood preset, beyond the knobs?",
        options: [
          "The dip switches too — SPREAD or DRY GLUE states travel with the sound",
          "Only the toggles — dips are global hardware, never stored per slot",
          "The current micro-loop audio, resampled into the preset's memory",
          "The tempo alone — everything else reloads from the panel positions",
        ],
        a: 0,
        why: "Same save gesture as MOOD (hold the right footswitch three seconds, add the left for three more, middle LED blinks — mirrored for the left slot), but the dips-included rule is the one that surprises: recall can silently flip your stereo behavior or GLUE routing along with the sound. Check the switches when a preset acts haunted.",
      },
      {
        id: "bm14", kind: "mc", zone: "modwz", tags: [],
        q: "The hidden EQ, on the wet-side MODIFY knob, cuts…",
        options: [
          "Lows clockwise, highs counter-clockwise, nothing at noon",
          "Highs clockwise, lows counter-clockwise, both at the ends",
          "A midrange notch that deepens in either direction off noon",
          "Whatever GLUE boosted — it's a dedicated de-saturation tilt",
        ],
        a: 0,
        why: "A two-way global tone tilt hiding under the hold-both-footswitches layer, alongside FADE (loops decay while overdubbing — the looper-as-delay move) and LEVEL BALANCE between channels. When the whole hidden layer needs a clean slate: preset toggle left-and-back three times, then both footswitches to confirm.",
      },
      {
        id: "bm15", kind: "mc", zone: "ledz", hard: true, tags: [],
        q: "In true bypass (triple-tap both switches, red LEDs), one background service stops:",
        options: [
          "The always-listening looper — nothing records until you tap back out",
          "The preset toggle — recalls queue up and land after bypass exits",
          "MIDI reception — the pedal drops off the bus while bypassed",
          "The CLOCK — sample rate resets to 48k when you re-engage",
        ],
        a: 0,
        why: "True bypass routes the signal around the pedal entirely, so the fishing-for-music trick has no line in the water — engage the looper right after exiting and there's nothing recent to keep. The dip suite rounds out with MISO (mono in, stereo out), SPREAD, DRY KILL, TRAILS, and LATCH — all stored per preset.",
      },
    ],
  },
  {
    id: "lostfound",
    name: "Chase Bliss Lost + Found",
    maker: "Chase Bliss",
    kind: "Dual-engine effect pair",
    items: [
      {
        id: "loc-lf-route", kind: "locate", fine: true, zone: "routetogk", tags: [],
        q: "Precision: tap the toggle that wires the two channels together.",
        why: "The center toggle: L→R series (left feeds right, BLEND mixes the right effect in), L+R parallel (independent, BLEND tips which is louder), and L←R series (right feeds left). Its SPREAD label marks the stereo hidden option sharing the position. Series order matters — a reverb into a resonator is not a resonator into a reverb.",
      },
      {
        id: "loc-lf-blend", kind: "locate", fine: true, zone: "blendk", tags: [],
        q: "Precision: tap the knob whose meaning changes with the routing.",
        why: "BLEND, center. In series it sets how much of the second effect you hear; in parallel it balances the two channels against each other. Its small print, GLUE, is the hidden option underneath: an end-of-chain compressor/saturator combo you can lean on for lo-fi weight or blown-out ambience.",
      },
      {
        id: "loc-lf-modl", kind: "locate", fine: true, zone: "modlk", tags: [],
        q: "Precision: tap a knob that contains two effects and a null point.",
        why: "Either MODIFY knob — this is the left one. It is bidirectional: counter-clockwise of noon selects and deepens effect A, clockwise selects and deepens effect B, and noon itself is no effect at all, letting GLUE run naked. The A and B arcs printed around it are the map.",
      },
      {
        id: "lf1", kind: "mc", zone: "seltogl", tags: [],
        q: "How do six selector positions become twelve effects?",
        options: [
          "MODIFY is bidirectional — left of noon is one effect, right of noon is another",
          "The footswitches shift banks — each double-tap toggles a second effect layer",
          "TIME doubles as a chooser — its lower and upper halves address separate lists",
          "The channels alternate — odd positions load one list, even ones load the other"
        ],
        a: 0,
        why: "Left channel: Reverb (Slow-verb / Useful Ambience), Pitch (Orchestral Swell / Pitch Repeater), Warp (Pinging Phaser / Spectral Modulator). Right channel: Delay (Tape Echo / Grain Tumbler), Synth (Impulse Synthesizer / Sympathetic Resonator), Bend (Ensemble Expander / Gen Lite).",
      },
      {
        id: "lf2", kind: "mc", zone: "timelz", tags: [],
        q: "By default, the two TIME knobs are synced — meaning…",
        options: [
          "They step through subdivisions of the tempo, so any position stays in time",
          "They move both channels together, so the two effects can never drift apart",
          "They quantize to whole seconds, so settings can be dialed in by the numbers",
          "They follow MIDI clock only, so both knobs sit inert without a controller"
        ],
        a: 0,
        why: "Adjust freely, stay musical; free-running is one preference flip away. Tap tempo has its own gesture: both footswitches twice, left switch taps the tempo, right exits. Hold a channel's footswitch while turning its TIME to pick that channel's subdivision — and turning TIME normally switches tap tempo back off.",
      },
      {
        id: "lf3", kind: "mc", zone: "lfs", tags: ["ambient"],
        q: "Hold a channel's footswitch down. What you get is…",
        options: [
          "A mode-specific secondary — freeze, pause, tape stop, or random, per effect",
          "A global ramp trigger — every ramping destination glides to its far position",
          "A temporary solo — the other channel mutes until the footswitch releases",
          "A preset audition — the nearest saved slot loads for as long as you hold"
        ],
        a: 0,
        why: "The reverbs FREEZE into floating pads; Tape Echo and Grain Tumbler go INFINITE, looping their current repeats or grain pattern; the phaser and Spectral Modulator PAUSE mid-motion; Ensemble Expander turns RANDOM; Gen Lite TAPE-STOPs at the TIME knob's speed; the Resonator locks pitch in place.",
      },
      {
        id: "lf4", kind: "mc", zone: "modlz", hard: true, tags: [],
        q: "ALT, in the hidden options, reaches…",
        options: [
          "A third parameter for every effect — diffusion, stability, voices, octave, and so on",
          "A second preset layer — two additional slots stacked behind the toggle positions",
          "A trim for the six selectors — fine offsets recentering each mode's sweet spot",
          "A wet-only EQ — a single tilt filter applied after both channels are summed"
        ],
        a: 0,
        why: "Slow-verb's diffusion smears it cloudy, Tape Echo's stability ages the tape, Ensemble Expander counts voices from classic chorus to six-line slosh, the Resonator shifts octave, the Pitch Repeater counts its repeats, Gen Lite adds crinkles and snags. The hidden layer also holds SPILL, GLUE, EQ, and per-channel SPREAD.",
      },
      {
        id: "lf5", kind: "mc", zone: "mixz", tags: [],
        q: "SPILL changes series routing so that…",
        options: [
          "The second effect also treats your dry signal, not just the first effect's output",
          "The first effect's trails ring out after bypass instead of cutting off abruptly",
          "The wet image spreads across both outputs even with a single channel engaged",
          "The mix control overshoots unity, letting the wet path bury the dry entirely"
        ],
        a: 0,
        why: "In L→R the right-hand effect normally hears only what the left-hand effect sends it; SPILL feeds it your dry signal as well, so — say — the resonator answers both the reverb and your actual playing. It only applies in the two series routings, and it lives a knob-turn away in the hidden options.",
      },
      {
        id: "lf6", kind: "mc", zone: "seltogr", hard: true, tags: [],
        q: "The Sympathetic Resonator, mode 5B, is…",
        options: [
          "A polyphonic pitch tracker — chromatic pipes awoken in response to your playing",
          "A ring-modulator network — carrier pipes tuned in fifths clanging at the input",
          "A feedback delay array — regenerating combs settling onto the loudest overtone",
          "A vocoder variation — the signal filtered through a fixed choir of formants"
        ],
        a: 0,
        why: "TIME is onset (how tightly it follows you), MODIFY feeds it back into drones, ALT shifts its octave, and holding the footswitch freezes the tracked pitch for traditional resonator behavior. Its A-side sibling is the Impulse Synthesizer: a sub-octave string-network synth with portamento, built for chords.",
      },
      {
        id: "lf7", kind: "mc", zone: "presetz", tags: [],
        q: "The L SWAP and R SWAP dip switches exist so that…",
        options: [
          "One channel can borrow the other's six effects — two reverbs, or synth into synth",
          "The footswitches can trade duties — left engaging right, for board ergonomics",
          "The stereo sides can exchange outputs — fixing a crossed pair without recabling",
          "The presets can exchange slots — the left and right positions trade contents"
        ],
        a: 0,
        why: "Flip L SWAP and both channels offer the right bank — Sympathetic Resonator into Ensemble Expander, the factory 'Synth Tower' pairing — or run two reverbs in series for compound ambience. It is the pedal quietly admitting its twelve effects were never meant to stay six per side.",
      },
      {
        id: "lf8", kind: "mc", zone: "rfs", hard: true, tags: [],
        q: "Two power-user holds — Left footswitch during power-up, and Right footswitch plus MIX — set:",
        options: [
          "Global dry kill for wet/dry rigs, and per-preset wet volume with unity at noon",
          "Global input padding for hot sources, and per-preset boost mapped to the ramp",
          "Global MIDI channel assignment, and per-preset expression range for the sweep",
          "Global relay true-bypass switching, and per-preset trail length for spillover"
        ],
        a: 0,
        why: "Dry kill is remembered globally — the pedal becomes wet-only for parallel mixer setups. The wet-volume hold trims around approximate unity, clockwise to boost, and saves with each preset, so a synth patch and a subtle echo patch can sit at matched levels on the same toggle.",
      },
      {
        id: "lfr1", kind: "recall", zone: "blendz", tags: ["ambient"],
        q: "Free recall: one Lost + Found scene that earns the name 'End Credits.'",
        ans: "Right channel to Synth, MODIFY counter-clockwise for the Impulse Synthesizer — portamento generous, texture rich, so chords bloom into a cinematic sub-octave swell. Routing to L←R series: the synth pours into the left channel, set to Reverb with MODIFY clockwise for Useful Ambience, size large, decay long, ALT adding cloudy diffusion from the hidden layer. BLEND well up so the reverb carries the mix, GLUE raised until the wash compresses into one warm mass. SPILL on, so the reverb also hears the dry guitar under the synth. For the final chord: hold the right footswitch — the synth pad goes INFINITE — then hold the left, freezing the reverb over it. Two frozen layers, fading board, roll credits.",
      },
      {
        id: "lf9", kind: "mc", zone: "presetz", hard: true, tags: [],
        q: "Under external MIDI clock, one front-panel feature quietly disables:",
        options: [
          "Tap tempo — the footswitch gesture is unavailable while clocked",
          "The SPREAD toggle — routing locks so the clock stays coherent",
          "The MODIFY nulls — noon becomes a live position under clock",
          "Preset recall — the toggle waits for a bar boundary to switch",
        ],
        a: 0,
        why: "MIDI clock (via the MIDIbox) owns the tempo outright — the both-switches tap gesture returns when the clock stops. The MIDI jack has a simpler second life too: a normally-open TS footswitch plugged there engages the LEFT channel remotely. And the family CV rule holds: 0–5V only, negatives can damage the pedal.",
      },
      {
        id: "lf10", kind: "mc", zone: "blendz", tags: ["ambient"],
        q: "The pedal's signature ramping trick: put BOUNCE on the BLEND knob and…",
        options: [
          "The pedal auto-morphs between the two effects, hands-free",
          "The routing toggles itself between series and parallel forms",
          "The two TIME knobs trade their subdivisions back and forth",
          "GLUE breathes, compressing harder at each end of the sweep",
        ],
        a: 0,
        why: "BLEND is the mix between the channels, so bouncing it IS crossfading between two whole effects on a chosen waveform — reverb dissolving into granular and back, forever. Five knobs are rampable (both TIMEs, both MODIFYs, BLEND); MIX becomes ramp speed as usual, with the left-footswitch hold to reach real mix.",
      },
      {
        id: "lf11", kind: "mc", zone: "presetz", tags: [],
        q: "The BANK dip switch exists because…",
        options: [
          "The toggle only reaches two slots — BANK swaps in presets 3 and 4",
          "Factory content is write-protected in bank one and lives apart",
          "MIDI program changes need a base offset the toggle can't set",
          "Each channel stores separately — banks pair left with right",
        ],
        a: 0,
        why: "Four saved sounds on a two-position toggle, one dip apart. The factory set is worth auditioning as combo exemplars before overwriting: End Credits (synth into big reverb), Light Sleeper (pitch shifter on tape), Candy (spectral distortion through deep chorus), and Synth Tower (resonator and synth in parallel, via L SWAP).",
      },
      {
        id: "lf12", kind: "mc", zone: "modlz", tags: [],
        q: "The pitch modes' MODIFY harmony map steps through…",
        options: [
          "Unity, +4th, +5th, and ±octave — with ~10 o'clock as the no-shift spot",
          "A chromatic scale, one semitone per detent across the full sweep",
          "Just-intonation thirds and sevenths, mirrored around the noon null",
          "Octaves only — fourths and fifths belong to the ALT layer instead",
        ],
        a: 0,
        why: "Both Orchestral Swell and Pitch Repeater read the same map, and the ~10:00 unity spot is the documented trick for UN-pitched material: synthy swells with no shift at all. On the Repeater, ALT's repeat count also shortens the per-repeat delay — dense settings tighten the rhythm automatically.",
      },
      {
        id: "lf13", kind: "mc", zone: "seltogr", tags: [],
        q: "Mode trivia that changes how you play them — which set is real?",
        options: [
          "Phaser reaches 64 poles, Tape Echo holds 4 seconds, Gen Lite is Generation Loss shrunk",
          "Phaser reaches 12 stages, Tape Echo holds 8 seconds, Gen Lite is a licensed Boss port",
          "Phaser is stereo-only, Tape Echo holds 2 seconds, Gen Lite is the Mood's Slip renamed",
          "Phaser tracks pitch, Tape Echo is infinite, Gen Lite is a convolution of real cassettes",
        ],
        a: 0,
        why: "The Pinging Phaser's MODIFY sweeps 2 to 64 poles — pause it (hold bypass) and walk MODIFY for plinking melodies. The Grain Tumbler's own trick: capture a pattern with the hold, then move TIME — each position is a different rhythm from the same grains. Gen Lite condenses the Generation Loss MKII tape degradation.",
      },
      {
        id: "lf14", kind: "mc", zone: "timelz", tags: [],
        q: "The UNSYNC dip changes the TIME knobs from…",
        options: [
          "Stepped tempo subdivisions to free, continuous time control",
          "Linked movement to fully independent left and right travel",
          "Millisecond calibration to musical note-value calibration",
          "Local control to expression-pedal ownership of both knobs",
        ],
        a: 0,
        why: "Sync-by-default is the musical choice; UNSYNC is the sound-design one — continuous sweeps, in-between times, doppler play. The rest of the dip row: TRAILS, LATCH for the hold gestures, MISO for mono sources, SPREAD for stereo imaging — and like its siblings, every dip state saves with each preset.",
      },
      {
        id: "lf15", kind: "mc", zone: "modrz", hard: true, tags: [],
        q: "The hidden EQ (on the right MODIFY) plus the pedal's combinatorics:",
        options: [
          "CW thins lows, CCW darkens highs — across 144 possible mode pairings",
          "CW darkens highs, CCW thins lows — across 36 possible mode pairings",
          "A fixed presence bump, toggled — across 72 possible mode pairings",
          "A tilt following BLEND's position — across 64 possible pairings",
        ],
        a: 0,
        why: "Twelve effects on each side of the routing = 144 combinations before SWAP doubling strategies (two reverbs in series, twin synths) even enter. The hidden layer resets like the family's: preset toggle left-and-back three times, both footswitches to confirm — worth knowing before a gig, not during.",
      },
    ],
  },
  {
    id: "reversemodec",
    name: "Chase Bliss Reverse Mode C",
    maker: "Chase Bliss · Empress collab",
    kind: "Multidirectional delay",
    items: [
      {
        id: "loc-rmc-balance", kind: "locate", fine: true, zone: "balancek", tags: ["ambient"],
        q: "Precision: tap the knob wearing the voice map — REV OCT, REV, FWD, ALL.",
        why: "BALANCE, center of the second row. Its left half solos and blends between the three voices one at a time — reverse octave, reverse, forward — and its right half plays all three at once while shifting their relative mix. The voice sequencer reads this knob too: whatever BALANCE mutes, the sequence must REST on or SKIP.",
      },
      {
        id: "loc-rmc-tap", kind: "locate", fine: true, zone: "lfsk", tags: [],
        q: "Precision: tap the footswitch whose hold is an instant infinite loop.",
        why: "TAP/LOOP — the LEFT footswitch on this one, unlike its Chase Bliss siblings. A tap sets the delay time; holding it captures the current moment and repeats it infinitely, momentary unless the LATCH dip makes it stick. BYPASS lives on the right, where holding halves the sample rate instead.",
      },
      {
        id: "loc-rmc-offset", kind: "locate", fine: true, zone: "offsetk", tags: [],
        q: "Precision: tap the secondary time knob.",
        why: "OFFSET, bottom left. At minimum all three voices stack on one delay time — the TIME knob's — and turning it up splits them apart, each voice taking its own time, all still linked to TIME or tap tempo. Its yellow DEPTH label marks the hidden-option job: modulation depth while both footswitches are held.",
      },
      {
        id: "rmc1", kind: "mc", zone: "balancez", tags: [],
        q: "The three echo voices, each moving in a different direction:",
        options: [
          "Forward, reverse, and a reverse octave that can be pitched up or down",
          "Forward, reverse, and a ping-pong that alternates the stereo sides",
          "Dotted, triplet, and a straight echo that doubles or halves on tap",
          "Analog, digital, and a tape model that ages from clean to broken"
        ],
        a: 0,
        why: "The pedal is a tribute to one very special mode on the 2008 Empress Superdelay, built in collaboration with Empress Effects. The OCTAVE TYPE hidden option decides whether the third voice shifts up or down — and its middle position allows BOTH, but only through the sequencer.",
      },
      {
        id: "rmc2", kind: "mc", zone: "timez", tags: [],
        q: "The delay time tops out at 4.19 seconds — unless…",
        options: [
          "You hold BYPASS to halve the sample rate — 8.38s, lo-fi, echoes half-speed",
          "You engage TRAILS, freeing the buffer that the bypass path reserves",
          "You feed it MIDI clock, unlocking a 4x multiplier past the internal cap",
          "You max OFFSET, chaining the three voices' buffers end to end in series"
        ],
        a: 0,
        why: "Holding the BYPASS footswitch cuts the sample rate in half: maximum time doubles to 8.38 seconds, a mild lo-fi grain appears, and the echoes already in the buffer play back at half speed as it engages — a performance move in itself. Momentary by default; the LATCH dip switch makes it stay.",
      },
      {
        id: "rmc3", kind: "mc", zone: "fbz", tags: ["ambient"],
        q: "FEEDBACK at maximum does what, per the manual's explicit promise?",
        options: [
          "Never runs away — stable infinite build-up or long melting decay, by setting",
          "Self-oscillates musically — a pitched drone tuned by the TIME knob position",
          "Freezes the buffer — repeats hold verbatim until the knob is backed down",
          "Feeds the dry path — regeneration gradually replaces the incoming signal"
        ],
        a: 0,
        why: "'You can max out this knob without fear of oscillation.' Some settings pile into stable infinite build-up, others melt away slowly — either way it stays a wash, not a shriek. For a true verbatim freeze, that's the other foot: hold TAP/LOOP to capture and repeat the current moment.",
      },
      {
        id: "rmc4", kind: "mc", zone: "offsetz", hard: true, tags: [],
        q: "OFFSET's sweep is not a free-for-all. What is actually in it?",
        options: [
          "Four pleasing, well-synced targets with smooth morphing ground between them",
          "Four random seeds, re-rolled each time the knob passes one of the detents",
          "A continuous spread with no landmarks — pure ratio from zero up to double",
          "Six stepped ratios that snap hard, one per voice per half of the rotation"
        ],
        a: 0,
        why: "The sweep is designed around four targets whose voice timings are musical against the TIME knob — subdivisions like halves, thirds, and eighths in different combinations — and it adjusts smoothly as you travel between them, so asynchronous in-between settings are discoverable rather than forbidden.",
      },
      {
        id: "rmc5", kind: "mc", zone: "modctl", tags: ["ambient"],
        q: "MOD CTRL's three positions:",
        options: [
          "Synced to the delay time, off entirely, or free-running at its own rate",
          "Slow, medium, or fast — three fixed speeds for the selected mod type",
          "Pre-delay, off, or post-delay — where the modulation sits in the chain",
          "Left voice, off, or right voice — which stereo side takes the movement"
        ],
        a: 0,
        why: "MOD TYPE picks vibrato, tremolo, or frequency shifting, and each hides an alternate flavor behind the MOD TYPE dip switch: chorus, a plucky ramp-down tremolo, and a downward-spiraling shifter. Depth and rate live in the hidden options — and rate pushed to the top goes audio-rate, turning motion into rough texture.",
      },
      {
        id: "rmc6", kind: "mc", zone: "seqtog", tags: ["idm"],
        q: "The SEQUENCE toggle engages what, in its RUN and ENV positions?",
        options: [
          "Voice-stepping — RUN cycles continuously, ENV steps only when you play",
          "Preset-stepping — RUN cycles the saved slots, ENV morphs between them",
          "Time-stepping — RUN walks the OFFSET targets, ENV walks the divisions",
          "Pan-stepping — RUN rotates the stereo field, ENV throws it per attack"
        ],
        a: 0,
        why: "The sequencer steps through the voices one by one — the default is an even four-step cycle of forward, reverse octave up, reverse octave down, reverse — creating a shape-shifting echo. Its rate is a synced subdivision of the delay time (16x down to 1/8), set in the hidden options on the TIME knob.",
      },
      {
        id: "rmc7", kind: "mc", zone: "balancez", hard: true, tags: ["idm"],
        q: "You mute a voice with BALANCE while the sequencer runs. REST versus SKIP:",
        options: [
          "REST keeps its slot as silence in the cycle; SKIP shortens the sequence",
          "REST pauses the whole sequence there; SKIP jumps it back to step one",
          "REST fades the muted voice halfway in; SKIP hard-gates it out entirely",
          "REST swaps in the octave's partner; SKIP re-rolls the pattern order"
        ],
        a: 0,
        why: "The sequencer is deliberately interactive with BALANCE: REST turns muted voices into rhythmic holes — a four-step pattern with silences — while SKIP (the default) closes the gap into a shorter cycle. Two different grooves from the same knob mute, chosen in the hidden options.",
      },
      {
        id: "rmc8", kind: "mc", zone: "presetz", hard: true, tags: ["ambient"],
        q: "The FEED TYPE dip moves the octave inside or outside the feedback loop — choosing between:",
        options: [
          "A steady, fixed pitch shift, or echoes that continuously ascend or descend",
          "A dry octave under the echoes, or an octave applied to the repeats alone",
          "A clean tracked octave, or a gritty shifted one with artifacts left audible",
          "An octave on the forward voice, or one shared across all three voices"
        ],
        a: 0,
        why: "Outside the loop, every repeat carries the same shift; inside it, each pass through the loop shifts again — repeats that spiral upward or downward continuously, the pedal's built-in Shepard staircase. Its stereo sibling SPREAD hard-pans forward against reverse voices for the wide image.",
      },
      {
        id: "rmcr1", kind: "recall", zone: "ledz", tags: ["ambient", "idm"],
        q: "Free recall: one Reverse Mode C setting that earns its 'multidirectional' badge, start to finish.",
        ans: "Start familiar: forward echo, FILTER at noon, a musical TIME. Roll BALANCE counter-clockwise to hear the echo change direction — reverse, then reverse octave — then max it so all three voices speak at once. Twist OFFSET off its minimum so the voices split onto their own linked times, landing near one of the four synced targets. Modulation on, SYNC, vibrato for tape warble. Now the special layer: SEQUENCE to RUN and the echo begins shape-shifting through the four-step cycle — forward, octave up, octave down, reverse; flip it to ENV and the shifts wait for your playing instead. Mute a voice with BALANCE and choose REST so the sequence keeps its silent slot as rhythm. For the finale, hold TAP/LOOP to trap the moment infinitely, then hold BYPASS: sample rate halves and the whole trapped world sinks into slow, grainy half-speed.",
      },
      {
        id: "rmc9", kind: "mc", zone: "presetz", tags: [],
        q: "Reverse Mode C's MIDI jack, without a MIDIbox, still accepts…",
        options: [
          "External tap tempo — a remote way to set the delay time by foot",
          "Program changes — the two preset slots answer to PC 1 and 2",
          "A single CC mapped to MIX, hardwired for basic host control",
          "Clock only at 24 PPQN, DIN-sync style, nothing else at all",
        ],
        a: 0,
        why: "The delay time by remote foot — useful when the pedal sits on a desk. With the MIDIbox, full control arrives: clock sync, hidden options, dip switches. The CV/EXP jack keeps the family rules: 0–5V ONLY (higher or negative can damage it), floating-ring TRS-to-TS for CV, plain TRS for expression, and MIX as the no-dip default target.",
      },
      {
        id: "rmc10", kind: "mc", zone: "mixz", tags: ["ambient"],
        q: "Ramping the FILTER knob on this pedal means…",
        options: [
          "The echoes' tone steadily sweeps — an auto-wah on the delay line",
          "The dry path breathes — filter ramps affect only the input side",
          "The voices re-balance — filter and BALANCE share a ramp bus",
          "The feedback self-limits — ramps clamp regeneration at peaks",
        ],
        a: 0,
        why: "Any knob with its dip engaged joins the ramp system: knob position anchors one end per SWEEP B/T, bounce cycles on the waveform chosen in the hidden options (Triangle through Smooth Random, on MIX), plain ramp fires once at power-on. And as everywhere in the family, MIX becomes ramp speed — hold the left footswitch to reach real mix.",
      },
      {
        id: "rmc11", kind: "mc", zone: "presetz", tags: [],
        q: "Saving to the right preset slot on Reverse Mode C:",
        options: [
          "Hold the right footswitch 3 seconds, add the left for 3 — LED blinks",
          "Hold both footswitches with the toggle right until the LEDs sweep",
          "Flip the toggle right, then hold TAP through four blinking beats",
          "Hold the right footswitch while turning MIX past its final detent",
        ],
        a: 0,
        why: "The Chase Bliss family gesture, identical across all four pedals on the board — middle LED confirms, mirror the order for the left slot, middle toggle position stays live. Muscle memory transfers; only the sounds differ.",
      },
      {
        id: "rmc12", kind: "mc", zone: "fbz", tags: [],
        q: "For a wet-only Reverse Mode C in a parallel mixer rig, the hold is…",
        options: [
          "TAP held during power-up — dry kill, remembered globally after",
          "BYPASS held during power-up — the boot ritual arms wet solo",
          "Both footswitches at boot — the same combo as hidden options",
          "TAP held for ten seconds any time — no power cycle involved",
        ],
        a: 0,
        why: "Same convention as Lost + Found's left-switch hold: boot-time gesture, global, persistent. Wet-only means X-Pan or a mixer channel can crossfade the three-voice echo against the dry rack signal — the send-return architecture the whole wing keeps rewarding.",
      },
      {
        id: "rmc13", kind: "mc", zone: "filterz", tags: [],
        q: "The FILTER knob's directions:",
        options: [
          "Clockwise removes lows, counter-clockwise removes highs, noon is flat",
          "Clockwise removes highs, counter-clockwise removes lows, noon is flat",
          "Both directions darken — the knob chooses slope, not direction",
          "Clockwise resonates, counter-clockwise flattens, noon is a notch",
        ],
        a: 0,
        why: "High-pass territory to the right, low-pass to the left, nothing at noon — applied to the echoes, not the dry. Same tilt grammar as the Bad Mood and Lost + Found hidden EQs, promoted here to a front-panel knob because a reverse delay lives or dies by its tone shaping.",
      },
      {
        id: "rmc14", kind: "mc", zone: "modctl", tags: [],
        q: "The SWAP dip re-arranges the panel by…",
        options: [
          "Promoting DEPTH and RATE to the knobs — OFFSET and BALANCE go hidden",
          "Exchanging TIME and FEEDBACK, matching the Empress original's layout",
          "Mirroring the footswitches for left-handed pedalboard placement",
          "Trading the toggle rows so the sequencer sits under your foot",
        ],
        a: 0,
        why: "For modulation-first players: the hidden-option pair becomes surface controls and the voice-geometry pair retreats into the hold-layer. The remaining dips complete the family set — MISO for mono-in/stereo-out, TRAILS for echoes that survive bypass, plus LATCH and FEED TYPE already in the repertoire.",
      },
      {
        id: "rmc15", kind: "mc", zone: "seqtog", tags: [],
        q: "FADE TYPE decides how the voice sequencer moves between steps:",
        options: [
          "Instantly, or with a smooth gradual crossfade — smooth is the default",
          "Forward or backward through the four-voice cycle on each pulse",
          "On the beat or a 16th early, trading tightness for anticipation",
          "Per-voice or globally, letting one voice sustain across steps",
        ],
        a: 0,
        why: "Hard steps read as rhythm; smooth crossfades read as one echo shape-shifting — two different instruments from one dip. Housekeeping to finish the set: the hidden options reset with the family gesture (preset toggle left-and-back three times, both footswitches to confirm).",
      },
    ],
  },
  {
    id: "utils",
    name: "The Utilities Row",
    maker: "Your rig",
    kind: "Connective tissue",
    items: [
      {
        id: "ut1", kind: "mc", zone: null, tags: ["idm"],
        q: "The Optomix STRIKE input, in one sentence:",
        options: [
          "A gate here plucks the vactrol — a percussive swell-and-decay without any envelope module involved",
          "A gate here mutes the channel for its duration — the sidechain-duck input on the West Coast side",
          "A gate here samples the CONTROL input's level and holds it until the next strike arrives",
          "A gate here swaps the two channels' signals, the LPG equivalent of the SL3KT's flip"
        ],
        a: 0,
        why: "The vactrol's natural ring IS the envelope: an 8V gate snaps the low pass gate open and its decay is the chemistry of the part. Same word, same idea as the DPO's Strike and the Digicello patch — the West Coast way of articulating with light.",
      },
      {
        id: "ut2", kind: "mc", zone: null, tags: ["ambient"],
        q: "Optomix DAMP shapes what, exactly?",
        options: [
          "The ring of the strike — more damping, tighter and drier plucks; less, longer and more ambient decays",
          "The channel's low-pass cutoff floor — the darkest the gate can close down to at rest",
          "The crossfade between the two channels at the summing stage, from isolated to blended",
          "The vactrol's attack speed only, leaving the decay chemistry entirely untouched"
        ],
        a: 0,
        why: "Damp is the room in the pluck: the Echophon's Digicello patch rides it for 'more or less ambience in the sound.' It has its own CV input (normalized +8V, combo pot) — and it now accepts audio-rate signals, per the current revision's manual.",
      },
      {
        id: "ut3", kind: "mc", zone: null, tags: ["idm"],
        q: "ModDemix anatomy: what makes one channel a ring modulator AND a VCA depending on the patch?",
        options: [
          "The Carrier/CV input — audio there multiplies against the signal (ring mod); unpatched, its +5V normalization makes the strength knob a level control",
          "A rear jumper per channel selects between the two circuits at install time — the front panel itself never changes or indicates which is active",
          "The quadrant LEDs — touching them toggles the channel's mode between modulator and amplifier",
          "The SUM output — patching it enables modulation, leaving it empty reverts to amplification"
        ],
        a: 0,
        why: "One balanced-modulator circuit, two lives: carrier patched = the classic ring mod (the Echophon's feedback-loop seasoning), carrier empty = the +5V normalization turns the strength knob into a manual VCA. Signal 2's input is even normalled to Signal 1's output for series tricks.",
      },
      {
        id: "ut4", kind: "mc", zone: null, tags: [],
        q: "The 'demix' half of the name: what do SUM and AUX do?",
        options: [
          "SUM mixes both channels plus AUX — and AUX exists so multiple ModDemix (or Optomix) units chain into one larger mix",
          "SUM splits one input across both channels — and AUX taps the split before the modulators",
          "SUM is a mid-side encoder for the two channels — and AUX carries the side signal separately",
          "SUM averages the carriers rather than the signals — and AUX feeds the average back in"
        ],
        a: 0,
        why: "The module is a two-channel mixer that happens to have multiplication superpowers. The AUX-chaining convention runs through the Make Noise utility family — small mixers that agree to become one big one.",
      },
      {
        id: "ut5", kind: "mc", zone: null, tags: ["ambient"],
        q: "One full X-Pan channel, signal path in order:",
        options: [
          "Two inputs → voltage-controlled CROSSFADER → voltage-controlled PAN → the stereo SUM busses",
          "Two inputs → voltage-controlled PAN each → a shared crossfader → separate mono outputs",
          "One input → a mid-side matrix → voltage-controlled width → the stereo SUM busses",
          "Two inputs → a switch (not a fade) → fixed hard-panning → the headphone amp"
        ],
        a: 0,
        why: "Crossfade first, then place the result in the field — two performance dimensions per channel, both CV-able. The third channel is simpler: a stereo AUX pair through a stereo VCA, summing with the rest. It's the mono rack's passport into the stereo world of the QPAS/Erbe-Verb/Mimeophon tier.",
      },
      {
        id: "ut6", kind: "mc", zone: null, tags: ["ambient"],
        q: "X-Pan is DC-coupled. Beyond audio, that means…",
        options: [
          "It crossfades and pans CONTROL signals too — morphing between two modulators under CV is fair game",
          "It passes phantom power to condenser mics safely through the AUX pair's stereo path",
          "It can only sit at the end of the chain, since DC offsets would upset earlier stages",
          "Its pan law is linear rather than equal-power, trading smoothness for voltage accuracy"
        ],
        a: 0,
        why: "The Plaits trick from the device items — OUT versus AUX on a crossfader — is exactly this channel. And with two LFOs into one channel's inputs, the crossfader CV literally morphs between modulation flavors before they ever reach a destination.",
      },
      {
        id: "ut7", kind: "mc", zone: null, tags: [],
        q: "Veils with outputs 1–3 unpatched: where did those channels go?",
        options: [
          "Into output 4 — unpatched outputs cascade downward, so the last patched jack carries the mix",
          "Nowhere — unpatched channels mute themselves to protect the summing bus from overload",
          "Into a normalled feedback path that gently saturates the fourth channel's VCA core",
          "To the headphone tap on the back header, which always carries the full four-channel sum"
        ],
        a: 0,
        why: "Four VCAs that quietly become a voltage-controlled mixer through normalling alone. The other Veils signature: each channel's response slider sweeps continuously from exponential to linear — snappy audio dynamics at one end, faithful CV math at the other.",
      },
      {
        id: "ut8", kind: "mc", zone: null, tags: [],
        q: "Links' three sections, top to bottom:",
        options: [
          "1:3 buffered mult (no voltage drop — pitch-safe) · 2:2 precision adder (transposition) · 3:1 averaging mixer (⅓ gain each, no clipping)",
          "3:1 clock divider (three pulses fold to one) · 2:2 stereo widener (mid-side derived) · 1:3 gate distributor — last-arrival priority logic",
          "1:3 attenuator bank (one level, three taps) · 2:2 crossfader pair (CV-controlled) · 3:1 sequential switch with CV-addressed select",
          "Three identical unity mixers, differing only in how many of the jacks are normalled"
        ],
        a: 0,
        why: "Three boring-sounding blocks that solve three real problems: distributing 1V/oct without detuning (buffered, dropless), adding two CVs at precision (melody + transposition sequence = the René CV.ADD idea in hardware), and mixing three audio sources without slamming the headroom.",
      },
      {
        id: "ut9", kind: "mc", zone: null, tags: ["ambient"],
        q: "øchd is eight of what, arranged how?",
        options: [
          "Eight free-running analog triangle LFOs, fastest at the top (~160Hz) to slowest at the bottom (~25-minute cycles), phasing organically",
          "Eight synchronized clock divisions of a single master LFO, fastest at the bottom row, permanently locked in phase with one another",
          "Eight random voltage generators, each a slewed copy of the one above with added drift",
          "Eight envelope followers listening to one input, each tuned to a different frequency band"
        ],
        a: 0,
        why: "The un-synced part is the point: all-analog cores ebb and drift against each other, so eight destinations breathe like weather instead of marching. The CV input (with attenuverter) bends all the rates — and negative CV can stall cores entirely, turning outputs into track-and-hold.",
      },
      {
        id: "ut10", kind: "mc", zone: null, tags: ["idm"],
        q: "RND STEP packs six sample-and-hold circuits into three channels. What's the per-channel split?",
        options: [
          "A unipolar output (0–5V, sampling its own pink noise) and a bipolar output (±5V) — with a SAMPLE input to substitute any external signal",
          "A fast output and a slewed output of the same sample — with a TRIG input selecting which one fires",
          "An audio-rate output and a clock-rate output — with the SAMPLE input setting the crossover point",
          "A quantized output and a raw output — with the TRIG input transposing the quantized side"
        ],
        a: 0,
        why: "Each channel owns its noise sources, so the three channels never correlate — three independent dice for the price of 4HP. External audio into SAMPLE (±10V range) turns a channel into a classic S&H on your material, and triggering at audio rates is deliberate, documented downsampling grit.",
      },
      {
        id: "ut11", kind: "mc", zone: null, tags: ["idm"],
        q: "SL3KT is three A/B switches with one sneaky normalling. What is it?",
        options: [
          "The switch state cascades — one toggle or one gate can flip ALL three channels at once until a lower channel is patched independently",
          "The A inputs normal downward to each other, so a single source can feed all three switches without spending a mult anywhere in the rack",
          "Each channel's output normals into the next channel's B input, forming a rotation chain",
          "The CV inputs sum — every gate received advances a three-step internal sequence"
        ],
        a: 0,
        why: "Bidirectional (two sources into one place, or one source between two destinations), pitch-safe on 1V/oct, and the cascade means one gate is a SCENE CHANGE: three signal paths flip together. Patch a René gate into it and sections of the patch re-wire themselves on the downbeat.",
      },
      {
        id: "utr1", kind: "recall", zone: null, tags: ["ambient", "idm"],
        q: "Free recall: the connective-tissue tour — take one mono voice into a living stereo patch using only the utilities row.",
        ans: "Links 1:3 distributes René's pitch CV — dropless — to the DPO and two friends. The DPO's FINAL and a second flavor meet in X-Pan channel 1: øchd's slowest LFO rides the crossfader, a faster one walks the pan. Veils sits behind three modulation sources with outputs cascaded into one jack — a mixed, level-ridden modulation bus. Optomix gives the voice its dynamics: René gates into STRIKE, Damp setting how much room each pluck carries. ModDemix seasons the Echophon's external feedback loop with ring mod, its strength knob doubling as the loop's tamed VCA. RND STEP's bipolar output sprinkles stepped chaos onto QPAS Radiate. And SL3KT holds two versions of the modulation scene — one gate from Tempi flips all three channels at once, and the whole patch changes clothes.",
        why: "None of these modules headline, and that's the lesson: the stars make the sounds, but the row between them decides what's connected to what, at what level, moving how. Signal-flow literacy is the difference between owning modules and owning an instrument.",
      },
      {
        id: "ut12", kind: "mc", zone: null, tags: [],
        q: "Veils' OFFSET slider shifts the CV, not the signal. The formula, and the trap:",
        options: [
          "Out = (CV × amount + offset) × input — so offset alone can't unipolarize an LFO",
          "Out = CV × (input + offset) × amount — so offset quietly re-biases the audio",
          "Out = CV × amount × input + offset — so offset rides the output like a mixer",
          "Out = (CV + input) × (amount + offset) — so all four terms interact equally",
        ],
        a: 0,
        why: "The misconception the manual devotes a section to: offset shapes the MODULATION, never the signal. The documented workaround for unipolarizing an LFO: send a constant +5V into the SIGNAL input and your LFO into the CV input — the slider scales it, offset lifts it, and the result comes out half-wave rectified. Mind the gain math too: exponential curve plus a large offset reaches gains above 100. Beware of clipping, says the manual, verbatim.",
      },
      {
        id: "ut13", kind: "mc", zone: null, tags: [],
        q: "X-Pan's X-FADE and PAN CV inputs are un-attenuated, which means the knob…",
        options: [
          "Must anticipate the CV — below noon for positive voltages, above for negative",
          "Is disabled the moment a cable lands — the voltage owns the parameter completely",
          "Becomes the CV's attenuator, in the usual Make Noise combo-pot way",
          "Sets a hard limit that incoming voltage can approach but never pass",
        ],
        a: 0,
        why: "The exception to the house combo-pot rule: here CV ADDS to the knob at full strength. A positive LFO with the knob at noon spends half its cycle pinned at the end stop — park the knob below noon for unipolar CV, above for negative, at noon only for bipolar sources. The module's main documented gotcha.",
      },
      {
        id: "ut14", kind: "mc", zone: null, tags: ["idm"],
        q: "One clock into RND STEP's channel-1 TRIG fires…",
        options: [
          "All six sample-and-holds — TRIG 1 is normalled down to channels 2 and 3",
          "Channel 1's pair only — each channel demands its own trigger source",
          "The unipolar sides only — bipolar outputs need the SAMPLE jack fed",
          "A round-robin — each pulse advances to the next channel in turn",
        ],
        a: 0,
        why: "The normalling is the integration fact: one Tempi output rolls all three dice (six values — each channel has a unipolar 0–5V and bipolar ±5V pair from its own pink-noise source) until you patch a lower TRIG and split the timing. Patching SAMPLE breaks the noise normal on the bipolar side specifically.",
      },
      {
        id: "ut15", kind: "mc", zone: null, tags: ["idm"],
        q: "Optomix as a ducking compressor: the kick goes into…",
        options: [
          "Channel 2's DAMP input — its pot is the threshold, CONTROL sets the ratio",
          "Both STRIKE inputs at once — plucks fight and the loser gets quieter",
          "The SUM input inverted — the kick subtracts itself from the mix bus",
          "Channel 1's signal input with CONTROL at zero — clean gain riding",
        ],
        a: 0,
        why: "DAMP doubles as a sidechain input: the pad sits in the channel, the kick's envelope pushes it down, CONTROL around 40–60% behaving like a ratio. Same jack sequenced with gates = the accent trick. The vactrol's lazy release IS the compressor character — pumping with fur on it.",
      },
      {
        id: "ut16", kind: "mc", zone: null, tags: [],
        q: "Optomix with a bare GATE into STRIKE and nothing in the signal input outputs…",
        options: [
          "A vactrol-shaped envelope — the normalled offset gives it voltage to shape",
          "Nothing — the LPG needs audio present before the strike circuit responds",
          "The gate itself, cleaned and level-shifted to Eurorack standards",
          "A trigger burst, one pulse per millisecond of the gate's width",
        ],
        a: 0,
        why: "The signal input's normalled offset turns the channel into an envelope GENERATOR: strike it and the pluck contour comes out as CV, DAMP setting the fall — a slew limiter wearing a drum skin. Same offset supports level-shifting and voltage math. Housekeeping: unused channels' CONTROL pots full CCW, or their offsets leak into SUM.",
      },
      {
        id: "ut17", kind: "mc", zone: null, tags: [],
        q: "SL3KT's per-channel CV input expects…",
        options: [
          "A 3V Schmitt-triggered gate — and the manual switch INVERTS the CV logic",
          "A bipolar ±5V sweep — the switch crossfades proportionally between A and B",
          "A 1V/oct signal — switching thresholds track the octaves for arpeggios",
          "Audio rate only — slow gates chatter against the debounce circuit",
        ],
        a: 0,
        why: "Gate-high flips the channel, glitch-free, LED green for A and red for B — and flipping the manual switch reverses what high MEANS, which is itself a performance control. From that contract the manual builds boolean logic: gates into B and CV = AND; into A and B-plus-CV = OR; an offset into A with a gate at CV = INVERT.",
      },
      {
        id: "ut18", kind: "mc", zone: null, tags: ["idm"],
        q: "ModDemix octave-up, the classic one-cable trick:",
        options: [
          "Mult a signal into its own carrier input — self-ring-mod doubles the pitch",
          "Run the signal through both channels in series at full strength gain",
          "Sum the signal with its inverse — the fold at zero reads up an octave",
          "Feed the SUM output back to AUX — regeneration climbs the harmonics",
        ],
        a: 0,
        why: "A signal multiplied by itself rectifies — the fundamental cancels and the double-frequency term dominates: instant octave-up with ring-mod grit. The series normalling (signal 1's out into signal 2's in) stacks the stages into the 'modDemod' distortion, and the DPO's outputs are the manual's favorite supersaw fodder.",
      },
      {
        id: "ut19", kind: "mc", zone: null, tags: ["ambient"],
        q: "øchd's documented self-patch: an LFO output into its own RATE CV gives…",
        options: [
          "Feedback-warped waveshapes across all eight LFOs, scaled by the attenuverter",
          "One frozen LFO — the feedback loop locks core one at its current output level",
          "Synchronized phase — the eight cores line up to the patched output",
          "Audio-rate chaos — the feedback always escalates past the top rate",
        ],
        a: 0,
        why: "The module modulating its own speed bends every triangle into organic asymmetry — drift with muscle memory. Panel trivia that helps: noon puts LFO 1 in vibrato territory (3–7Hz), each LFO has a bipolar LED, outputs run 10Vpp, and a NEGATIVE rate CV can stall cores entirely — the track-and-hold trick.",
      },
      {
        id: "ut20", kind: "mc", zone: null, tags: [],
        q: "X-Pan as a plain VCA: the manual's clean recipe is…",
        options: [
          "Use only channel B with X-FADE full CCW — channel A would mirror the CV",
          "Use only channel A with PAN at noon — channel B carries the inverse",
          "Use the AUX channel with both VCAs driven from the same control",
          "Use channel A into SUM with the crossfade CV left unpatched",
        ],
        a: 0,
        why: "The crossfader's two sides are complementary, so the B side alone gives a rising VCA while A would duck as CV rises — the mirror caveat. Related geometry: hard-pan both channels and you own two independent crossfaders; leave the R input unpatched and L normals across for mono-to-stereo placement.",
      },
    ],
  },
];

const COMBO_DEVICE = {
  id: "combos",
  name: "Combinations & Genres",
  maker: "Your rig",
  kind: "Signal-chain studies",
  items: [
    {
      id: "x1", kind: "mc", zone: null, tags: ["ambient"],
      q: "For dub-flavored ambient, why place Strega BEFORE Mimeophon in the chain?",
      options: [
          "Each echo repeats an already-textured tone as a clean, decaying copy",
          "Strega's output level is too hot for the Mimeophon's input",
          "The Mimeophon needs a drive stage ahead of it to repeat cleanly",
          "Order is cosmetic — series audio chains commute either way",
        ],
      a: 0,
      why: "Dirt-before-time keeps repeats intelligible: the Mimeophon echoes an already-finished sound. Time-before-dirt re-processes every repeat, piling texture on texture — sometimes exactly the swamp you want. Order is a composition decision.",
    },
    {
      id: "x2", kind: "mc", zone: null, tags: ["ambient"],
      q: "Beads → Rooms, versus Rooms → Beads: which gives a cohesive, glued wash?",
      options: [
          "Beads → Rooms — the grains fuse inside one shared space",
          "Rooms → Beads — reverb must precede granular by convention",
          "Either — both orders glue identically once levels match",
          "Neither — granular into reverb feeds back uncontrollably",
        ],
      a: 0,
      why: "Granulate first, then bathe everything in one room: cohesion. The reverse — granulating the reverb tail itself — shatters the space into icy clouds. Both are valid; knowing which is which lets you choose on purpose.",
    },
    {
      id: "x3", kind: "mc", zone: null, tags: ["idm"],
      q: "To make the DFAM march in time with the Mother-32, patch…",
      options: [
          "An M32 clock source — like ASSIGN set to clock — into ADV/CLOCK",
          "M32 GATE OUT into the DFAM's TRIGGER input, one gate per hit",
          "MIDI from the M32's THRU port into the DFAM's MIDI input",
          "The DFAM's TEMPO CV input fed from the M32's KB output",
        ],
      a: 0,
      why: "The DFAM has no MIDI: its sequencer advances one step per pulse at ADV/CLOCK. Feed it any steady pulse from the M32 and they lock; feed it ratcheting or divided pulses and the drums start doing arithmetic.",
    },
    {
      id: "x4", kind: "mc", zone: null, tags: ["idm"],
      q: "Channeling Four Tet: where do the chopped melodic fragments come from in your rig?",
      options: [
          "OP-1 Field or M8 slicing a sampled loop, resequenced loosely",
          "The DPO's second oscillator, sequenced by Rene in loops",
          "The Microcosm's Micro Loop family chopping the drum bus",
          "The Matriarch's arpeggiator run through Beads' grains",
        ],
      a: 0,
      why: "That style is a sampler art: harp/vocal/keys loops sliced and replayed just off-grid so they sing against the drums. The M8 and OP-1 Field are purpose-built for it — chop, then let the sequencer stumble beautifully.",
    },
    {
      id: "ch1", kind: "chain", zone: null, tags: ["ambient"],
      target: "Self-playing ambient: a random voice, granulated, sitting in one shared space.",
      hint: "Control source first, then voice, then texture, then space.",
      pool: ["Marbles", "Plaits", "Beads", "Rooms", "DFAM"],
      accept: [["Marbles", "Plaits", "Beads", "Rooms"]],
      why: "Marbles rolls the dice (gates + pitch), Plaits sings them, Beads shatters the singing into grains, Rooms glues every grain into one hall. The DFAM stays in its case — knowing what to leave out IS rig knowledge.",
    },
    {
      id: "ch2", kind: "chain", zone: null, tags: ["ambient"],
      target: "Tape collage with a color-shifting echo halo.",
      hint: "Two devices. Source of spliced material first.",
      pool: ["Morphagene", "Mimeophon", "DFAM", "Rene"],
      accept: [["Morphagene", "Mimeophon"]],
      why: "Morphagene is your tape machine — splice, vari-speed, genes. The Mimeophon's Color and Halo tint each repeat differently, so echoes drift away from the source like generations of tape copies.",
    },
    {
      id: "ch3", kind: "chain", zone: null, tags: ["jazz"],
      target: "Clarinet up front and articulate, with an ambient bed blooming behind it.",
      hint: "Capture, then gain, then texture, then space.",
      pool: ["Ribbon mic", "Mic preamp", "Microcosm", "Rooms", "DFAM"],
      accept: [["Ribbon mic", "Mic preamp", "Microcosm", "Rooms"]],
      why: "Ribbon → plenty of clean gain (no phantom for vintage-style ribbons) → Microcosm at conservative mix for the granular shadow → Rooms to seat everything in one space. The horn leads; electronics answer.",
    },
    {
      id: "ch4", kind: "chain", zone: null, tags: ["idm"],
      target: "A chopped melodic sample smeared at the edges, mixed live over a break.",
      hint: "Sample player, then smear, then the mixer.",
      pool: ["OP-1 Field", "Mood MkII", "TX-6", "Rooms", "Maths"],
      accept: [["OP-1 Field", "Mood MkII", "TX-6"]],
      why: "OP-1 Field chops and replays the loop, the Mood clips and smears its tails into instant texture, and the TX-6 is your performance mixer — ride the sample against M8 drums by hand. Four Tet is a mixing style as much as a sound.",
    },
    {
      id: "xs1", kind: "mc", zone: null, tags: ["idm"],
      q: "Live set with M8, Microcosm, Matriarch, and modular: what's the golden rule of clocking?",
      options: [
          "ONE master clock — MIDI to the synths, gates bridged into CV",
          "Each device free-running — analog drift reads as human feel",
          "Two masters — one for MIDI gear, one for the CV side",
          "The fastest device leads so nothing ever lags behind it",
        ],
      a: 0,
      why: "Two masters = permanent drift and flams you didn't write. Pick one brain (the M8 is built for it), send MIDI clock to the Matriarch and Microcosm, and bridge into CV-land with a gate or clock output. Then 'tight' and 'loose' become choices you make, not accidents.",
    },
    {
      id: "xs2", kind: "mc", zone: null, tags: ["idm"],
      q: "Send a BURST of fast triggers into the DFAM's ADV/CLOCK mid-pattern. It…",
      options: [
          "It sprints through several steps — a ratchet made of sequence",
          "It ignores everything after the first trigger per step window",
          "It resets to step one and holds until the burst passes",
          "It transposes the pattern up for the duration of the burst",
        ],
      a: 0,
      why: "ADV/CLOCK advances one step per pulse, no questions asked — so a trigger burst IS a fill. Maths makes the burst: a fast-cycling channel, gated open for a beat (that CYCLE jack again). The DFAM never breaks tempo; it just briefly reads faster. Pure IDM drum grammar.",
    },
    {
      id: "chs1", kind: "chain", zone: null, tags: ["idm"],
      target: "One steady groove, bent into drunken drums: master pulse → warped clock → percussion.",
      hint: "Steady source first. The middle device bends time. Three devices.",
      pool: ["Mother-32", "Maths", "DFAM", "Microcosm", "Rings"],
      accept: [["Mother-32", "Maths", "DFAM"]],
      why: "The M32's sequencer supplies the honest pulse, Maths re-times it (division, delay, or a modulated cycling function via EOC), and the DFAM steps wherever the warped clock lands. Straight in, drunk out — the elasticity lives in the middle device.",
    },
    {
      id: "xh1", kind: "recall", zone: null, tags: ["idm"],
      q: "Free recall: design your beat-locked jungle rig — name the master clock, two MIDI followers, and the bridge into CV land.",
      ans: "M8 as master — its sequencer is the song brain. MIDI clock out to the Matriarch (arp/seq rides subdivisions of it) and the Microcosm (glitch grid plus quantized loops). Bridge into CV via the Mother-32: it takes the MIDI clock in and hands gates/clock out to Maths and the DFAM.",
      why: "One brain, everyone follows — the moment two devices both believe they're the conductor, you get drift and phantom flams. The bridge device matters as much as the master: it's where the digital grid becomes voltage the modular can feel.",
    },
    {
      id: "j1", kind: "judgment", zone: null, tags: ["jazz"],
      q: "Clarinet gig, ONE pedal allowed on the floor. Which goes in the bag?",
      options: [
        "Microcosm — looper, HOLD freeze, and a granular halo: a duet partner",
        "Chroma Console — character, texture, and tape wobble: a better tone",
        "Rooms — one great reverb beats every clever effect on a horn",
      ],
      take: "Microcosm. On a solo horn gig the scarce resource isn't tone color — it's a second musician. HOLD gives you an instant pad to play against and the looper builds arrangements; Chroma makes you sound better, but the Microcosm makes there be MORE of you. Bring Chroma when there's a band covering the space.",
    },
    {
      id: "j2", kind: "judgment", zone: null, tags: ["ambient"],
      q: "Live generative ambient set: who is the master clock?",
      options: [
        "Nobody — leave it unclocked and let Maths cycle free",
        "Maths EOC as a loose analog conductor everything follows",
        "The M8, clocking everything tightly like the jungle set",
      ],
      take: "Nobody. Ambient breathes because events almost-align and drift apart — that tension IS the genre. A clock, even a warped one, makes the almost into an exactly. Free-run Maths and the Subharmonicon, let the Microcosm float unclocked, and reserve tight sync for the music that's about the grid.",
    },
    {
      id: "j3", kind: "judgment", zone: null, tags: ["ambient"],
      q: "The Matriarch's FILTER MODE home position — where does yours live?",
      options: [
        "LP/LP STEREO — width is this instrument's superpower",
        "HP/LP SERIES — the band-pass is the most sculptable voice",
        "HP/LP PARALLEL — the notch is the rarest color, so default to it",
      ],
      take: "STEREO, for this rig. You bought a synth whose signal path goes true-stereo at the filters and stays that way through dual delay lines — parking it in a mono mode wastes its rarest gift. SERIES earns its keep when the Matriarch must cut through a mix; at home, alone, making beds: width wins.",
    },
    {
      id: "j4", kind: "judgment", zone: null, tags: ["idm"],
      q: "Jungle set conductor: M8 or OP-Z?",
      options: [
        "M8 — the deep sequencer and sampler is the song's brain",
        "OP-Z — the performance shortcuts and step components ARE jungle",
      ],
      take: "M8. Jungle lives and dies on break-chopping depth, and the M8's sampler plus per-step FX runs deeper than the OP-Z's components. The OP-Z is the better instrument to PLAY — so let it be a performer inside the set, sending its part while the M8 owns the clock and the arrangement.",
    },
    {
      id: "j5", kind: "judgment", zone: null, tags: ["ambient"],
      q: "Subharmonicon QUANTIZE: where should it live by default?",
      options: [
        "A JI mode — the instrument's own integer math, fused and beatless",
        "12-ET — plays nicely with every other instrument you own",
      ],
      take: "JI at home, ET on loan. Solo, the Subharmonicon in just intonation is the whole point — undertones and sequences speaking one pure-ratio language, chords fusing into organ tones. The moment it has to share pitch with the Matriarch or M8, 12-ET stops the arguments. Default to the magic; switch for the ensemble.",
    },
    {
      id: "j6", kind: "judgment", zone: null, tags: ["ambient"],
      q: "Labyrinth CORRUPT: parked or performed?",
      options: [
        "Performed — ride it live; BUFFER is the seatbelt, so use the car",
        "Parked below noon — set a drift rate and let the piece evolve alone",
        "Zero except on transitions — corruption as an event, not a state",
      ],
      take: "Ride it. The below-noon/above-noon boundary is a performance instrument: melody-drift on one side, rhythm-dissolve on the other, and BUFFER means no mistake is fatal. Parking it makes the Labyrinth a screensaver; performing it makes the mutation itself the composition. Save often, push far.",
    },
    {
      id: "j7", kind: "judgment", zone: null, tags: [],
      q: "Maths owns many jobs in this rig. Which is its HIGHEST calling?",
      options: [
        "Slew — turning Marbles' dice into glissandi is the rig's signature voice",
        "Master clock warping — elastic time is what nothing else here does",
        "Chaos LFOs — cross-patched cycling is generative motion incarnate",
      ],
      take: "Slew. Clock-warping and chaos are spectacular, but other things in the rig can approximate them. Nothing else turns stepped randomness into SINGING — the Marbles-through-Maths-into-Rings glissando is the sound that makes people ask what that instrument was. The rarest job wins the channel.",
    },
    {
      id: "j8", kind: "judgment", zone: null, tags: ["jazz"],
      q: "Microcosm looper for clarinet work: PRE-FX or post-FX as the default?",
      options: [
        "Post-FX — a clean loop bed you improvise over with live granular on top",
        "PRE-FX — the loop feeds the engine and mutates forever; that's the magic",
      ],
      take: "Post-FX as default. On a horn, the loop is usually your accompanist — you want it stable while YOUR live line wears the effects, and a clean bed also survives preset scrolling. PRE-FX is the deeper rabbit hole, and exactly the right one for Loop Séance nights — a deliberate mode, not the resting state.",
    },
    {
      id: "x5", kind: "mc", zone: null, tags: ["idm"],
      q: "One Tempi output multed to BOTH the Mimeophon's TEMPO and the Erbe-Verb's TEMPO. What just happened to the two time effects?",
      options: [
          "Both Rate and Pre-Delay became division pickers of one master clock — doppler-free repeats and beat-locked reflections, one tempo",
          "They sync to each other but slowly drift away from the rest of the rig, since each module measures the incoming clock independently",
          "Nothing — effect modules read TEMPO only at boot, so live clocking needs a power cycle to land",
          "The clock overloads the normalling and both modules fall back to their internal tempos",
        ],
      a: 0,
      why: "Clocked, both modules trade continuous knobs for ratio knobs with 1/1 at noon — the same grammar. Every echo and every early reflection now lands on an arithmetic subdivision of the groove, and changing tempo at Tempi re-times the whole atmosphere at once.",
    },
    {
      id: "x6", kind: "mc", zone: null, tags: ["ambient"],
      q: "Tides in time-shift output mode (yellow LED) is one LFO with four staggered copies. The classic destination set in this rig:",
      options: [
          "QPAS Radiate-L (normalling carries it to R), Erbe-Verb Depth, and Mimeophon µRate — one breath through filter, room, and repeats",
          "Four separate VCO pitch inputs for one slow-motion chord — the staggered copies arpeggiate through whatever the current tuning allows",
          "All four into one mixer channel, where the phase offsets sum into a single deeper LFO",
          "The four René gate inputs, turning the sequencer's grid into a rotating wave of resets",
        ],
      a: 0,
      why: "The staggering is the point: the same gesture arrives at each destination a beat apart, so the animation flows THROUGH the signal chain instead of pumping everything in unison. Clock Tides from Tempi and the cascade rides the master tempo.",
    },
    {
      id: "x7", kind: "mc", zone: null, hard: true, tags: ["idm"],
      q: "Unlikely duo: René's C-GATE into the Erbe-Verb's REVERSE gate input. Why is that pairing stranger — and better — than a plain clock?",
      options: [
          "With TRIG off, the Cartesian gate stays high until BOTH clocks drop — variable-LENGTH gates, so the reverb reverses for varying windows",
          "It transposes the reverb's pre-delay buffer by the incoming gate's pitch — a hidden 1V/oct response the Reverse input never officially documents",
          "It's identical to any clock — the Reverse input only sees rising edges, so gate length is irrelevant",
          "It resets the reverb buffer on each gate, which reads as rhythmic silence rather than reversal",
        ],
      a: 0,
      why: "The C channel's tied notes become tied time-reversals: short gates flip a syllable of the room, long overlapping ones flip whole phrases. The Reverse input only needs 1.5V, and the buffer length rides Pre-Delay — patch Tempi into Erbe-Verb's TEMPO and even the reversals are beat-length.",
    },
    {
      id: "x8", kind: "mc", zone: null, hard: true, tags: ["idm"],
      q: "Unlikely duo: Morphagene EOSG → DFAM ADV/CLOCK. What knob did the DFAM just grow?",
      options: [
          "MORPH (and Gene-Size) — EOSG fires faster as they rise, so the texture knobs become drum-fill controls",
          "A swing knob — EOSG's irregular spacing translates directly into shuffle on the DFAM's grid",
          "A volume knob — the gate density sets how hard the DFAM's VCA is struck on average",
          "None; EOSG's 10Vpp gate is too hot for ADV/CLOCK and needs an attenuator to register at all",
        ],
      a: 0,
      why: "The DFAM advances one step per pulse, no questions asked — and EOSG's rate is a function of Gene-Size and Morph. Shrink the genes and the drums sprint; open Morph past 2/1 and the fill stutters in. Two knobs on one module now conduct percussion on another.",
    },
    {
      id: "ch5", kind: "chain", zone: null, tags: ["ambient"],
      target: "Ghost choir: a complex voice, filtered in stereo, dissolving into an infinite modulated wash.",
      hint: "Voice, then filter, then the room. Three devices.",
      pool: ["DPO", "QPAS", "Erbe-Verb", "Tempi", "René"],
      accept: [["DPO", "QPAS", "Erbe-Verb"]],
      why: "DPO's FINAL brings the folded, animated timbre; QPAS spreads it across four breathing peaks; the Erbe-Verb at high Decay with Ergodic Depth turns the residue into shimmer. Tempi and René are conductors, not singers — they'd clock this chain, not stand in it.",
    },
    {
      id: "ch6", kind: "chain", zone: null, tags: ["idm"],
      target: "Sequencing sequences: master pulse → dealt-out clocks → Cartesian melody → complex voice.",
      hint: "The clock distributor comes before the sequencer. Four devices.",
      pool: ["Tempi", "René", "DPO", "Beads", "X-Pan"],
      accept: [["Tempi", "René", "DPO"], ["Tempi", "René", "DPO", "Beads"]],
      why: "Tempi warps the one clock into related divisions, two of them drive René's X and Y, and the C channel's interdependent melody plays the DPO. Beads after the voice is a legitimate garnish — granulating the sequence — which is why both answers are accepted.",
    },
    {
      id: "ch7", kind: "chain", zone: null, tags: ["jazz"],
      target: "Clarinet séance: horn into the witch's kitchen, repeats tinting each pass, seated in one room.",
      hint: "Dirt, then time, then space — after the gain stage.",
      pool: ["Mic preamp", "Strega", "Mimeophon", "Erbe-Verb", "Tempi"],
      accept: [["Mic preamp", "Strega", "Mimeophon", "Erbe-Verb"]],
      why: "Preamp brings the horn to modular level (Strength finishes the job — watch the CV 1 LED), Strega decays it through the filter-in-the-loop, the Mimeophon copies the finished haunting with Color drifting each repeat, and the Erbe-Verb seats everything in one modeless space. Dirt before time before space — the x1 doctrine, extended by one stage.",
    },
    {
      id: "j9", kind: "judgment", zone: null, tags: ["ambient"],
      q: "One send effect for the whole rig, forever: Erbe-Verb or Mimeophon?",
      options: [
        "Erbe-Verb — a shared space is the glue every source needs; its CV out even talks back to the rig",
        "Mimeophon — repeats are rhythm, and rhythm is this rig's whole doctrine",
        "Split the difference: Mimeophon on the send, Erbe-Verb hard-wired at the end"
      ],
      take: "Erbe-Verb on the send. A send effect's job is to make disparate voices share a world, and 'one shared space' is literally the Size knob's job description — plus the CV out closes the loop by letting the room duck itself. The Mimeophon earns something better than a send: an insert on whatever needs to become rhythm, clocked from Tempi. The third option is the studio answer, but if it's truly ONE, the room wins.",
    },
    {
      id: "j10", kind: "judgment", zone: null, tags: ["idm"],
      q: "Master clock for the modular side: Tempi or Pamela's NEW Workout?",
      options: [
        "Tempi — the Select Bus handshake with René makes scene changes one gesture, and its mute/shift grammar is performance",
        "Pamela's — Euclidean patterns, ratchets, and a screen full of precision Tempi can't match",
        "Both at once, split by case"
      ],
      take: "Tempi, for this rig. The deciding feature isn't clock quality — both are excellent — it's that Tempi and René change STATES together over the Select Bus, which turns 'new section' into one press instead of a scramble. Pamela's is the deeper clock in isolation; park it as a follower for Euclidean seasoning. And never both as masters: the xs1 rule stands — one brain, everyone follows.",
    },
    {
      id: "xh2", kind: "recall", zone: null, tags: ["idm", "ambient"],
      q: "Free recall: the one-press scene change — how does this rig move from section A to section B without touching a cable?",
      ans: "René set to LEAD on its Global page, Tempi set to Follow on its Bank Edit page (Tempo LED green). Every scene is a pair: a René State (all three channels' melodies, gates, quantizer, FUN settings) stored alongside a Tempi State (six clock relationships, mutes, mod-enables). Press a location on René's Select State page — or step it with Z-MOD from the master clock — and both machines flip worlds on the same gesture: new melody, new clocking, same tempo. Build variations beforehand with René's Multi-Paste and Tempi's Copy→Mutate, and STORE on both, because neither machine keeps anything past power-off without it.",
      why: "This is the rig's deepest combo: two 64-state memories welded into one instrument by a bus that needs no patch cable. The performance stops being knob choreography and becomes composition — scenes you wrote, recalled in time with the music.",
    },
    {
      id: "xp1", kind: "mc", zone: null, tags: [],
      q: "Any Eurorack voice into any pedal on the wing: the physical fact you handle FIRST:",
      options: [
          "Modular runs roughly 10x hotter than pedal inputs — attenuate in, re-amplify out",
          "Pedals invert polarity against modular — flip the phase somewhere or the mix thins",
          "Modular grounds float relative to pedals — an isolation box is needed both ways",
          "Pedal inputs expect stereo normalling — mono modular sources need splitting first",
        ],
      a: 0,
      why: "Rack audio swings around 10Vpp; pedals were designed for guitar-level signals a fraction of that. Send through an attenuator or a VCA channel pulled well down, and bring the pedal's output back up on the way home — a Veils channel with the exposure up does the return job. Every synth-into-pedal combo below assumes this handshake.",
    },
    {
      id: "xp2", kind: "mc", zone: null, tags: ["ambient"],
      q: "The Matriarch's stereo delay outputs head to a pedal. Why is Rooms the right room?",
      options: [
          "Fed at both inputs it keeps clean L/R on their own sides while the wet cascades",
          "Its analog dry path preserves the delay feedback the digital pedals would choke",
          "Its six modes track the Matriarch's paraphony, re-voicing per note allocation",
          "Its expression input accepts the Matriarch's CV directly with no level change",
        ],
      a: 0,
      why: "The Matriarch is true stereo from the filters through the dual delays — j3's whole argument — and Rooms is the one pedal here that formally promises separated clean channels plus a cascading wet field. The width you built in the synth arrives intact, then gets wider. Genre logic: the ambient bed keeps its architecture.",
    },
    {
      id: "xp3", kind: "mc", zone: null, tags: ["idm"],
      q: "Genre-match: why is the DFAM a dream input for Bad Mood's Burst mode?",
      options: [
          "Separated percussive hits hand Burst clean 'unique sound' boundaries for steps",
          "Its pitch envelope gives Burst a melody to quantize into the eight-step frame",
          "Its VCA decay matches Burst's fade window, so steps never clip mid-transient",
          "Its sequencer clock rides through the audio path and locks Burst to the groove",
        ],
      a: 0,
      why: "Burst builds its sequence wherever it detects a distinct sound, and the manual's own advice for stable patterns is short, separated notes — which is simply a description of the DFAM. Eight analog drum hits become an eight-step pattern that scrambles when your playing crosses the threshold: a fill generator you duet with.",
    },
    {
      id: "xp4", kind: "mc", zone: null, hard: true, tags: ["idm"],
      q: "Lost + Found's power-up dry-kill hold exists for one rig shape. In this rack, that shape is:",
      options: [
          "A parallel wet return — X-Pan crossfades the dry rack sum against a wet-only pedal",
          "A feedback loop — the pedal returns into its own input once the dry is removed",
          "A silent tuner path — dry kill mutes the board while the rack keeps monitoring",
          "A re-amp chain — the dry is recorded first and the pedal only processes playback",
        ],
      a: 0,
      why: "Dry kill (hold the left footswitch at power-up, remembered globally) turns the pedal into a pure effect return. Feed it from a send, bring back 100% wet, and let X-Pan's crossfader be the mix knob: dry rig on one side, twelve Lost + Found effects on the other, one hand on the balance. Parallel processing is a mixer skill, not a pedal setting.",
    },
    {
      id: "jp1", kind: "judgment", zone: null, tags: ["ambient"],
      q: "The Labyrinth generates; a looper listens. Microcosm or Mood MkII behind it?",
      options: [
        "Mood MkII — always-listening: you fish out the loop the Labyrinth already played",
        "Microcosm — clocked, quantized, preset-recallable: the loop stays a composition",
      ],
      take: "Mood, and the reason is philosophical fit: the Labyrinth writes without you, and Mood captures without you — when a mutation lands somewhere good, one tap keeps the last few seconds, ambience baked in, and CLOCK ages it into haze. The Microcosm earns the slot when the set needs recallable structure: tap tempo, quantized loops, presets. Ambient's job is catching accidents; sequenced sets want the grid.",
    },
    {
      id: "jp2", kind: "judgment", zone: null, tags: ["ambient"],
      q: "Three pedals claim 'space' — Rooms, Chroma's Space effect, Mood's Reverb. Who owns the room?",
      options: [
        "Rooms — the dedicated reverberator, with ALT holding a second room on one stomp",
        "Chroma's Space — it lives inside a chain that can also age and wobble the result",
        "Mood's Reverb — smear makes it delay AND room, and it feeds the looper besides",
      ],
      take: "Rooms owns the master room, for the same reason j9 gave the Erbe-Verb the send: a shared space is a mixing decision, and Rooms is the only pedal whose entire job is the room — six of them, with a second scene on the ALT switch. Chroma's Space and Mood's Reverb stay wonderful as colors INSIDE their own chains; promote either to master room and its pedal is spent on one job.",
    },
    {
      id: "jp3", kind: "judgment", zone: null, tags: ["idm"],
      q: "Same skeleton, one board slot: Mood MkII or Bad Mood for the IDM set?",
      options: [
        "Bad Mood — Burst sequences, Radio reinterprets, Mask reacts: it manufactures rhythm",
        "Mood MkII — Slip's glitches and CLOCK degradation cover the ground with more control",
      ],
      take: "Bad Mood. The siblings split along genre lines almost too neatly: Mood's modes drift toward haze and capture — ambient tools — while Bad Mood's looper actively makes rhythm: Burst turns loops into scrambling sequences, Radio's Dance station rotates playback speeds on a grid, Mask gates transformation off your dynamics. Bring Mood when the same set turns ambient; that's why they're siblings, not duplicates.",
    },
    {
      id: "chp1", kind: "chain", zone: null, tags: ["ambient"],
      target: "Generative ambient, caught not composed: a self-mutating voice, fished into a loop, seated wide.",
      hint: "Source first; the always-listening looper in the middle; the room last.",
      pool: ["Labyrinth", "Mood MkII", "Rooms", "DFAM", "Bad Mood"],
      accept: [["Labyrinth", "Mood MkII", "Rooms"]],
      why: "The Labyrinth mutates on its own; Mood's always-listening looper lets you keep the accident you liked (CLOCK aging it as it loops); Rooms cascades the result into one wide room. The DFAM and Bad Mood are the same idea's rhythm-section mirror — that chain lives in the IDM column, not this one.",
    },
    {
      id: "chp2", kind: "chain", zone: null, tags: ["idm"],
      target: "Drums that remix themselves: analog percussion into a loop sequencer that fights back, mixed by hand.",
      hint: "Percussion first. The mixer is optional garnish.",
      pool: ["DFAM", "Bad Mood", "TX-6", "Chroma Console"],
      accept: [["DFAM", "Bad Mood"], ["DFAM", "Bad Mood", "TX-6"]],
      why: "DFAM's separated hits give Burst clean step boundaries; the sequence scrambles whenever fresh playing crosses the threshold, so the groove remixes itself under your hands. TX-6 as performance mixer is a legitimate third stage — ride the wreckage against the rest of the set. Chroma would soften exactly the transients Burst feeds on.",
    },
    {
      id: "xhp1", kind: "recall", zone: null, tags: ["ambient", "idm"],
      q: "Free recall: assign the pedal wing — each of the six pedals' genre home, in one line each.",
      ans: "Rooms is the master room, genre-neutral by design — the ambient bed's final stage and the jazz gig's shared space, two scenes on the ALT switch. Chroma Console is the jazz and character station: Sweeten into Cassette makes the horn or the OP-1 sound recorded, and Gesture animates it hands-free. Mood MkII is the ambient fisher — always listening behind the Labyrinth or Strega, keeping the accident. Bad Mood is the IDM saboteur — Burst sequencing the DFAM, Mask reacting to dynamics. Lost + Found is the modular thinker's pedal, bridging both worlds — twelve effects behind routing decisions, dry-killed into a wet return that X-Pan mixes in parallel. Reverse Mode C is the wing's delay voice, straddling the same line — ambient in its drifting multidirectional echoes, IDM the moment the voice sequencer starts stepping. And every one of them meets the rack through the same handshake: attenuate in, re-amplify out.",
      why: "Genre picks the candidates, signal flow makes the case — a pedal earns its slot by what the chain around it needs, not by its spec sheet. This map is the wing's doctrine: one room, one character console, two siblings split by temperament, one bridge, one multidirectional delay.",
    },
    {
      id: "x9", kind: "mc", zone: null, tags: ["idm"],
      q: "Unlikely duo: Wogglebug Woggle CV into Warps' ALGORITHM input. What wanders now?",
      options: [
          "The collision type itself — the patch drifts between ring mod, XOR, and vocoder",
          "The carrier's tuning — the algorithm holds while the pitch center goes seasick",
          "The stereo image — Warps pans its output along the quivering voltage",
          "The internal oscillator's waveform, cycling its menu at the woggle rate",
        ],
      a: 0,
      why: "ALGORITHM CV sums with the knob, so the quivering voltage re-decides HOW two signals collide, moment to moment — crossfade dissolving into fold into comparator hash. Feed Warps the DPO and XPO and the marriage itself becomes the modulated parameter. Keep the woggle attenuated to wander a neighborhood rather than the whole dial.",
    },
    {
      id: "x10", kind: "mc", zone: null, tags: ["jazz"],
      q: "Elements with SPACE at minimum splits exciter and resonator to separate outputs. The combo move:",
      options: [
          "Send just the exciter to the Echophon — breath and scrape echo, body stays dry",
          "Sum them back to mono — the split exists only for level matching",
          "Invert one side into the other, cancelling the model's noise floor",
          "Send both to Rooms' two inputs — the pedal re-fuses them in stereo",
        ],
      a: 0,
      why: "The component split is a patch point disguised as a knob position: the scratchy, breathy exciter takes pitch-shifted repeats through the Echophon while the resonant body speaks once, up front. Reverse the assignment for the opposite ghost — echoing body under a dry bow. One physical model, two mixable actors.",
    },
    {
      id: "x11", kind: "mc", zone: null, tags: ["idm"],
      q: "Stages STEP segments driving the Echophon's PITCH 2 input gives you…",
      options: [
          "A clocked harmony sequencer for the echoes — Pitch 2 is unattenuated, four octaves",
          "A tempo divider — each step re-clocks the echo time to its own voltage",
          "A feedback sequencer — steps set how many repeats survive per bar",
          "A freeze pattern — high steps hold the buffer, low steps release it",
        ],
      a: 0,
      why: "STEP segments are a sample-and-hold sequencer, and Pitch 2 takes ±2V at full depth — so a few stepped voltages walk the echoes through real intervals in time with the clock. The interval math rewards care: Stages' sliders become your harmony row, the Echophon's Depth knob the commitment level.",
    },
    {
      id: "x12", kind: "mc", zone: null, tags: ["ambient"],
      q: "SWN trigger-mode LFO out into the Ensemble Oscillator's FREEZE jack. The result:",
      options: [
          "Rhythmic harmonic freezing — the EnOsc's pitches lock and release on the SWN's clock",
          "Sphere navigation by proxy — the EnOsc's scale bends toward the SWN's timbre",
          "Cross-synchronization — both modules' LFO engines phase-lock as one",
          "A shared quantizer — the EnOsc's scale masks the SWN's six channels",
        ],
      a: 0,
      why: "Two polyphonic clouds, one conductor: the SWN's rhythmic personality (its LFO div/mult chain) decides when the EnOsc's harmony holds its breath. Set the EnOsc's Freeze Mode to the root subset and the bass locks while upper voices flow — the Frozen Bass patch, clocked by the other 4ms module. Sixteen plus six voices, breathing in ratio.",
    },
    {
      id: "ch8", kind: "chain", zone: null, tags: ["jazz"],
      target: "A bowed ghost with echoing overtones, seated in one room: physics, then pitch-shifted repeats, then space.",
      hint: "The physical model first; the harmonizing echo before the room.",
      pool: ["Elements", "Echophon", "Rooms", "DFAM", "Warps"],
      accept: [["Elements", "Echophon", "Rooms"]],
      why: "Elements provides the body, the Echophon repeats it shifted (Depth deciding how far the ghost strays from the source), and Rooms seats everything in a cascading stereo space. The DFAM and Warps would make it a different piece — percussion and collision belong to another column.",
    },
    {
      id: "ch9", kind: "chain", zone: null, tags: ["idm"],
      target: "Random dice, six voices, three directions: chaos sequencing a polysynth into a multidirectional delay.",
      hint: "The random source conducts; the six-voice synth speaks; the delay scatters.",
      pool: ["Wogglebug", "SWN", "Reverse Mode C", "Optomix"],
      accept: [["Wogglebug", "SWN", "Reverse Mode C"], ["Wogglebug", "SWN", "Optomix", "Reverse Mode C"]],
      why: "Stepped random into a CV/Gate-mode SWN channel (Burst gates its envelope), the SWN's stereo outs attenuated into Reverse Mode C, where the voice sequencer scatters each phrase forward, reversed, and octave-shifted. An Optomix between synth and pedal is legitimate dynamics-and-level glue — hence both answers.",
    },
    {
      id: "j11", kind: "judgment", zone: null, tags: ["idm"],
      q: "A patch needs ring modulation. Warps or ModDemix?",
      options: [
        "ModDemix — the utility multiplier that's always within reach; save Warps for headline collisions",
        "Warps — eight collision flavors beat two clean channels every time it matters",
      ],
      take: "ModDemix for the job, Warps for the destination. Ring mod as seasoning — inside a feedback loop, on a hi-hat, as a VCA that bites — wants the two-channel utility with its normalled +5V carriers. Warps earns its patch cables when the collision IS the music: vocoding, the frequency-shifter egg, algorithm CV as a performance lane. Rule of thumb: if you'd attenuate it, ModDemix; if you'd solo it, Warps.",
    },
    {
      id: "j12", kind: "judgment", zone: null, tags: ["ambient"],
      q: "One 4ms polyphonic cloud for tonight's ambient set: Ensemble Oscillator or SWN?",
      options: [
        "EnOsc — harmony-first: the quantizer and your own scales guarantee the night stays in key",
        "SWN — timbre-first: sphere navigation, six drifting LFOs, and presets on the Select Bus",
      ],
      take: "EnOsc when the set is about WHAT notes — its scale grid makes wrongness impossible and Learn mode carries your voicings. SWN when the set is about what the notes are MADE of — wavetable weather, per-channel drift, and one-press scene recall over the Select Bus from René. The honest answer for this rig is both, clocked together (x12) — but forced to one bag: harmony anxiety picks EnOsc, texture appetite picks SWN.",
    },
    {
      id: "xh3", kind: "recall", zone: null, tags: ["idm", "ambient"],
      q: "Free recall: the orphans' banquet — one patch built entirely from the devices the combos section used to forget.",
      ans: "Wogglebug conducts: its jittered clock into Stages, whose looping ramp re-grids it and whose STEP row writes a harmony line. Stages' envelope opens Elements' STRENGTH — per-note dynamics on the physical model — while the XPO's spike wave feeds Warps as modulator, the internal oscillator as carrier, algorithm parked at the vocoder so the XPO's buzz speaks through it. The EnOsc holds the chord bed, frozen rhythmically by an SWN trigger LFO, while the SWN's own six voices drift underneath in spread-detuned near-unison. Elements' exciter component takes the Echophon (pitch 2 stepped by Stages), and the whole stereo sum leaves the rack attenuated into Reverse Mode C — sequencer on RUN, voices scattering forward, backward, and up an octave, TAP held to trap the best bar forever.",
      why: "Every module the pairing curriculum once orphaned, joined into one signal path: conductor, sequencer, physics, collision, two clouds, harmonized echo, and a three-directional tail. Coverage isn't just per-device depth — it's every device having neighbors.",
    },
  ],
};

/* ============================================================
   PATCH BUILDS — sequential, signal-flow-ordered sessions
   ============================================================ */
const BUILDS = [
  {
    id: "b-matriarch-voice",
    title: "Matriarch: First Voice",
    device: "matriarch",
    desc: "Walk the whole signal path — oscillators to output, left to right across the real panel.",
    steps: [
      { lead: "Every patch starts at the sound source. Find it on the panel.", ref: "loc-m-osc" },
      { lead: "Four oscillators, one voice — decide how they share it.", ref: "m1" },
      { lead: "Your drone is running. Next stage in the flow: sculpt the tone.", ref: "loc-m-filter" },
      { lead: "Two ladder filters — choose how they team up.", ref: "m4" },
      { lead: "Push the filter until it sings.", ref: "m5" },
      { lead: "Now give each note its shape in time.", ref: "m3" },
      { lead: "The note breathes. Last stage: space.", ref: "loc-m-delay" },
      { lead: "Make the delay a texture, not an echo.", ref: "m6" },
    ],
    outro: "Oscillators → mixer → dual filter → envelopes → delay → output. That left-to-right walk IS the Matriarch panel. Next time you sit down, your hands already know the route.",
  },
  {
    id: "b-maths-study",
    title: "Maths: One Function Deep",
    device: "maths",
    desc: "One channel, top to bottom, then the bus — ending in self-patching chaos.",
    steps: [
      { lead: "Start at channel 1 — the left tower.", ref: "loc-a-ch1" },
      { lead: "Feed it something to react to.", ref: "loc-a-in" },
      { lead: "Give the function a life of its own.", ref: "a3" },
      { lead: "Now shape its personality.", ref: "a4" },
      { lead: "Route it onward — and dodge the classic trap.", ref: "a2" },
      { lead: "Blend functions at the bottom of the panel.", ref: "a6" },
      { lead: "Let functions announce their endings.", ref: "a5" },
      { lead: "Close the loop: functions playing functions.", ref: "a10" },
    ],
    outro: "One channel, then the bus, then self-patching — that's the whole Maths curriculum in one sitting. Everything else is combinations.",
  },
  {
    id: "b-microcosm-jazz",
    title: "Microcosm: Jazz Set Prep",
    device: "microcosm",
    desc: "A pre-gig ritual: mic to loop, in the order you'd actually sound-check.",
    steps: [
      { lead: "Sound check. Where does the horn meet the pedal?", ref: "c8" },
      { lead: "Set the balance philosophy for the whole set.", ref: "c9" },
      { lead: "Darken the electronics so the horn leads.", ref: "c3" },
      { lead: "Seat everything in one shared space.", ref: "c4" },
      { lead: "Capture a phrase to play against.", ref: "c7" },
      { lead: "One more thing before downbeat — a freeze under your foot.", ref: "c10" },
    ],
    outro: "Mic → gain → conservative mix → dark filter → shared space → loop → HOLD. That's a repeatable pre-gig ritual now, not a pile of knobs.",
  },
  {
    id: "b-seq-drills",
    title: "Sequencing Drills",
    device: null,
    desc: "Your named weakness, trained across every device: steps, grooves, warped clocks, and beat-locked loops.",
    steps: [
      { lead: "Start where sequencing lives on the Matriarch.", ref: "loc-m-arp" },
      { lead: "Learn what the sequencer actually holds.", ref: "ms1" },
      { lead: "Rhythm without pitch: the three groove buttons.", ref: "ms2" },
      { lead: "Now play the sequence like an instrument.", ref: "ms3" },
      { lead: "Lock it to the band, then re-grid it live.", ref: "ms4" },
      { lead: "Over to Maths: clocks are just functions.", ref: "as1" },
      { lead: "Bend a trigger's timing with one channel.", ref: "as2" },
      { lead: "Now make Maths the conductor.", ref: "as4" },
      { lead: "Find your clock output blind.", ref: "lf-a-eoc" },
      { lead: "The pedal wants the groove too.", ref: "cs1" },
      { lead: "Make the loop a rhythmic citizen.", ref: "cs2" },
      { lead: "Finale: build the drunken-drum chain.", ref: "chs1" },
    ],
    outro: "Steps → groove entry → live transposition → sync. Division → delay → master clock. Subdivision → quantize. One pulse, warped in the middle, drums on the far end. That's sequencing as a rig-wide skill, not a per-device menu.",
  },
  {
    id: "b-utils",
    title: "Utilities: The Connective Tissue",
    device: null,
    desc: "The unglamorous row that decides what's connected to what — LPGs, ring mod, crossfades, mults, and switches, learned as one skill.",
    steps: [
      { lead: "Start with articulation: pluck without an envelope.", ref: "ut1" },
      { lead: "Give the pluck a room of its own.", ref: "ut2" },
      { lead: "The DPO speaks the same Strike language.", ref: "loc-dp-strike" },
      { lead: "One circuit, ring mod or VCA — the patch decides.", ref: "ut3" },
      { lead: "Small mixers that agree to become one.", ref: "ut4" },
      { lead: "Now the stereo bridge: crossfade, then place.", ref: "ut5" },
      { lead: "Crossfade CONTROL signals, not just audio.", ref: "ut6" },
      { lead: "The Plaits trick that needs this channel.", ref: "p8" },
      { lead: "Four VCAs that secretly mix.", ref: "ut7" },
      { lead: "Three boring blocks, three real problems.", ref: "ut8" },
      { lead: "Modulation as weather: eight drifting triangles.", ref: "ut9" },
      { lead: "Three independent dice in four HP.", ref: "ut10" },
      { lead: "One gate, whole-patch scene change.", ref: "ut11" },
      { lead: "Where the seasoning goes: the patchable feedback loop.", ref: "loc-ec-fbout" },
      { lead: "Finale: the full connective-tissue tour.", ref: "utr1" },
    ],
    outro: "Strike → damp → multiply → mix → crossfade → pan → distribute → drift → dice → switch. The stars make the sounds; this row makes the instrument.",
  },
  {
    id: "b-moog-semis",
    title: "Moog Semis: Rhythm Section",
    device: null,
    desc: "The new arrivals, in playing order: Mother-32 groove grammar, DFAM feel, then the clock that binds them.",
    steps: [
      { lead: "Start where the Mother-32's patterns live.", ref: "loc-t-seq" },
      { lead: "Learn what the sequencer actually holds.", ref: "t5" },
      { lead: "The bark button.", ref: "t6" },
      { lead: "One knob, three jobs.", ref: "t7" },
      { lead: "The trap inside per-step glide.", ref: "th1" },
      { lead: "Over to the DFAM: find the feel row.", ref: "loc-d-vel" },
      { lead: "Why quiet hits get short, not just soft.", ref: "d4" },
      { lead: "Snap or bloom — the one-switch identity change.", ref: "d3" },
      { lead: "Where the external clock lands.", ref: "lf-d-adv" },
      { lead: "Now name the conductor's jack from memory.", ref: "tr1" },
      { lead: "Finale: bind them into one warped groove.", ref: "chs1" },
    ],
    outro: "Pattern grammar → feel row → one clock. ASSIGN → ADV/CLOCK is four centimeters of cable that turns two boxes into a rhythm section — and SHIFT+TEMPO swings them both at once.",
  },
  {
    id: "b-generative-moogs",
    title: "Generative Moogs: Ratio & Ruin",
    device: null,
    desc: "The Labyrinth's mutation loop and the Subharmonicon's ratio brain — the two ways a Moog writes music without you.",
    steps: [
      { lead: "Start where the Labyrinth's patterns live.", ref: "loc-l-seq" },
      { lead: "Learn what a bit actually holds.", ref: "l5" },
      { lead: "The noon boundary that changes everything.", ref: "l6" },
      { lead: "The seatbelt.", ref: "l7" },
      { lead: "Now find the polyrhythm engine.", ref: "loc-sh-rhythm" },
      { lead: "Two divisions, one sequencer.", ref: "sh3" },
      { lead: "Why this box loves just intonation.", ref: "sh2" },
      { lead: "Recite the whole ratio recipe.", ref: "shr1" },
    ],
    outro: "Corrupt-and-buffer on one machine, union-of-divisions on the other. Both generate what you couldn't write; your job shifts from author to gardener — which is the whole point of this wing of the rig.",
  },
  {
    id: "b-generative-pack",
    title: "Generative Pack: Chance Ensemble",
    device: null,
    desc: "Marbles decides, Plaits speaks, Beads remembers — the randomness wing, wired into one discipline.",
    steps: [
      { lead: "Start at the seven decisions.", ref: "loc-mb-outs" },
      { lead: "The knob with two personalities.", ref: "mb2" },
      { lead: "A smoothness knob that's secretly a quantizer.", ref: "mb5" },
      { lead: "Over to the voice: sixteen synthesizers.", ref: "loc-p-models" },
      { lead: "The attenuverter trap — learn it before it haunts you.", ref: "p4" },
      { lead: "One jack, four jobs.", ref: "p3" },
      { lead: "The processor that's secretly an instrument.", ref: "bd4" },
      { lead: "The freeze that outlives the power switch.", ref: "bd2" },
      { lead: "Now recite the whole loop ritual.", ref: "mbr1" },
    ],
    outro: "Dice, voice, memory. The generative wing runs on one discipline: let it roll, recognize the keeper, seal the loop — and know which knob is quietly an envelope, a quantizer, or a save button in disguise.",
  },
  {
    id: "b-resonator-wing",
    title: "Resonators: Bodies & Ghosts",
    device: null,
    desc: "Rings' one-cable intelligence and Elements' playable physics — the wing of the rig that turns motion into matter.",
    steps: [
      { lead: "Start at the row where one cable is a performance.", ref: "loc-rg-io" },
      { lead: "What the normalizations are doing for you.", ref: "rg1" },
      { lead: "The secret fine-tune.", ref: "rg5" },
      { lead: "PWM, physical-modeling edition.", ref: "rg4" },
      { lead: "Over to Elements: three exciters at once.", ref: "el1" },
      { lead: "The knob that ends frozen.", ref: "el4" },
      { lead: "A 'reverb' knob that's secretly a patch point.", ref: "el5" },
      { lead: "Your horn enters the physics.", ref: "el6" },
      { lead: "Recite the one-cable ritual.", ref: "rgr1" },
    ],
    outro: "Resonators reward restraint: one good excitation and the physics does the composing. Rings degrades gracefully when cables are missing; Elements opens doors when they're added. Between them, everything in your rig — dice, drums, breath — has a body to live in.",
  },
  {
    id: "b-ambient-rig",
    title: "Rig Build: Generative Ambient",
    device: null,
    desc: "Cross-device: assemble a self-playing patch from control source to final space.",
    steps: [
      { lead: "Assemble the core chain first.", ref: "ch1" },
      { lead: "Make the random melody sing, not step.", ref: "a11" },
      { lead: "Decide where the space lives.", ref: "x2" },
      { lead: "Set how busy the clouds get.", ref: "c2" },
      { lead: "Finally: a drone floor underneath it all.", ref: "m11" },
    ],
    outro: "Control → voice → grains → space, with a drone floor underneath. This exact recipe re-scales to any voice in your case — swap Plaits for Rings or the DPO and the architecture holds.",
  },
  {
    id: "b-pedal-wing",
    title: "Pedal Wing: The Floor Rig",
    device: null,
    desc: "The six pedals in signal order: level handshake, character console, the sibling loopers, the twelve-effect bridge, the multidirectional delay, and the room at the end.",
    steps: [
      { lead: "Before any cable: the handshake between rack and floor.", ref: "xp1" },
      { lead: "Start at the character console — the whole grid in one sentence.", ref: "cc1" },
      { lead: "Learn the button grammar: press, hold, and the menu pairs.", ref: "loc-cc-btnchar" },
      { lead: "Dial the malfunction on purpose.", ref: "cc6" },
      { lead: "The footswitch that is secretly a looper.", ref: "loc-cc-tap" },
      { lead: "Now the first sibling: two channels, one clock.", ref: "md1" },
      { lead: "A looper with no stop command.", ref: "md2" },
      { lead: "Find the knob that controls everything.", ref: "loc-md-clock" },
      { lead: "Same skeleton, mischievous fillings.", ref: "bm1" },
      { lead: "Loops become sequences that fight back.", ref: "bm4" },
      { lead: "Cross the bridge: twelve effects behind six selectors.", ref: "lf1" },
      { lead: "Wire the bridge's two engines together.", ref: "loc-lf-route" },
      { lead: "The delay that moves in three directions.", ref: "rmc1" },
      { lead: "Let the echo shape-shift on its own.", ref: "rmc6" },
      { lead: "The room at the end — knobs re-hired by every mode.", ref: "rm1" },
      { lead: "Two rooms on one stomp.", ref: "rm4" },
      { lead: "Finale: the genre map of the whole wing.", ref: "xhp1" },
    ],
    outro: "Attenuate in, re-amplify out. Character → capture → sabotage → bridge → delay → room. Six pedals stop being six manuals and become one floor instrument — genre picks the candidates, signal flow makes the call.",
  },
];

/* ============================================================
   PATCH GUIDES — guided recipes, tagged by gear.
   gear: canonical device ids (filter chips derive from these,
   so new gear auto-appears in the filter as guides are added).
   Step "loc" pins a panel zone; zf + fine:true = precision zone.
   ============================================================ */
const PATCH_GUIDES = [
  {
    id: "pg-first-light",
    title: "First Light",
    gear: ["matriarch"],
    genres: ["ambient"],
    diff: 1, time: "5 min",
    goal: "A self-contained ambient bed from the Matriarch alone — no cables required.",
    steps: [
      { do: "Set paraphony to QUAD and hold (or latch) a four-note chord.", why: "All four oscillators light up, one per note — the widest raw canvas the instrument has.", loc: { d: "matriarch", z: "osc" } },
      { do: "Detune oscs 2–4 a few cents sharp/flat of center.", why: "Slow beating starts — the chord breathes instead of sitting still.", loc: { d: "matriarch", z: "osc" } },
      { do: "Filter MODE to LP/LP STEREO, SPACING slightly off-center.", why: "The voice splits into a true-stereo path with the left ear's cutoff detuned against the right.", loc: { d: "matriarch", z: "filter" } },
      { do: "CUTOFF AMT up a touch, LFO on a slow sine, mod wheel up halfway.", why: "The filter pair animates against itself — width that moves. Remember: wheel down = no modulation at all.", loc: { d: "matriarch", z: "mod" } },
      { do: "Delay TIME long, FEEDBACK high, MIX generous, SPACING off-center.", why: "The stereo BBDs smear everything into wash — and since the delay sits after the VCAs, tails ring on even when you release.", loc: { d: "matriarch", z: "delay" } },
    ],
    variations: ["Swap the LFO sine for SMOOTH RANDOM — the breathing stops repeating.", "Max RESONANCE 1 and let the filter whistle over the top of the bed."],
    listen: "A wide, slowly-beating drone whose left and right ears open and close against each other, dissolving into delay.",
  },
  {
    id: "pg-sync-scream",
    title: "Sync Scream",
    gear: ["matriarch"],
    genres: [],
    diff: 1, time: "3 min",
    goal: "The classic tearing hard-sync lead, using only panel controls.",
    steps: [
      { do: "Press the main red SYNC ENABLE.", why: "Oscs 2, 3 & 4 now reset their phase with every osc 1 cycle — their pitch locks to the master.", loc: { d: "matriarch", z: "osc" } },
      { do: "Sweep osc 2's FREQUENCY knob upward (stay ABOVE center).", why: "Timbre tears through metallic/flange territory while pitch holds. Below center the synced osc can't finish a cycle — near silence. Documented, not broken.", loc: { d: "matriarch", z: "osc" } },
      { do: "PITCH AMT up, mod pitch routing to 2&4, LFO on a slow ramp, wheel up.", why: "Modulation hits only the synced oscillators' pitch — the manual's own tip. The sweep now plays itself.", loc: { d: "matriarch", z: "mod" } },
      { do: "MONO paraphony, fast AMPLITUDE attack, medium decay.", why: "All four oscillators stack on one note with a plucky front edge — a lead that cuts.", loc: { d: "matriarch", z: "env" } },
    ],
    variations: ["Use the FILTER envelope on the sweep instead: per-note screams that follow your playing."],
    listen: "A locked, aggressive lead whose harmonics rip upward on their own — pitch steady, timbre furious.",
  },
  {
    id: "pg-dice-ladder",
    title: "Dice & Ladder",
    gear: ["matriarch"],
    genres: ["idm"],
    diff: 2, time: "8 min",
    goal: "A groove sequence where every step rolls fresh random filter dice.",
    steps: [
      { do: "MODE → REC with the sequencer stopped (⚠ this overwrites the current slot). Enter ONE note repeatedly with RESTs, TIEs, and a couple of RATCHETs.", why: "Rhythm without melody — the groove skeleton. Same pitch every step, on purpose.", loc: { d: "matriarch", z: "arpseq" } },
      { do: "Patch ARP/SEQ GATE OUT → SYNC IN (Modulation section).", why: "Every sequencer gate now resets the LFO's cycle.", loc: { d: "matriarch", z: "mod" } },
      { do: "Turn the mod RATE to minimum.", why: "The cycle only restarts when a gate arrives — and the S/H samples fresh noise at each restart. The sequencer becomes the dice-roller.", loc: { d: "matriarch", z: "mod" } },
      { do: "Patch S/H OUT through a UTIL 1 attenuator into the filter's cutoff CV input.", why: "S/H has no internal routing; the attenuator sets how hard the dice hit. Start subtle — fully CCW even inverts them.", loc: { d: "matriarch", z: "util1" } },
      { do: "MODE → SEQ, press PLAY, strike different keys.", why: "The whole pattern transposes live from whatever key you press — one pattern, every chord change.", loc: { d: "matriarch", z: "arpseq" } },
    ],
    variations: ["DIRECTION → RND: generative step order on top of random cutoff.", "Sync to MIDI clock and ride RATE for subdivision fills (SHIFT = triplets)."],
    listen: "A locked groove whose brightness stutters unpredictably — every ratchet a burst of differently-colored hits.",
  },
  {
    id: "pg-fifth-osc",
    title: "The Fifth Oscillator",
    gear: ["matriarch", "maths"],
    genres: [],
    diff: 2, time: "10 min",
    goal: "Maths cycling at audio rate becomes a fifth voice inside the Matriarch's ladder.",
    steps: [
      { do: "Cycle Maths channel 4; shrink Rise and Fall until it sings.", why: "A cycling function at audio rate is a VCO — the spec runs to ~1 kHz.", loc: { d: "maths", z: "ch4" } },
      { do: "Sweep ch 4's LOG–EXP knob.", why: "At audio rate the response curve is a timbre knob — log rounds it, exp buzzes it.", loc: { d: "maths", z: "ch4", fine: true, zf: "resp4" } },
      { do: "Patch ch 4's output → Matriarch NOISE IN.", why: "NOISE IN replaces the noise generator — Maths now lives inside the voice, and it dodges the paraphonic mix gates that mute ordinary mixer inputs.", loc: { d: "matriarch", z: "mixer" } },
      { do: "Raise the NOISE knob to taste.", why: "That knob is now the Maths-voice level, mixed pre-filter — the fifth voice gets the full ladder treatment.", loc: { d: "matriarch", z: "mixer" } },
      { do: "Play normally; slowly nudge Maths' Rise/Fall as you go.", why: "The fifth voice drifts against the four tuned ones — thick, slightly wrong, alive. It won't track the keyboard; that's the charm.", loc: { d: "maths", z: "ch4" } },
    ],
    variations: ["Modulate ch 4's Rise from a slow ch 1 function: the fifth voice's pitch wanders on its own.", "Filter MODE → SERIES and sweep the band-pass across the whole blend."],
    listen: "Four obedient oscillators plus one feral one, all breathing through the same filter.",
  },
  {
    id: "pg-elastic-engine",
    title: "Elastic Engine",
    gear: ["mother32", "maths", "dfam"],
    genres: ["idm"],
    diff: 2, time: "10 min",
    goal: "One honest pulse, warped in the middle, drums that lurch on the far end.",
    steps: [
      { do: "Run the Mother-32's sequencer; take the clock from ASSIGN (default: one pulse per step).", why: "The honest pulse. One master — everything downstream follows or bends this.", loc: { d: "mother32", z: "bay", fine: true, zf: "assignO" } },
      { do: "Patch that clock → Maths ch 1 TRIG.", why: "The function fires per pulse — unless it's still busy.", loc: { d: "maths", z: "in", fine: true, zf: "trig1" } },
      { do: "Lengthen RISE past the gap between pulses.", why: "A busy function ignores triggers: instant clock division. Rise is the divisor, and it's CV-able.", loc: { d: "maths", z: "ch1" } },
      { do: "Set FALL for output pulse width; take the gate from EOR.", why: "Too wide sticks high — back it off until the pulses separate.", loc: { d: "maths", z: "out", fine: true, zf: "eor" } },
      { do: "EOR → DFAM ADV/CLOCK.", why: "The DFAM advances one step per pulse, no questions asked — it now marches to the divided, bent clock.", loc: { d: "dfam", z: "bay", fine: true, zf: "advclock" } },
      { do: "Wiggle Maths RISE (or CV it) while everything runs.", why: "The division ratio shifts live: drums accelerate, drag, stumble — in tempo and out of it at once.", loc: { d: "maths", z: "ch1" } },
    ],
    variations: ["Send a trigger BURST into ADV/CLOCK for ratchet fills made of sequence.", "Swap TRIG for SIGNAL + slow rise: the clock gets delayed instead of divided — flamming drums."],
    listen: "A groove that keeps its skeleton while its joints go rubber — straight in, drunk out.",
  },
  {
    id: "pg-horn-halo",
    title: "Horn Halo",
    gear: ["microcosm"],
    genres: ["jazz"],
    diff: 1, time: "5 min",
    goal: "Clarinet up front and articulate, a granular shadow blooming behind — the sound-check ritual.",
    steps: [
      { do: "Ribbon mic → clean preamp (plenty of gain, phantom power OFF) → Microcosm input.", why: "Ribbons want gain and vintage-style ones can be damaged by +48V. The pedal wants a healthy line." },
      { do: "Select a Granules preset (start with Haze A).", why: "Fragments → atmosphere; the family least likely to fight a melodic instrument.", loc: { d: "microcosm", z: "preset" } },
      { do: "MIX to ~40%.", why: "Below half, tonguing and dynamics survive — the effect accompanies rather than replaces. Full CW is 100% wet: a disappearing act.", loc: { d: "microcosm", z: "knobs1" } },
      { do: "FILTER dark; hold SELECT and add a touch of Resonance.", why: "Dark grains sit behind the horn; the shift-layer resonance adds focus without brightness.", loc: { d: "microcosm", z: "knobs1" } },
      { do: "SPACE generous.", why: "Reverb+delay glue the grains into one atmosphere — you likely don't need another reverb after this.", loc: { d: "microcosm", z: "knobs2" } },
      { do: "Land a rich long tone and stamp HOLD.", why: "The moment freezes into a continuous cycle — an instant pad to improvise over. No looper setup.", loc: { d: "microcosm", z: "foot", fine: true, zf: "holdf" } },
    ],
    variations: ["Leave the pedal unclocked — rubato granules float with you instead of gridding.", "Swap to Strum for arpeggiated shimmer behind ballads."],
    listen: "The horn leads, legible and dry-forward; a dark halo answers a half-beat behind, and one held note becomes the floor.",
  },
  {
    id: "pg-loop-seance",
    title: "Loop Séance",
    gear: ["microcosm"],
    genres: ["ambient"],
    diff: 2, time: "12 min",
    goal: "One captured phrase, re-performed by the pedal — reversed, slowed, re-effected, saved.",
    steps: [
      { do: "Enable PRE-FX in the Phrase Looper cluster BEFORE recording anything.", why: "The routing decision: pre-FX means the loop feeds the effects and gets re-processed forever after. Check it before capturing, not after.", loc: { d: "microcosm", z: "looper", fine: true, zf: "prefx" } },
      { do: "Tap the left footswitch to record a short phrase; tap again to play.", why: "Up to 60 seconds. Further taps overdub layers; holding it erases the overdubs back to the initial phrase.", loc: { d: "microcosm", z: "foot", fine: true, zf: "tapf" } },
      { do: "Hit REVERSE; hold SHIFT and turn TIME down.", why: "Backwards at reduced speed — the phrase becomes a different instrument. Shift+Time is looper playback speed.", loc: { d: "microcosm", z: "looper" } },
      { do: "Scroll the preset encoder across families while the loop runs.", why: "The same captured audio re-interpreted live: looped, granulated, chopped, echoed. The loop is the performer; presets are its costumes.", loc: { d: "microcosm", z: "preset" } },
      { do: "Found a keeper? Press-and-hold the encoder.", why: "Settings AND the active loop save into a User slot — the séance becomes repeatable at the gig.", loc: { d: "microcosm", z: "preset", fine: true, zf: "encoder" } },
    ],
    variations: ["BURST for confetti micro-loops instead of one long phrase.", "LOOPER ONLY mode: a traditional looper (Space/Filter still color it)."],
    listen: "A phrase you played once, haunting itself — backwards, slower, wearing a different effect every eight bars.",
  },
  {
    id: "pg-grid-ghost",
    title: "Grid & Ghost",
    gear: ["microcosm", "m8"],
    genres: ["idm"],
    diff: 2, time: "10 min",
    goal: "The Microcosm as a beat-locked glitch citizen inside an M8 groove.",
    steps: [
      { do: "Send M8 MIDI clock to the Microcosm.", why: "One master. The pedal's chops now know where the grid is." },
      { do: "Pick a Glitch preset (Blocks or Arp).", why: "Blocks lets your audio trigger the glitches; Arp answers with sequenced runs of your recent notes — the pedal composes with your last phrase.", loc: { d: "microcosm", z: "preset" } },
      { do: "Enable QUANTIZE, lock your tempo, THEN capture a foundation loop.", why: "The loop trims to the nearest beat — chops land ON it. Tempo changes after capture desync the loop; that's why tempo locks first.", loc: { d: "microcosm", z: "looper", fine: true, zf: "quantize" } },
      { do: "Perform on the TIME knob in SUBDIV mode: 1/4 → 2× → 8×.", why: "Re-gridding the effect against a steady loop is a legal, powerful fill — half-time haze into double-time stutter.", loc: { d: "microcosm", z: "knobs2", fine: true, zf: "time" } },
      { do: "Ride ACTIVITY + REPEATS as a pair.", why: "How much happens × how long it persists — the two macro faders of the whole pedal.", loc: { d: "microcosm", z: "knobs1" } },
    ],
    variations: ["Feed it a Matriarch arp instead of drums — melodic material glitches beautifully.", "Drop to TEMPO mode for a hand-driven accelerando the whole pedal follows."],
    listen: "Glitches that land on the one; a ghost arpeggiator answering phrases you played four bars ago.",
  },
  {
    id: "pg-acid-mother",
    title: "Acid Mother",
    gear: ["mother32"],
    genres: ["idm"],
    diff: 2, time: "10 min",
    goal: "A talking, squelching bassline from the sequencer's three groove buttons and one filter.",
    steps: [
      { do: "SHIFT+KB, record a simple 8–16 step line (a few repeated notes are perfect).", why: "Acid is repetition plus articulation — the notes barely matter yet.", loc: { d: "mother32", z: "seq" } },
      { do: "Mark two or three steps with ACCENT.", why: "Accent hits the VCF and VCA together at a fixed boost — louder AND brighter, the signature bark.", loc: { d: "mother32", z: "seq" } },
      { do: "Turn GLIDE clockwise on one or two steps (rate set once on the panel).", why: "On/off is per step, the rate is global — choose WHICH notes slide, then set one speed for all.", loc: { d: "mother32", z: "glide" } },
      { do: "While programming, set each step's GATE LENGTH with the TEMPO knob.", why: "Short gates chatter, long gates sing — half of what makes a line 'talk' is note length, not pitch.", loc: { d: "mother32", z: "lfo", fine: true, zf: "tempoK" } },
      { do: "VCF MOD SOURCE → EG, MOD AMOUNT up, RESONANCE pushed, then perform CUTOFF.", why: "The envelope pumps the filter per note; your hand on CUTOFF is the solo. SHIFT+TEMPO adds swing when it needs to lean.", loc: { d: "mother32", z: "mods" } },
    ],
    variations: ["Ratchet a step (SHIFT combo, 1–4 repeats) right before the loop point — an automatic fill.", "STEP mode live-muting: thin the pattern to nothing, then refill it. That's an arrangement."],
    listen: "A one-bar line that keeps changing its mind — barking on accents, slurring into the slides, chattering where the gates are short.",
  },
  {
    id: "pg-velocity-talks",
    title: "Velocity Talks",
    gear: ["dfam"],
    genres: ["idm"],
    diff: 1, time: "8 min",
    goal: "The manual's own tour, condensed: one DFAM pattern that grooves because of the velocity row, not the notes.",
    steps: [
      { do: "RUN/STOP to start; VCO 1 FREQUENCY down until a deep bass note repeats.", why: "Find the fundamental first — everything else is decoration on this pulse.", loc: { d: "dfam", z: "oscs" } },
      { do: "All eight VELOCITY knobs to maximum. Listen: every hit identical.", why: "The flat reference. Boring on purpose — now you can hear what the row does.", loc: { d: "dfam", z: "velrow" } },
      { do: "Sculpt the velocities: a few high, a few low, one near zero.", why: "Velocity feeds VCA level AND decay — low steps get quiet and short (ghost notes), high steps loud and long (accents). The groove appears from nowhere.", loc: { d: "dfam", z: "velrow" } },
      { do: "SEQ PITCH MOD → VCO 2; tune small intervals on the pitch row.", why: "VCO 1 holds the fundamental while VCO 2 walks a line — the split-brain setting.", loc: { d: "dfam", z: "pitchmods", fine: true, zf: "seqpmod" } },
      { do: "VCA EG → SLOW, lengthen VCA DECAY a touch.", why: "100 ms attack softens everything toward mallets — and on bass it subtly fakes glide, per the manual's own tip.", loc: { d: "dfam", z: "vca" } },
    ],
    variations: ["Pull VCF EG AMOUNT negative: the filter ducks on each hit instead of opening — reverse-snap.", "Stopped-sequencer sound design: ADVANCE to a step, tweak, TRIGGER to audition, repeat."],
    listen: "Eight knobs of pitch and eight of feel: a pattern that breathes like a drummer even though every step is the same length.",
  },
  {
    id: "pg-rhythm-section",
    title: "Moog Rhythm Section",
    gear: ["mother32", "dfam"],
    genres: ["idm"],
    diff: 2, time: "12 min",
    goal: "Bassline and drums from the two semis, locked to one clock — swing included, for free.",
    steps: [
      { do: "On the Mother-32, confirm ASSIGN is set to CLOCK (Setup mode; it's the default).", why: "One pulse per sequencer step, at the master tempo — the conductor's baton lives on this jack.", loc: { d: "mother32", z: "bay", fine: true, zf: "assignO" } },
      { do: "Patch ASSIGN → DFAM ADV/CLOCK.", why: "The DFAM abandons its own tempo and advances one step per Mother-32 pulse. Two brains, one clock.", loc: { d: "dfam", z: "bay", fine: true, zf: "advclock" } },
      { do: "Run an Acid Mother-style bassline on the M32; build a Velocity Talks pattern on the DFAM.", why: "Each box does what it's best at; the clock keeps them honest.", loc: { d: "mother32", z: "seq" } },
      { do: "Now hold SHIFT and turn the M32's TEMPO knob — add swing.", why: "The payoff: ASSIGN's clock pulses carry the swing, so the DFAM's drums inherit the lean automatically. One knob swings the whole section.", loc: { d: "mother32", z: "lfo", fine: true, zf: "tempoK" } },
      { do: "Optional: switch ASSIGN to CLOCK÷2.", why: "The DFAM now runs half-time under the bassline — instant weight without touching its pattern.", loc: { d: "mother32", z: "bay", fine: true, zf: "assignO" } },
    ],
    variations: ["ASSIGN → ACCENT instead: the DFAM only advances on accented bass notes — drums that answer the bassline.", "Insert Maths between ASSIGN and ADV/CLOCK and you've rebuilt Elastic Engine with a groove."],
    listen: "A two-box rhythm section that leans together — swing set once, obeyed everywhere.",
  },
  {
    id: "pg-undertone-choir",
    title: "Undertone Choir",
    gear: ["subh"],
    genres: ["ambient"],
    diff: 2, time: "12 min",
    goal: "Just-intonation chords that fuse like an organ, stepped by a rhythm no drummer would write.",
    steps: [
      { do: "QUANTIZE → 12-JI (or 8-JI for stranger modes).", why: "Just intonation tunes the sequencers to the same pure ratios the subharmonic dividers already speak — the instrument agrees with itself and beating stops.", loc: { d: "subh", z: "oscs", fine: true, zf: "quantbtn" } },
      { do: "Tune both VCOs a fifth apart; pull SUB FREQs to ÷2, ÷3, ÷4 territory.", why: "Undertones stack downward: octave, twelfth, double octave below. Six locked voices from two knobs' worth of pitch.", loc: { d: "subh", z: "oscs" } },
      { do: "Balance the six LEVEL knobs like a choir, subs slightly under the VCOs.", why: "The mixer is your voicing — undertones swallow the mix fast; restraint keeps the fundamental singing.", loc: { d: "subh", z: "levels" } },
      { do: "RHYTHM 1 → ÷4 on SEQ 1; RHYTHM 2 → ÷6 on SEQ 1 as well. Slow the TEMPO right down.", why: "The sequencer now advances on the union of ÷4 and ÷6 — a 2-against-3 step pattern whose full cycle takes ages to repeat.", loc: { d: "subh", z: "rhythm" } },
      { do: "Long VCF and VCA ATTACKs, generous DECAYs.", why: "Every polyrhythmic step blooms instead of striking — chords breathing in compound time.", loc: { d: "subh", z: "envs" } },
    ],
    variations: ["Send SEQ 1 CLK out to the DFAM's ADV/CLOCK — drums in the choir's impossible meter.", "Re-assign rhythm generators live; the manual calls that the performance."],
    listen: "A slow organ made of undertones, changing chords on a grid you can feel but can't count.",
  },
  {
    id: "pg-minotaurs-garden",
    title: "Minotaur's Garden",
    gear: ["labyrinth"],
    genres: ["ambient"],
    diff: 2, time: "15 min",
    goal: "The full cultivate → corrupt → capture loop: a melody you grow rather than write.",
    steps: [
      { do: "Start the clock; BIT FLIP a few bits ON in SEQ 1 (watch the red write-head LED).", why: "Each flipped bit stores a fresh random voltage — you're planting notes, not choosing them.", loc: { d: "labyrinth", z: "seq" } },
      { do: "Set SEQ 1 CV RANGE narrow and pick a quantize scale (button combos).", why: "Range is attenuated BEFORE the quantizer, so however wild the stored voltages, output stays in key — narrow range = close, singable intervals.", loc: { d: "labyrinth", z: "seq" } },
      { do: "ORDER → PARALLEL; ride BLEND between the folded and filtered paths.", why: "One melody, two costumes: creased harmonics on one side, smoothed sine on the other. BLEND is the timbral crossfade.", loc: { d: "labyrinth", z: "folder", fine: true, zf: "order" } },
      { do: "Raise CORRUPT (SEQ 1) to ~10–11 o'clock.", why: "Below noon only the voltages mutate — the melody drifts while the rhythm holds. The garden grows without losing its shape.", loc: { d: "labyrinth", z: "seq", fine: true, zf: "corrupt1" } },
      { do: "When something beautiful appears, HOLD BUFFER until the LEDs flash green.", why: "Saved. Now push CORRUPT past noon and let even the rhythm dissolve — a short press of BUFFER teleports home anytime.", loc: { d: "labyrinth", z: "seq" } },
      { do: "Optional: CHAIN SEQ for 16 steps, and offset the write head (BIT SHIFT + ADVANCE).", why: "You're now editing a bar into the future while the present plays — composition as time travel.", loc: { d: "labyrinth", z: "seq" } },
    ],
    variations: ["EG TRIG MIX halfway: SEQ 2's triggers start stealing notes from SEQ 1's melody.", "Patch SEQ 2 CV → VCW FOLD on the bay: the second sequencer plays timbre instead of pitch."],
    listen: "A melody that was never written, wandering in key, holding its groove — until you let the maze take that too.",
  },
  {
    id: "pg-dice-to-voice",
    title: "Dice to Voice",
    gear: ["marbles", "plaits", "maths"],
    genres: ["ambient"],
    diff: 2, time: "12 min",
    goal: "Marbles rolls, Maths interprets, Plaits sings — then the loop seals and the melody becomes yours.",
    steps: [
      { do: "Marbles t1 → Plaits TRIG; Marbles X1 → Maths ch 1 SIGNAL; ch 1 OUT → Plaits V/OCT.", why: "Random gates strike the voice; random pitches take the slew detour and arrive as glissandi.", loc: { d: "marbles", z: "outs" } },
      { do: "On Marbles: STEPS clockwise into the quantizer zone.", why: "The dice land in a scale — and further clockwise strips the scale toward its root when you want convergence.", loc: { d: "marbles", z: "steps" } },
      { do: "On Plaits: pick a green-bank model; set the TIMBRE attenuverter to NOON if its CV jack is empty.", why: "TRIG is patched, so unpatched attenuverters secretly route the internal envelope. Noon = off; anything else = animation you chose on purpose.", loc: { d: "plaits", z: "attens" } },
      { do: "Ride Maths ch 1's Rise/Fall for the glide amount.", why: "Short = stepped melody; long = one continuous vocal line sliding between the dice.", loc: { d: "maths", z: "ch1" } },
      { do: "When a phrase lands: DEJA VU to 12 o'clock, set LENGTH (try 7).", why: "The loop seals — buttons blink — and the accident becomes a composition. Past noon shuffles its order without new material.", loc: { d: "marbles", z: "dejavuK" } },
    ],
    variations: ["Marbles Y → Plaits MORPH attenuverter input: a free slow drift on the voice's second axis.", "Swap Plaits for Rings: the dice become plucked resonators — the rig's signature move."],
    listen: "A melody nobody wrote, sliding instead of stepping, that suddenly repeats itself — because you told it to.",
  },
  {
    id: "pg-ten-second-orchestra",
    title: "Ten-Second Orchestra",
    gear: ["beads"],
    genres: ["ambient"],
    diff: 1, time: "8 min",
    goal: "Beads with nothing patched into it — the documented easter egg that turns the processor into a synthesizer.",
    steps: [
      { do: "Unpatch BOTH audio inputs. Wait ten seconds.", why: "Beads 'loses patience' and begins granularizing internally stored Plaits wavetable buffers. The effect becomes an instrument.", loc: { d: "beads", z: "iorow" } },
      { do: "Scrub TIME; play PITCH.", why: "TIME moves through the stored wavetable collection; PITCH transposes the grains — a playable granular wavetable synth.", loc: { d: "beads", z: "time" } },
      { do: "Shape it: DENSITY for grain rate, SIZE and SHAPE for the texture's grain.", why: "Sparse and long = choir swells; dense and tiny = spectral fog.", loc: { d: "beads", z: "size" } },
      { do: "Raise FEEDBACK — and notice the quality setting flavors HOW it saturates.", why: "Clean brickwall limiting at high fidelity, tape-style grit at low. The quality button is a character choice, not just resolution.", loc: { d: "beads", z: "fbk" } },
      { do: "FREEZE the best moment and hold it frozen past ten seconds.", why: "The buffer backs up and RESTORES at next power-on — tomorrow's session opens with tonight's best chord.", loc: { d: "beads", z: "freeze" } },
    ],
    variations: ["Patch Marbles t1 → SEED: the internal orchestra now phrases on random time.", "Re-patch your clarinet and keep the frozen wavetable bed underneath as a drone."],
    listen: "An orchestra that was hiding in an effects module — and a chord that survives the power switch.",
  },
  {
    id: "pg-string-theory",
    title: "String Theory",
    gear: ["marbles", "maths", "rings"],
    genres: ["ambient"],
    diff: 2, time: "10 min",
    goal: "The rig's signature voice: dice, slewed into glissandi, played on virtual strings — from a single chain of three cables.",
    steps: [
      { do: "Marbles X1 → Maths ch 1 SIGNAL; ch 1 OUT → Rings V/OCT. Nothing else into Rings.", why: "One CV is a full performance: Rings strums itself on every note change and synthesizes its own excitation. The manual designed it for exactly this.", loc: { d: "rings", z: "iorow" } },
      { do: "Rings polyphony → 4.", why: "Tails overlap instead of cutting — the glissandi ring into each other like an open-tuned instrument.", loc: { d: "rings", z: "poly" } },
      { do: "Maths Rise/Fall medium — then perform them.", why: "Short = plucked steps; long = one voice sliding between the dice. The slew IS the phrasing.", loc: { d: "maths", z: "ch1" } },
      { do: "Marbles STEPS clockwise into the quantizer; DEJA VU to noon when a phrase lands.", why: "In-scale dice, then a sealed loop — the accident becomes the composition.", loc: { d: "marbles", z: "dejavuK" } },
      { do: "On Rings: sweep STRUCTURE slowly; patch Marbles Y → POSITION's CV.", why: "The material itself drifts (plate → bar → string) while the free slow-random moves the strike point — comb-like motion for zero extra effort.", loc: { d: "rings", z: "struct" } },
    ],
    variations: ["Both ODD and EVEN out to stereo: partials split across the field.", "Feed Rings' output into Beads and freeze the best chord for keeps."],
    listen: "Strings that were never strung, sliding between notes nobody chose, in a scale you did — the sound people ask about after the set.",
  },
  {
    id: "pg-breath-of-elements",
    title: "Breath of Elements",
    gear: ["elements"],
    genres: ["jazz", "ambient"],
    diff: 2, time: "15 min",
    goal: "The clarinet stops wearing effects and starts inhabiting bodies — bowed glass, struck bars, a freezable cathedral.",
    steps: [
      { do: "Clarinet → clean preamp (phantom OFF) → BLOW EXT IN. Zero the internal BOW/BLOW/STRIKE levels.", why: "Only your audio excites the structure now — breath and tonguing become the bow and the mallet.", loc: { d: "elements", z: "extins", fine: true, zf: "blowin" } },
      { do: "Choose tonight's instrument: GEOMETRY for the structure, BRIGHTNESS for the material.", why: "Plates → strings → bars → bells on one knob; wood/nylon ↔ glass/steel on the other. Your horn is now playing something that has never existed.", loc: { d: "elements", z: "geo" } },
      { do: "Set DAMPING for the ring you want; play long tones vs staccato.", why: "Sustained notes bloom the resonance open; articulated attacks strike it. The structure answers your phrasing, not just your pitch.", loc: { d: "elements", z: "dampE" } },
      { do: "SPACE past noon for the hall.", why: "Below noon it's stereo miking width; past noon an algorithmic reverb grows on the resonator.", loc: { d: "elements", z: "space" } },
      { do: "SPACE at max — then hit its CV input with a high gate and hold.", why: "The documented freeze: the tail stops decaying. Overdub phrases into a standing chord of yourself, then release the gate and let the cathedral empty.", loc: { d: "elements", z: "space" } },
    ],
    variations: ["SPACE at MINIMUM instead: exciter on one output, resonator on the other — send the halves to different pedals.", "Patch a slow LFO to POSITION: the strike point wanders while you play."],
    listen: "A clarinet that sounds like it's being played inside a glass bell — and, on command, a frozen chord of every phrase you just played.",
  },
  {
    id: "pg-weather-system",
    title: "Weather System",
    gear: ["marbles", "plaits", "maths", "beads", "rooms"],
    genres: ["ambient"],
    diff: 3, time: "20 min",
    goal: "A patch that plays itself: random decisions, smeared into song, dissolved into one space.",
    steps: [
      { do: "Marbles t1 → Plaits TRIG; Marbles X1 → Maths ch 1 SIGNAL in.", why: "Marbles decides; the pitch takes a detour through Maths before anyone hears it.", loc: { d: "marbles", z: "outs" } },
      { do: "Give ch 1 medium Rise/Fall; ch 1 OUT → Plaits V/OCT.", why: "SIGNAL slews whatever enters — the dice become glissandi. Marbles decides, Maths interprets, Plaits speaks.", loc: { d: "maths", z: "ch1" } },
      { do: "Plaits OUT → Beads IN; set DENSITY and SIZE for haze.", why: "The singing gets shattered into weather.", loc: { d: "beads", z: "density" } },
      { do: "Beads → Rooms, one shared space (or lean on Beads' own reverb).", why: "Granulate first, THEN reverb: every grain fuses into the same hall. Cohesion is an ordering decision.", loc: { d: "beads", z: "mixrow" } },
      { do: "Cycle Maths ch 4 very slowly; ch 4 OUT → Beads density (or your most-alive parameter).", why: "A 25-minute-capable function is the piece's structure — too slow to hear moving, too sure to ignore.", loc: { d: "maths", z: "ch4" } },
      { do: "Optional chaos: cross-patch ch 4's out into ch 1's Fall CV.", why: "The interpreter's timing now drifts with the weather — the glissandi never repeat their curves.", loc: { d: "maths", z: "ch1", fine: true, zf: "fallcv1" } },
    ],
    variations: ["Swap Plaits for Rings: dice become plucked resonators.", "Print ten minutes into the OP-1 Field and chop it later — the weather becomes samples."],
    listen: "Melody with no author, sliding instead of stepping, granulated into fog inside one room — and slowly, structurally, changing.",
  },
  {
    id: "pg-ladder-grains",
    title: "Duet for Ladder & Grains",
    gear: ["matriarch", "microcosm"],
    genres: ["ambient", "jazz"],
    diff: 2, time: "12 min",
    goal: "The Matriarch's stereo filter drone through the Microcosm — then freeze it and play over yourself.",
    steps: [
      { do: "Build the First Light drone (QUAD, detuned, STEREO filter mode).", why: "The source: wide, breathing, already stereo.", loc: { d: "matriarch", z: "filter" } },
      { do: "Matriarch stereo out → Microcosm in; pick Granules → Tunnel.", why: "Grains of an already-moving stereo field — depth on depth.", loc: { d: "microcosm", z: "preset" } },
      { do: "Keep the pedal UNCLOCKED; MIX ~50%, FILTER medium-dark.", why: "No grid — the granules drift against the drone's beating instead of chopping it.", loc: { d: "microcosm", z: "knobs1" } },
      { do: "Swell a big chord (slow AMPLITUDE attack) and stamp HOLD at the peak.", why: "The freeze grabs the bloom, not the attack — a sustained ghost of your best moment.", loc: { d: "microcosm", z: "foot", fine: true, zf: "holdf" } },
      { do: "Drop the Matriarch's delay MIX, switch MODE to SEQ, and play a slow line over the frozen bed.", why: "Sequencer transposition means one pattern walks the chords while the freeze holds the floor.", loc: { d: "matriarch", z: "arpseq" } },
    ],
    variations: ["RATCHET-heavy sequence + the Glitch family instead: the duet turns rhythmic.", "Feed the self-oscillating filter whistle alone into Haze — sine grains, church-organ air."],
    listen: "A frozen orchestral swell underneath; a dry, articulate line on top; grains stitching the two into one fabric.",
  },
];

/* ============================================================
   SRS ENGINE
   ============================================================ */
const DAY = 24 * 60 * 60 * 1000;

function gradeItem(rec, correct) {
  const r = rec || { iv: 0, ease: 2.5, reps: 0, lapses: 0, due: 0 };
  if (!correct) {
    return { ...r, iv: 0, reps: 0, lapses: r.lapses + 1, ease: Math.max(1.3, r.ease - 0.2), due: Date.now() + 10 * 60 * 1000 };
  }
  const iv = r.reps === 0 ? 1 : r.reps === 1 ? 3 : Math.round(r.iv * r.ease);
  return { ...r, iv, reps: r.reps + 1, ease: Math.min(3.0, r.ease + 0.05), due: Date.now() + iv * DAY };
}

/* ---------- persistence ---------- */
const STORE_KEY = "patchist-v1"; // do not rename: users' spaced-repetition progress lives under it
async function loadState() {
  try {
    const res = await window.storage.get(STORE_KEY);
    if (res && res.value) return JSON.parse(res.value);
  } catch (e) { /* first run */ }
  return null;
}
async function saveState(state) {
  try { await window.storage.set(STORE_KEY, JSON.stringify(state)); } catch (e) { /* in-memory only */ }
}

/* ---------- helpers ---------- */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function todayKey() { return new Date().toISOString().slice(0, 10); }

const SCHEMA_EXAMPLE = `{
  "id": "plaits",
  "name": "Mutable Plaits",
  "maker": "Mutable Instruments",
  "kind": "Module",
  "items": [
    {
      "id": "p1",
      "kind": "mc",
      "tags": ["ambient"],
      "q": "Question text?",
      "options": ["Correct answer", "Wrong", "Wrong", "Wrong"],
      "a": 0,
      "why": "Explanation shown after answering."
    }
  ]
}`;

/* ============================================================
   APP
   ============================================================ */
export default function App() {
  const [tab, setTab] = useState("home");
  const [srs, setSrs] = useState({});
  const [stats, setStats] = useState({ streak: 0, lastDay: null, answered: 0, builds: {} });
  const [customDevices, setCustomDevices] = useState([]);
  const [userPatches, setUserPatches] = useState([]);
  const [settings, setSettings] = useState({ panelFit: false });
  const [opinions, setOpinions] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [session, setSession] = useState(null);

  useEffect(() => {
    (async () => {
      const s = await loadState();
      if (s) {
        setSrs(s.srs || {});
        setStats({ builds: {}, streak: 0, lastDay: null, answered: 0, ...(s.stats || {}) });
        setCustomDevices(s.customDevices || []);
        setUserPatches(s.userPatches || []);
        setSettings({ panelFit: false, ...(s.settings || {}) });
        setOpinions(s.opinions || {});
      }
      setLoaded(true);
    })();
  }, []);

  const persist = (nextSrs, nextStats, nextCustom, nextPatches, nextSettings, nextOpinions) => {
    saveState({
      srs: nextSrs ?? srs,
      stats: nextStats ?? stats,
      customDevices: nextCustom ?? customDevices,
      userPatches: nextPatches ?? userPatches,
      settings: nextSettings ?? settings,
      opinions: nextOpinions ?? opinions,
    });
  };
  const setPanelFit = (v) => {
    const next = { ...settings, panelFit: v };
    setSettings(next);
    persist(null, null, null, null, next);
  };
  const saveOpinion = (itemId, data) => {
    const next = { ...opinions, [itemId]: data };
    setOpinions(next);
    persist(null, null, null, null, null, next);
  };

  // Progress backup. iOS gives a Home-Screen web app a storage container
  // separate from Safari's, so progress can't move between them on its own —
  // export in one context, import in the other. Also doubles as a plain backup.
  const exportProgress = () =>
    JSON.stringify({
      app: "patchist", version: 1, exported: new Date().toISOString(),
      state: { srs, stats, customDevices, userPatches, settings, opinions },
    });
  // When was a record last reviewed? Derivable exactly from gradeItem's math:
  // a correct answer sets due = now + iv days; a miss sets due = now + 10
  // minutes with iv reset to 0. Subtracting the interval recovers "now".
  const lastReviewed = (r) => r.due - (r.iv ? r.iv * DAY : 10 * 60 * 1000);

  const importProgress = (text, mode) => {
    let parsed;
    try { parsed = JSON.parse(text.trim()); } catch (e) {
      return { error: "That text doesn't parse — paste the whole export string, nothing else." };
    }
    // Accept our export wrapper, or a bare saved-state object (a raw
    // localStorage value pasted directly) as a courtesy.
    const s = parsed && parsed.app === "patchist" && parsed.state ? parsed.state : parsed;
    if (!s || typeof s !== "object" || Array.isArray(s) || !(s.srs || s.stats)) {
      return { error: "No patch·ist progress found in that text." };
    }
    const inSrs = s.srs || {};
    const inStats = { builds: {}, streak: 0, lastDay: null, answered: 0, ...(s.stats || {}) };
    const inCustom = Array.isArray(s.customDevices) ? s.customDevices : [];
    const inPatches = Array.isArray(s.userPatches) ? s.userPatches : [];
    const inSettings = { panelFit: false, ...(s.settings || {}) };
    const inOpinions = s.opinions || {};

    // An import into a context that already has history must be a deliberate
    // choice between merging and replacing — never a silent overwrite.
    const existingCount = Object.keys(srs).length;
    if (!mode) {
      if (existingCount === 0) mode = "replace";
      else return { conflict: { existing: existingCount, incoming: Object.keys(inSrs).length } };
    }

    let nextSrs, nextStats, nextCustom, nextPatches, nextSettings, nextOpinions, summary;
    if (mode === "merge") {
      // Per-question resolution: each record is independent, so keep whichever
      // side reviewed that question more recently. A fresh lapse beats a stale
      // mature record — the lapse is the newer truth about your memory.
      nextSrs = { ...srs };
      let updated = 0, added = 0;
      for (const id of Object.keys(inSrs)) {
        if (!nextSrs[id]) { nextSrs[id] = inSrs[id]; added++; }
        else if (lastReviewed(inSrs[id]) > lastReviewed(nextSrs[id])) { nextSrs[id] = inSrs[id]; updated++; }
      }
      nextStats = {
        builds: { ...inStats.builds, ...stats.builds },
        streak: Math.max(stats.streak || 0, inStats.streak || 0),
        answered: Math.max(stats.answered || 0, inStats.answered || 0),
        lastDay: [stats.lastDay, inStats.lastDay].filter(Boolean).sort().pop() || null,
      };
      const localCustomIds = new Set(customDevices.map((d) => d.id));
      nextCustom = [...customDevices, ...inCustom.filter((d) => !localCustomIds.has(d.id))];
      const localPatchIds = new Set(userPatches.map((p) => p.id));
      nextPatches = [...userPatches, ...inPatches.filter((p) => !localPatchIds.has(p.id))];
      nextSettings = settings; // display prefs stay per-device
      nextOpinions = { ...inOpinions, ...opinions };
      summary = { merged: true, added, updated, kept: existingCount - updated };
    } else {
      nextSrs = inSrs;
      nextStats = inStats;
      nextCustom = inCustom;
      nextPatches = inPatches;
      nextSettings = inSettings;
      nextOpinions = inOpinions;
      summary = { count: Object.keys(inSrs).length };
    }

    setSrs(nextSrs);
    setStats(nextStats);
    setCustomDevices(nextCustom);
    setUserPatches(nextPatches);
    setSettings(nextSettings);
    setOpinions(nextOpinions);
    saveState({
      srs: nextSrs, stats: nextStats, customDevices: nextCustom,
      userPatches: nextPatches, settings: nextSettings, opinions: nextOpinions,
    });
    return summary;
  };

  const devices = [...CORE_DEVICES, ...customDevices, COMBO_DEVICE];
  const allItems = devices.flatMap((d) =>
    d.items.map((it) => ({ ...it, deviceId: d.id, deviceName: d.name }))
  );
  const itemById = Object.fromEntries(allItems.map((it) => [it.id, it]));

  const dueItems = allItems.filter((it) => srs[it.id] && srs[it.id].due <= Date.now());
  const newItems = allItems.filter((it) => !srs[it.id]);

  function startMix(genre, hardOnly) {
    let pool = allItems;
    if (genre) pool = pool.filter((it) => (it.tags || []).includes(genre));
    if (hardOnly) pool = pool.filter((it) => it.hard || it.kind === "recall");
    const due = shuffle(pool.filter((it) => srs[it.id] && srs[it.id].due <= Date.now())).slice(0, 12);
    const fresh = shuffle(pool.filter((it) => !srs[it.id])).slice(0, Math.max(4, 12 - due.length));
    const queue = shuffle([...due, ...fresh]).slice(0, 12).map((item) => ({ item, lead: null }));
    if (queue.length === 0) return;
    setSession({ mode: "mix", queue, idx: 0, results: [], retry: [] });
    setTab("session");
  }

  function startBuild(build) {
    const queue = build.steps
      .map((s) => ({ item: itemById[s.ref], lead: s.lead }))
      .filter((s) => s.item);
    setSession({ mode: "build", build, queue, idx: 0, results: [], retry: [] });
    setTab("session");
  }

  // Focus mix: a practice run scoped to chosen devices. Unlike startMix it
  // always fills the queue — due first, then unseen, then already-learned
  // items by nearest due date — so a well-studied device still gives a run.
  function startFocusMix(deviceIds) {
    const pool = allItems.filter((it) => deviceIds.includes(it.deviceId));
    const due = shuffle(pool.filter((it) => srs[it.id] && srs[it.id].due <= Date.now()));
    const fresh = shuffle(pool.filter((it) => !srs[it.id]));
    const learned = pool
      .filter((it) => srs[it.id] && srs[it.id].due > Date.now())
      .sort((x, y) => srs[x.id].due - srs[y.id].due);
    const queue = [...due, ...fresh, ...learned].slice(0, 12).map((item) => ({ item, lead: null }));
    if (queue.length === 0) return;
    setSession({ mode: "mix", queue, idx: 0, results: [], retry: [] });
    setTab("session");
  }

  // Walkthrough: every item of ONE device, in authored order — a full
  // question-based tour for learning a device inside-out without reading
  // the manual. No SRS filtering, no 12-item cap; answers still grade
  // into SRS, and missed items still loop back at the end (mix rules).
  function startWalkthrough(deviceId) {
    const queue = allItems
      .filter((it) => it.deviceId === deviceId)
      .map((item) => ({ item, lead: null }));
    if (queue.length === 0) return;
    setSession({ mode: "mix", queue, idx: 0, results: [], retry: [] });
    setTab("session");
  }

  function finishSession(nextStats, nextSrs, buildId) {
    const tk = todayKey();
    let streak = nextStats.streak;
    if (nextStats.lastDay !== tk) {
      const yest = new Date(Date.now() - DAY).toISOString().slice(0, 10);
      streak = nextStats.lastDay === yest ? streak + 1 : 1;
    }
    const builds = buildId ? { ...nextStats.builds, [buildId]: true } : nextStats.builds;
    const done = { ...nextStats, streak, lastDay: tk, builds };
    setStats(done);
    persist(nextSrs, done, null);
  }

  function answer(correct) {
    const step = session.queue[session.idx];
    const nextSrs = { ...srs, [step.item.id]: gradeItem(srs[step.item.id], correct) };
    setSrs(nextSrs);
    const nextStats = { ...stats, answered: stats.answered + 1 };
    setStats(nextStats);
    persist(nextSrs, nextStats, null);

    const isBuild = session.mode === "build";
    const retry = correct || isBuild ? session.retry : [...session.retry, step];
    const nextIdx = session.idx + 1;

    if (nextIdx >= session.queue.length) {
      if (!isBuild && retry.length > 0) {
        setSession({ ...session, queue: retry, idx: 0, retry: [], results: [...session.results, correct] });
      } else {
        finishSession(nextStats, nextSrs, isBuild ? session.build.id : null);
        setSession({ ...session, idx: nextIdx, retry: [], results: [...session.results, correct], done: true });
      }
    } else {
      setSession({ ...session, idx: nextIdx, retry, results: [...session.results, correct] });
    }
  }

  function addDevice(dev) {
    const next = [...customDevices.filter((d) => d.id !== dev.id), dev];
    setCustomDevices(next);
    persist(null, null, next);
  }
  function removeDevice(id) {
    const next = customDevices.filter((d) => d.id !== id);
    setCustomDevices(next);
    persist(null, null, next);
  }

  function addPatch(p) {
    const next = [...userPatches.filter((x) => x.id !== p.id), p];
    setUserPatches(next);
    persist(null, null, null, next);
  }
  function removePatch(id) {
    const next = userPatches.filter((x) => x.id !== id);
    setUserPatches(next);
    persist(null, null, null, next);
  }

  const mastery = (dev) => {
    const its = dev.items;
    if (!its.length) return 0;
    // Graded credit: reps earn up to 60% (1 rep = 30%, 2+ = 60%),
    // the remaining 40% grows as the SRS interval approaches 7 days.
    const score = its.reduce((s, it) => {
      const e = srs[it.id];
      if (!e || !e.reps) return s;
      return s + 0.3 * Math.min(e.reps, 2) + 0.4 * Math.min(e.iv || 0, 7) / 7;
    }, 0);
    return Math.round((score / its.length) * 100);
  };

  if (!loaded) {
    return (
      <Shell tab={tab} setTab={setTab} inSession={false}>
        <div style={{ color: T.dim, fontFamily: "'IBM Plex Mono', monospace", padding: 32, textAlign: "center" }}>
          powering on…
        </div>
      </Shell>
    );
  }

  return (
    <FitCtx.Provider value={{ fit: settings.panelFit, setFit: setPanelFit }}>
    <Shell tab={tab} setTab={setTab} inSession={tab === "session"}>
      {tab === "home" && (
        <Home
          devices={devices}
          dueCount={dueItems.length}
          newCount={newItems.length}
          stats={stats}
          mastery={mastery}
          startMix={startMix}
          startBuild={startBuild}
          startFocusMix={startFocusMix}
          startWalkthrough={startWalkthrough}
          exportProgress={exportProgress}
          importProgress={importProgress}
        />
      )}
      {tab === "session" && session && (
        <Session
          opinions={opinions}
          saveOpinion={saveOpinion}
          session={session}
          answer={answer}
          exit={() => { setSession(null); setTab("home"); }}
        />
      )}
      {tab === "patches" && (
        <Patches
          builtIn={PATCH_GUIDES}
          userPatches={userPatches}
          addPatch={addPatch}
          removePatch={removePatch}
        />
      )}
      {tab === "manual" && <Manual />}
      {tab === "library" && (
        <Library
          core={CORE_DEVICES}
          combos={COMBO_DEVICE}
          custom={customDevices}
          mastery={mastery}
          addDevice={addDevice}
          removeDevice={removeDevice}
        />
      )}
    </Shell>
    </FitCtx.Provider>
  );
}

/* ============================================================
   PATCHES — gear-tagged guided patch library
   ============================================================ */
const GEAR_LABELS = {
  matriarch: "Matriarch", maths: "Maths", microcosm: "Microcosm",
  mother32: "Mother-32", dfam: "DFAM", m8: "M8",
  marbles: "Marbles", plaits: "Plaits", beads: "Beads", rooms: "Rooms",
  subh: "Subharmonicon", labyrinth: "Labyrinth",
  rings: "Rings", elements: "Elements",
};
const gearLabel = (id) => GEAR_LABELS[id] || id;

const PATCH_SCHEMA = `{
  "id": "pg-my-patch",
  "title": "Patch name",
  "gear": ["matriarch", "microcosm"],
  "genres": ["ambient"],
  "diff": 2,
  "time": "10 min",
  "goal": "One sentence: what you'll hear.",
  "steps": [
    { "do": "Cable or knob action.", "why": "What it achieves / what to listen for." }
  ],
  "variations": ["Optional next moves"],
  "listen": "The final result, described."
}`;

function Patches({ builtIn, userPatches, addPatch, removePatch }) {
  const [gearSel, setGearSel] = useState([]);
  const [genreSel, setGenreSel] = useState([]);
  const [open, setOpen] = useState(null);
  const [adding, setAdding] = useState(false);
  const [json, setJson] = useState("");
  const [err, setErr] = useState("");

  const all = [...builtIn, ...userPatches];
  const gearChips = [...new Set(all.flatMap((p) => p.gear || []))];
  const shown = all.filter((p) =>
    gearSel.every((g) => (p.gear || []).includes(g)) &&
    genreSel.every((g) => (p.genres || []).includes(g))
  );
  const toggle = (arr, set, v) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  function tryAddPatch() {
    setErr("");
    try {
      const p = JSON.parse(json);
      if (!p.id || !p.title || !Array.isArray(p.gear) || !p.goal || !Array.isArray(p.steps) || p.steps.length === 0) {
        throw new Error("Needs: id, title, gear[], goal, steps[]");
      }
      for (const s of p.steps) {
        if (!s.do || !s.why) throw new Error("Every step needs \"do\" and \"why\"");
        if (s.loc) {
          const pan = PANELS[s.loc.d];
          const zoneOk = pan && (
            (s.loc.fine && pan.fine && pan.fine.some((z) => z.id === s.loc.zf)) ||
            (!s.loc.fine && pan.zones.some((z) => z.id === s.loc.z))
          );
          if (!zoneOk) delete s.loc;
        }
      }
      p.genres = p.genres || [];
      p.variations = p.variations || [];
      addPatch(p);
      setJson(""); setAdding(false);
    } catch (e) { setErr(e.message); }
  }

  if (open) {
    const p = all.find((x) => x.id === open);
    if (p) return <PatchDetail p={p} back={() => setOpen(null)} isUser={userPatches.some((x) => x.id === p.id)} removePatch={(id) => { removePatch(id); setOpen(null); }} />;
  }

  return (
    <div>
      <Silk color={T.orange}>Filter by gear — combos need every selected tag</Silk>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
        {gearChips.map((g) => {
          const on = gearSel.includes(g);
          return (
            <button key={g} onClick={() => toggle(gearSel, setGearSel, g)} style={{
              padding: "7px 12px", borderRadius: 999, fontSize: 12.5, fontWeight: 500,
              border: `1px solid ${on ? T.orange : T.line}`,
              background: on ? "rgba(255,138,61,0.12)" : T.panel,
              color: on ? T.orange : T.dim,
            }}>{gearLabel(g)}</button>
          );
        })}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 8 }}>
        {GENRES.map((g) => {
          const on = genreSel.includes(g.id);
          return (
            <button key={g.id} onClick={() => toggle(genreSel, setGenreSel, g.id)} style={{
              padding: "6px 11px", borderRadius: 999, fontSize: 11.5,
              border: `1px solid ${on ? g.color : T.line}`,
              background: on ? "rgba(255,255,255,0.03)" : "transparent",
              color: on ? g.color : T.faint,
            }}>{g.label}</button>
          );
        })}
        {(gearSel.length > 0 || genreSel.length > 0) && (
          <button onClick={() => { setGearSel([]); setGenreSel([]); }} style={{
            padding: "6px 11px", borderRadius: 999, fontSize: 11.5,
            border: `1px solid ${T.line}`, background: "transparent", color: T.faint,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>clear</button>
        )}
      </div>

      <Silk color={T.teal}>{shown.length} patch{shown.length === 1 ? "" : "es"}</Silk>
      {shown.length === 0 && (
        <div style={{ color: T.faint, fontSize: 13.5, lineHeight: 1.5 }}>
          No patch uses that exact combination yet — a gap in the cookbook. Ask Claude to write one and paste it below.
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {shown.map((p) => (
          <button key={p.id} onClick={() => setOpen(p.id)} style={{
            width: "100%", padding: "13px 15px", borderRadius: 12, textAlign: "left",
            border: `1px solid ${T.line}`, background: T.panel, color: T.ink,
          }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontSize: 15, fontWeight: 600, flex: 1 }}>{p.title}</span>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: T.gold }}>
                {"●".repeat(p.diff || 1)}{"○".repeat(Math.max(0, 3 - (p.diff || 1)))}
              </span>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: T.faint }}>{p.time}</span>
            </div>
            <div style={{ color: T.dim, fontSize: 12.5, marginTop: 3, lineHeight: 1.45 }}>{p.goal}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 8 }}>
              {(p.gear || []).map((g) => (
                <span key={g} style={{
                  fontFamily: "'IBM Plex Mono', monospace", fontSize: 9.5, letterSpacing: "0.06em",
                  color: T.teal, border: `1px solid rgba(69,214,190,0.4)`, borderRadius: 5,
                  padding: "2px 6px",
                }}>{gearLabel(g).toUpperCase()}</span>
              ))}
            </div>
          </button>
        ))}
      </div>

      <div style={{ marginTop: 16 }}>
        {!adding ? (
          <button onClick={() => setAdding(true)} style={{
            width: "100%", padding: "14px 0", borderRadius: 12,
            border: `1px dashed ${T.teal}`, background: "rgba(69,214,190,0.06)",
            color: T.teal, fontSize: 14.5, fontWeight: 600,
          }}>+ Add a patch guide</button>
        ) : (
          <div style={{ background: T.panel, border: `1px solid ${T.line}`, borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 13.5, color: T.dim, lineHeight: 1.55 }}>
              Paste a patch guide (JSON). Tip: ask Claude —
              <em> "write a Patchist patch guide for Rings + Mimeophon in this schema"</em> — and paste it here.
              New gear tags automatically become filter chips.
            </div>
            <pre style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: T.faint,
              background: T.bg, border: `1px solid ${T.line}`, borderRadius: 8,
              padding: 10, overflowX: "auto", marginTop: 10,
            }}>{PATCH_SCHEMA}</pre>
            <textarea value={json} onChange={(e) => setJson(e.target.value)}
              placeholder='{"id": "pg-rings-halo", ...}'
              style={{
                width: "100%", minHeight: 110, marginTop: 10, borderRadius: 8,
                border: `1px solid ${T.line}`, background: T.bg, color: T.ink,
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, padding: 10, resize: "vertical",
              }} />
            {err && <div style={{ color: T.red, fontSize: 12.5, marginTop: 8 }}>{err}</div>}
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <button onClick={tryAddPatch} style={{
                flex: 1, padding: "12px 0", borderRadius: 10,
                border: `1px solid ${T.teal}`, background: "rgba(69,214,190,0.08)",
                color: T.teal, fontSize: 14, fontWeight: 600,
              }}>Add to cookbook</button>
              <button onClick={() => { setAdding(false); setErr(""); }} style={{
                padding: "12px 16px", borderRadius: 10, border: `1px solid ${T.line}`,
                background: "transparent", color: T.dim, fontSize: 13,
              }}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PatchDetail({ p, back, isUser, removePatch }) {
  const [openStep, setOpenStep] = useState(null);
  return (
    <div>
      <button onClick={back} style={{
        background: "none", border: "none", color: T.faint, fontSize: 12.5,
        fontFamily: "'IBM Plex Mono', monospace", padding: 0, marginBottom: 10,
      }}>◂ all patches</button>

      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0, flex: 1 }}>{p.title}</h2>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: T.gold }}>
          {"●".repeat(p.diff || 1)}{"○".repeat(Math.max(0, 3 - (p.diff || 1)))} · {p.time}
        </span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, margin: "8px 0 0" }}>
        {(p.gear || []).map((g) => (
          <span key={g} style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 9.5, letterSpacing: "0.06em",
            color: T.teal, border: `1px solid rgba(69,214,190,0.4)`, borderRadius: 5, padding: "2px 6px",
          }}>{gearLabel(g).toUpperCase()}</span>
        ))}
      </div>

      <div style={{
        marginTop: 12, background: "rgba(255,138,61,0.06)", border: `1px solid rgba(255,138,61,0.4)`,
        borderRadius: 12, padding: "12px 14px", fontSize: 14, lineHeight: 1.55,
      }}>{p.goal}</div>

      <Silk color={T.orange}>Patch it</Silk>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {p.steps.map((s, i) => {
          const hasLoc = s.loc && PANELS[s.loc.d];
          const openMe = openStep === i;
          return (
            <div key={i} style={{
              background: T.panel, border: `1px solid ${openMe ? T.orange : T.line}`,
              borderRadius: 12, padding: "12px 14px",
            }}>
              <div onClick={() => hasLoc && setOpenStep(openMe ? null : i)}
                style={{ display: "flex", gap: 10, cursor: hasLoc ? "pointer" : "default" }}>
                <span style={{
                  fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: T.orange,
                  flexShrink: 0, width: 20,
                }}>{i + 1}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.45 }}>{s.do}</div>
                  <div style={{ color: T.dim, fontSize: 12.5, marginTop: 4, lineHeight: 1.5 }}>{s.why}</div>
                  {hasLoc && (
                    <div style={{
                      fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: T.teal, marginTop: 6,
                    }}>{openMe ? "hide panel ▴" : "show on panel ▾"}</div>
                  )}
                </div>
              </div>
              {openMe && hasLoc && (
                <Panel
                  deviceId={s.loc.d}
                  fine={s.loc.fine}
                  highlight={s.loc.fine ? s.loc.zf : s.loc.z}
                />
              )}
            </div>
          );
        })}
      </div>

      {p.listen && (
        <div style={{
          marginTop: 14, background: T.panelHi, border: `1px solid ${T.teal}`,
          borderRadius: 12, padding: "12px 14px",
        }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: "0.14em",
            color: T.teal, textTransform: "uppercase", marginBottom: 4,
          }}>What you should hear</div>
          <div style={{ fontSize: 13.5, lineHeight: 1.55 }}>{p.listen}</div>
        </div>
      )}

      {p.variations && p.variations.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: "0.14em",
            color: T.violet, textTransform: "uppercase", marginBottom: 6,
          }}>Where to take it</div>
          {p.variations.map((v, i) => (
            <div key={i} style={{ color: T.dim, fontSize: 13, lineHeight: 1.5, marginTop: 4 }}>◦ {v}</div>
          ))}
        </div>
      )}

      {isUser && (
        <button onClick={() => removePatch(p.id)} style={{
          marginTop: 18, border: `1px solid ${T.line}`, background: "transparent", color: T.faint,
          borderRadius: 8, padding: "8px 14px", fontSize: 12, fontFamily: "'IBM Plex Mono', monospace",
        }}>remove this patch</button>
      )}
    </div>
  );
}

/* ---------- in-app field manual ---------- */
function ManualFig({ b }) {
  return (
    <div style={{ margin: "12px 0" }}>
      <div style={{ background: "#0B0E12", border: `1px solid ${T.line}`, borderRadius: 12, padding: 10 }}
        dangerouslySetInnerHTML={{ __html: b.svg }} />
      {b.cap && <div style={{
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: T.faint, marginTop: 6, lineHeight: 1.5,
      }}>{b.cap}</div>}
    </div>
  );
}
function ManualChapter({ c, back }) {
  return (
    <div>
      <button onClick={back} style={{
        background: "none", border: "none", color: T.faint, fontSize: 12.5,
        fontFamily: "'IBM Plex Mono', monospace", padding: 0, marginBottom: 10,
      }}>◂ all chapters</button>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: T.orange, fontSize: 13 }}>{c.no}</span>
        <h2 style={{ fontSize: 19, fontWeight: 700, margin: 0 }}>{c.title}</h2>
      </div>
      <div style={{ color: T.dim, fontSize: 13.5, lineHeight: 1.55, marginTop: 6 }}>{c.idline}</div>
      {c.dev && PANELS[c.dev] && <Panel deviceId={c.dev} />}
      {c.blocks.map((b, i) => {
        if (b.t === "silk") return <Silk key={i} color={T.orange}>{b.title}</Silk>;
        if (b.t === "fig") return <ManualFig key={i} b={b} />;
        if (b.t === "tab") return (
          <div key={i} style={{ margin: "10px 0" }}>
            <div style={{
              display: "flex", fontFamily: "'IBM Plex Mono', monospace", fontSize: 9.5,
              letterSpacing: "0.14em", color: T.faint, textTransform: "uppercase", padding: "0 2px 6px",
            }}><span style={{ width: "42%" }}>Do</span><span>Hear / get</span></div>
            {b.rows.map((r, j) => (
              <div key={j} style={{ display: "flex", gap: 10, borderTop: `1px solid ${T.line}`, padding: "9px 2px" }}>
                <div style={{ width: "42%", flexShrink: 0, fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5, color: T.orange, lineHeight: 1.5 }}>{r[0]}</div>
                <div style={{ fontSize: 13, lineHeight: 1.5 }}>{r[1]}</div>
              </div>
            ))}
          </div>
        );
        if (b.t === "got") return (
          <div key={i} style={{
            background: "rgba(232,193,84,0.06)", border: "1px solid rgba(232,193,84,0.45)",
            borderRadius: 12, padding: "12px 14px", margin: "14px 0",
          }}>
            <div style={{ color: T.gold, fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>{b.title}</div>
            {b.items.map((g, j) => (
              <div key={j} style={{ fontSize: 13, lineHeight: 1.55, marginTop: 4 }}><span style={{ color: T.gold }}>{j + 1}.</span> {g}</div>
            ))}
          </div>
        );
        return null;
      })}
    </div>
  );
}
function Manual() {
  const [open, setOpen] = useState(null);
  if (open) {
    const c = FIELD_MANUAL.find((x) => x.no === open);
    if (c) return <ManualChapter c={c} back={() => setOpen(null)} />;
  }
  return (
    <div>
      <Silk color={T.orange}>Field manual — operator's edition</Silk>
      <div style={{ color: T.dim, fontSize: 13, lineHeight: 1.5, marginBottom: 10 }}>
        Every action verified against the official manuals. Same zones as the quizzes — drill there, consolidate here.
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {FIELD_MANUAL.map((c) => (
          <button key={c.no} onClick={() => setOpen(c.no)} style={{
            width: "100%", padding: "13px 15px", borderRadius: 12, textAlign: "left",
            border: `1px solid ${T.line}`, background: T.panel, color: T.ink,
          }}>
            <div style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: T.orange, fontSize: 12 }}>{c.no}</span>
              <span style={{ fontSize: 14.5, fontWeight: 600 }}>{c.title}</span>
            </div>
            <div style={{ color: T.dim, fontSize: 12, marginTop: 3, lineHeight: 1.45,
              display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{c.idline}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- shell ---------- */
function Shell({ children, tab, setTab, inSession }) {
  return (
    <div style={{
      minHeight: "100vh", background: T.bg, color: T.ink,
      fontFamily: "'Space Grotesk', system-ui, sans-serif",
      display: "flex", flexDirection: "column",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        button { font-family: inherit; cursor: pointer; }
        @keyframes ledpulse { 0%,100% { opacity: 1 } 50% { opacity: .35 } }
        @keyframes zoneglow { 0%,100% { opacity: .55 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
      `}</style>

      <header style={{
        padding: "14px 18px 12px", borderBottom: `1px solid ${T.line}`,
        display: "flex", alignItems: "baseline", gap: 10,
      }}>
        <span style={{ fontWeight: 700, fontSize: 19, letterSpacing: "0.02em" }}>patch·ist</span>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: T.faint, letterSpacing: "0.06em" }}>
          /ˈpætʃ.ɪst/ n. one who patches
        </span>
      </header>

      <main style={{ flex: 1, width: "100%", maxWidth: 560, margin: "0 auto", padding: "16px 16px 96px" }}>
        {children}
      </main>

      {!inSession && (
        <nav style={{
          position: "fixed", bottom: 0, left: 0, right: 0,
          background: T.panel, borderTop: `1px solid ${T.line}`,
          display: "flex", justifyContent: "center", gap: 8,
          padding: "10px 16px calc(10px + env(safe-area-inset-bottom))",
        }}>
          {[["home", "Home"], ["patches", "Patches"], ["manual", "Manual"], ["library", "Library"]].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              flex: 1, maxWidth: 200, padding: "10px 0", borderRadius: 10,
              border: `1px solid ${tab === id ? T.orange : T.line}`,
              background: tab === id ? "rgba(255,138,61,0.10)" : "transparent",
              color: tab === id ? T.orange : T.dim, fontSize: 14, fontWeight: 500,
            }}>{label}</button>
          ))}
        </nav>
      )}
    </div>
  );
}

function Silk({ children, color = T.faint }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "22px 0 10px" }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", border: `2px solid ${color}`, flexShrink: 0 }} />
      <span style={{
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5,
        letterSpacing: "0.18em", color, textTransform: "uppercase",
      }}>{children}</span>
      <span style={{ flex: 1, height: 1, background: T.line }} />
    </div>
  );
}

/* ============================================================
   PANEL — real device image with calibrated tap zones
   ============================================================ */
function Panel({ deviceId, highlight, wrong, interactive, onTap, fine }) {
  const p = PANELS[deviceId];
  const [imgOk, setImgOk] = useState(true);
  const { fit, setFit } = useContext(FitCtx);
  if (!p) return null;

  const zones = fine && p.fine ? p.fine : p.zones;
  const wf = fine ? (p.fineWide || 1) : (p.wide ? 2 : 1);
  const wfEff = fit ? 1 : wf;
  const chipBg = p.light ? "rgba(20,24,30,0.72)" : "rgba(0,0,0,0.55)";
  const inner = (
    <div style={{ position: "relative", width: wfEff > 1 ? `${wfEff * 100}%` : "100%" }}>
      {imgOk ? (
        <img
          src={p.src}
          alt={`${deviceId} panel`}
          draggable={false}
          onError={() => setImgOk(false)}
          style={{ width: "100%", display: "block", borderRadius: 8, userSelect: "none" }}
        />
      ) : (
        <div style={{ width: "100%", paddingTop: "45%", background: T.panelHi, borderRadius: 8 }} />
      )}
      {zones.map((z) => {
        const active = highlight === z.id;
        const isWrong = wrong === z.id;
        const color = active ? T.teal : isWrong ? T.red : "rgba(233,228,214,0.38)";
        return (
          <div
            key={z.id}
            onClick={interactive ? () => onTap(z.id) : undefined}
            style={{
              position: "absolute",
              left: `${z.x}%`, top: `${z.y}%`, width: `${z.w}%`, height: `${z.h}%`,
              border: `${active || isWrong ? 2 : 1}px solid ${color}`,
              borderRadius: 6,
              background: active ? "rgba(69,214,190,0.16)" : isWrong ? "rgba(255,90,84,0.18)" : "transparent",
              cursor: interactive ? "pointer" : "default",
              animation: active ? "zoneglow 1.6s ease infinite" : undefined,
            }}
          >
            {(active || isWrong || (interactive && !fine)) && (
              <span style={{
                position: "absolute", top: 2, left: 2, maxWidth: "96%",
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 8.5, lineHeight: 1.3,
                letterSpacing: "0.05em", color: active ? T.teal : isWrong ? "#FFD9D7" : T.ink,
                background: chipBg, borderRadius: 4, padding: "1px 4px",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>{z.label}</span>
            )}
            {(active || isWrong) && z.sub && (
              <span style={{
                position: "absolute", bottom: 2, left: 2, maxWidth: "96%",
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 7.5,
                color: "#EDEDED", background: chipBg, borderRadius: 4, padding: "1px 4px",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>{z.sub}</span>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div style={{ margin: "14px 0 2px" }}>
      <div style={{
        background: "#0B0E12", border: `1px solid ${T.line}`, borderRadius: 12, padding: 8,
        overflowX: wfEff > 1 ? "auto" : "hidden", WebkitOverflowScrolling: "touch",
      }}>
        {inner}
      </div>
      <div style={{
        display: "flex", alignItems: "center", gap: 8, marginTop: 6,
      }}>
        <span style={{
          flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: T.faint,
          letterSpacing: "0.04em",
        }}>{wfEff > 1 ? "◂ drag sideways to pan ▸ · " : ""}{p.caption}</span>
        {wf > 1 && (
          <button onClick={() => setFit(!fit)} style={{
            flexShrink: 0, border: `1px solid ${T.line}`, background: "transparent",
            color: T.dim, borderRadius: 6, padding: "3px 8px", fontSize: 10,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>{fit ? "zoom in · all panels" : "fit width · all panels"}</button>
        )}
      </div>
    </div>
  );
}

/* ---------- HOME ---------- */
function Home({ devices, dueCount, newCount, stats, mastery, startMix, startBuild, startFocusMix, startWalkthrough, exportProgress, importProgress }) {
  const [backupMode, setBackupMode] = useState(null); // null | "export" | "import"
  const [backupText, setBackupText] = useState("");
  const [backupMsg, setBackupMsg] = useState(null);
  const [conflict, setConflict] = useState(null); // {existing, incoming} awaiting a merge/replace choice
  const backupTaRef = useRef(null);

  const openExport = () => {
    setBackupText(exportProgress());
    setBackupMsg(null);
    setBackupMode("export");
  };
  // Copy must run synchronously on the button press — iOS treats the user
  // gesture as spent once other work (state updates, awaits) runs first.
  const copyExport = async () => {
    try {
      await navigator.clipboard.writeText(backupText);
      setBackupMsg("Copied to clipboard ✓ — paste it anywhere safe.");
    } catch (e) {
      const ta = backupTaRef.current;
      let done = false;
      if (ta) {
        ta.focus();
        ta.select();
        try { done = document.execCommand("copy"); } catch (e2) { /* fall through */ }
      }
      setBackupMsg(done
        ? "Copied to clipboard ✓ — paste it anywhere safe."
        : "Couldn't reach the clipboard — the text is selected, copy it manually.");
    }
  };
  const openImport = () => {
    setBackupText("");
    setBackupMsg(null);
    setConflict(null);
    setBackupMode("import");
  };
  const applyImport = (mode) => {
    const res = importProgress(backupText, mode);
    if (res.error) {
      setConflict(null);
      setBackupMsg(res.error);
    } else if (res.conflict) {
      setConflict(res.conflict);
      setBackupMsg(null);
    } else if (res.merged) {
      setConflict(null);
      setBackupMsg(`Merged ✓ — ${res.added} added, ${res.updated} updated to a newer review, ${res.kept} kept.`);
    } else {
      setConflict(null);
      setBackupMsg(`Imported ✓ — history for ${res.count} ${res.count === 1 ? "item" : "items"} restored.`);
    }
  };
  const trainable = devices.filter((d) => d.items.length > 0);
  const [focusSel, setFocusSel] = useState([]);
  const toggleFocus = (id) =>
    setFocusSel((sel) => (sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]));
  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
        <Stat label="due now" value={dueCount} color={dueCount > 0 ? T.orange : T.faint} />
        <Stat label="unseen" value={newCount} color={T.teal} />
        <Stat label="streak" value={`${stats.streak}d`} color={T.gold} />
      </div>

      <Silk color={T.orange}>Patch builds — sequential</Silk>
      <div style={{ color: T.dim, fontSize: 12.5, margin: "-2px 0 10px", lineHeight: 1.5 }}>
        Guided walks that follow real signal flow, source → space — like an actual session.
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {BUILDS.map((b) => {
          const done = stats.builds && stats.builds[b.id];
          return (
            <button key={b.id} onClick={() => startBuild(b)} style={{
              width: "100%", padding: "13px 15px", borderRadius: 12, textAlign: "left",
              border: `1px solid ${done ? T.teal : T.line}`,
              background: done ? "rgba(69,214,190,0.06)" : T.panel, color: T.ink,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14.5, fontWeight: 600, flex: 1 }}>{b.title}</span>
                {done && <span style={{ color: T.teal, fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }}>✓ PATCHED</span>}
              </div>
              <div style={{ color: T.dim, fontSize: 12.5, marginTop: 3, lineHeight: 1.45 }}>{b.desc}</div>
            </button>
          );
        })}
      </div>

      <Silk color={T.teal}>Review — interleaved</Silk>
      <button onClick={() => startMix(null)} style={{
        width: "100%", padding: "15px 17px", borderRadius: 14, textAlign: "left",
        border: `1px solid ${T.teal}`, background: "rgba(69,214,190,0.07)", color: T.ink,
      }}>
        <div style={{ fontWeight: 700, fontSize: 15.5 }}>Daily mix</div>
        <div style={{ color: T.dim, fontSize: 12.5, marginTop: 2, lineHeight: 1.45 }}>
          Deliberately shuffled across devices — mixing is what locks recall in long-term.
        </div>
      </button>

      <button onClick={() => startMix(null, true)} style={{
        width: "100%", marginTop: 8, padding: "15px 17px", borderRadius: 14, textAlign: "left",
        border: `1px solid ${T.violet}`, background: "rgba(167,139,250,0.07)", color: T.ink,
      }}>
        <div style={{ fontWeight: 700, fontSize: 15.5 }}>Challenge mix <span style={{ color: T.violet }}>★</span></div>
        <div style={{ color: T.dim, fontSize: 12.5, marginTop: 2, lineHeight: 1.45 }}>
          Hard scenarios and free-recall only — no multiple-choice training wheels.
        </div>
      </button>

      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
        {GENRES.map((g) => (
          <button key={g.id} onClick={() => startMix(g.id)} style={{
            width: "100%", padding: "12px 15px", borderRadius: 12,
            border: `1px solid ${T.line}`, background: T.panel, color: T.ink,
            display: "flex", alignItems: "center", gap: 10, textAlign: "left",
          }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: g.color, flexShrink: 0 }} />
            <span style={{ fontSize: 14, fontWeight: 500 }}>{g.label}</span>
          </button>
        ))}
      </div>

      <Silk>Mastery</Silk>
      <div style={{
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: T.faint,
        letterSpacing: "0.06em", margin: "-2px 2px 8px",
      }}>
        tap devices to build a focus mix
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {trainable.map((d) => {
          const sel = focusSel.includes(d.id);
          return (
            <div key={d.id} onClick={() => toggleFocus(d.id)} style={{
              background: sel ? "rgba(69,214,190,0.08)" : T.panel,
              border: `1px solid ${sel ? T.teal : T.line}`,
              borderRadius: 12, padding: "12px 14px", cursor: "pointer",
              transition: "border-color .15s ease, background .15s ease",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 500, color: sel ? T.teal : T.ink }}>{d.name}</span>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: sel ? T.teal : T.dim }}>
                  {sel ? "✓ " : ""}{mastery(d)}%
                </span>
              </div>
              <div style={{ height: 4, background: T.line, borderRadius: 2, marginTop: 8 }}>
                <div style={{
                  height: "100%", width: `${mastery(d)}%`, borderRadius: 2,
                  background: `linear-gradient(90deg, ${T.orange}, ${T.teal})`,
                  transition: "width .4s ease",
                }} />
              </div>
            </div>
          );
        })}
      </div>

      <Silk>Backup</Silk>
      <div style={{
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: T.faint,
        letterSpacing: "0.06em", margin: "-2px 2px 8px",
      }}>
        progress lives in this browser only — safari and a home-screen app each keep their own copy
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={openExport} style={{
          flex: 1, padding: "12px 15px", borderRadius: 12,
          border: `1px solid ${backupMode === "export" ? T.teal : T.line}`,
          background: T.panel, color: backupMode === "export" ? T.teal : T.ink,
          fontSize: 14, fontWeight: 500, cursor: "pointer",
        }}>
          Export progress
        </button>
        <button onClick={openImport} style={{
          flex: 1, padding: "12px 15px", borderRadius: 12,
          border: `1px solid ${backupMode === "import" ? T.teal : T.line}`,
          background: T.panel, color: backupMode === "import" ? T.teal : T.ink,
          fontSize: 14, fontWeight: 500, cursor: "pointer",
        }}>
          Import progress
        </button>
      </div>
      {backupMode && (
        <div style={{
          marginTop: 8, background: T.panel, border: `1px solid ${T.line}`,
          borderRadius: 12, padding: 12,
        }}>
          <textarea
            ref={backupTaRef}
            value={backupText}
            readOnly={backupMode === "export"}
            onChange={(e) => { setBackupText(e.target.value); setConflict(null); }}
            onFocus={(e) => { if (backupMode === "export") e.target.select(); }}
            placeholder={backupMode === "import" ? "Paste an exported progress string here…" : ""}
            spellCheck={false}
            style={{
              width: "100%", height: 88, resize: "none", boxSizing: "border-box",
              background: "#0B0E12", color: T.dim, border: `1px solid ${T.line}`,
              borderRadius: 8, padding: 8, fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10, lineHeight: 1.4,
            }}
          />
          {backupMode === "export" && (
            <button onClick={copyExport} style={{
              width: "100%", marginTop: 8, padding: "11px 15px", borderRadius: 10,
              border: `1px solid ${T.teal}`, background: "#0E1512", color: T.teal,
              fontSize: 14, fontWeight: 600, cursor: "pointer",
            }}>
              Copy to clipboard
            </button>
          )}
          {backupMode === "import" && !conflict && (
            <button onClick={() => applyImport()} style={{
              width: "100%", marginTop: 8, padding: "11px 15px", borderRadius: 10,
              border: `1px solid ${T.teal}`, background: "#0E1512", color: T.teal,
              fontSize: 14, fontWeight: 600, cursor: "pointer",
            }}>
              Apply import
            </button>
          )}
          {backupMode === "import" && conflict && (
            <div style={{ marginTop: 8 }}>
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, lineHeight: 1.5,
                color: T.orange, marginBottom: 8,
              }}>
                This browser already has history for {conflict.existing} {conflict.existing === 1 ? "item" : "items"} (import carries {conflict.incoming}). Merge keeps whichever review of each question is newer; Replace discards everything here.
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => applyImport("merge")} style={{
                  flex: 1, padding: "11px 15px", borderRadius: 10,
                  border: `1px solid ${T.teal}`, background: "#0E1512", color: T.teal,
                  fontSize: 14, fontWeight: 600, cursor: "pointer",
                }}>
                  Merge
                </button>
                <button onClick={() => applyImport("replace")} style={{
                  flex: 1, padding: "11px 15px", borderRadius: 10,
                  border: `1px solid ${T.orange}`, background: "#171008", color: T.orange,
                  fontSize: 14, fontWeight: 600, cursor: "pointer",
                }}>
                  Replace
                </button>
              </div>
            </div>
          )}
          {backupMsg && (
            <div style={{
              marginTop: 8, fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11, lineHeight: 1.5,
              color: backupMsg.includes("✓") ? T.teal : T.orange,
            }}>
              {backupMsg}
            </div>
          )}
        </div>
      )}
      {focusSel.length > 0 && (
        <div style={{
          position: "fixed", left: "50%", transform: "translateX(-50%)", bottom: 74,
          zIndex: 30, display: "flex", gap: 8, whiteSpace: "nowrap",
        }}>
          <button
            onClick={() => { startFocusMix(focusSel); setFocusSel([]); }}
            style={{
              padding: "13px 22px", borderRadius: 999,
              border: `1px solid ${T.teal}`, background: "#0E1512", color: T.teal,
              fontSize: 14, fontWeight: 600, letterSpacing: "0.02em",
              boxShadow: "0 6px 24px rgba(0,0,0,0.45)", cursor: "pointer",
            }}
          >
            Focus mix{focusSel.length > 1 ? ` — ${focusSel.length} devices` : ""}
          </button>
          {focusSel.length === 1 && (() => {
            const dev = devices.find((d) => d.id === focusSel[0]);
            const n = dev ? dev.items.length : 0;
            return (
              <button
                onClick={() => { startWalkthrough(focusSel[0]); setFocusSel([]); }}
                style={{
                  padding: "13px 22px", borderRadius: 999,
                  border: `1px solid ${T.orange}`, background: "#171008", color: T.orange,
                  fontSize: 14, fontWeight: 600, letterSpacing: "0.02em",
                  boxShadow: "0 6px 24px rgba(0,0,0,0.45)", cursor: "pointer",
                }}
              >
                Walkthrough — {n} questions
              </button>
            );
          })()}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, color }) {
  return (
    <div style={{ flex: 1, background: T.panel, border: `1px solid ${T.line}`, borderRadius: 12, padding: "10px 12px" }}>
      <div style={{ fontSize: 20, fontWeight: 700, color }}>{value}</div>
      <div style={{
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 9.5,
        letterSpacing: "0.14em", color: T.faint, textTransform: "uppercase", marginTop: 2,
      }}>{label}</div>
    </div>
  );
}

/* ---------- SESSION ---------- */
function Session({ session, answer, exit, opinions, saveOpinion }) {
  const { queue, idx, done, results, mode, build } = session;

  if (done || idx >= queue.length) {
    const right = results.filter(Boolean).length;
    return (
      <div style={{ textAlign: "center", paddingTop: 40 }}>
        <div style={{ fontSize: 40 }}>◉</div>
        <div style={{ fontWeight: 700, fontSize: 20, marginTop: 10 }}>
          {mode === "build" ? "Patch complete." : "Session patched."}
        </div>
        {mode === "build" && (
          <div style={{
            margin: "16px auto 0", maxWidth: 420, textAlign: "left",
            background: T.panelHi, border: `1px solid ${T.teal}`, borderRadius: 12,
            padding: "14px 16px", fontSize: 14, lineHeight: 1.6, color: T.ink,
          }}>
            {build.outro}
          </div>
        )}
        <div style={{ color: T.dim, fontSize: 13.5, marginTop: 14 }}>
          {right}/{results.length} first-try. Misses come back sooner — that's the scheduler working, not you failing.
        </div>
        <button onClick={exit} style={{
          marginTop: 24, padding: "12px 28px", borderRadius: 12,
          border: `1px solid ${T.orange}`, background: "rgba(255,138,61,0.10)",
          color: T.orange, fontSize: 15, fontWeight: 600,
        }}>Back to the rack</button>
      </div>
    );
  }

  const step = queue[idx];
  const it = step.item;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, margin: "4px 0 12px" }}>
        {queue.map((_, i) => (
          <span key={i} style={{
            width: 9, height: 9, borderRadius: "50%",
            border: `2px solid ${i < idx ? T.orange : T.line}`,
            background: i < idx ? T.orange : i === idx ? "rgba(255,138,61,0.25)" : "transparent",
            flexShrink: 0,
          }} />
        ))}
        <button onClick={exit} style={{
          marginLeft: "auto", background: "none", border: "none",
          color: T.faint, fontSize: 12, fontFamily: "'IBM Plex Mono', monospace",
        }}>exit</button>
      </div>

      {mode === "build" && (
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: T.orange,
          letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 4,
        }}>
          {build.title} · step {idx + 1}/{queue.length}
        </div>
      )}
      <div style={{
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5,
        letterSpacing: "0.16em", color: T.faint, textTransform: "uppercase", marginBottom: 6,
      }}>
        {it.deviceName}
        {it.hard && <span style={{ color: T.gold }}> · ★ hard</span>}
        {it.kind === "recall" && <span style={{ color: T.violet }}> · free recall</span>}
        {it.kind === "judgment" && <span style={{ color: T.violet }}> · judgment call</span>}
      </div>
      {step.lead && (
        <div style={{
          color: T.gold, fontSize: 13.5, fontStyle: "italic", marginBottom: 8, lineHeight: 1.5,
        }}>{step.lead}</div>
      )}

      {it.kind === "mc" && <MCQ key={it.id} item={it} onGrade={answer} />}
      {it.kind === "locate" && <Locate key={it.id} item={it} onGrade={answer} />}
      {it.kind === "recall" && <Recall key={it.id} item={it} onGrade={answer} />}
      {it.kind === "judgment" && <Judgment key={it.id} item={it} onGrade={answer} saved={opinions?.[it.id]} saveOpinion={saveOpinion} />}
      {it.kind === "chain" && <ChainPuzzle key={it.id} item={it} onGrade={answer} />}
    </div>
  );
}

/* ---------- locate: tap the real panel ---------- */
function Locate({ item, onGrade }) {
  const [picked, setPicked] = useState(null);
  const revealed = picked !== null;
  const correct = revealed && picked === item.zone;

  return (
    <div>
      <div style={{ fontSize: 17, fontWeight: 500, lineHeight: 1.45 }}>{item.q}</div>
      <Panel
        deviceId={item.deviceId}
        interactive={!revealed}
        onTap={(z) => setPicked(z)}
        highlight={revealed ? item.zone : null}
        wrong={revealed && !correct ? picked : null}
        fine={item.fine}
      />
      {!revealed && (
        <div style={{
          color: T.faint, fontSize: 12.5, marginTop: 8,
          fontFamily: "'IBM Plex Mono', monospace",
        }}>{item.fine ? "precision mode — tap the exact control ↑" : "tap a section of the panel ↑"}</div>
      )}
      {revealed && <Reveal correct={correct} why={item.why} onNext={() => onGrade(correct)} />}
    </div>
  );
}

/* ---------- multiple choice with spatial anchor ---------- */
function MCQ({ item, onGrade }) {
  const [picked, setPicked] = useState(null);
  const [order] = useState(() => shuffle(item.options.map((_, i) => i)));
  const revealed = picked !== null;
  const correct = revealed && order[picked] === item.a;

  return (
    <div>
      <div style={{ fontSize: 17, fontWeight: 500, lineHeight: 1.45 }}>{item.q}</div>
      {item.zone && PANELS[item.deviceId] && (
        <Panel deviceId={item.deviceId} highlight={item.zone} />
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>
        {order.map((optIdx, i) => {
          const isAnswer = optIdx === item.a;
          const isPicked = picked === i;
          let border = T.line, bg = T.panel, color = T.ink;
          if (revealed && isAnswer) { border = T.teal; bg = "rgba(69,214,190,0.10)"; }
          if (revealed && isPicked && !isAnswer) { border = T.red; bg = "rgba(255,90,84,0.10)"; }
          if (revealed && !isPicked && !isAnswer) color = T.faint;
          return (
            <button key={i} disabled={revealed} onClick={() => setPicked(i)} style={{
              textAlign: "left", padding: "13px 14px", borderRadius: 12,
              border: `1px solid ${border}`, background: bg, color,
              fontSize: 14.5, lineHeight: 1.4,
            }}>
              {item.options[optIdx]}
            </button>
          );
        })}
      </div>
      {revealed && <Reveal correct={correct} why={item.why} onNext={() => onGrade(correct)} />}
    </div>
  );
}

/* ---------- free recall: think, reveal, self-grade ---------- */
function Recall({ item, onGrade }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div>
      <div style={{ fontSize: 17, fontWeight: 500, lineHeight: 1.45 }}>{item.q}</div>
      {item.zone && PANELS[item.deviceId] && (
        <Panel deviceId={item.deviceId} highlight={item.zone} />
      )}
      {!revealed ? (
        <div>
          <div style={{
            marginTop: 14, color: T.dim, fontSize: 13.5, lineHeight: 1.55,
            background: T.panel, border: `1px dashed ${T.line}`, borderRadius: 12, padding: "13px 14px",
          }}>
            Say the answer out loud — or trace it on the gear in your head — <em>before</em> revealing.
            Free recall is the heaviest lift your memory can do; the reveal is just the check.
          </div>
          <button onClick={() => setRevealed(true)} style={{
            width: "100%", marginTop: 14, padding: "14px 0", borderRadius: 12,
            border: `1px solid ${T.violet}`, background: "rgba(167,139,250,0.10)",
            color: T.violet, fontSize: 15, fontWeight: 600,
          }}>Reveal answer</button>
        </div>
      ) : (
        <div style={{ marginTop: 14 }}>
          <div style={{
            background: "rgba(167,139,250,0.07)", border: `1px solid ${T.violet}`,
            borderRadius: 12, padding: "13px 14px", fontSize: 14, lineHeight: 1.6, color: T.ink,
          }}>
            {item.ans}
          </div>
          <div style={{
            marginTop: 10, background: T.panelHi, border: `1px solid ${T.line}`,
            borderRadius: 12, padding: "13px 14px", fontSize: 13.5, lineHeight: 1.55, color: T.dim,
          }}>
            {item.why}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <button onClick={() => onGrade(true)} style={{
              flex: 1, padding: "14px 0", borderRadius: 12,
              border: `1px solid ${T.teal}`, background: "rgba(69,214,190,0.10)",
              color: T.teal, fontSize: 14.5, fontWeight: 600,
            }}>I had it</button>
            <button onClick={() => onGrade(false)} style={{
              flex: 1, padding: "14px 0", borderRadius: 12,
              border: `1px solid ${T.red}`, background: "rgba(255,90,84,0.08)",
              color: T.red, fontSize: 14.5, fontWeight: 600,
            }}>I missed part of it</button>
          </div>
          <div style={{
            color: T.faint, fontSize: 11.5, marginTop: 8, textAlign: "center",
            fontFamily: "'IBM Plex Mono', monospace",
          }}>honest grading = accurate scheduling</div>
        </div>
      )}
    </div>
  );
}

/* ---------- judgment: taste questions with a recorded stance ---------- */
function Judgment({ item, onGrade, saved, saveOpinion }) {
  const [order] = useState(() => shuffle(item.options.map((_, i) => i)));
  const [picked, setPicked] = useState(null);
  const [note, setNote] = useState("");
  const agreesWithMe = picked !== null && order[picked] === 0;

  return (
    <div>
      <div style={{ fontSize: 17, fontWeight: 500, lineHeight: 1.45 }}>{item.q}</div>
      <div style={{
        marginTop: 8, color: T.faint, fontSize: 12, fontFamily: "'IBM Plex Mono', monospace",
      }}>no wrong answer — but have a reason</div>
      {saved && (
        <div style={{
          marginTop: 10, background: T.panelHi, border: `1px dashed ${T.violet}`,
          borderRadius: 10, padding: "10px 12px", fontSize: 12.5, color: T.dim, lineHeight: 1.5,
        }}>
          <span style={{ color: T.violet, fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: "0.1em" }}>YOUR RECORDED TAKE · </span>
          {saved.stance === "stand" ? "you stood by your own call here" : "you came around to mine"}
          {saved.note ? ` — "${saved.note}"` : ""}
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>
        {order.map((oi, i) => {
          const isPicked = picked === i;
          const isMine = picked !== null && oi === 0;
          return (
            <button key={i} disabled={picked !== null}
              onClick={() => setPicked(i)}
              style={{
                textAlign: "left", padding: "13px 14px", borderRadius: 12, fontSize: 14, lineHeight: 1.45,
                border: `1px solid ${isPicked ? T.violet : isMine ? T.teal : T.line}`,
                background: isPicked ? "rgba(167,139,250,0.10)" : isMine ? "rgba(69,214,190,0.07)" : T.panel,
                color: T.ink, opacity: picked !== null && !isPicked && !isMine ? 0.45 : 1,
              }}>
              {item.options[oi]}
              {isMine && !isPicked && <span style={{ color: T.teal, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}> · my pick</span>}
              {isMine && isPicked && <span style={{ color: T.teal, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}> · we agree</span>}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div style={{ marginTop: 12 }}>
          <div style={{
            background: "rgba(167,139,250,0.07)", border: `1px solid ${T.violet}`,
            borderRadius: 12, padding: "12px 14px",
          }}>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: "0.14em",
              color: T.violet, textTransform: "uppercase", marginBottom: 4,
            }}>my take</div>
            <div style={{ fontSize: 13.5, lineHeight: 1.55 }}>{item.take}</div>
          </div>
          {agreesWithMe ? (
            <button onClick={() => { saveOpinion?.(item.id, { stance: "agree", note: "" }); onGrade(true); }} style={{
              width: "100%", marginTop: 12, padding: "14px 0", borderRadius: 12,
              border: `1px solid ${T.teal}`, background: "rgba(69,214,190,0.10)",
              color: T.teal, fontSize: 14.5, fontWeight: 600,
            }}>Great minds — continue</button>
          ) : (
            <div>
              <textarea value={note} onChange={(e) => setNote(e.target.value)}
                placeholder="Optional: one line on why you'd do it your way — shown next time this comes up"
                style={{
                  width: "100%", minHeight: 54, marginTop: 10, borderRadius: 10,
                  border: `1px solid ${T.line}`, background: T.bg, color: T.ink,
                  fontSize: 13, padding: 10, resize: "vertical",
                }} />
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button onClick={() => { saveOpinion?.(item.id, { stance: "agree", note: note.trim() }); onGrade(false); }} style={{
                  flex: 1, padding: "13px 0", borderRadius: 12,
                  border: `1px solid ${T.teal}`, background: "rgba(69,214,190,0.08)",
                  color: T.teal, fontSize: 13.5, fontWeight: 600,
                }}>You've convinced me</button>
                <button onClick={() => { saveOpinion?.(item.id, { stance: "stand", note: note.trim() }); onGrade(true); }} style={{
                  flex: 1, padding: "13px 0", borderRadius: 12,
                  border: `1px solid ${T.violet}`, background: "rgba(167,139,250,0.08)",
                  color: T.violet, fontSize: 13.5, fontWeight: 600,
                }}>I stand by mine</button>
              </div>
              <div style={{
                color: T.faint, fontSize: 11, marginTop: 6, textAlign: "center",
                fontFamily: "'IBM Plex Mono', monospace",
              }}>"convinced" brings it back sooner · "stand" counts as answered</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- chain puzzle ---------- */
function ChainPuzzle({ item, onGrade }) {
  const [chain, setChain] = useState([]);
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const correct = checked && item.accept.some(
    (acc) => acc.length === chain.length && acc.every((v, i) => v === chain[i])
  );
  const pool = item.pool.filter((p) => !chain.includes(p));

  return (
    <div>
      <div style={{
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5,
        letterSpacing: "0.16em", color: T.violet, textTransform: "uppercase", marginBottom: 6,
      }}>build the chain</div>
      <div style={{ fontSize: 17, fontWeight: 500, lineHeight: 1.45 }}>{item.target}</div>

      <div style={{
        marginTop: 16, minHeight: 56, borderRadius: 12,
        border: `1px dashed ${chain.length ? T.orange : T.line}`,
        padding: "10px 12px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6,
        background: "rgba(255,138,61,0.04)",
      }}>
        {chain.length === 0 && (
          <span style={{ color: T.faint, fontSize: 13 }}>Tap devices below in signal order…</span>
        )}
        {chain.map((c, i) => (
          <span key={c} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {i > 0 && <span style={{ color: T.orange, fontSize: 13 }}>─</span>}
            <button disabled={checked} onClick={() => setChain(chain.filter((x) => x !== c))} style={{
              padding: "8px 12px", borderRadius: 10, border: `1px solid ${T.orange}`,
              background: "rgba(255,138,61,0.12)", color: T.ink, fontSize: 13.5, fontWeight: 500,
            }}>{c}</button>
          </span>
        ))}
      </div>

      {!checked && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
          {pool.map((p) => (
            <button key={p} onClick={() => setChain([...chain, p])} style={{
              padding: "10px 14px", borderRadius: 10, border: `1px solid ${T.line}`,
              background: T.panel, color: T.ink, fontSize: 13.5,
            }}>{p}</button>
          ))}
        </div>
      )}

      {!checked && (
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button onClick={() => setChecked(true)} disabled={chain.length === 0} style={{
            flex: 1, padding: "13px 0", borderRadius: 12,
            border: `1px solid ${chain.length ? T.orange : T.line}`,
            background: chain.length ? "rgba(255,138,61,0.10)" : "transparent",
            color: chain.length ? T.orange : T.faint, fontSize: 15, fontWeight: 600,
          }}>Check chain</button>
          <button onClick={() => setShowHint(true)} style={{
            padding: "13px 16px", borderRadius: 12, border: `1px solid ${T.line}`,
            background: "transparent", color: T.dim, fontSize: 13,
          }}>Hint</button>
        </div>
      )}
      {showHint && !checked && (
        <div style={{ color: T.dim, fontSize: 13, marginTop: 10, fontStyle: "italic" }}>{item.hint}</div>
      )}

      {checked && (
        <div style={{ marginTop: 6 }}>
          {!correct && (
            <div style={{ color: T.dim, fontSize: 13.5, marginTop: 10 }}>
              A working chain: <span style={{ color: T.ink, fontWeight: 500 }}>{item.accept[0].join(" ─ ")}</span>
            </div>
          )}
          <Reveal correct={correct} why={item.why} onNext={() => onGrade(correct)} />
        </div>
      )}
    </div>
  );
}

/* ---------- reveal panel ---------- */
function Reveal({ correct, why, onNext }) {
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{
          width: 10, height: 10, borderRadius: "50%",
          background: correct ? T.teal : T.red,
          boxShadow: `0 0 10px ${correct ? T.teal : T.red}`,
          animation: "ledpulse 1.6s ease infinite",
        }} />
        <span style={{ fontWeight: 700, fontSize: 15, color: correct ? T.teal : T.red }}>
          {correct ? "Patched." : "Not quite — it'll come back around."}
        </span>
      </div>
      <div style={{
        marginTop: 10, background: T.panelHi, border: `1px solid ${T.line}`,
        borderRadius: 12, padding: "13px 14px", fontSize: 14, lineHeight: 1.55, color: T.ink,
      }}>
        {why}
      </div>
      <button onClick={onNext} style={{
        width: "100%", marginTop: 14, padding: "14px 0", borderRadius: 12,
        border: `1px solid ${T.orange}`, background: "rgba(255,138,61,0.10)",
        color: T.orange, fontSize: 15, fontWeight: 600,
      }}>Next ▸</button>
    </div>
  );
}

/* ---------- LIBRARY ---------- */
function Library({ core, combos, custom, mastery, addDevice, removeDevice }) {
  const [adding, setAdding] = useState(false);
  const [json, setJson] = useState("");
  const [err, setErr] = useState("");
  const [preview, setPreview] = useState(null);

  function tryAdd() {
    setErr("");
    try {
      const dev = JSON.parse(json);
      if (!dev.id || !dev.name || !Array.isArray(dev.items)) {
        throw new Error("Needs at least: id, name, items[]");
      }
      for (const it of dev.items) {
        if (it.kind === "locate") {
          throw new Error("locate items need a panel image — built-in devices only for now. Use kind: \"mc\" or \"recall\".");
        }
        if (it.kind === "recall") {
          if (!it.id || !it.q || !it.ans || !it.why) {
            throw new Error(`Recall item "${it.id || "?"}" needs id, q, ans, why`);
          }
        } else {
          if (!it.id || !it.q || !Array.isArray(it.options) || typeof it.a !== "number" || !it.why) {
            throw new Error(`Item "${it.id || "?"}" needs id, q, options[], a (index), why`);
          }
          it.kind = it.kind || "mc";
        }
        it.tags = it.tags || [];
        it.zone = null;
      }
      addDevice(dev);
      setJson(""); setAdding(false);
    } catch (e) {
      setErr(e.message);
    }
  }

  const Row = ({ d, removable }) => (
    <div style={{
      background: T.panel, border: `1px solid ${T.line}`, borderRadius: 12,
      padding: "12px 14px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 500 }}>{d.name}</div>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: T.faint,
            letterSpacing: "0.1em", marginTop: 2,
          }}>
            {(d.kind || "DEVICE").toUpperCase()} · {d.items.length} ITEMS · {mastery(d)}% SOLID
          </div>
        </div>
        {PANELS[d.id] && (
          <button onClick={() => setPreview(preview === d.id ? null : d.id)} style={{
            border: `1px solid ${T.line}`, background: "transparent", color: T.dim,
            borderRadius: 8, padding: "6px 10px", fontSize: 11,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>{preview === d.id ? "hide" : "panel"}</button>
        )}
        {removable && (
          <button onClick={() => removeDevice(d.id)} style={{
            border: `1px solid ${T.line}`, background: "transparent", color: T.faint,
            borderRadius: 8, padding: "6px 10px", fontSize: 11,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>remove</button>
        )}
      </div>
      {preview === d.id && <Panel deviceId={d.id} interactive={false} />}
    </div>
  );

  return (
    <div>
      <Silk color={T.orange}>Core curriculum</Silk>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {core.map((d) => <Row key={d.id} d={d} />)}
        <Row d={combos} />
      </div>

      <Silk color={T.teal}>Your additions</Silk>
      {custom.length === 0 && (
        <div style={{ color: T.faint, fontSize: 13.5, lineHeight: 1.5 }}>
          Nothing yet. New gear day? Add it below and it joins the daily mix immediately.
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {custom.map((d) => <Row key={d.id} d={d} removable />)}
      </div>

      <div style={{ marginTop: 16 }}>
        {!adding ? (
          <button onClick={() => setAdding(true)} style={{
            width: "100%", padding: "14px 0", borderRadius: 12,
            border: `1px dashed ${T.teal}`, background: "rgba(69,214,190,0.06)",
            color: T.teal, fontSize: 14.5, fontWeight: 600,
          }}>+ Add a device</button>
        ) : (
          <div style={{ background: T.panel, border: `1px solid ${T.line}`, borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 13.5, color: T.dim, lineHeight: 1.55 }}>
              Paste a device definition (JSON). Tip: ask Claude —
              <em> "write a Patchist device file for my Mutable Rings with 10 items in this schema"</em> —
              then paste the result here.
            </div>
            <pre style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: T.faint,
              background: T.bg, border: `1px solid ${T.line}`, borderRadius: 8,
              padding: 10, overflowX: "auto", marginTop: 10,
            }}>{SCHEMA_EXAMPLE}</pre>
            <textarea
              value={json} onChange={(e) => setJson(e.target.value)}
              placeholder='{"id": "rings", "name": "Mutable Rings", ...}'
              style={{
                width: "100%", minHeight: 120, marginTop: 10, borderRadius: 8,
                border: `1px solid ${T.line}`, background: T.bg, color: T.ink,
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, padding: 10,
                resize: "vertical",
              }}
            />
            {err && <div style={{ color: T.red, fontSize: 12.5, marginTop: 8 }}>{err}</div>}
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <button onClick={tryAdd} style={{
                flex: 1, padding: "12px 0", borderRadius: 10,
                border: `1px solid ${T.teal}`, background: "rgba(69,214,190,0.08)",
                color: T.teal, fontSize: 14, fontWeight: 600,
              }}>Add to library</button>
              <button onClick={() => { setAdding(false); setErr(""); }} style={{
                padding: "12px 16px", borderRadius: 10, border: `1px solid ${T.line}`,
                background: "transparent", color: T.dim, fontSize: 13,
              }}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
