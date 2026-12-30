/* Reusable Interactive 2D SVG Diagram Engine (Organs, Cells, Plants, Circuits, Astronomy, Optics) */
import { playSfx } from '../audio.js';
import { tPlain } from '../store.js';

function wrap(vb, inner, cls = '') {
  return `<svg class="bd ${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
}

export function renderHeroSvg() {
  return wrap('0 0 420 250', `
    <rect x="12" y="12" width="396" height="226" rx="14" fill="none" stroke="#5b7fa8" stroke-width="2" stroke-dasharray="6 6" opacity=".6"/>
    <g transform="translate(106,120)">
      <ellipse rx="68" ry="24" fill="none" stroke="#8fd0f5" stroke-width="2.4" transform="rotate(-25)"/>
      <ellipse rx="68" ry="24" fill="none" stroke="#ffd257" stroke-width="2.4" transform="rotate(35)"/>
      <ellipse rx="68" ry="24" fill="none" stroke="#9be3ae" stroke-width="2.2" transform="rotate(90)"/>
      <circle r="12" fill="#ffd257"/>
      <circle cx="58" cy="-22" r="5.5" fill="#8fd0f5"/>
      <circle cx="-50" cy="-32" r="5" fill="#ffa294"/>
      <circle cx="0" cy="65" r="5" fill="#9be3ae"/>
    </g>
    <g transform="translate(218,48)">
      <line x1="-10" y1="70" x2="52" y2="52" stroke="#f6f2e6" stroke-width="3" stroke-linecap="round"/>
      <polygon points="72,8 28,92 116,92" fill="rgba(143,208,245,.2)" stroke="#f6f2e6" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="88" y1="40" x2="160" y2="22" stroke="#ff7f6e" stroke-width="3"/>
      <line x1="92" y1="48" x2="164" y2="40" stroke="#ffd257" stroke-width="3"/>
      <line x1="95" y1="56" x2="164" y2="58" stroke="#9be3ae" stroke-width="3"/>
      <line x1="100" y1="64" x2="160" y2="76" stroke="#8fd0f5" stroke-width="3"/>
      <line x1="104" y1="72" x2="152" y2="94" stroke="#c3a6ff" stroke-width="3"/>
    </g>
    <path d="M 32 208 Q 62 178 92 208 T 152 208 T 212 208" fill="none" stroke="#ffd257" stroke-width="3" stroke-linecap="round"/>
    <text x="234" y="186" class="tx w" font-size="16.5" font-weight="700">W = F × s</text>
    <text x="234" y="212" class="tx g" font-size="16" font-weight="700">v = f × λ</text>
    <text x="326" y="186" class="tx s" font-size="16" font-weight="700">V = I R</text>
    <text x="326" y="212" class="tx p" font-size="16" font-weight="700">F = m a</text>
    <text x="30" y="38" class="tx y bo" font-size="13.5">SCERT V · VI · VII · UPST</text>
  `);
}

const PRESET_THUMBS = {
  eco: () => wrap('0 0 140 96', `<circle cx="24" cy="24" r="11" fill="#ffd257"/><path d="M40 48 Q54 24 68 48 Q54 60 40 48Z" fill="#9be3ae"/><line x1="34" y1="30" x2="44" y2="38" stroke="#f6f2e6" stroke-width="2" stroke-dasharray="3 2"/><circle cx="88" cy="46" r="10" fill="#8fd0f5"/><line x1="68" y1="46" x2="78" y2="46" stroke="#ffd257" stroke-width="2.4"/><path d="M108 36 L128 46 L108 56 Z" fill="#ffa294"/><text x="16" y="84" class="tx w" font-size="10.5">CO₂ ↔ O₂ · Web</text>`),
  disease: () => wrap('0 0 140 96', `<circle cx="48" cy="46" r="20" fill="rgba(255,127,110,.3)" stroke="#ffa294" stroke-width="2.5"/><circle cx="48" cy="46" r="6" fill="#ffa294"/><path d="M98 20 L120 28 V48 C120 64 98 74 98 74 C98 74 76 64 76 48 V28 Z" fill="rgba(155,227,174,.25)" stroke="#9be3ae" stroke-width="2.4"/><path d="M90 46 L96 53 L108 38" fill="none" stroke="#9be3ae" stroke-width="3" stroke-linecap="round"/><text x="18" y="88" class="tx y" font-size="10.5">BCG · OPV · DPT</text>`),
  water: () => wrap('0 0 140 96', `<path d="M40 16 C40 16 18 44 18 59 C18 72 28 80 40 80 C52 80 62 72 62 59 C62 44 40 16 40 16 Z" fill="rgba(143,208,245,.45)" stroke="#8fd0f5" stroke-width="2.4"/><rect x="78" y="34" width="46" height="44" rx="4" fill="none" stroke="#f6f2e6" stroke-width="2"/><rect x="80" y="52" width="42" height="24" fill="rgba(143,208,245,.4)"/><rect x="86" y="45" width="14" height="12" rx="2" fill="#ffd257"/><circle cx="109" cy="68" r="5" fill="#ffa294"/><text x="77" y="25" class="tx w" font-size="10.5">H₂O · 0°/100°</text>`),
  seeds: () => wrap('0 0 140 96', `<ellipse cx="42" cy="60" rx="17" ry="11" fill="#dba21f" stroke="#ffd257" stroke-width="2"/><path d="M42 49 Q42 28 62 22 Q58 42 42 49Z" fill="#9be3ae"/><path d="M42 49 Q34 32 22 28 Q26 44 42 49Z" fill="#9be3ae"/><line x1="88" y1="22" x2="88" y2="76" stroke="#9be3ae" stroke-width="2.4"/><path d="M88 32 L112 22 M88 44 L116 36 M88 56 L112 50 M88 32 L72 22" stroke="#9be3ae" stroke-width="2"/><text x="72" y="88" class="tx y" font-size="10">Monocot · Dicot</text>`),
  sky: () => wrap('0 0 140 96', `<circle cx="38" cy="48" r="18" fill="#ffd257"/><circle cx="38" cy="48" r="26" fill="none" stroke="#f6f2e6" stroke-dasharray="3 4" opacity=".6"/><circle cx="64" cy="48" r="5.5" fill="#8fd0f5"/><circle cx="98" cy="36" r="14" fill="#13294a" stroke="#f6f2e6" stroke-width="2"/><path d="M98 22 A14 14 0 0 1 98 50 A8 14 0 0 0 98 22Z" fill="#f6f2e6"/><text x="14" y="88" class="tx s" font-size="10.5">3.84L km · ISRO</text>`),
  energy: () => wrap('0 0 140 96', `<circle cx="30" cy="28" r="11" fill="#ffd257"/><line x1="84" y1="78" x2="84" y2="36" stroke="#f6f2e6" stroke-width="3"/><path d="M84 36 L84 12 M84 36 L106 48 M84 36 L62 48" stroke="#8fd0f5" stroke-width="4" stroke-linecap="round"/><path d="M18 72 L34 58 L29 69 L44 64 L24 84 L29 72 Z" fill="#ffd257"/><text x="58" y="88" class="tx g" font-size="10">Solar · Wind · Hydro</text>`),
  senses: () => wrap('0 0 140 96', `<path d="M16 46 Q48 18 80 46 Q48 74 16 46 Z" fill="rgba(246,242,230,.18)" stroke="#f6f2e6" stroke-width="2.4"/><circle cx="48" cy="46" r="11" fill="#8fd0f5"/><circle cx="48" cy="46" r="5" fill="#13294a"/><path d="M98 26 C118 26 122 46 110 56 C102 62 102 72 96 70" fill="none" stroke="#ffd257" stroke-width="3" stroke-linecap="round"/><text x="16" y="88" class="tx w" font-size="10.5">5 Sense Organs</text>`),
  animals: () => wrap('0 0 140 96', `<circle cx="24" cy="34" r="9" fill="#ffd257"/><path d="M54 34 Q68 20 80 34 Q68 48 54 34Z" fill="#9be3ae"/><rect x="100" y="23" width="22" height="22" rx="10" fill="#8fd0f5"/><path d="M22 66 Q40 52 58 66 T94 66 T122 66" fill="none" stroke="#ffa294" stroke-width="3.2" stroke-linecap="round"/><text x="12" y="88" class="tx y" font-size="10">Egg→Larva→Pupa</text>`),
  cell: () => wrap('0 0 140 96', `<rect x="26" y="16" width="88" height="58" rx="14" fill="rgba(155,227,174,.22)" stroke="#9be3ae" stroke-width="2.5"/><rect x="33" y="23" width="74" height="44" rx="10" fill="none" stroke="#ffd257" stroke-width="1.5" stroke-dasharray="3 2"/><circle cx="58" cy="45" r="10" fill="#8fd0f5"/><ellipse cx="86" cy="40" rx="11" ry="6" fill="#ffa294"/><text x="20" y="88" class="tx g" font-size="10.5">Cell · Heart · Leaf</text>`),
  matter: () => wrap('0 0 140 96', `<circle cx="38" cy="42" r="18" fill="rgba(143,208,245,.28)" stroke="#8fd0f5" stroke-width="2"/><text x="38" y="46" text-anchor="middle" class="tx w bo" font-size="11">H₂O</text><circle cx="96" cy="34" r="14" fill="rgba(255,210,87,.3)" stroke="#ffd257" stroke-width="2"/><circle cx="88" cy="58" r="10" fill="rgba(255,162,148,.35)" stroke="#ffa294" stroke-width="2"/><text x="16" y="88" class="tx y" font-size="10">Acids · Metals · pH</text>`),
  units: () => wrap('0 0 140 96', `<rect x="16" y="26" width="108" height="26" rx="4" fill="rgba(255,210,87,.25)" stroke="#ffd257" stroke-width="2"/><path d="M30 26 V38 M44 26 V34 M58 26 V38 M72 26 V34 M86 26 V38 M100 26 V34 M114 26 V38" stroke="#ffd257" stroke-width="2"/><text x="18" y="74" class="tx s bo" font-size="12.5">m · kg · s · A · K</text><text x="26" y="88" class="tx w" font-size="10">7 Base SI Units</text>`),
  motion: () => wrap('0 0 140 96', `<line x1="16" y1="64" x2="124" y2="64" stroke="#f6f2e6" stroke-width="2"/><line x1="16" y1="64" x2="16" y2="16" stroke="#f6f2e6" stroke-width="2"/><line x1="16" y1="64" x2="112" y2="20" stroke="#ffd257" stroke-width="3"/><text x="18" y="84" class="tx y bo" font-size="11.5">v=u+at · F=ma</text>`),
  wave: () => wrap('0 0 140 96', `<line x1="12" y1="46" x2="128" y2="46" stroke="#5b7fa8" stroke-dasharray="3 3" stroke-width="1.5"/><path d="M12 46 Q27 16 42 46 T72 46 T102 46 T132 46" fill="none" stroke="#8fd0f5" stroke-width="3"/><text x="26" y="84" class="tx g bo" font-size="12">v = f × λ</text>`),
  force: () => wrap('0 0 140 96', `<line x1="12" y1="66" x2="128" y2="66" stroke="#f6f2e6" stroke-width="2"/><rect x="44" y="30" width="38" height="36" rx="4" fill="rgba(255,210,87,.35)" stroke="#ffd257" stroke-width="2.4"/><line x1="14" y1="48" x2="40" y2="48" stroke="#9be3ae" stroke-width="3"/><text x="22" y="84" class="tx w bo" font-size="11">W=F×s · P=W/t</text>`),
  grav: () => wrap('0 0 140 96', `<circle cx="44" cy="48" r="22" fill="rgba(143,208,245,.3)" stroke="#8fd0f5" stroke-width="2.2"/><text x="44" y="52" text-anchor="middle" class="tx w bo" font-size="11">9.8</text><rect x="86" y="22" width="38" height="50" rx="4" fill="none" stroke="#f6f2e6" stroke-width="2"/><rect x="88" y="42" width="34" height="28" fill="rgba(143,208,245,.35)"/><rect x="96" y="34" width="18" height="16" rx="2" fill="#ffd257"/><text x="20" y="88" class="tx y" font-size="10">g · Buoyancy</text>`),
  heat: () => wrap('0 0 140 96', `<rect x="34" y="14" width="16" height="48" rx="8" fill="none" stroke="#f6f2e6" stroke-width="2.2"/><circle cx="42" cy="68" r="11" fill="#ff7f6e" stroke="#f6f2e6" stroke-width="2"/><rect x="38" y="30" width="8" height="36" fill="#ff7f6e"/><text x="68" y="54" class="tx s bo" font-size="11">°C · °F · K</text><text x="68" y="72" class="tx y" font-size="9.5">Cond/Conv/Rad</text>`),
  elec: () => wrap('0 0 140 96', `<rect x="20" y="22" width="98" height="46" rx="6" fill="none" stroke="#8fd0f5" stroke-width="2.4"/><circle cx="118" cy="45" r="11" fill="rgba(255,210,87,.35)" stroke="#ffd257" stroke-width="2"/><text x="28" y="86" class="tx y bo" font-size="11.5">V=IR · H=I²Rt</text>`),
  mag: () => wrap('0 0 140 96', `<rect x="24" y="34" width="44" height="24" rx="3" fill="#ff7f6e" stroke="#f6f2e6" stroke-width="1.8"/><rect x="68" y="34" width="44" height="24" rx="3" fill="#8fd0f5" stroke="#f6f2e6" stroke-width="1.8"/><text x="41" y="50" class="tx k bo" font-size="13">N</text><text x="85" y="50" class="tx k bo" font-size="13">S</text><text x="24" y="86" class="tx g" font-size="10">Motor · Gen · EMI</text>`),
  light: () => wrap('0 0 140 96', `<polygon points="56,14 26,72 86,72" fill="rgba(143,208,245,.2)" stroke="#f6f2e6" stroke-width="2"/><line x1="8" y1="50" x2="40" y2="44" stroke="#f6f2e6" stroke-width="2.6"/><line x1="69" y1="38" x2="128" y2="24" stroke="#ff7f6e" stroke-width="2.6"/><line x1="73" y1="46" x2="128" y2="44" stroke="#ffd257" stroke-width="2.6"/><line x1="77" y1="54" x2="128" y2="64" stroke="#8fd0f5" stroke-width="2.6"/><text x="20" y="88" class="tx w" font-size="10.5">VIBGYOR · ∠i=∠r</text>`),
  chem: () => wrap('0 0 140 96', `<polygon points="44,16 58,16 66,64 36,64" fill="rgba(155,227,174,.25)" stroke="#9be3ae" stroke-width="2.2"/><path d="M98 18 C98 18 82 38 82 50 C82 58 90 64 98 64 C106 64 114 58 114 50 C114 38 98 18 98 18 Z" fill="rgba(255,127,110,.55)" stroke="#ffd257" stroke-width="2"/><text x="16" y="88" class="tx y" font-size="10">Physical / Chemical</text>`),
  nutrition: () => wrap('0 0 140 96', `<polygon points="70,12 22,74 118,74" fill="rgba(255,210,87,.22)" stroke="#ffd257" stroke-width="2.2"/><line x1="50" y1="38" x2="90" y2="38" stroke="#f6f2e6" stroke-width="1.6"/><line x1="36" y1="56" x2="104" y2="56" stroke="#9be3ae" stroke-width="1.6"/><text x="70" y="33" text-anchor="middle" class="tx p bo" font-size="8.5">Fat</text><text x="70" y="51" text-anchor="middle" class="tx s bo" font-size="8.5">Protein</text><text x="70" y="69" text-anchor="middle" class="tx g bo" font-size="8.5">Carb · Vit</text><text x="18" y="89" class="tx w" font-size="10">Balanced Diet</text>`),
  skeleton: () => wrap('0 0 140 96', `<circle cx="70" cy="24" r="11" fill="none" stroke="#f6f2e6" stroke-width="2.4"/><line x1="70" y1="35" x2="70" y2="62" stroke="#f6f2e6" stroke-width="3"/><line x1="46" y1="42" x2="94" y2="42" stroke="#8fd0f5" stroke-width="2.8"/><circle cx="46" cy="42" r="4" fill="#ffd257"/><circle cx="94" cy="42" r="4" fill="#ffd257"/><line x1="70" y1="62" x2="54" y2="78" stroke="#f6f2e6" stroke-width="2.5"/><line x1="70" y1="62" x2="86" y2="78" stroke="#f6f2e6" stroke-width="2.5"/><text x="18" y="90" class="tx y" font-size="10">Joints · Skeleton</text>`),
  flower: () => wrap('0 0 140 96', `<circle cx="70" cy="26" r="11" fill="rgba(255,162,148,.7)"/><circle cx="52" cy="42" r="11" fill="rgba(255,162,148,.7)"/><circle cx="88" cy="42" r="11" fill="rgba(255,162,148,.7)"/><circle cx="58" cy="58" r="11" fill="rgba(255,162,148,.7)"/><circle cx="82" cy="58" r="11" fill="rgba(255,162,148,.7)"/><circle cx="70" cy="43" r="9" fill="#ffd257"/><line x1="70" y1="62" x2="70" y2="78" stroke="#9be3ae" stroke-width="3"/><text x="16" y="90" class="tx g" font-size="10">Calyx · Corolla</text>`),
  mixtures: () => wrap('0 0 140 96', `<polygon points="34,16 74,16 58,46 58,72 50,72 50,46" fill="rgba(143,208,245,.25)" stroke="#8fd0f5" stroke-width="2.2"/><circle cx="54" cy="26" r="3" fill="#ffd257"/><circle cx="48" cy="34" r="3" fill="#ffa294"/><circle cx="60" cy="32" r="3" fill="#9be3ae"/><rect x="86" y="38" width="34" height="34" rx="4" fill="none" stroke="#f6f2e6" stroke-width="2"/><rect x="88" y="54" width="30" height="16" fill="rgba(143,208,245,.45)"/><text x="20" y="90" class="tx s" font-size="10">Filter · Distil</text>`),
  lifestyle: () => wrap('0 0 140 96', `<rect x="20" y="20" width="100" height="52" rx="10" fill="rgba(155,227,174,.14)" stroke="#9be3ae" stroke-width="2"/><polyline points="26,48 48,48 56,28 66,64 74,40 82,48 114,48" fill="none" stroke="#ffd257" stroke-width="2.6" stroke-linejoin="round"/><text x="20" y="88" class="tx y" font-size="10">BMI · BP · HDL</text>`),
  farming: () => wrap('0 0 140 96', `<line x1="20" y1="68" x2="120" y2="68" stroke="#b98a4e" stroke-width="4"/><path d="M50 68 V36 Q50 20 70 20" fill="none" stroke="#9be3ae" stroke-width="3"/><path d="M50 48 Q72 44 82 28 Q64 26 50 48Z" fill="#9be3ae"/><circle cx="88" cy="34" r="10" fill="rgba(255,210,87,.35)" stroke="#ffd257" stroke-width="2" stroke-dasharray="3 2"/><text x="16" y="88" class="tx g" font-size="10">Layering · Graft</text>`),
  digestion: () => wrap('0 0 140 96', `<path d="M50 14 V34 Q50 48 68 48 Q84 48 80 62 Q76 74 58 72" fill="none" stroke="#ffa294" stroke-width="5" stroke-linecap="round"/><ellipse cx="70" cy="48" rx="16" ry="11" fill="rgba(255,162,148,.3)" stroke="#ffd257" stroke-width="2"/><path d="M98 20 Q114 34 106 54 Q96 64 98 72" fill="none" stroke="#8fd0f5" stroke-width="2.8"/><text x="18" y="89" class="tx w" font-size="10">Gut · Lungs</text>`),
  heart: () => wrap('0 0 140 96', `<path d="M54 32 C42 18 20 28 28 48 C34 62 54 74 54 74 C54 74 74 62 80 48 C88 28 66 18 54 32 Z" fill="rgba(255,127,110,.55)" stroke="#ffa294" stroke-width="2.2"/><ellipse cx="102" cy="44" rx="10" ry="16" fill="rgba(143,208,245,.32)" stroke="#8fd0f5" stroke-width="2"/><ellipse cx="118" cy="44" rx="8" ry="14" fill="rgba(155,227,174,.28)" stroke="#9be3ae" stroke-width="1.8"/><text x="14" y="90" class="tx p" font-size="10">Heart · Kidney</text>`),
  eclipse: () => wrap('0 0 140 96', `<circle cx="28" cy="44" r="16" fill="#ffd257"/><circle cx="74" cy="44" r="6" fill="#f6f2e6"/><circle cx="108" cy="44" r="11" fill="#8fd0f5"/><polygon points="74,38 108,35 108,53 74,50" fill="rgba(10,20,38,.7)"/><text x="14" y="86" class="tx y" font-size="10">Solar · Lunar</text>`),
  waste: () => wrap('0 0 140 96', `<rect x="26" y="30" width="28" height="42" rx="4" fill="rgba(155,227,174,.35)" stroke="#9be3ae" stroke-width="2.2"/><rect x="82" y="30" width="28" height="42" rx="4" fill="rgba(143,208,245,.32)" stroke="#8fd0f5" stroke-width="2.2"/><path d="M58 24 A18 18 0 0 1 78 24" fill="none" stroke="#ffd257" stroke-width="2.4"/><text x="40" y="55" text-anchor="middle" class="tx g bo" font-size="9">Bio</text><text x="96" y="55" text-anchor="middle" class="tx s bo" font-size="8.5">3R</text><text x="18" y="88" class="tx y" font-size="10">Biogas · 3R</text>`),
  foodsafe: () => wrap('0 0 140 96', `<path d="M70 14 L106 26 V48 C106 66 70 78 70 78 C70 78 34 66 34 48 V26 Z" fill="rgba(155,227,174,.25)" stroke="#9be3ae" stroke-width="2.4"/><path d="M54 46 L65 57 L88 34" fill="none" stroke="#ffd257" stroke-width="3.6" stroke-linecap="round"/><text x="16" y="91" class="tx g" font-size="9.5">Pure · Pasteurise</text>`)
};

export function renderThumb(kind) {
  return (PRESET_THUMBS[kind] || PRESET_THUMBS.eco)();
}

/**
 * Interactive diagramLab with clickable SVG hotspots.
 * spec = { viewBox, svg, hotspots: [{ id, x, y, r, color, label, info }] }
 */
export function mountDiagramLab(el, spec) {
  let active = spec.hotspots?.[0]?.id || null;

  function draw() {
    const hsSvg = (spec.hotspots || []).map((h, i) => {
      const isOn = h.id === active;
      return `<g class="hotspot" data-hid="${h.id}" tabindex="0" role="button" aria-label="${tPlain(h.label)}">
        <circle cx="${h.x}" cy="${h.y}" r="${(h.r || 16) + (isOn ? 6 : 0)}" fill="${isOn ? 'rgba(255,210,87,.35)' : 'rgba(246,242,230,.12)'}" stroke="${isOn ? '#ffd257' : '#f6f2e6'}" stroke-width="${isOn ? 3 : 1.8}" ${isOn ? 'class="pulse-svg"' : ''}/>
        <text x="${h.x}" y="${h.y + 5}" text-anchor="middle" class="tx ${isOn ? 'y' : 'w'} bo" font-size="12.5">${i + 1}</text>
      </g>`;
    }).join('');

    const cur = (spec.hotspots || []).find(h => h.id === active);
    const body = spec.svg || renderThumb(spec.preset || 'eco').replace(/<\/?svg[^>]*>/g, '');
    el.innerHTML = `
      ${wrap(spec.viewBox || '0 0 420 200', `${body}${hsSvg}`)}
      ${cur ? `<div class="diag-info"><b>${tPlain(cur.label)}</b> — ${tPlain(cur.info)}</div>` : ''}
      ${spec.hotspots?.length ? `<div class="stage-hint">നമ്പറുകളിൽ ടാപ്പ് ചെയ്ത് ഓരോ ഭാഗവും മനസ്സിലാക്കൂ (Tap numbered hotspots)</div>` : ''}
    `;

    el.querySelectorAll('.hotspot').forEach(node => {
      node.addEventListener('click', () => {
        active = node.dataset.hid;
        playSfx('tap');
        draw();
      });
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); node.click(); }
      });
    });
  }

  draw();
}
