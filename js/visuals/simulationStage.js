/* Reusable Interactive Physics / Chemistry / Biology Simulation Stage (Sliders, Switches, Live Formulas) */
import { playSfx } from '../audio.js';

function svgWrap(vb, inner) {
  return `<svg class="bd" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
}

const SIM_LIBRARY = {
  eco: {
    defaults: { hour: 12 },
    controls: s => `<label>സമയം / Time <input type="range" data-k="hour" min="0" max="24" value="${s.hour}"><span class="val">${String(s.hour).padStart(2,'0')}:00</span></label>`,
    render: s => {
      const day = s.hour >= 6 && s.hour <= 18;
      const sunAmt = day ? Math.sin(((s.hour - 6) / 12) * Math.PI) : 0;
      const sunX = day ? 40 + ((s.hour - 6) / 12) * 340 : 350;
      const sunY = day ? 140 - sunAmt * 102 : 42;
      return svgWrap('0 0 420 198', `
        <rect x="0" y="0" width="420" height="198" fill="${day ? '#1d3a5f' : '#0f2038'}"/>
        <line x1="16" y1="154" x2="404" y2="154" stroke="#9be3ae" stroke-width="2.5"/>
        <circle cx="${sunX}" cy="${sunY}" r="${day ? 20 : 14}" fill="${day ? '#ffd257' : '#f6f2e6'}"/>
        ${day ? '' : `<circle cx="${sunX + 6}" cy="${sunY - 4}" r="12" fill="#0f2038"/>`}
        <rect x="196" y="100" width="18" height="54" rx="3" fill="#b98a4e"/>
        <circle cx="205" cy="82" r="34" fill="rgba(95,208,138,.45)" stroke="#9be3ae" stroke-width="2.5"/>
        <text x="64" y="90" class="tx ${day ? 's' : 'p'} bo" font-size="15">${day ? 'CO₂ →' : 'O₂ →'}</text>
        <text x="278" y="90" class="tx ${day ? 'g' : 'p'} bo" font-size="15">${day ? '→ O₂' : '→ CO₂'}</text>
        <line x1="122" y1="86" x2="164" y2="86" stroke="${day ? '#8fd0f5' : '#ffa294'}" stroke-width="3"/>
        <line x1="244" y1="86" x2="274" y2="86" stroke="${day ? '#9be3ae' : '#ffa294'}" stroke-width="3"/>
        <text x="210" y="180" text-anchor="middle" class="tx y bo" font-size="12.5">${day ? 'പ്രകാശസംശ്ലേഷണം: CO₂ → O₂ (Day)' : 'രാത്രി: ശ്വസനം മാത്രം O₂ → CO₂ (Night)'}</text>
      `);
    }
  },
  disease: {
    defaults: { age: 0 },
    controls: s => `<label>പ്രായം / Age <input type="range" data-k="age" min="0" max="5" value="${s.age}"><span class="val">${['Birth','6-14w','9-12m','16-24m','5-6y','10-16y'][s.age]}</span></label>`,
    render: s => {
      const stages = [
        ['ജനനസമയത്ത് (Birth)', 'BCG · OPV-0 · Hep-B', 'ക്ഷയം, പോളിയോ, ഹെപ്പറ്റൈറ്റിസ് ബി'],
        ['6, 10, 14 ആഴ്ച', 'OPV · Penta · fIPV · RVV · PCV', 'റോട്ടാവൈറസ്, ഡിഫ്തീരിയ, പെർട്ടൂസിസ്'],
        ['9–12 മാസം', 'MR-1 · PCV Booster · JE', 'മീസിൽസ് - റുബെല്ല (MR)'],
        ['16–24 മാസം', 'MR-2 · DPT Booster-1 · OPV', 'ബൂസ്റ്റർ ഡോസ് പ്രതിരോധം'],
        ['5–6 വയസ്സ്', 'DPT Booster-2', 'ഡിഫ്തീരിയ, പെർട്ടൂസിസ്, ടെറ്റനസ്'],
        ['10 & 16 വയസ്സ്', 'Td', 'കൗമാര പ്രതിരോധ കുത്തിവയ്പ്പ്']
      ];
      const cur = stages[s.age];
      const bars = stages.map((_, i) => `<rect x="${26 + i * 62}" y="${i <= s.age ? 42 : 68}" width="46" height="${i <= s.age ? 42 : 16}" rx="6" fill="${i === s.age ? '#ffd257' : (i < s.age ? '#9be3ae' : '#3a608c')}"/><text x="${49 + i * 62}" y="69" text-anchor="middle" class="tx ${i <= s.age ? 'k' : 'w'} bo" font-size="11">${['0','6w','9m','16m','5y','10y'][i]}</text>`).join('');
      return svgWrap('0 0 420 194', `
        <text x="210" y="24" text-anchor="middle" class="tx s bo" font-size="13.5">SCERT V · National Vaccination Schedule</text>
        ${bars}
        <rect x="26" y="100" width="368" height="78" rx="10" fill="rgba(19,41,74,.68)" stroke="#ffd257" stroke-width="2"/>
        <text x="210" y="124" text-anchor="middle" class="tx y bo" font-size="14.5">${cur[0]}</text>
        <text x="210" y="148" text-anchor="middle" class="tx g bo" font-size="15.5">${cur[1]}</text>
        <text x="210" y="168" text-anchor="middle" class="tx w" font-size="12">${cur[2]}</text>
      `);
    }
  },
  water: {
    defaults: { temp: 25 },
    controls: s => `<label>താപനില / Temp <input type="range" data-k="temp" min="-15" max="125" value="${s.temp}"><span class="val">${s.temp}°C</span></label>`,
    render: s => {
      const state = s.temp <= 0 ? 'ഖരം / Ice (Solid)' : (s.temp >= 100 ? 'വാതകം / Steam (Gas)' : 'ദ്രാവകം / Water (Liquid)');
      const col = s.temp <= 0 ? '#8fd0f5' : (s.temp >= 100 ? '#ffa294' : '#9be3ae');
      const pts = Array.from({ length: 12 }, (_, i) => {
        const x = s.temp <= 0 ? 162 + (i % 4) * 32 : (s.temp < 100 ? 148 + ((i * 37) % 120) : 132 + ((i * 53) % 156));
        const y = s.temp <= 0 ? 78 + Math.floor(i / 4) * 28 : (s.temp < 100 ? 92 + ((i * 23) % 58) : 28 + ((i * 41) % 116));
        return `<circle cx="${x}" cy="${y}" r="8" fill="${col}" stroke="#142c4c" stroke-width="1.5"/>`;
      }).join('');
      const h = Math.max(10, ((s.temp + 15) / 140) * 98);
      return svgWrap('0 0 420 194', `
        <rect x="44" y="22" width="22" height="114" rx="11" fill="none" stroke="#f6f2e6" stroke-width="2.4"/>
        <circle cx="55" cy="146" r="18" fill="${s.temp >= 100 ? '#ff7f6e' : (s.temp <= 0 ? '#8fd0f5' : '#ffd257')}" stroke="#f6f2e6" stroke-width="2"/>
        <rect x="50" y="${Math.max(28, 128 - h)}" width="10" height="${h + 18}" fill="${s.temp >= 100 ? '#ff7f6e' : (s.temp <= 0 ? '#8fd0f5' : '#ffd257')}"/>
        <text x="55" y="182" text-anchor="middle" class="tx y bo" font-size="13.5">${s.temp}°C</text>
        <rect x="120" y="22" width="180" height="138" rx="8" fill="rgba(255,255,255,.05)" stroke="#f6f2e6" stroke-width="2.2"/>
        ${s.temp > 0 && s.temp < 100 ? '<rect x="122" y="84" width="176" height="74" fill="rgba(143,208,245,.25)"/>' : ''}
        ${pts}
        <text x="210" y="183" text-anchor="middle" class="tx g bo" font-size="13.5">${state}</text>
        <text x="358" y="64" text-anchor="middle" class="tx w" font-size="11.5">Freeze: 0°C</text>
        <text x="358" y="86" text-anchor="middle" class="tx p" font-size="11.5">Boil: 100°C</text>
        <text x="358" y="114" text-anchor="middle" class="tx s" font-size="11.5">${s.temp + 273} K</text>
      `);
    }
  },
  seeds: {
    defaults: { w: 1, a: 1, t: 1, l: 0 },
    controls: s => [['w','💧 Water'],['a','🌬 Air'],['t','☀ Warmth'],['l','💡 Light']].map(([k, lbl]) => `<button type="button" class="bd-pill ${s[k] ? 'on' : ''}" data-tog="${k}">${lbl}: ${s[k] ? 'ON' : 'OFF'}</button>`).join(''),
    render: s => {
      const ok = s.w && s.a && s.t;
      return svgWrap('0 0 420 194', `
        <rect x="38" y="126" width="344" height="44" rx="6" fill="rgba(185,138,78,.42)" stroke="#b98a4e" stroke-width="2"/>
        <ellipse cx="176" cy="126" rx="22" ry="13" fill="#dba21f" stroke="#ffd257" stroke-width="2"/>
        ${ok ? `<path d="M176 113 Q176 60 212 38 Q204 70 176 88 Z" fill="#9be3ae" stroke="#13724a" stroke-width="1.5"/>
          <path d="M176 90 Q150 62 132 60 Q144 82 176 96 Z" fill="#9be3ae" stroke="#13724a" stroke-width="1.5"/>
          <path d="M176 138 Q164 156 144 164 M176 138 Q188 158 208 164 M176 138 L176 166" fill="none" stroke="#f6f2e6" stroke-width="2.4"/>`
          : `<text x="220" y="96" class="tx p bo" font-size="13.5">മുളയ്ക്കുന്നില്ല (Needs W+A+T)</text>`}
        <text x="210" y="26" text-anchor="middle" class="tx ${ok ? 'g' : 'y'} bo" font-size="14">${ok ? 'വിത്ത് മുളയ്ക്കുന്നു! (Light NOT required!)' : 'ജലം + വായു + അനുയോജ്യമായ താപം'}</text>
      `);
    }
  },
  sky: {
    defaults: { day: 14 },
    controls: s => `<label>ചന്ദ്രദിവസം / Lunar Day <input type="range" data-k="day" min="0" max="29" value="${s.day}"><span class="val">Day ${s.day}</span></label>`,
    render: s => {
      const ang = (s.day / 29.5) * Math.PI * 2;
      const mx = 140 + Math.cos(ang) * 72, my = 96 - Math.sin(ang) * 56;
      const illum = Math.round(((1 - Math.cos(ang)) / 2) * 100);
      const ph = s.day < 2 || s.day > 27 ? 'അമാവാസി (New Moon)' : s.day < 7 ? 'വളരുന്ന ചന്ദ്രക്കല' : s.day < 10 ? 'പ്രഥമ പാദം' : s.day < 13 ? 'വളരുന്ന ഗിബ്ബസ്' : s.day < 16 ? 'പൗർണ്ണമി (Full Moon)' : s.day < 22 ? 'ക്ഷയിക്കുന്ന ഗിബ്ബസ്' : s.day < 25 ? 'അന്ത്യപാദം' : 'ക്ഷയിക്കുന്ന ചന്ദ്രക്കല';
      return svgWrap('0 0 420 194', `
        <text x="24" y="98" class="tx y bo" font-size="18" text-anchor="middle">☀</text>
        <ellipse cx="140" cy="96" rx="72" ry="56" fill="none" stroke="#5b7fa8" stroke-dasharray="4 4" stroke-width="1.8"/>
        <circle cx="140" cy="96" r="18" fill="#8fd0f5" stroke="#f6f2e6" stroke-width="2"/>
        <text x="140" y="100" text-anchor="middle" class="tx k bo" font-size="10">Earth</text>
        <circle cx="${mx}" cy="${my}" r="10" fill="#f6f2e6" stroke="#ffd257" stroke-width="2"/>
        <rect x="262" y="24" width="136" height="136" rx="14" fill="#0e2038" stroke="#5b7fa8" stroke-width="2"/>
        <circle cx="330" cy="82" r="35" fill="#233c5d" stroke="#f6f2e6" stroke-width="1.6"/>
        <clipPath id="moonClip"><circle cx="330" cy="82" r="34"/></clipPath>
        <circle cx="${330 + (s.day < 15 ? 36 - illum * 0.36 : -36 + illum * 0.36)}" cy="82" r="35" fill="#ffd257" opacity="${illum > 4 ? 0.92 : 0.08}" clip-path="url(#moonClip)"/>
        <text x="330" y="142" text-anchor="middle" class="tx y bo" font-size="14">${illum}% lit</text>
        <text x="210" y="182" text-anchor="middle" class="tx g bo" font-size="13.5">${ph} · 3.84 Lakh km</text>
      `);
    }
  },
  energy: {
    defaults: { height: 70, flow: 65 },
    controls: s => `
      <label>ഉയരം (h) <input type="range" data-k="height" min="10" max="100" value="${s.height}"><span class="val">${s.height}m</span></label>
      <label>ഒഴുക്ക് (Flow) <input type="range" data-k="flow" min="0" max="100" value="${s.flow}"><span class="val">${s.flow}%</span></label>`,
    render: s => {
      const kw = Math.round(s.height * s.flow * 0.12);
      return svgWrap('0 0 420 194', `
        <rect x="28" y="${120 - s.height * 0.85}" width="92" height="${s.height * 0.85 + 26}" fill="rgba(143,208,245,.45)" stroke="#8fd0f5" stroke-width="2"/>
        <polygon points="120,24 148,146 120,146" fill="#b98a4e" stroke="#f6f2e6" stroke-width="2"/>
        <path d="M126 116 L218 138" stroke="#8fd0f5" stroke-width="${3 + s.flow / 18}" stroke-linecap="round"/>
        <circle cx="232" cy="138" r="24" fill="rgba(255,210,87,.22)" stroke="#ffd257" stroke-width="2.5"/>
        <path d="M232 114 V162 M208 138 H256 M215 121 L249 155 M249 121 L215 155" stroke="#ffd257" stroke-width="2.3"/>
        <line x1="256" y1="138" x2="310" y2="138" stroke="#9be3ae" stroke-width="3"/>
        <rect x="310" y="116" width="52" height="44" rx="6" fill="rgba(155,227,174,.25)" stroke="#9be3ae" stroke-width="2"/>
        <text x="336" y="143" text-anchor="middle" class="tx g bo" font-size="12">GEN</text>
        <circle cx="336" cy="56" r="22" fill="${kw > 150 ? 'rgba(255,210,87,.88)' : 'rgba(255,210,87,.28)'}" stroke="#ffd257" stroke-width="2.2"/>
        <line x1="336" y1="78" x2="336" y2="116" stroke="#ffd257" stroke-width="2.5"/>
        <text x="210" y="26" text-anchor="middle" class="tx y bo" font-size="14">PE → KE → Electrical: ${kw} MW</text>
        <text x="210" y="182" text-anchor="middle" class="tx w" font-size="12">സ്ഥിതികോർജം → ഗതികോർജം → വൈദ്യുതോർജം</text>
      `);
    }
  },
  senses: {
    defaults: { eyePos: 'front' },
    controls: s => `
      <button type="button" class="bd-pill ${s.eyePos==='front'?'on':''}" data-set="eyePos:front">കടുവ / Front</button>
      <button type="button" class="bd-pill ${s.eyePos==='side'?'on':''}" data-set="eyePos:side">മാൻ / Sides</button>`,
    render: s => {
      const f = s.eyePos === 'front';
      return svgWrap('0 0 420 194', `
        <circle cx="210" cy="116" r="34" fill="rgba(255,210,87,.22)" stroke="#ffd257" stroke-width="2.4"/>
        ${f ? `<circle cx="196" cy="88" r="6" fill="#f6f2e6"/><circle cx="224" cy="88" r="6" fill="#f6f2e6"/>
          <polygon points="196,86 120,24 270,24" fill="rgba(143,208,245,.24)" stroke="#8fd0f5" stroke-width="1.5"/>
          <polygon points="224,86 150,24 300,24" fill="rgba(155,227,174,.24)" stroke="#9be3ae" stroke-width="1.5"/>
          <text x="210" y="42" text-anchor="middle" class="tx y bo" font-size="13">Binocular Overlap (Exact Distance)</text>
          <text x="210" y="180" text-anchor="middle" class="tx g bo" font-size="13">കടുവ, സിംഹം — ഇരയുടെ അകലം കൃത്യമായി അറിയാം</text>`
        : `<circle cx="176" cy="108" r="6" fill="#f6f2e6"/><circle cx="244" cy="108" r="6" fill="#f6f2e6"/>
          <polygon points="176,108 74,26 176,164" fill="rgba(143,208,245,.22)" stroke="#8fd0f5" stroke-width="1.5"/>
          <polygon points="244,108 346,26 244,164" fill="rgba(155,227,174,.22)" stroke="#9be3ae" stroke-width="1.5"/>
          <text x="210" y="42" text-anchor="middle" class="tx s bo" font-size="13">Wide Panoramic View (~310°)</text>
          <text x="210" y="180" text-anchor="middle" class="tx g bo" font-size="13">മാൻ, മുയൽ — ശത്രുക്കളെ ഇരുവശത്തും കാണാം</text>`}
      `);
    }
  },
  units: {
    defaults: { m: 2.5 },
    controls: s => `<label>നീളം / Length (m) <input type="range" data-k="m" min="0.5" max="10" step="0.5" value="${s.m}"><span class="val">${s.m} m</span></label>`,
    render: s => svgWrap('0 0 420 190', `
      <rect x="26" y="34" width="${Math.max(24, s.m * 36)}" height="26" rx="4" fill="#ffd257"/>
      <line x1="26" y1="72" x2="390" y2="72" stroke="#f6f2e6" stroke-width="2"/>
      ${[0,2,4,6,8,10].map(v => `<text x="${26+v*36}" y="90" text-anchor="middle" class="tx w" font-size="11">${v}m</text>`).join('')}
      <rect x="24" y="108" width="116" height="58" rx="8" fill="rgba(143,208,245,.2)" stroke="#8fd0f5" stroke-width="1.8"/>
      <text x="82" y="135" text-anchor="middle" class="tx s bo" font-size="16">${s.m * 100} cm</text>
      <text x="82" y="154" text-anchor="middle" class="tx w" font-size="11">× 100 (centi)</text>
      <rect x="152" y="108" width="116" height="58" rx="8" fill="rgba(155,227,174,.2)" stroke="#9be3ae" stroke-width="1.8"/>
      <text x="210" y="135" text-anchor="middle" class="tx g bo" font-size="16">${s.m * 1000} mm</text>
      <text x="210" y="154" text-anchor="middle" class="tx w" font-size="11">× 1000 (milli)</text>
      <rect x="280" y="108" width="116" height="58" rx="8" fill="rgba(255,162,148,.2)" stroke="#ffa294" stroke-width="1.8"/>
      <text x="338" y="135" text-anchor="middle" class="tx p bo" font-size="14.5">${(s.m / 1000).toFixed(4)} km</text>
      <text x="338" y="154" text-anchor="middle" class="tx w" font-size="11">÷ 1000 (kilo)</text>
    `)
  },
  motion: {
    defaults: { u: 2, a: 2, t: 4 },
    controls: s => `
      <label>u <input type="range" data-k="u" min="0" max="10" value="${s.u}"><span class="val">${s.u} m/s</span></label>
      <label>a <input type="range" data-k="a" min="0" max="6" value="${s.a}"><span class="val">${s.a} m/s²</span></label>
      <label>t <input type="range" data-k="t" min="1" max="8" value="${s.t}"><span class="val">${s.t} s</span></label>`,
    render: s => {
      const v = s.u + s.a * s.t;
      const dist = s.u * s.t + 0.5 * s.a * s.t * s.t;
      const gx = 232, gy = 148, gw = 158, gh = 110;
      const maxV = Math.max(20, v);
      const y0 = gy - (s.u / maxV) * gh, y1 = gy - (v / maxV) * gh, x1 = gx + (s.t / 8) * gw;
      return svgWrap('0 0 420 194', `
        <line x1="20" y1="88" x2="205" y2="88" stroke="#f6f2e6" stroke-width="2"/>
        <rect x="${22 + Math.min(130, dist * 0.72)}" y="60" width="44" height="22" rx="5" fill="#ffd257"/>
        <circle cx="${32 + Math.min(130, dist * 0.72)}" cy="84" r="6" fill="#8fd0f5"/>
        <circle cx="${56 + Math.min(130, dist * 0.72)}" cy="84" r="6" fill="#8fd0f5"/>
        <text x="20" y="34" class="tx y bo" font-size="14">v = u + at = ${v} m/s</text>
        <text x="20" y="122" class="tx g bo" font-size="14">s = ut + ½at² = ${dist.toFixed(1)} m</text>
        <text x="20" y="148" class="tx s" font-size="12">v² = u² + 2as = ${v * v}</text>
        <line x1="${gx}" y1="${gy}" x2="${gx+gw}" y2="${gy}" stroke="#f6f2e6" stroke-width="2"/>
        <line x1="${gx}" y1="${gy}" x2="${gx}" y2="${gy-gh}" stroke="#f6f2e6" stroke-width="2"/>
        <polygon points="${gx},${gy} ${gx},${y0} ${x1},${y1} ${x1},${gy}" fill="rgba(155,227,174,.25)"/>
        <line x1="${gx}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#ffd257" stroke-width="3"/>
        <text x="${gx+gw/2}" y="${gy+18}" text-anchor="middle" class="tx w" font-size="11.5">Time (t) → Area = s</text>
      `);
    }
  },
  wave: {
    defaults: { freq: 3, amp: 28 },
    controls: s => `
      <label>Freq (f) <input type="range" data-k="freq" min="1" max="7" value="${s.freq}"><span class="val">${s.freq*100} Hz</span></label>
      <label>Amp <input type="range" data-k="amp" min="10" max="44" value="${s.amp}"><span class="val">${s.amp}</span></label>`,
    render: s => {
      let d = 'M 20 96';
      for (let x = 20; x <= 400; x += 4) d += ` L ${x} ${(96 - Math.sin(((x - 20) / 380) * s.freq * Math.PI * 2) * s.amp).toFixed(1)}`;
      return svgWrap('0 0 420 194', `
        <line x1="20" y1="96" x2="400" y2="96" stroke="#5b7fa8" stroke-dasharray="4 4" stroke-width="1.5"/>
        <path d="${d}" fill="none" stroke="#8fd0f5" stroke-width="3.2"/>
        <text x="210" y="28" text-anchor="middle" class="tx y bo" font-size="13.5">Pitch ∝ f (${s.freq*100} Hz) · Loudness ∝ Amp²</text>
        <text x="210" y="176" text-anchor="middle" class="tx g bo" font-size="14">v = 340 m/s → λ = v / f = ${(340 / (s.freq * 100)).toFixed(2)} m</text>
      `);
    }
  },
  force: {
    defaults: { f: 20, s: 5, t: 4 },
    controls: s => `
      <label>F (N) <input type="range" data-k="f" min="5" max="50" step="5" value="${s.f}"><span class="val">${s.f} N</span></label>
      <label>s (m) <input type="range" data-k="s" min="1" max="10" value="${s.s}"><span class="val">${s.s} m</span></label>
      <label>t (s) <input type="range" data-k="t" min="1" max="10" value="${s.t}"><span class="val">${s.t} s</span></label>`,
    render: s => {
      const w = s.f * s.s, p = (w / s.t).toFixed(1), bx = 56 + s.s * 24;
      return svgWrap('0 0 420 194', `
        <line x1="20" y1="124" x2="400" y2="124" stroke="#f6f2e6" stroke-width="2.4"/>
        <rect x="44" y="82" width="44" height="42" rx="4" fill="none" stroke="#5b7fa8" stroke-dasharray="4 4" stroke-width="2"/>
        <rect x="${bx}" y="82" width="44" height="42" rx="4" fill="rgba(255,210,87,.35)" stroke="#ffd257" stroke-width="2.4"/>
        <line x1="88" y1="103" x2="${bx - 6}" y2="103" stroke="#9be3ae" stroke-width="3.5"/>
        <text x="210" y="34" text-anchor="middle" class="tx y bo" font-size="16">W = F × s = ${w} J</text>
        <text x="210" y="58" text-anchor="middle" class="tx s bo" font-size="15">P = W / t = ${p} W</text>
        <text x="210" y="176" text-anchor="middle" class="tx w" font-size="12">1 HP = 746 W · 1 kWh = 3.6 × 10⁶ J</text>
      `);
    }
  },
  grav: {
    defaults: { planet: 'earth', mass: 10 },
    controls: s => `
      <button type="button" class="bd-pill ${s.planet==='earth'?'on':''}" data-set="planet:earth">Earth (9.8)</button>
      <button type="button" class="bd-pill ${s.planet==='moon'?'on':''}" data-set="planet:moon">Moon (1.6)</button>
      <button type="button" class="bd-pill ${s.planet==='jup'?'on':''}" data-set="planet:jup">Jupiter (24.8)</button>
      <label>Mass <input type="range" data-k="mass" min="2" max="50" step="2" value="${s.mass}"><span class="val">${s.mass} kg</span></label>`,
    render: s => {
      const m = { earth: [9.8,'ഭൂമി (Earth)','#8fd0f5'], moon: [1.6,'ചന്ദ്രൻ (Moon)','#f6f2e6'], jup: [24.8,'വ്യാഴം (Jupiter)','#ffa294'] }[s.planet];
      return svgWrap('0 0 420 194', `
        <circle cx="110" cy="96" r="52" fill="rgba(143,208,245,.18)" stroke="${m[2]}" stroke-width="3"/>
        <text x="110" y="94" text-anchor="middle" class="tx w bo" font-size="14">${m[1]}</text>
        <text x="110" y="116" text-anchor="middle" class="tx y bo" font-size="13">g = ${m[0]} m/s²</text>
        <rect x="206" y="42" width="188" height="110" rx="10" fill="rgba(19,41,74,.65)" stroke="#ffd257" stroke-width="2"/>
        <text x="300" y="72" text-anchor="middle" class="tx g bo" font-size="15">Mass = ${s.mass} kg</text>
        <text x="300" y="92" text-anchor="middle" class="tx w" font-size="11.5">(Always constant!)</text>
        <text x="300" y="126" text-anchor="middle" class="tx y bo" font-size="18">W = ${(s.mass * m[0]).toFixed(1)} N</text>
        <text x="210" y="182" text-anchor="middle" class="tx w" font-size="12">Moon weight ≈ 1/6 of Earth · Buoyancy = Displaced Fluid Weight</text>
      `);
    }
  },
  heat: {
    defaults: { c: 37 },
    controls: s => `<label>Celsius (°C) <input type="range" data-k="c" min="-40" max="100" value="${s.c}"><span class="val">${s.c}°C</span></label>`,
    render: s => {
      const f = ((s.c * 9 / 5) + 32).toFixed(1), k = (s.c + 273.15).toFixed(1);
      const bh = (v, a, b) => Math.max(8, ((v - a) / (b - a)) * 100);
      return svgWrap('0 0 420 194', `
        ${[['Celsius',`${s.c}°C`,bh(s.c,-40,100),'#8fd0f5',86],['Fahrenheit',`${f}°F`,bh(+f,-40,212),'#ffd257',210],['Kelvin',`${k} K`,bh(+k,233,373),'#ffa294',334]].map(([l,v,h,c,x]) => `
          <rect x="${x-20}" y="28" width="40" height="104" rx="14" fill="rgba(255,255,255,.06)" stroke="#f6f2e6" stroke-width="2"/>
          <rect x="${x-14}" y="${128-h}" width="28" height="${h}" rx="8" fill="${c}"/>
          <text x="${x}" y="156" text-anchor="middle" class="tx y bo" font-size="15">${v}</text>
          <text x="${x}" y="175" text-anchor="middle" class="tx w" font-size="11.5">${l}</text>`).join('')}
        <text x="210" y="18" text-anchor="middle" class="tx g bo" font-size="12.5">−40°C = −40°F · Normal body = 37°C / 98.6°F</text>
      `);
    }
  },
  elec: {
    defaults: { v: 12, r: 4, mode: 'series' },
    controls: s => `
      <label>V <input type="range" data-k="v" min="2" max="24" step="2" value="${s.v}"><span class="val">${s.v} V</span></label>
      <label>R <input type="range" data-k="r" min="1" max="12" value="${s.r}"><span class="val">${s.r} Ω</span></label>
      <button type="button" class="bd-pill ${s.mode==='series'?'on':''}" data-set="mode:series">Series</button>
      <button type="button" class="bd-pill ${s.mode==='parallel'?'on':''}" data-set="mode:parallel">Parallel</button>`,
    render: s => {
      const req = s.mode === 'series' ? s.r * 2 : s.r / 2;
      const cur = (s.v / req).toFixed(2), pwr = (s.v * s.v / req).toFixed(1);
      return svgWrap('0 0 420 194', `
        <rect x="40" y="34" width="206" height="104" rx="10" fill="none" stroke="#8fd0f5" stroke-width="2.6"/>
        ${s.mode==='parallel' ? '<line x1="143" y1="34" x2="143" y2="138" stroke="#8fd0f5" stroke-width="2.6"/>' : ''}
        <rect x="26" y="70" width="28" height="30" rx="4" fill="#ffd257"/>
        <text x="40" y="90" text-anchor="middle" class="tx k bo" font-size="11">${s.v}V</text>
        <circle cx="${s.mode==='series'?112:143}" cy="${s.mode==='series'?34:86}" r="13" fill="rgba(255,210,87,${Math.min(0.95,+cur/4)})" stroke="#ffd257" stroke-width="2"/>
        <circle cx="${s.mode==='series'?182:246}" cy="${s.mode==='series'?34:86}" r="13" fill="rgba(255,210,87,${Math.min(0.95,+cur/4)})" stroke="#ffd257" stroke-width="2"/>
        <text x="334" y="62" text-anchor="middle" class="tx y bo" font-size="15">Rₑq = ${req} Ω</text>
        <text x="334" y="92" text-anchor="middle" class="tx g bo" font-size="15">I = ${cur} A</text>
        <text x="334" y="122" text-anchor="middle" class="tx p bo" font-size="15">P = ${pwr} W</text>
        <text x="210" y="176" text-anchor="middle" class="tx w" font-size="12">${s.mode==='series'?'Series: R = R₁+R₂ (Dimmer)':'Parallel: 1/R = 1/R₁+1/R₂ (Homes!)'}</text>
      `);
    }
  },
  mag: {
    defaults: { kind: 'motor', turns: 5 },
    controls: s => `
      <button type="button" class="bd-pill ${s.kind==='motor'?'on':''}" data-set="kind:motor">Motor (FLHR)</button>
      <button type="button" class="bd-pill ${s.kind==='gen'?'on':''}" data-set="kind:gen">Generator (FRHR)</button>
      <label>Turns <input type="range" data-k="turns" min="2" max="12" value="${s.turns}"><span class="val">${s.turns}</span></label>`,
    render: s => {
      const coils = Array.from({ length: s.turns }, (_, i) => `<ellipse cx="${148 + i * (120 / s.turns)}" cy="96" rx="7" ry="30" fill="none" stroke="#ffd257" stroke-width="2.4"/>`).join('');
      return svgWrap('0 0 420 194', `
        <rect x="34" y="54" width="60" height="84" rx="5" fill="#ff7f6e" stroke="#f6f2e6" stroke-width="2"/>
        <text x="64" y="102" text-anchor="middle" class="tx k bo" font-size="22">N</text>
        <rect x="326" y="54" width="60" height="84" rx="5" fill="#8fd0f5" stroke="#f6f2e6" stroke-width="2"/>
        <text x="356" y="102" text-anchor="middle" class="tx k bo" font-size="22">S</text>
        <line x1="94" y1="96" x2="326" y2="96" stroke="#9be3ae" stroke-dasharray="4 4" stroke-width="2"/>
        ${coils}
        <text x="210" y="28" text-anchor="middle" class="tx y bo" font-size="14">${s.kind==='motor' ? 'Motor: Electrical → Mechanical' : 'Generator: Mechanical → Electrical (EMI)'}</text>
        <text x="210" y="176" text-anchor="middle" class="tx g bo" font-size="12.5">${s.kind==='motor' ? 'Fleming’s Left-Hand Rule' : 'Fleming’s Right-Hand Rule · Faraday'}</text>
      `);
    }
  },
  light: {
    defaults: { mode: 'reflect', angle: 40 },
    controls: s => `
      <button type="button" class="bd-pill ${s.mode==='reflect'?'on':''}" data-set="mode:reflect">Reflect</button>
      <button type="button" class="bd-pill ${s.mode==='refract'?'on':''}" data-set="mode:refract">Refract</button>
      <label>∠i <input type="range" data-k="angle" min="15" max="75" value="${s.angle}"><span class="val">${s.angle}°</span></label>`,
    render: s => {
      const rad = s.angle * Math.PI / 180;
      const ix = 210 - Math.sin(rad) * 98, iy = 112 - Math.cos(rad) * 86;
      const rDeg = s.mode === 'reflect' ? s.angle : Math.round(Math.asin(Math.sin(rad) / 1.33) * 180 / Math.PI);
      const rRad = rDeg * Math.PI / 180;
      const rx = 210 + Math.sin(rRad) * (s.mode === 'reflect' ? 98 : 74);
      const ry = s.mode === 'reflect' ? 112 - Math.cos(rRad) * 86 : 112 + Math.cos(rRad) * 66;
      return svgWrap('0 0 420 194', `
        <rect x="24" y="112" width="372" height="62" fill="${s.mode==='reflect'?'rgba(246,242,230,.12)':'rgba(143,208,245,.25)'}"/>
        <line x1="24" y1="112" x2="396" y2="112" stroke="#f6f2e6" stroke-width="3"/>
        <line x1="210" y1="16" x2="210" y2="176" stroke="#9be3ae" stroke-dasharray="4 4" stroke-width="2"/>
        <line x1="${ix}" y1="${iy}" x2="210" y2="112" stroke="#ffd257" stroke-width="3.2"/>
        <line x1="210" y1="112" x2="${rx}" y2="${ry}" stroke="${s.mode==='reflect'?'#ffd257':'#8fd0f5'}" stroke-width="3.2"/>
        <text x="158" y="64" class="tx y bo" font-size="13">∠i = ${s.angle}°</text>
        <text x="228" y="${s.mode==='reflect'?'64':'152'}" class="tx s bo" font-size="13">∠r = ${rDeg}°</text>
        <text x="210" y="188" text-anchor="middle" class="tx g bo" font-size="12.5">${s.mode==='reflect'?'∠i = ∠r always!':'Air → Water (n=1.33): bends toward normal'}</text>
      `);
    }
  },
  acids: {
    defaults: { ph: 7 },
    controls: s => `<label>pH മൂല്യം <input type="range" data-k="ph" min="0" max="14" value="${s.ph}"><span class="val">pH ${s.ph}</span></label>`,
    render: s => {
      const cat = s.ph < 7 ? 'ആസിഡ് (Acidic) — നീല ലിറ്റ്മസ് ചുവക്കുന്നു' : s.ph === 7 ? 'നിർവീര്യം (Neutral) — ശുദ്ധജലം' : 'ബേസ്/ആൽക്കലി (Basic) — ചുവപ്പ് ലിറ്റ്മസ് നീലയാകുന്നു';
      const ex = s.ph <= 2 ? 'നാരങ്ങ / HCl' : s.ph <= 6 ? 'വിനാഗിരി / തൈര് / പാൽ' : s.ph === 7 ? 'ശുദ്ധജലം (Water)' : s.ph <= 10 ? 'ബേക്കിംഗ് സോഡ / സോപ്പ്' : 'കോസ്റ്റിക് സോഡ (NaOH)';
      const col = s.ph < 7 ? '#ff7f6e' : s.ph === 7 ? '#9be3ae' : '#8fd0f5';
      return svgWrap('0 0 420 194', `
        ${Array.from({length:15},(_,i)=>`<rect x="${20+i*25.3}" y="52" width="23" height="36" rx="4" fill="${i<7?`rgba(255,127,110,${1-i*0.1})`:i===7?'#9be3ae':`rgba(143,208,245,${0.3+(i-7)*0.1})`}" stroke="${i===s.ph?'#fff':'none'}" stroke-width="3"/><text x="${31.5+i*25.3}" y="75" text-anchor="middle" class="tx k bo" font-size="11">${i}</text>`).join('')}
        <text x="210" y="34" text-anchor="middle" class="tx y bo" font-size="15">Universal pH Scale (0 – 14)</text>
        <rect x="28" y="108" width="364" height="66" rx="10" fill="rgba(19,41,74,.65)" stroke="${col}" stroke-width="2.5"/>
        <text x="210" y="135" text-anchor="middle" class="tx w bo" font-size="14">${cat}</text>
        <text x="210" y="160" text-anchor="middle" class="tx y" font-size="13">ഉദാഹരണം: ${ex}</text>
      `);
    }
  },
  chem: {
    defaults: { ex: 0 },
    controls: s => ['Ice Melt','Iron Rust','Paper Tear','Burning'].map((l, i) => `<button type="button" class="bd-pill ${s.ex===i?'on':''}" data-set="ex:${i}">${l}</button>`).join(''),
    render: s => {
      const items = [
        ['ഐസ് ഉരുകൽ (Melting Ice)','ഭൗതികമാറ്റം (Physical)','#8fd0f5','പുതിയ പദാർത്ഥം ഉണ്ടാകുന്നില്ല · Reversible'],
        ['ഇരുമ്പ് തുരുമ്പിക്കൽ (Rusting)','രാസമാറ്റം (Chemical)','#ffa294','Fe + O₂ + H₂O → Fe₂O₃ · Irreversible'],
        ['കടലാസ് കീറൽ (Tearing Paper)','ഭൗതികമാറ്റം (Physical)','#9be3ae','ആകൃതി മാത്രം മാറുന്നു · Same substance'],
        ['വിറക് കത്തൽ (Burning Wood)','രാസമാറ്റം (Chemical)','#ffd257','താപവും CO₂ ഉം പുറത്തുവരുന്നു · Irreversible']
      ][s.ex];
      return svgWrap('0 0 420 194', `
        <rect x="28" y="30" width="364" height="126" rx="12" fill="rgba(19,41,74,.65)" stroke="${items[2]}" stroke-width="2.8"/>
        <text x="210" y="68" text-anchor="middle" class="tx w bo" font-size="17">${items[0]}</text>
        <rect x="92" y="84" width="236" height="32" rx="16" fill="${items[2]}"/>
        <text x="210" y="105" text-anchor="middle" class="tx k bo" font-size="14">${items[1]}</text>
        <text x="210" y="140" text-anchor="middle" class="tx w" font-size="12.5">${items[3]}</text>
        <text x="210" y="182" text-anchor="middle" class="tx y" font-size="11.5">LPG Calorific Value ≈ 55,000 kJ/kg · Hydrogen = Highest</text>
      `);
    }
  },
  eclipse: {
    defaults: { mode: 'solar' },
    controls: s => `
      <button type="button" class="bd-pill ${s.mode==='solar'?'on':''}" data-set="mode:solar">സൂര്യഗ്രഹണം (Solar)</button>
      <button type="button" class="bd-pill ${s.mode==='lunar'?'on':''}" data-set="mode:lunar">ചന്ദ്രഗ്രഹണം (Lunar)</button>`,
    render: s => {
      const solar = s.mode === 'solar';
      return svgWrap('0 0 420 194', `
        <circle cx="54" cy="96" r="34" fill="#ffd257"/>
        <text x="54" y="100" text-anchor="middle" class="tx k bo" font-size="12">Sun</text>
        ${solar ? `
          <circle cx="196" cy="96" r="14" fill="#f6f2e6" stroke="#ffd257" stroke-width="2"/>
          <text x="196" y="68" text-anchor="middle" class="tx w bo" font-size="12">Moon</text>
          <polygon points="196,82 326,88 326,104 196,110" fill="rgba(10,18,34,.82)"/>
          <circle cx="326" cy="96" r="24" fill="#8fd0f5" stroke="#f6f2e6" stroke-width="2"/>
          <text x="326" y="100" text-anchor="middle" class="tx k bo" font-size="11">Earth</text>
          <text x="210" y="30" text-anchor="middle" class="tx y bo" font-size="14">സൂര്യഗ്രഹണം (Solar Eclipse — അമാവാസി / New Moon)</text>
          <text x="210" y="176" text-anchor="middle" class="tx g bo" font-size="12.5">ചന്ദ്രന്റെ നിഴൽ ഭൂമിയിൽ വീഴുന്നു (Sun — Moon — Earth)</text>
        ` : `
          <circle cx="206" cy="96" r="26" fill="#8fd0f5" stroke="#f6f2e6" stroke-width="2"/>
          <text x="206" y="100" text-anchor="middle" class="tx k bo" font-size="11">Earth</text>
          <polygon points="206,70 338,79 338,113 206,122" fill="rgba(10,18,34,.82)"/>
          <circle cx="332" cy="96" r="14" fill="#c9806f" stroke="#ffa294" stroke-width="2"/>
          <text x="332" y="68" text-anchor="middle" class="tx p bo" font-size="12">Moon</text>
          <text x="210" y="30" text-anchor="middle" class="tx y bo" font-size="14">ചന്ദ്രഗ്രഹണം (Lunar Eclipse — പൗർണ്ണമി / Full Moon)</text>
          <text x="210" y="176" text-anchor="middle" class="tx g bo" font-size="12.5">ഭൂമിയുടെ നിഴൽ ചന്ദ്രനിൽ വീഴുന്നു (Sun — Earth — Moon)</text>
        `}
      `);
    }
  },
  bmi: {
    defaults: { kg: 60, cm: 165 },
    controls: s => `
      <label>ഭാരം (kg) <input type="range" data-k="kg" min="30" max="110" value="${s.kg}"><span class="val">${s.kg} kg</span></label>
      <label>ഉയരം (cm) <input type="range" data-k="cm" min="130" max="195" value="${s.cm}"><span class="val">${s.cm} cm</span></label>`,
    render: s => {
      const m = s.cm / 100;
      const bmi = (s.kg / (m * m)).toFixed(1);
      const cls = bmi < 18.5 ? ['ഭാരക്കുറവ് (Underweight)', '#8fd0f5'] : bmi < 25 ? ['ആരോഗ്യകരം (Normal)', '#9be3ae'] : bmi < 30 ? ['അമിതഭാരം (Overweight)', '#ffd257'] : ['പൊണ്ണത്തടി (Obese)', '#ffa294'];
      const pct = Math.min(98, Math.max(4, ((bmi - 12) / 28) * 100));
      return svgWrap('0 0 420 194', `
        <text x="210" y="30" text-anchor="middle" class="tx y bo" font-size="14">BMI = Mass(kg) ÷ Height(m)²</text>
        <rect x="40" y="66" width="340" height="24" rx="12" fill="rgba(255,255,255,.1)" stroke="#f6f2e6" stroke-width="1.6"/>
        <rect x="42" y="68" width="78" height="20" rx="10" fill="#8fd0f5"/>
        <rect x="120" y="68" width="80" height="20" fill="#9be3ae"/>
        <rect x="200" y="68" width="60" height="20" fill="#ffd257"/>
        <rect x="260" y="68" width="118" height="20" rx="10" fill="#ffa294"/>
        <circle cx="${42 + pct * 3.36}" cy="78" r="12" fill="#13294a" stroke="#fff" stroke-width="3"/>
        <text x="210" y="132" text-anchor="middle" class="tx w bo" font-size="28">BMI = ${bmi}</text>
        <text x="210" y="160" text-anchor="middle" font-size="15" font-weight="700" fill="${cls[1]}">${cls[0]}</text>
        <text x="210" y="182" text-anchor="middle" class="tx w" font-size="11.5">Normal Range: 18.5 – 24.9 · SCERT VI Unit 9</text>
      `);
    }
  }
};

export function hasSim(simId) {
  return Boolean(SIM_LIBRARY[simId]);
}

export function renderSimFigure(simId) {
  const sim = SIM_LIBRARY[simId] || SIM_LIBRARY.eco;
  return sim.render(sim.defaults);
}

export function mountSimulationStage(el, spec) {
  const sim = SIM_LIBRARY[spec.simId] || SIM_LIBRARY.eco;
  const state = { ...sim.defaults, ...(spec.initial || {}) };

  function paint() {
    el.innerHTML = `${sim.render(state)}<div class="board-ctrl">${sim.controls(state)}</div>`;
    el.querySelectorAll('input[type="range"]').forEach(inp => {
      inp.addEventListener('input', () => {
        state[inp.dataset.k] = Number(inp.value);
        paint();
        if (spec.onInteract) spec.onInteract(state);
      });
    });
    el.querySelectorAll('[data-tog]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.tog;
        state[k] = state[k] ? 0 : 1;
        playSfx('tap');
        paint();
        if (spec.onInteract) spec.onInteract(state);
      });
    });
    el.querySelectorAll('[data-set]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [k, raw] = btn.dataset.set.split(':');
        state[k] = isNaN(raw) ? raw : Number(raw);
        playSfx('tap');
        paint();
        if (spec.onInteract) spec.onInteract(state);
      });
    });
  }

  paint();
}
