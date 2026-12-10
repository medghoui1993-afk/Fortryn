/*
 * Drawing helpers for the landing page. Every function returns an SVG/HTML
 * string built only from constants in this file and the site's own
 * dictionaries, so it is safe to inject with dangerouslySetInnerHTML.
 */
import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";

export type MomentKey = "sleep" | "focus" | "after" | "data" | "roam" | "privacy" | "kids";
export type AppKey =
  | "wa" | "yt" | "ig" | "tt" | "sl" | "tm" | "gm" | "nf" | "mp" | "fl" | "ca" | "we" | "pz" | "rc"
  | "fb" | "sc" | "xx" | "ph";

export const MOMENT_KEYS: MomentKey[] = ["sleep", "focus", "after", "data", "roam", "privacy", "kids"];

/* app name per language: [en, ar, fr, es], tile colour, letter */
export const APPS: Record<AppKey, [string[], string, string]> = {
  wa: [["WhatsApp", "واتساب"], "#25D366", "W"],
  yt: [["YouTube", "يوتيوب"], "#E62117", "Y"],
  ig: [["Instagram", "إنستغرام"], "#D6297A", "I"],
  tt: [["TikTok", "تيك توك"], "#16151C", "T"],
  sl: [["Slack", "Slack"], "#4A154B", "S"],
  tm: [["Teams", "Teams"], "#5B5FC7", "T"],
  gm: [["Gmail", "Gmail"], "#E5483A", "G"],
  nf: [["Netflix", "نتفليكس"], "#B20710", "N"],
  mp: [["Maps", "الخرائط", "Cartes", "Mapas"], "#1A73E8", "M"],
  fl: [["Flashlight", "المصباح", "Lampe", "Linterna"], "#F59F00", "Fl"],
  ca: [["Calculator", "الحاسبة", "Calculatrice", "Calculadora"], "#495057", "Ca"],
  we: [["Weather", "الطقس", "Météo", "Tiempo"], "#3BA3F0", "We"],
  pz: [["Puzzle", "لعبة ألغاز", "Puzzle", "Puzle"], "#7048E8", "Pz"],
  rc: [["Racing", "لعبة سباق", "Course", "Carreras"], "#F76707", "Rc"],
  fb: [["Facebook", "فيسبوك"], "#1877F2", "f"],
  sc: [["Snapchat", "سناب شات"], "#F7D600", "S"],
  xx: [["X", "إكس"], "#16151C", "X"],
  ph: [["Phone", "الهاتف", "Téléphone", "Teléfono"], "#34A853", "P"],
};
/* White glyphs drawn for this site, one per app (24×24). Not the apps' official logos. */
const W = 'fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
const GLYPHS: Record<AppKey, string> = {
  wa: '<path d="M12 3.6a8.4 8.4 0 0 0-7.3 12.6L3.6 20.4l4.3-1.1A8.4 8.4 0 1 0 12 3.6Z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M9.3 8.6c.3-.3.7-.3.9 0l.8 1.4c.1.3 0 .6-.2.8l-.5.4c.5 1 1.3 1.8 2.3 2.3l.4-.5c.2-.2.5-.3.8-.2l1.4.8c.3.2.3.6 0 .9-.6.7-1.6.9-2.5.5a8 8 0 0 1-3.9-3.9c-.4-.9-.2-1.9.5-2.5Z" fill="#fff"/>',
  yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="#fff"/><path d="M10 9.2l5 2.8-5 2.8z" fill="#E62117"/>',
  ig: '<rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="#fff" stroke-width="2"/><circle cx="16.6" cy="7.4" r="1.1" fill="#fff"/>',
  tt: `<path d="M14 3.5v11a3.6 3.6 0 1 1-3.1-3.56" ${W} stroke-width="2.4"/><path d="M14 3.5c.6 2.5 2.4 4 5 4.2" ${W} stroke-width="2.4"/>`,
  sl: `<path d="M9.5 4l-2 16M16.5 4l-2 16M4.5 9h16M3.5 15h16" ${W}/>`,
  tm: `<path d="M5.5 6.5h11M11 6.5V18" ${W} stroke-width="2.6"/><circle cx="18.5" cy="12.5" r="2.2" fill="#fff"/>`,
  gm: `<rect x="3" y="6" width="18" height="12.5" rx="2.2" ${W}/><path d="M3.8 7.2l8.2 6.3 8.2-6.3" ${W}/>`,
  nf: `<path d="M7.5 4v16M16.5 4v16M7.5 4l9 16" ${W} stroke-width="2.6"/>`,
  mp: '<path d="M12 21.2s-6.6-6.1-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 5.1-6.6 11.2-6.6 11.2Z" fill="#fff"/><circle cx="12" cy="10" r="2.5" fill="#1A73E8"/>',
  fl: '<path d="M7.5 3h9v4l-2.2 3.2V20a1 1 0 0 1-1 1h-2.6a1 1 0 0 1-1-1v-9.8L7.5 7Z" fill="#fff"/><circle cx="12" cy="14" r="1.2" fill="#F59F00"/>',
  ca: `<rect x="5" y="3" width="14" height="18" rx="3" ${W}/><rect x="8" y="6" width="8" height="3" rx="1" fill="#fff"/><g fill="#fff"><circle cx="9" cy="13" r="1.1"/><circle cx="12" cy="13" r="1.1"/><circle cx="15" cy="13" r="1.1"/><circle cx="9" cy="17" r="1.1"/><circle cx="12" cy="17" r="1.1"/><circle cx="15" cy="17" r="1.1"/></g>`,
  we: '<circle cx="9" cy="9" r="3.6" fill="#FFE58A"/><path d="M8 19.5h9.2a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.7 1.4A2.9 2.9 0 0 0 8 19.5Z" fill="#fff"/>',
  pz: '<path d="M5 8.5h3.6a2.1 2.1 0 1 1 4 0H16v3.6a2.1 2.1 0 1 1 0 4V19.5H5Z" fill="#fff"/>',
  rc: `<path d="M6 21V4" ${W}/><path d="M6 4.5h12.5l-2.4 4 2.4 4H6Z" fill="#fff"/>`,
  fb: '<path d="M13.4 21v-7.2h2.4l.4-2.9h-2.8V9.1c0-.85.3-1.4 1.5-1.4h1.4V5.1a18 18 0 0 0-2.1-.1c-2.1 0-3.5 1.3-3.5 3.6v2.3H8.3v2.9h2.4V21Z" fill="#fff"/>',
  sc: '<path d="M12 3.5c2.9 0 4.8 2.1 4.8 4.8v2.2l1.5-.5c.6 0 .8.8.2 1.1l-1.8.8c.4 1.7 1.7 3 3.4 3.4-.3.7-1.2 1-2.3 1.2l-.4 1.1c-1-.2-2 0-2.9.6a4.6 4.6 0 0 1-5 0c-.9-.6-1.9-.8-2.9-.6l-.4-1.1c-1.1-.2-2-.5-2.3-1.2 1.7-.4 3-1.7 3.4-3.4l-1.8-.8c-.6-.3-.4-1.1.2-1.1l1.5.5V8.3c0-2.7 1.9-4.8 4.8-4.8Z" fill="#fff" stroke="#16151C" stroke-width="1.2" stroke-linejoin="round"/>',
  xx: `<path d="M5.5 4.5l13 15M18.5 4.5l-13 15" ${W} stroke-width="2.4"/>`,
  ph: '<path transform="translate(1.2 1.2) scale(.9)" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z" fill="#fff"/>',
};
/** An app glyph as an inline SVG string. */
export const glyphSvg = (k: AppKey) => `<svg viewBox="0 0 24 24" aria-hidden="true">${GLYPHS[k]}</svg>`;
/** The same glyph as SVG children, for use inside a bigger SVG. */
export const glyphInner = (k: AppKey) => GLYPHS[k];
const LI: Record<Locale, number> = { en: 0, ar: 1, fr: 2, es: 3 };
export const appName = (k: AppKey, lang: Locale) => {
  const n = APPS[k][0];
  return n[LI[lang]] || (lang === "ar" ? n[1] : n[0]);
};

