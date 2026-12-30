export default {
  id: 'c7-04',
  num: 'C7·4',
  simId: 'light',
  title: { ml: 'പ്രകാശം പ്രതിപതിക്കുമ്പോൾ', en: 'When Light Reflects' },
  modes: {
    easy: [
      {
        ask: { ml: 'പ്രതിപതന നിയമത്തിന്റെ (Law of Reflection) പദങ്ങൾ ഡാഷ് ബോക്സിൽ വയ്ക്കൂ.', en: 'Build the Law of Reflection terms (SCERT VII Unit 4).' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 's1', label: { ml: 'പതനകോൺ (∠i)', en: 'Angle of Incidence' }, accepts: 'eq' },
            { id: 's2', label: { ml: 'സമതല ദർപ്പണം', en: 'Plane Mirror' }, accepts: 'lat' },
            { id: 's3', label: { ml: 'മിനുസമുള്ള പ്രതലം', en: 'Smooth surface' }, accepts: 'reg' },
            { id: 's4', label: { ml: 'പരുക്കൻ പ്രതലം', en: 'Rough surface' }, accepts: 'dif' }
          ],
          tiles: [
            { id: 'dif', label: { ml: 'വിസരിത പ്രതിപതനം (Diffused)', en: 'Diffused reflection' }, color: 'p' },
            { id: 'eq', label: { ml: 'പ്രതിപതനകോൺ (∠r) ന് തുല്യം', en: 'Equals ∠r' }, color: 'y' },
            { id: 'lat', label: { ml: 'പാർശ്വിക വിപര്യയം', en: 'Lateral inversion' }, color: 's' },
            { id: 'reg', label: { ml: 'ക്രമപ്രതിപതനം (Regular)', en: 'Regular reflection' }, color: 'g' }
          ]
        },
        examTip: { ml: 'പെരിസ്കോപ്പ് (45° ദർപ്പണങ്ങൾ) & കാലിഡോസ്കോപ്പ് (60°): ആവർത്തന പ്രതിപതനം (Multiple Reflection)!', en: 'Periscope uses plane mirrors at 45°; Kaleidoscope uses 3 mirrors at 60°.' }
      }
    ],
    try: [
      {
        ask: { ml: 'പതനകോൺ (∠i) മാറ്റി പ്രതിപതനകോൺ (∠r) എപ്പോഴും തുല്യമാണെന്ന് പരിശോധിക്കൂ.', en: 'Drag ∠i to confirm ∠i = ∠r across every angle.' },
        visual: { type: 'sim', simId: 'light', initial: { mode: 'reflect', angle: 35 } },
        bullets: [
          { ml: 'പതനകിരണം, പ്രതിപതനകിരണം, ലംബം എന്നിവ ഒരേ തലത്തിൽ (Same plane) സ്ഥിതി ചെയ്യുന്നു.', en: 'Incident ray, reflected ray, and normal all lie in the same plane.' },
          { ml: 'ആംബുലൻസ് വാക്കുകൾ തലതിരിച്ചെഴുതുന്നത് പാർശ്വിക വിപര്യയം (Lateral Inversion) കാരണമാണ്.', en: 'AMBULANCE is mirror-written due to lateral inversion.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'വസ്തുക്കളെ സുതാര്യം (Transparent) vs അതാര്യം (Opaque) ആയി തരംതിരിക്കൂ.', en: 'Sort objects into Transparent vs Opaque.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'tr', label: { ml: 'സുതാര്യം (Transparent)', en: 'Transparent' } }, { id: 'op', label: { ml: 'അതാര്യം (Opaque)', en: 'Opaque' } }],
          items: [
            { id: '1', label: { ml: 'ശുദ്ധജലം / വായു', en: 'Pure water / Air' }, bucket: 'tr', color: 's' },
            { id: '2', label: { ml: 'തടി / കല്ല്', en: 'Wood / Stone' }, bucket: 'op', color: 'p' },
            { id: '3', label: { ml: 'തെളിഞ്ഞ ഗ്ലാസ്', en: 'Clear glass' }, bucket: 'tr', color: 'y' },
            { id: '4', label: { ml: 'ലോഹത്തകിട്', en: 'Metal sheet' }, bucket: 'op', color: 'w' },
            { id: '5', label: { ml: 'കാർഡ്ബോർഡ്', en: 'Cardboard' }, bucket: 'op', color: 'p' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ലംബത്തിന് നേരെ (∠i = 0°) പതിക്കുന്ന പ്രകാശരശ്മിയുടെ പ്രതിപതനകോൺ എത്ര?', en: 'If a light ray strikes a mirror along the normal (∠i = 0°), what is ∠r?' },
        visual: { type: 'figure', simId: 'light' },
        check: {
          kind: 'numeric', prefix: '∠r =', unit: '°', answer: 0,
          wrongHint: { ml: '∠i = ∠r ആയതിനാൽ 0° തന്നെ!', en: 'Since ∠i = ∠r, it reflects straight back (0°).' },
          explain: { ml: 'ലംബമായി പതിക്കുന്ന രശ്മി അതേ പാതയിലൂടെ തിരിച്ചുപോകുന്നു (∠r = 0°).', en: 'Retraces its own path at 0°.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'കണ്ണാടിയിൽ വലതുഭാഗം ഇടതുഭാഗമായി തോന്നുന്ന പ്രതിഭാസം?', en: 'Left-right reversal in a plane mirror?' }, options: [{ ml: 'പാർശ്വിക വിപര്യയം (Lateral inversion)', en: 'Lateral inversion' }, { ml: 'അപവർത്തനം', en: 'Refraction' }, { ml: 'പ്രകീർണനം', en: 'Dispersion' }, { ml: 'വിസരണം', en: 'Scattering' }], answer: 0, explain: { ml: 'ഇതുകൊണ്ടാണ് ആംബുലൻസിൽ അക്ഷരങ്ങൾ തിരിച്ചു എഴുതുന്നത്.', en: 'Plane mirrors produce laterally inverted images.' } },
    { q: { ml: 'പെരിസ്കോപ്പിൽ രണ്ട് സമതല ദർപ്പണങ്ങൾ എത്ര കോണിലാണ് വയ്ക്കുന്നത്?', en: 'Angle of mirrors inside a periscope?' }, options: [{ ml: '45°', en: '45°' }, { ml: '30°', en: '30°' }, { ml: '60°', en: '60°' }, { ml: '90°', en: '90°' }], answer: 0, explain: { ml: '45° കോണിലുള്ള ദർപ്പണങ്ങൾ പ്രകാശം 90° തിരിക്കുന്നു.', en: 'Two parallel mirrors tilted at 45°.' } },
    { q: { ml: 'കാലിഡോസ്കോപ്പിൽ മൂന്ന് സമതല ദർപ്പണങ്ങൾ വയ്ക്കുന്ന കോൺ?', en: 'Angle between mirrors in a kaleidoscope?' }, options: [{ ml: '60°', en: '60°' }, { ml: '45°', en: '45°' }, { ml: '90°', en: '90°' }, { ml: '120°', en: '120°' }], answer: 0, explain: { ml: '60° കോണിൽ നിരവധി പ്രതിബിംബങ്ങൾ (Multiple reflection) ഉണ്ടാകുന്നു.', en: 'Forms symmetrical colourful patterns.' } },
    { q: { ml: 'സാൻഡ് പേപ്പറിൽ പതിക്കുന്ന പ്രകാശത്തിന്റെ പ്രതിപതനം (SCERT VII Unit 4)?', en: 'Reflection from a rough surface like sandpaper?' }, options: [{ ml: 'വിസരിത പ്രതിപതനം (Diffused)', en: 'Diffused reflection' }, { ml: 'ക്രമപ്രതിപതനം', en: 'Regular reflection' }, { ml: 'പ്രകീർണനം', en: 'Dispersion' }, { ml: 'അപവർത്തനം', en: 'Refraction' }], answer: 0, explain: { ml: 'പരുക്കൻ പ്രതലം പ്രകാശത്തെ പല ദിശകളിലേക്കും ചിതറിക്കുന്നു.', en: 'Rough surfaces scatter reflected rays in all directions.' } },
    { q: { ml: 'പകുതി മാത്രം പ്രകാശം കടത്തിവിടുന്ന വസ്തുക്കൾ (ഉദാ: എണ്ണ പുരട്ടിയ കടലാസ്)?', en: 'Objects allowing partial light through (e.g. oiled paper)?' }, options: [{ ml: 'അർധസുതാര്യം (Translucent)', en: 'Translucent' }, { ml: 'സുതാര്യം', en: 'Transparent' }, { ml: 'അതാര്യം', en: 'Opaque' }, { ml: 'പ്രകാശിതം', en: 'Luminous' }], answer: 0, explain: { ml: 'അർധസുതാര്യ വസ്തുക്കളിലൂടെ അവ്യക്തമായേ കാണൂ.', en: 'Translucent objects transmit diffuse light.' } },
    { q: { ml: 'രണ്ട് സമതല ദർപ്പണങ്ങൾ 90° കോണിൽ വച്ചാൽ എത്ര പ്രതിബിംബങ്ങൾ കാണാം?', en: 'Number of images between two mirrors at 90°?' }, options: [{ ml: '3', en: '3' }, { ml: '2', en: '2' }, { ml: '4', en: '4' }, { ml: '5', en: '5' }], answer: 0, explain: { ml: 'n = (360 / 90) − 1 = 3.', en: 'Formula: n = (360/θ) − 1.' } },
    { q: { ml: 'സമതല ദർപ്പണത്തിന് മുന്നിൽ 2 m അകലെ നിൽക്കുന്നയാളും പ്രതിബിംബവും തമ്മിലുള്ള ദൂരം?', en: 'Distance between a person 2 m from a plane mirror and their image?' }, options: [{ ml: '4 m', en: '4 m' }, { ml: '2 m', en: '2 m' }, { ml: '1 m', en: '1 m' }, { ml: '6 m', en: '6 m' }], answer: 0, explain: { ml: '2 m + 2 m = 4 m.', en: 'Image distance equals object distance.' } },
    { q: { ml: 'പ്രകാശത്തിന്റെ പാത എപ്പോഴും എങ്ങനെയാണ്?', en: 'In a uniform medium, light travels in a?' }, options: [{ ml: 'നേർരേഖയിൽ', en: 'Straight line' }, { ml: 'വക്രപാതയിൽ', en: 'Curved path' }, { ml: 'വൃത്തപാതയിൽ', en: 'Circular path' }, { ml: 'ക്രമരഹിതമായി', en: 'Zig-zag' }], answer: 0, explain: { ml: 'ഇതാണ് പ്രകാശത്തിന്റെ ഋജുരേഖാ സഞ്ചാരം.', en: 'Rectilinear propagation of light.' } }
  ]
};
