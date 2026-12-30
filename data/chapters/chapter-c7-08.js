export default {
  id: 'c7-08',
  num: 'C7·8',
  simId: 'eclipse',
  title: { ml: 'ആകാശവിസ്മയങ്ങൾ', en: 'Wonders of the Sky & Eclipses' },
  modes: {
    easy: [
      {
        ask: { ml: 'സൂര്യഗ്രഹണവും ചന്ദ്രഗ്രഹണവും (SCERT VII Unit 8) നേർരേഖാ ക്രമത്തിൽ യോജിപ്പിക്കൂ.', en: 'Match eclipse types to their exact alignment and moon phase.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'e1', label: { ml: 'സൂര്യഗ്രഹണ ക്രമം', en: 'Solar Eclipse Order' }, accepts: 'sme' },
            { id: 'e2', label: { ml: 'ചന്ദ്രഗ്രഹണ ക്രമം', en: 'Lunar Eclipse Order' }, accepts: 'sem' },
            { id: 'e3', label: { ml: 'സൂര്യഗ്രഹണം നടക്കുന്ന ദിനം', en: 'Solar Eclipse Phase' }, accepts: 'new' },
            { id: 'e4', label: { ml: 'ചന്ദ്രഗ്രഹണം നടക്കുന്ന ദിനം', en: 'Lunar Eclipse Phase' }, accepts: 'full' }
          ],
          tiles: [
            { id: 'full', label: { ml: 'പൗർണ്ണമി (Full Moon)', en: 'Full Moon' }, color: 'y' },
            { id: 'sme', label: { ml: 'സൂര്യൻ — ചന്ദ്രൻ — ഭൂമി', en: 'Sun — Moon — Earth' }, color: 's' },
            { id: 'new', label: { ml: 'അമാവാസി (New Moon)', en: 'New Moon' }, color: 'p' },
            { id: 'sem', label: { ml: 'സൂര്യൻ — ഭൂമി — ചന്ദ്രൻ', en: 'Sun — Earth — Moon' }, color: 'g' }
          ]
        },
        examTip: { ml: 'സൂര്യഗ്രഹണം നഗ്നനേത്രങ്ങൾ കൊണ്ട് ഒരിക്കലും നോക്കരുത് — സോളാർ ഫിൽറ്റർ / പിൻഹോൾ പ്രൊജക്ഷൻ ഉപയോഗിക്കുക!', en: 'Never stare directly at a Solar Eclipse; Lunar Eclipse is safe to watch directly.' }
      }
    ],
    try: [
      {
        ask: { ml: 'Solar / Lunar സ്വിച്ച് മാറ്റി ഗ്രഹണങ്ങളിലെ നിഴൽ വീഴുന്ന വിധം നിരീക്ഷിക്കൂ.', en: 'Toggle Solar Eclipse vs Lunar Eclipse to inspect alignment and shadows.' },
        visual: { type: 'sim', simId: 'eclipse' },
        bullets: [
          { ml: 'ചന്ദ്രഗ്രഹണം: ഭൂമിയുടെ നിഴൽ ചന്ദ്രനിൽ പതിക്കുന്നു (പൗർണ്ണമി ദിനം).', en: 'Lunar: Earth’s shadow falls on Moon (Full Moon).' },
          { ml: 'സൂര്യഗ്രഹണം: ചന്ദ്രന്റെ നിഴൽ ഭൂമിയിൽ പതിക്കുന്നു (അമാവാസി ദിനം).', en: 'Solar: Moon’s shadow falls on Earth (New Moon).' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'സവിശേഷതകളെ സൂര്യഗ്രഹണം vs ചന്ദ്രഗ്രഹണം ആയി തരംതിരിക്കൂ.', en: 'Sort clues into Solar Eclipse vs Lunar Eclipse.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 's', label: { ml: 'സൂര്യഗ്രഹണം (Solar)', en: 'Solar Eclipse' } }, { id: 'l', label: { ml: 'ചന്ദ്രഗ്രഹണം (Lunar)', en: 'Lunar Eclipse' } }],
          items: [
            { id: '1', label: { ml: 'അമാവാസി (New Moon)', en: 'New Moon' }, bucket: 's', color: 'p' },
            { id: '2', label: { ml: 'പൗർണ്ണമി (Full Moon)', en: 'Full Moon' }, bucket: 'l', color: 'y' },
            { id: '3', label: { ml: 'സോളാർ ഫിൽറ്റർ വേണം', en: 'Needs solar filter' }, bucket: 's', color: 'p' },
            { id: '4', label: { ml: 'നഗ്നനേത്രങ്ങൾ കൊണ്ട് കാണാം', en: 'Safe with naked eye' }, bucket: 'l', color: 'g' },
            { id: '5', label: { ml: 'ചന്ദ്രൻ നടുവിൽ', en: 'Moon in middle' }, bucket: 's', color: 's' },
            { id: '6', label: { ml: 'ഭൂമി നടുവിൽ', en: 'Earth in middle' }, bucket: 'l', color: 's' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ചന്ദ്രപ്രകാശം (Moonlight) യഥാർത്ഥത്തിൽ എന്താണ്?', en: 'What is moonlight actually?' },
        visual: { type: 'figure', simId: 'eclipse' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'ചന്ദ്രനിൽ പതിച്ച് പ്രതിപതിക്കുന്ന സൂര്യപ്രകാശം', en: 'Reflected sunlight' }, { ml: 'ചന്ദ്രൻ സ്വയം പുറപ്പെടുവിക്കുന്ന പ്രകാശം', en: 'Moon’s own nuclear light' }, { ml: 'ഭൂമിയിലെ തെരുവുവിളക്കുകൾ', en: 'Earth’s city lights' }],
          answer: 0,
          explain: { ml: 'ചന്ദ്രന് സ്വയം പ്രകാശമില്ല; സൂര്യപ്രകാശത്തെ പ്രതിപതിപ്പിച്ചാണ് തിളങ്ങുന്നത്.', en: 'The Moon is non-luminous and reflects sunlight.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'സൂര്യഗ്രഹണം (Solar Eclipse) നടക്കുന്നത് ഏത് ദിനത്തിലാണ്?', en: 'A solar eclipse always occurs on?' }, options: [{ ml: 'അമാവാസി (New Moon)', en: 'New Moon' }, { ml: 'പൗർണ്ണമി (Full Moon)', en: 'Full Moon' }, { ml: 'പ്രഥമ പാദം', en: 'First quarter' }, { ml: 'അന്ത്യപാദം', en: 'Last quarter' }], answer: 0, explain: { ml: 'സൂര്യനും ഭൂമിക്കും ഇടയിൽ ചന്ദ്രൻ നേർരേഖയിൽ വരുന്നു.', en: 'Sun — Moon — Earth alignment.' } },
    { q: { ml: 'ചന്ദ്രഗ്രഹണത്തിൽ നടുവിൽ നിൽക്കുന്ന ആകാശഗോളം?', en: 'Celestial body in the middle during a lunar eclipse?' }, options: [{ ml: 'ഭൂമി (Earth)', en: 'Earth' }, { ml: 'ചന്ദ്രൻ', en: 'Moon' }, { ml: 'സൂര്യൻ', en: 'Sun' }, { ml: 'ചൊവ്വ', en: 'Mars' }], answer: 0, explain: { ml: 'ഭൂമിയുടെ നിഴൽ ചന്ദ്രനിൽ പതിക്കുന്നതാണ് ചന്ദ്രഗ്രഹണം.', en: 'Sun — Earth — Moon alignment.' } },
    { q: { ml: 'ചന്ദ്രകലകൾ വളർന്നുവരുന്നത് (New Moon → Full Moon) എന്താണ്?', en: 'Growing phase of the Moon from New Moon to Full Moon?' }, options: [{ ml: 'ശുക്ലപക്ഷം / വളർച്ച (Waxing)', en: 'Waxing' }, { ml: 'കൃഷ്ണപക്ഷം (Waning)', en: 'Waning' }, { ml: 'ഗ്രഹണം', en: 'Eclipse' }, { ml: 'ഭ്രമണം', en: 'Rotation' }], answer: 0, explain: { ml: 'പൗർണ്ണമി മുതൽ അമാവാസി വരെയുള്ള കുറയലാണ് കൃഷ്ണപക്ഷം (Waning).', en: 'Waxing grows; waning shrinks.' } },
    { q: { ml: 'ഒരു അമാവാസി മുതൽ അടുത്ത അമാവാസി വരെയുള്ള ശരാശരി സമയം?', en: 'Average duration of one complete lunar cycle?' }, options: [{ ml: '29.5 ദിവസം', en: '29.5 days' }, { ml: '7 ദിവസം', en: '7 days' }, { ml: '365 ദിവസം', en: '365 days' }, { ml: '24 മണിക്കൂർ', en: '24 hours' }], answer: 0, explain: { ml: 'ഏകദേശം 29.5 ദിവസമാണ് ഒരു ചാന്ദ്രമാസം.', en: 'Synodic lunar month ≈ 29.5 days.' } },
    { q: { ml: 'ചന്ദ്രൻ സ്വയം പ്രകാശിക്കുന്ന ഗോളമാണോ?', en: 'Is the Moon a luminous body?' }, options: [{ ml: 'അല്ല, സൂര്യപ്രകാശം പ്രതിപതിപ്പിക്കുന്നു', en: 'No, it reflects sunlight' }, { ml: 'അതെ, നക്ഷത്രമാണ്', en: 'Yes, it is a star' }, { ml: 'രാത്രി മാത്രം പ്രകാശിക്കും', en: 'Only glows at night' }, { ml: 'പൗർണ്ണമിയിൽ മാത്രം', en: 'Only on Full Moon' }], answer: 0, explain: { ml: 'സൂര്യനെപ്പോലുള്ള നക്ഷത്രങ്ങൾക്ക് മാത്രമാണ് സ്വയം പ്രകാശം.', en: 'Only stars emit their own light.' } },
    { q: { ml: 'സൂര്യഗ്രഹണം സുരക്ഷിതമായി കാണാൻ ഉപയോഗിക്കുന്നത്?', en: 'Safe way to observe a solar eclipse?' }, options: [{ ml: 'സോളാർ ഫിൽറ്റർ / പിൻഹോൾ പ്രൊജക്ഷൻ', en: 'Certified solar filter / pinhole' }, { ml: 'സാധാരണ സൺഗ്ലാസ്', en: 'Regular sunglasses' }, { ml: 'നഗ്നനേത്രം', en: 'Naked eye' }, { ml: 'ബൈനോക്കുലർ മാത്രം', en: 'Plain binoculars' }], answer: 0, explain: { ml: 'സൂര്യനെ നേരിട്ട് നോക്കുന്നത് റെറ്റിനയ്ക്ക് ഗുരുതര പരിക്കേൽപ്പിക്കും.', en: 'Never use plain sunglasses or binoculars.' } },
    { q: { ml: 'എല്ലാ അമാവാസിക്കും സൂര്യഗ്രഹണം നടക്കാത്തത് എന്തുകൊണ്ട്?', en: 'Why does a solar eclipse NOT happen on every New Moon?' }, options: [{ ml: 'ചന്ദ്രന്റെ ഭ്രമണപഥം ~5° ചരിഞ്ഞിരിക്കുന്നതിനാൽ', en: 'Moon’s orbit is tilted (~5°) to Earth’s orbit' }, { ml: 'ചന്ദ്രൻ ചെറുതായതിനാൽ', en: 'Moon is too small' }, { ml: 'ഭൂമി വേഗം കറങ്ങുന്നതിനാൽ', en: 'Earth spins too fast' }, { ml: 'സൂര്യൻ ദൂരെയായതിനാൽ', en: 'Sun is too far' }], answer: 0, explain: { ml: 'പാതകൾ നേർരേഖയിൽ മുട്ടുമ്പോൾ മാത്രമേ ഗ്രഹണം ഉണ്ടാകൂ.', en: 'Eclipse happens only near orbital nodes.' } },
    { q: { ml: 'ചന്ദ്രന്റെ പൂർണ്ണ ഗ്രഹണത്തിൽ ചന്ദ്രൻ ചുവപ്പുകലർന്ന നിറത്തിൽ കാണപ്പെടുന്ന പ്രതിഭാസം?', en: 'Reddish tint of Moon during a total lunar eclipse?' }, options: [{ ml: 'ബ്ലഡ് മൂൺ (അന്തരീക്ഷ വിസരണം)', en: 'Blood Moon (atmospheric refraction/scattering)' }, { ml: 'തീപ്പിടിത്തം', en: 'Fire on Moon' }, { ml: 'മേഘങ്ങൾ', en: 'Clouds' }, { ml: 'ധ്രുവദീപ്തി', en: 'Aurora' }], answer: 0, explain: { ml: 'ഭൂമിയുടെ അന്തരീക്ഷത്തിലൂടെ ചുവന്ന പ്രകാശം വളഞ്ഞ് ചന്ദ്രനിലെത്തുന്നു.', en: 'Earth’s atmosphere bends red sunlight onto Moon.' } }
  ]
};