/* moments palette [top, bottom, tint] */
const C: Record<string, [string, string, string]> = {
  sleep: ["#6B5CE7", "#2E2390", "#EEECFC"],
  focus: ["#4FA8FF", "#1D6FE0", "#E8F3FF"],
  after: ["#FFA35C", "#E8632A", "#FFF0E6"],
  data: ["#3CCFB8", "#0F9584", "#E3F8F4"],
  roam: ["#FFC53D", "#D98A00", "#FFF6DD"],
  privacy: ["#8B56F9", "#6A1BDC", "#F1EAFF"],
  kids: ["#FF85BC", "#D63F86", "#FFEAF3"],
  time: ["#4FA8FF", "#1D6FE0", "#E8F3FF"],
  money: ["#3CCFB8", "#0F9584", "#E3F8F4"],
};
const BRAND: [string, string, string] = ["#8B56F9", "#6A1BDC", "#F1EAFF"];

export type IconKey = MomentKey | "local" | "account" | "ads" | "root" | "time" | "money";
const G: Record<IconKey, string> = {
  sleep: '<g class="moon"><path class="p" d="M20.8 15.9A8.5 8.5 0 1 1 13.2 3.1 6.8 6.8 0 0 0 20.8 15.9Z"/></g><path class="s star" d="M18.5 2.6l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7Z"/><path class="s star s2" d="M21.6 8.2l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z"/>',
  focus: '<path class="s" d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5V16h-17V6.5A1.5 1.5 0 0 1 5 5Z"/><path class="p" d="M1.8 17.2h20.4l-1 1.6a2 2 0 0 1-1.7.9H4.5a2 2 0 0 1-1.7-.9Z"/><g class="lens"><circle class="p" cx="12" cy="10.5" r="3"/><circle class="d" cx="12" cy="10.5" r="1.2"/></g>',
  after: '<circle class="s sun" cx="18.6" cy="5" r="2.6"/><path class="p" d="M11.1 3.6a1.4 1.4 0 0 1 1.8 0l7.2 5.9a1.4 1.4 0 0 1 .5 1.1V19a1.6 1.6 0 0 1-1.6 1.6H15v-5.2a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5.2H5a1.6 1.6 0 0 1-1.6-1.6v-8.4a1.4 1.4 0 0 1 .5-1.1Z"/>',
  data: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.6"/><circle class="arc" cx="12" cy="12" r="8.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" pathLength="100" transform="rotate(-90 12 12)"/><path class="ws up" d="M9.8 15.4V8.6M7.8 10.6l2-2 2 2" style="stroke-width:1.9;stroke-linejoin:round"/><path class="ws dn" d="M14.2 8.6v6.8M12.2 13.4l2 2 2-2" style="stroke-width:1.9;stroke-linejoin:round"/>',
  roam: '<circle class="s" cx="10.5" cy="13.5" r="8"/><path class="ds" d="M2.8 13.5h15.4M10.5 5.6c2.2 2.3 2.2 13.5 0 15.8M10.5 5.6c-2.2 2.3-2.2 13.5 0 15.8" style="stroke-width:1.4;stroke-opacity:.55"/><g class="orbit"><path class="p" transform="translate(11.2 -0.6) scale(.56) rotate(45 12 12)" d="M10.5 4.2a1.5 1.5 0 0 1 3 0V9.5l7 4v2l-7-2v4l2 1.5V21l-3.5-1-3.5 1v-2l2-1.5v-4l-7 2v-2l7-4Z"/></g>',
  privacy: '<g class="eye"><path class="s" d="M2.3 12C4.7 7.5 8.1 5.3 12 5.3s7.3 2.2 9.7 6.7c-2.4 4.5-5.8 6.7-9.7 6.7S4.7 16.5 2.3 12Z"/><circle class="p" cx="12" cy="12" r="3.4"/></g><path class="ws slash" pathLength="1" d="M4.5 3.8l15 16.4"/>',
  kids: '<path class="s star" d="M18.4 1.8l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7Z"/><g class="pad"><path class="p" d="M7.3 7.5h9.4a4.8 4.8 0 0 1 4.8 4.8v1.1a3.9 3.9 0 0 1-7 2.4l-.6-.8h-3.8l-.6.8a3.9 3.9 0 0 1-7-2.4v-1.1a4.8 4.8 0 0 1 4.8-4.8Z"/><path class="ds" d="M7.6 10.6v3.2M6 12.2h3.2"/><circle class="d" cx="15.8" cy="11" r="1.1"/><circle class="d" cx="17.8" cy="13" r="1.1"/></g>',
  time: '<circle class="p" cx="12" cy="12" r="8.6"/><path class="ds" d="M12 7.2V12l3.2 2.1"/><circle class="d" cx="12" cy="12" r="1.2"/>',
  money: '<circle class="s" cx="14" cy="14" r="7"/><circle class="p" cx="10.5" cy="10.5" r="7"/><path class="ds" d="M10.5 6.6v7.8M12.6 8.3c-.4-.5-1.1-.8-2-.8-1.2 0-2.1.6-2.1 1.5 0 2 4.2 1.1 4.2 3 0 .9-.9 1.5-2.1 1.5-.9 0-1.7-.3-2.1-.9" style="stroke-width:1.6"/>',
  local: '<rect class="s" x="5.8" y="2.2" width="12.4" height="19.6" rx="2.8"/><path class="ws shackle" d="M10.3 11V9.6a1.7 1.7 0 0 1 3.4 0V11" style="stroke-width:1.6"/><rect class="p" x="9" y="10.8" width="6" height="4.8" rx="1.2"/>',
  account: '<circle class="p" cx="12" cy="8" r="3.8"/><path class="p" d="M4.2 20.5a7.8 7.8 0 0 1 15.6 0Z"/><path d="M4 3.5l16 17.5" stroke="var(--c2)" stroke-width="4.6" stroke-linecap="round"/><path class="ws" d="M4 3.5l16 17.5"/>',
  ads: '<path class="p" d="M3.5 10v4a1 1 0 0 0 1 1h2.2l6.3 4.2V4.8L6.7 9H4.5a1 1 0 0 0-1 1Z"/><path class="s" d="M15.6 8.6a4.2 4.2 0 0 1 0 6.8l-1-1.4a2.5 2.5 0 0 0 0-4Z"/><path d="M4 3.5l16 17.5" stroke="var(--c2)" stroke-width="4.6" stroke-linecap="round"/><path class="ws" d="M4 3.5l16 17.5"/>',
  root: '<rect class="s" x="5.8" y="2.2" width="12.4" height="19.6" rx="2.8"/><path class="ws" d="M8.8 12.2l2.3 2.3 4.3-4.6" style="stroke-linejoin:round"/>',
};

