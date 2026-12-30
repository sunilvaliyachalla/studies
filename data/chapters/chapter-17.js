export default {
  id: 'ch17',
  num: '17',
  simId: 'elec',
  title: { ml: 'വൈദ്യുതിയും അതിന്റെ ഫലങ്ങളും', en: 'Electricity & Effects' },
  modes: {
    easy: [
      {
        ask: { ml: 'വൈദ്യുതപ്രവാഹത്തിന്റെ പ്രധാന ഫലങ്ങളും ഉപകരണങ്ങളും യോജിപ്പിക്കൂ.', en: 'Match effects of electric current to everyday devices.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'e1', label: { ml: 'താപഫലം (Heating)', en: 'Heating Effect' }, accepts: 'iron' },
            { id: 'e2', label: { ml: 'പ്രകാശഫലം (Lighting)', en: 'Lighting Effect' }, accepts: 'led' },
            { id: 'e3', label: { ml: 'കാന്തികഫലം (Magnetic)', en: 'Magnetic Effect' }, accepts: 'bell' },
            { id: 'e4', label: { ml: 'രാസഫലം (Chemical)', en: 'Chemical Effect' }, accepts: 'plat' }
          ],
          tiles: [
            { id: 'plat', label: { ml: 'ഇലക്ട്രോപ്ലേറ്റിങ്', en: 'Electroplating' }, color: 'g' },
            { id: 'iron', label: { ml: 'ഇസ്തിരിപ്പെട്ടി / ഹീറ്റർ', en: 'Electric Iron / Fuse' }, color: 'p' },
            { id: 'bell', label: { ml: 'വൈദ്യുതബെൽ / മോട്ടോർ', en: 'Electric Bell / Motor' }, color: 's' },
            { id: 'led', label: { ml: 'LED ബൾബ്', en: 'LED / Bulb' }, color: 'y' }
          ]
        },
        examTip: { ml: 'ഓം നിയമം: V = I × R. ജൂൾ താപന നിയമം: H = I²Rt. ഫ്യൂസ് വയർ: തകരം + ഈയം (താഴ്ന്ന ദ്രവണാങ്കം, ഉയർന്ന പ്രതിരോധം).', en: 'Ohm’s Law: V = IR | Joule Heating: H = I²Rt | Fuse: Sn + Pb (low melting point).' }
      }
    ],
    try: [
      {
        ask: { ml: 'വോൾട്ടേജും പ്രതിരോധവും മാറ്റി Series vs Parallel സർക്യൂട്ടുകൾ താരതമ്യം ചെയ്യൂ.', en: 'Adjust V and R, then switch Series vs Parallel to see bulb brightness and current.' },
        visual: { type: 'sim', simId: 'elec' },
        bullets: [
          { ml: 'വീടുകളിൽ ഉപകരണങ്ങൾ സമാന്തര (Parallel) രീതിയിലാണ് ഘടിപ്പിക്കുന്നത്.', en: 'Homes use Parallel circuits so every device gets full voltage (230 V).' },
          { ml: 'സ്ഥിതവൈദ്യുതി (Static): ഒരേ ചാർജുകൾ വികർഷിക്കും, വിപരീത ചാർജുകൾ ആകർഷിക്കും.', en: 'Like charges repel; unlike charges attract.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'വസ്തുക്കളെ വൈദ്യുത ചാലകങ്ങൾ vs കുചാലകങ്ങൾ (SCERT VII Unit 3) ആയി തരംതിരിക്കൂ.', en: 'Sort materials into Conductors vs Insulators.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'c', label: { ml: 'ചാലകങ്ങൾ (Conductors)', en: 'Conductors' } }, { id: 'i', label: { ml: 'കുചാലകങ്ങൾ (Insulators)', en: 'Insulators' } }],
          items: [
            { id: '1', label: { ml: 'ചെമ്പ് (Copper)', en: 'Copper' }, bucket: 'c', color: 'y' },
            { id: '2', label: { ml: 'റബ്ബർ (Rubber)', en: 'Rubber' }, bucket: 'i', color: 'p' },
            { id: '3', label: { ml: 'ഗ്രാഫൈറ്റ് (Pencil lead)', en: 'Graphite' }, bucket: 'c', color: 's' },
            { id: '4', label: { ml: 'പ്ലാസ്റ്റിക്', en: 'Plastic' }, bucket: 'i', color: 'w' },
            { id: '5', label: { ml: 'ഉപ്പുവെള്ളം', en: 'Salt water' }, bucket: 'c', color: 'g' },
            { id: '6', label: { ml: 'ശുദ്ധജലം', en: 'Pure distilled water' }, bucket: 'i', color: 'w' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: '24 V ബാറ്ററിയിൽ 6 Ω പ്രതിരോധം ഘടിപ്പിച്ചാൽ വൈദ്യുതപ്രവാഹം (I = V / R) എത്ര ആമ്പിയർ ആണ്?', en: 'Find current I when V = 24 V and R = 6 Ω.' },
        visual: { type: 'figure', simId: 'elec' },
        check: {
          kind: 'numeric', prefix: 'I = V / R =', unit: 'A', answer: 4,
          wrongHint: { ml: '24 ÷ 6 കണക്കാക്കൂ.', en: 'Divide 24 by 6.' },
          explain: { ml: 'I = 24 / 6 = 4 A.', en: 'From Ohm’s law, I = 4 Amperes.' }
        },
        hint: { ml: 'ഓം നിയമം: I = V / R', en: 'Use I = V / R.' }
      }
    ]
  },
  quiz: [
    { q: { ml: 'വൈദ്യുതചാർജിന്റെ SI യൂണിറ്റ്?', en: 'SI unit of electric charge?' }, options: [{ ml: 'ആമ്പിയർ (A)', en: 'Ampere' }, { ml: 'കൂളോംബ് (C)', en: 'Coulomb (C)' }, { ml: 'വോൾട്ട് (V)', en: 'Volt' }, { ml: 'ഓം (Ω)', en: 'Ohm' }], answer: 1, explain: { ml: 'ചാർജ്: കൂളോംബ്, കറന്റ്: ആമ്പിയർ, പ്രതിരോധം: ഓം.', en: 'Charge = C | Current = A | Voltage = V | Resistance = Ω.' } },
    { q: { ml: 'ഹീറ്ററുകളിൽ ഹീറ്റിംഗ് കോയിലായി ഉപയോഗിക്കുന്ന ലോഹസങ്കരം?', en: 'Alloy used as heating element in electric irons/heaters?' }, options: [{ ml: 'നിക്രോം (Nichrome)', en: 'Nichrome' }, { ml: 'ചെമ്പ്', en: 'Copper' }, { ml: 'ടങ്സ്റ്റൺ', en: 'Tungsten' }, { ml: 'സ്വർണം', en: 'Gold' }], answer: 0, explain: { ml: 'നിക്രോമിന് ഉയർന്ന പ്രതിരോധവും ദ്രവണാങ്കവും ഉണ്ട്.', en: 'Nichrome = Ni + Cr + Mn + Fe.' } },
    { q: { ml: 'ബൾബിന്റെ ഫിലമെന്റായി ഉപയോഗിക്കുന്നത്?', en: 'Metal used as filament in incandescent bulbs?' }, options: [{ ml: 'നിക്രോം', en: 'Nichrome' }, { ml: 'ടങ്സ്റ്റൺ (Tungsten)', en: 'Tungsten' }, { ml: 'അലൂമിനിയം', en: 'Aluminium' }, { ml: 'ഈയം', en: 'Lead' }], answer: 1, explain: { ml: 'ടങ്സ്റ്റണിന് ~3422°C ഉയർന്ന ദ്രവണാങ്കമുണ്ട്.', en: 'Tungsten withstands glowing white-hot temperatures.' } },
    { q: { ml: 'സുരക്ഷാ ഫ്യൂസ് സർക്യൂട്ടിൽ എങ്ങനെയാണ് ഘടിപ്പിക്കുന്നത്?', en: 'How is a safety fuse connected in a circuit?' }, options: [{ ml: 'സീരീസ് (ശ്രേണി)', en: 'In Series' }, { ml: 'പാരലൽ (സമാന്തരം)', en: 'In Parallel' }, { ml: 'എർത്ത് വയറിൽ', en: 'In Earth wire' }, { ml: 'ന്യൂട്രൽ വയറിൽ', en: 'Neutral only' }], answer: 0, explain: { ml: 'ഫേസ് (ലൈവ്) വയറിൽ ശ്രേണിയിലാണ് ഫ്യൂസ് ഘടിപ്പിക്കുക.', en: 'Connected in series on the live wire.' } },
    { q: { ml: 'ഇന്ത്യയിലെ ഗാർഹിക AC വൈദ്യുതിയുടെ വോൾട്ടേജും ആവൃത്തിയും?', en: 'Domestic AC voltage and frequency in India?' }, options: [{ ml: '110 V, 60 Hz', en: '110 V, 60 Hz' }, { ml: '230 V, 50 Hz', en: '230 V, 50 Hz' }, { ml: '12 V, 50 Hz', en: '12 V, 50 Hz' }, { ml: '440 V, 100 Hz', en: '440 V, 100 Hz' }], answer: 1, explain: { ml: 'ഇന്ത്യയിൽ 230 V, 50 Hz ആണ് ഗാർഹിക AC വിതരണം.', en: 'Standard Indian household supply is 230 V, 50 Hz.' } }
  ]
};