/** CSS custom properties for an icon or tab, as a React style object. */
export const iconVars = (k: string) => {
  const c = C[k] || BRAND;
  return { "--c1": c[0], "--c2": c[1], "--tint": c[2] } as CSSProperties;
};
/** Inner HTML of an icon tile (the outer .ic span is rendered by React). */
export const iconInner = (k: IconKey, withBadge = false) =>
  `<span class="tile"></span><svg class="g" viewBox="0 0 24 24">${G[k]}</svg>${withBadge ? '<span class="bd"><i></i></span>' : ""}`;

/* logo */
const F = "M11.5 7H21.5A3.5 3.5 0 0 1 21.5 14H13V16H17.25A3.25 3.25 0 0 1 17.25 22.5H13A2.5 2.5 0 0 1 8 22.5V10.5A3.5 3.5 0 0 1 11.5 7Z";
export const logoSvg = (id: string) =>
  `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="t${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8B56F9"/><stop offset="1" stop-color="#6A1BDC"/></linearGradient><linearGradient id="f${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#EAE3FF"/></linearGradient><filter id="s${id}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy=".7" stdDeviation=".7" flood-color="#2E006E" flood-opacity=".38"/></filter><radialGradient id="h${id}" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></radialGradient></defs><rect width="32" height="32" rx="9" fill="url(#t${id})"/><path d="${F}" fill="url(#f${id})" filter="url(#s${id})"/><circle cx="21.5" cy="10.5" r="2.3" fill="#3DDC84"/><circle cx="21.5" cy="10.5" r="2.3" fill="url(#h${id})"/><circle cx="11.3" cy="19.25" r="2.1" fill="#FF4D6D"/><circle cx="11.3" cy="19.25" r="2.1" fill="url(#h${id})"/></svg>`;

/* ---------- shared drawing helpers ---------- */
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const spark = (x: number, y: number, s: number, o: number) =>
  `<path transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(2)})" d="M0-6 1.4-1.4 6 0 1.4 1.4 0 6-1.4 1.4-6 0-1.4-1.4Z" fill="#fff" opacity="${o.toFixed(2)}"/>`;
const stars = (n: number, w: number, h: number, skip?: (x: number, y: number) => boolean) => {
  let s = "";
  seed = 7;
  for (let i = 0; i < n; i++) {
    const x = 16 + rnd() * (w - 32), y = 16 + rnd() * h;
    if (skip && skip(x, y)) continue;
    s += spark(x, y, 0.5 + rnd() * 0.7, 0.45 + rnd() * 0.5);
  }
  return s;
};
const lg = (id: string, a: string, b: string) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg = (id: string, stops: string[]) =>
  `<radialGradient id="${id}" cx=".38" cy=".34" r=".72">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join("")}</radialGradient>`;
const glow = (x: number, y: number, r: number) =>
  `<circle cx="${x}" cy="${y}" r="${r * 1.8}" fill="#fff" opacity=".06"/><circle cx="${x}" cy="${y}" r="${r * 1.4}" fill="#fff" opacity=".07"/>`;
const cloud = (x: number, y: number, s: number, f?: string) =>
  `<g transform="translate(${x},${y}) scale(${s})" fill="${f || "#fff"}"><circle cx="0" cy="0" r="22"/><circle cx="26" cy="-10" r="28"/><circle cx="56" cy="2" r="20"/><rect x="0" y="0" width="56" height="22"/></g>`;

type Deco = { defs: string; back: string; front?: string };
/* decor per moment, drawn on a 400x440 canvas */
const DECO: Record<MomentKey, (p: string) => Deco> = {
  sleep: (p) => ({
    defs: rg(p + "o", ["#fff", "#E2DDFF", "#ADA2F2"]) + lg(p + "pl", "#A69CF7", "#5546D2"),
    back: `${glow(76, 92, 44)}<circle cx="76" cy="92" r="44" fill="url(#${p}o)"/><circle cx="62" cy="80" r="8" fill="#9C90EC" opacity=".25"/><circle cx="88" cy="106" r="5" fill="#9C90EC" opacity=".22"/>${stars(26, 400, 170, (x, y) => x > 80 && x < 320 && y > 60)}
  <path d="M-10 362C20 332 90 326 200 332 310 326 380 332 410 362V440H-10Z" fill="#241A7A" opacity=".35" transform="translate(6,10)"/><path d="M-10 362C20 332 90 326 200 332 310 326 380 332 410 362V440H-10Z" fill="url(#${p}pl)"/><path d="M30 348C80 336 140 334 200 336" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>`,
  }),
  focus: (p) => ({
    defs: rg(p + "o", ["#FFFBEA", "#FFE58A", "#FFC94D"]) + lg(p + "dk", "#A8D4FF", "#4A90EA") + lg(p + "mg", "#FFFFFF", "#D6E7FF"),
    back: `${glow(78, 88, 38)}<circle cx="78" cy="88" r="38" fill="url(#${p}o)"/>${cloud(300, 52, 0.8)}${cloud(20, 190, 0.6, "#E3F1FF")}
  <path d="M-10 352H410V440H-10Z" fill="url(#${p}dk)"/><path d="M-10 352H410" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>`,
    front: `<g transform="translate(22,318)"><ellipse cx="30" cy="66" rx="34" ry="7" fill="#123E8C" opacity=".2"/><rect x="0" y="8" width="56" height="58" rx="12" fill="url(#${p}mg)"/><path d="M56 22h8a12 12 0 0 1 0 24h-8" fill="none" stroke="#D6E7FF" stroke-width="7"/><ellipse cx="28" cy="10" rx="28" ry="7" fill="#7A4A2A"/><path d="M18-8q6-8 0-16M32-6q6-8 0-16" stroke="#fff" stroke-opacity=".7" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
  }),
  after: (p) => ({
    defs: rg(p + "o", ["#FFF6D8", "#FFD58A", "#FFAE52"]),
    back: `${glow(80, 150, 44)}<circle cx="80" cy="150" r="44" fill="url(#${p}o)"/><path d="M-10 300C60 268 130 280 200 300 270 320 330 280 410 290V440H-10Z" fill="#F08A45"/><path d="M-10 350C90 322 200 346 280 352 340 356 380 336 410 340V440H-10Z" fill="#E16A2C"/><path d="M-10 396C100 376 260 392 410 384V440H-10Z" fill="#C24E1A"/>`,
  }),
  data: (p) => ({
    defs: lg(p + "gd", "#7FE6D5", "#13A592"),
    back: `${glow(84, 96, 46)}<circle cx="84" cy="96" r="46" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="16"/><circle cx="84" cy="96" r="46" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-dasharray="${(2 * Math.PI * 46 * 0.62).toFixed(1)} 999" transform="rotate(-90 84 96)"/>
  <path d="M72 116V76M60 88l12-12 12 12M96 76v40M84 104l12 12 12-12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M-10 370C80 340 300 340 410 366V440H-10Z" fill="url(#${p}gd)"/>`,
  }),
  roam: (p) => ({
    defs: rg(p + "o", ["#FFF7D6", "#FFC53D", "#D98A00"]),
    back: `${glow(80, 104, 48)}<circle cx="80" cy="104" r="48" fill="url(#${p}o)"/><ellipse cx="80" cy="104" rx="20" ry="48" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M34 90H126M34 118H126" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
  <g transform="translate(128,46) rotate(35)"><path d="M0-14 3-3 14 3V7L3 4 2 11 6 14V16L0 14-6 16V14L-2 11-3 4-14 7V3L-3-3Z" fill="#fff"/></g><path d="M80 30A74 74 0 0 1 150 80" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-dasharray="4 6" stroke-linecap="round"/>`,
    front: `${cloud(10, 412, 1.1)}${cloud(330, 404, 1.1, "#FFF8E6")}`,
  }),
  privacy: (p) => ({
    defs: lg(p + "fb", "#F6F2FF", "#B9A2FF") + lg(p + "gd", "#A98AF7", "#5A1CC4"),
    back: `<path d="M58 132L-10 10H150Z" fill="#fff" opacity=".14"/><path d="M58 132L20 40H110Z" fill="#fff" opacity=".12"/>
  <g transform="translate(58,150) rotate(-30)"><rect x="-14" y="0" width="28" height="78" rx="9" fill="url(#${p}fb)"/><path d="M-20-22H20L14 0H-14Z" fill="#E9E1FF"/><rect x="-5" y="22" width="10" height="16" rx="4" fill="#7A2FF0"/></g>
  <path d="M-10 372C90 346 300 346 410 368V440H-10Z" fill="url(#${p}gd)"/>`,
  }),
  kids: (p) => ({
    defs: lg(p + "pd", "#FFF2F8", "#FFB8D8") + lg(p + "gd", "#FFA8CF", "#C93578"),
    back: `${glow(84, 100, 44)}<g transform="translate(34,52) scale(4.2)"><path d="M7.3 7.5h9.4a4.8 4.8 0 0 1 4.8 4.8v1.1a3.9 3.9 0 0 1-7 2.4l-.6-.8h-3.8l-.6.8a3.9 3.9 0 0 1-7-2.4v-1.1a4.8 4.8 0 0 1 4.8-4.8Z" fill="url(#${p}pd)"/><path d="M7.6 10.6v3.2M6 12.2h3.2" stroke="#D63F86" stroke-width="1.1" stroke-linecap="round"/><circle cx="15.8" cy="11" r="1" fill="#D63F86"/><circle cx="17.8" cy="13" r="1" fill="#D63F86"/></g>
  ${stars(12, 400, 150, (x, y) => x > 80 && x < 320 && y > 60)}<path d="M-10 368C80 344 300 344 410 364V440H-10Z" fill="url(#${p}gd)"/>`,
  }),
};
/* rows and clock per moment */
const MROWS: Record<MomentKey, [AppKey, number][]> = {
  sleep: [["wa", 0], ["yt", 0], ["mp", 1]],
  focus: [["ig", 0], ["tt", 0], ["gm", 1]],
  after: [["sl", 0], ["tm", 0], ["gm", 0]],
  data: [["yt", 0], ["nf", 0], ["wa", 1]],
  roam: [["wa", 1], ["mp", 1], ["yt", 0]],
  privacy: [["fl", 0], ["ca", 0], ["we", 1]],
  kids: [["pz", 0], ["rc", 0], ["yt", 0]],
};
const MCLK: Record<MomentKey, string> = { sleep: "23:00", focus: "09:00", after: "18:00", data: "12:30", roam: "14:20", privacy: "10:00", kids: "16:00" };
const MDARK: Partial<Record<MomentKey, boolean>> = { sleep: true };

/* scene switch, mirrored for rtl/ltr */
const ssw = (p: string, on: number, x: number, y: number, rtl: boolean) => {
  const cx = rtl ? 28 : 12;
  return `<g class="ssw${on ? " on" : ""}" transform="translate(${x},${y})"><rect width="40" height="24" rx="12" class="tr"/><g class="kn"><circle cx="${cx}" cy="12" r="9" fill="url(#${p}kf)"/><circle class="kg" cx="${cx}" cy="12" r="9" fill="url(#${p}kn)"/><circle cx="${cx - 3}" cy="9" r="2.6" fill="#fff" opacity=".6"/></g></g>`;
};

/** A moment scene. m = [chip, title, body, mode label, footer label]. */
export function sceneSvg(k: MomentKey, lang: Locale, m: string[], rtl: boolean) {
  const d = rtl ? 1 : -1, p = "m" + k, dark = MDARK[k], c = C[k], dec = DECO[k](p);
  const txt = dark ? "#fff" : "#181720", rowBg = dark ? "#FFFFFF14" : "#F1EFFA";
  const rows = MROWS[k]
    .map(([a, on], i) => {
      const A = APPS[a];
      return `<g transform="translate(0,${-48 + i * 52})"><rect x="-92" y="-21" width="184" height="42" rx="13" fill="${rowBg}"/>
<rect x="${rtl ? 52 : -80}" y="-14" width="28" height="28" rx="8" fill="${A[1]}"/><g transform="translate(${rtl ? 55 : -77},-11) scale(.92)">${GLYPHS[a]}</g>
<text x="${44 * d}" y="4.5" class="tn" fill="${txt}">${appName(a, lang)}</text>${ssw(p, on, rtl ? -84 : 44, -12, rtl)}</g>`;
    })
    .join("");
  return `<svg viewBox="0 0 400 440" role="img" aria-label="${m[2]}"><defs>${lg(p + "bg", c[0], c[1])}${lg(p + "bd", "#4C4486", "#15112E")}
${rg(p + "kn", ["#9AF3C0", "#3DDC84", "#1FAE62"])}${rg(p + "kf", ["#FFA3B5", "#FF4D6D", "#D8264A"])}${dec.defs}</defs>
<rect width="400" height="440" fill="url(#${p}bg)"/>${dec.back}
<g transform="translate(200,232) rotate(${-5 * d})">
<rect x="-100" y="-150" width="220" height="340" rx="36" fill="#0B0826" opacity=".12"/><rect x="-105" y="-160" width="220" height="340" rx="36" fill="#0B0826" opacity=".14"/>
<rect x="-110" y="-170" width="220" height="340" rx="36" fill="url(#${p}bd)"/><rect x="-108.5" y="-168.5" width="217" height="337" rx="34.5" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/>
<rect x="-100" y="-160" width="200" height="320" rx="27" fill="${dark ? "#1C1745" : "#FCFBFF"}"/><circle cy="-147" r="4" fill="#0B0826"/>
<text y="-104" text-anchor="middle" class="clk" fill="${txt}">${MCLK[k]}</text><text y="-80" text-anchor="middle" class="tt" fill="${dark ? "#C9C2FF" : c[1]}">${m[3]}</text>
${rows}<rect x="-84" y="104" width="168" height="30" rx="15" fill="${dark ? "#FFFFFF1A" : c[2]}"/><text y="124" text-anchor="middle" class="ts" fill="${dark ? "#E6E2FF" : c[1]}">${m[4]}</text></g>
${dec.front || ""}</svg>`;
}

/** Hero sky: four layers on a 600x640 canvas (inner markup of the <svg>). */
export function skyInner() {
  const night = `<g class="sky" data-s="night"><rect width="600" height="640" fill="url(#hsn)"/>${glow(110, 120, 54)}<circle cx="110" cy="120" r="54" fill="url(#hmo)"/>${stars(40, 600, 260)}<path d="M-20 560C40 520 160 512 300 518 440 512 560 520 620 560V640H-20Z" fill="url(#hpl)"/></g>`;
  const morning = `<g class="sky" data-s="morning"><rect width="600" height="640" fill="url(#hsm)"/>${glow(500, 110, 48)}<circle cx="500" cy="110" r="48" fill="url(#hsu)"/>${cloud(40, 90, 1.1)}${cloud(420, 250, 0.8, "#E3F1FF")}<path d="M-20 560H620V640H-20Z" fill="url(#hdk)"/></g>`;
  const evening = `<g class="sky" data-s="evening"><rect width="600" height="640" fill="url(#hse)"/>${glow(110, 200, 56)}<circle cx="110" cy="200" r="56" fill="url(#hss)"/><path d="M-20 460C90 420 200 440 300 466 400 492 500 440 620 450V640H-20Z" fill="#F08A45"/><path d="M-20 540C130 500 300 530 420 538 510 544 570 520 620 524V640H-20Z" fill="#E16A2C"/></g>`;
  const day = `<g class="sky" data-s="day"><rect width="600" height="640" fill="url(#hsd)"/>${glow(100, 100, 44)}<circle cx="100" cy="100" r="44" fill="url(#hsu)"/>${cloud(430, 80, 1)}${cloud(30, 420, 0.9, "#EAF4FF")}${cloud(440, 470, 1.1)}</g>`;
  return `<defs>${lg("hsn", "#6B5CE7", "#2E2390")}${lg("hsm", "#8CC6FF", "#1D6FE0")}${lg("hse", "#FFB574", "#D9561F")}${lg("hsd", "#BFE0FF", "#4FA8FF")}${lg("hpl", "#A69CF7", "#5546D2")}${lg("hdk", "#A8D4FF", "#4A90EA")}
${rg("hmo", ["#fff", "#E2DDFF", "#ADA2F2"])}${rg("hsu", ["#FFFBEA", "#FFE58A", "#FFC94D"])}${rg("hss", ["#FFF6D8", "#FFD58A", "#FFAE52"])}</defs>${night}${morning}${evening}${day}`;
}

export const PLANE_PATH = "M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5z";
export const CALL_PATH = "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z";
export const PERM_PATHS = [
  "M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z",
  "M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Zm-7 9a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2a5 5 0 0 1-10 0Z",
  "M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9l-5 4V7a3 3 0 0 1 2-3Z",
  "M12 2.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM4 8h16v2h-5v12h-2v-6h-2v6H9V10H4Z",
];

/** Plural helper for {zero, one, two, other} forms with {n}. */
export const plural = (f: { zero: string; one: string; two: string; other: string }, n: number) =>
  n === 0 ? f.zero : n === 1 ? f.one : n === 2 ? f.two : f.other.replace("{n}", String(n));
