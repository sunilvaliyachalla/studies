export default {
  id: 'ch18',
  num: '18',
  simId: 'mag',
  title: { ml: 'കാന്തികതയും പ്രേരണവും', en: 'Magnetism & EM Induction' },
  modes: {
    easy: [
      {
        ask: { ml: 'വൈദ്യുതകാന്തിക ഉപകരണങ്ങളും തത്ത്വങ്ങളും യോജിപ്പിക്കൂ.', en: 'Match magnetic & electromagnetic induction devices.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'm1', label: { ml: 'വൈദ്യുത മോട്ടോർ', en: 'Electric Motor' }, accepts: 'em' },
            { id: 'm2', label: { ml: 'ജനറേറ്റർ / ഡൈനാമോ', en: 'Generator' }, accepts: 'me' },
            { id: 'm3', label: { ml: 'ട്രാൻസ്‌ഫോർമർ', en: 'Transformer' }, accepts: 'ac' },
            { id: 'm4', label: { ml: 'വൈദ്യുതകാന്തം (Core)', en: 'Electromagnet Core' }, accepts: 'si' }
          ],
          tiles: [
            { id: 'si', label: { ml: 'പച്ച ഇരുമ്പ് (Soft Iron)', en: 'Soft Iron' }, color: 'w' },
            { id: 'em', label: { ml: 'വൈദ്യുതി → യാന്ത്രികം', en: 'Electric → Mechanical' }, color: 'y' },
            { id: 'ac', label: { ml: 'AC വോൾട്ടേജ് മാറ്റുന്നു', en: 'Changes AC Voltage' }, color: 's' },
            { id: 'me', label: { ml: 'യാന്ത്രികം → വൈദ്യുതി', en: 'Mechanical → Electric' }, color: 'g' }
          ]
        },
        examTip: { ml: 'മോട്ടോർ = ഫ്ലെമിങ്ങിന്റെ ഇടത് കൈ നിയമം (FLHR). ജനറേറ്റർ = വലത് കൈ നിയമം (FRHR)! ട്രാൻസ്‌ഫോർമർ AC യിൽ മാത്രമേ പ്രവർത്തിക്കൂ.', en: 'Motor: Left-Hand Rule | Generator: Right-Hand Rule | Transformer works on AC only!' }
      }
    ],
    try: [
      {
        ask: { ml: 'Motor / Generator മോഡ് മാറ്റി കോയിൽ ചുറ്റുകളുടെ എണ്ണം (Turns) കൂട്ടി നിരീക്ഷിക്കൂ.', en: 'Toggle Motor vs Generator and adjust coil turns.' },
        visual: { type: 'sim', simId: 'mag' },
        bullets: [
          { ml: 'മൈക്കൽ ഫാരഡെ ആണ് വൈദ്യുതകാന്തിക പ്രേരണം (EMI) കണ്ടെത്തിയത്.', en: 'Michael Faraday discovered Electromagnetic Induction (1831).' },
          { ml: 'കാന്തികബലരേഖകൾ പുറത്ത് N → S ദിശയിലും ഉള്ളിൽ S → N ദിശയിലും ആണ്.', en: 'Field lines go N → S outside the magnet.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'കാന്തിക വസ്തുക്കൾ (Magnetic) vs അകാന്തിക വസ്തുക്കൾ (SCERT VI Unit 2) വേർതിരിക്കൂ.', en: 'Sort Magnetic vs Non-magnetic materials.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'mag', label: { ml: 'കാന്തിക വസ്തുക്കൾ', en: 'Magnetic' } }, { id: 'non', label: { ml: 'അകാന്തിക വസ്തുക്കൾ', en: 'Non-magnetic' } }],
          items: [
            { id: '1', label: { ml: 'ഇരുമ്പ് (Iron)', en: 'Iron' }, bucket: 'mag', color: 'p' },
            { id: '2', label: { ml: 'ചെമ്പ് (Copper)', en: 'Copper' }, bucket: 'non', color: 's' },
            { id: '3', label: { ml: 'നിക്കൽ (Nickel)', en: 'Nickel' }, bucket: 'mag', color: 'y' },
            { id: '4', label: { ml: 'അലൂമിനിയം', en: 'Aluminium' }, bucket: 'non', color: 'w' },
            { id: '5', label: { ml: 'കോബാൾട്ട് (Cobalt)', en: 'Cobalt' }, bucket: 'mag', color: 'g' },
            { id: '6', label: { ml: 'പ്ലാസ്റ്റിക്', en: 'Plastic' }, bucket: 'non', color: 'w' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'വൈദ്യുതകാന്തിക പ്രേരണം (Electromagnetic Induction) കണ്ടെത്തിയ ശാസ്ത്രജ്ഞൻ?', en: 'Who discovered Electromagnetic Induction?' },
        visual: { type: 'figure', simId: 'mag' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'മൈക്കൽ ഫാരഡെ', en: 'Michael Faraday' }, { ml: 'ആൽബർട്ട് ഐൻസ്റ്റീൻ', en: 'Albert Einstein' }, { ml: 'തോമസ് എഡിസൺ', en: 'Thomas Edison' }],
          answer: 0,
          explain: { ml: 'മാറുന്ന കാന്തികക്ഷേത്രം വൈദ്യുതി ഉണ്ടാക്കുന്നു എന്ന് ഫാരഡെ കണ്ടെത്തി.', en: 'Faraday showed changing magnetic flux induces EMF.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'ട്രാൻസ്‌ഫോർമർ ഏത് തരം വൈദ്യുതിയിലാണ് പ്രവർത്തിക്കുന്നത്?', en: 'A transformer works only with?' }, options: [{ ml: 'AC മാത്രം', en: 'AC only' }, { ml: 'DC മാത്രം', en: 'DC only' }, { ml: 'AC & DC', en: 'Both AC & DC' }, { ml: 'ബാറ്ററി', en: 'Dry cells' }], answer: 0, explain: { ml: 'മ്യൂച്വൽ ഇൻഡക്ഷന് മാറിക്കൊണ്ടിരിക്കുന്ന AC വൈദ്യുതി ആവശ്യമാണ്.', en: 'Mutual induction requires alternating current (AC).' } },
    { q: { ml: 'വൈദ്യുതിയുടെ കാന്തികഫലം ആദ്യമായി കണ്ടെത്തിയത്?', en: 'Magnetic effect of electric current was discovered by?' }, options: [{ ml: 'ഓർസ്റ്റഡ് (Oersted)', en: 'Hans Christian Oersted' }, { ml: 'ഓം', en: 'Ohm' }, { ml: 'ജൂൾ', en: 'Joule' }, { ml: 'ന്യൂട്ടൺ', en: 'Newton' }], answer: 0, explain: { ml: '1820-ൽ ഓർസ്റ്റഡ് കമ്പിക്ക് സമീപമുള്ള കോമ്പസ് സൂചി വ്യതിചലിക്കുന്നത് കണ്ടു.', en: 'Oersted observed compass deflection near a current wire.' } },
    { q: { ml: 'വൈദ്യുതകാന്തിക ഫ്ലെമിങ് വലത് കൈ നിയമം (FRHR) ഉപയോഗിക്കുന്നത്?', en: 'Fleming’s Right-Hand Rule applies to?' }, options: [{ ml: 'മോട്ടോർ', en: 'Motor' }, { ml: 'ജനറേറ്റർ (Generator)', en: 'Generator' }, { ml: 'ബാറ്ററി', en: 'Battery' }, { ml: 'ഹീറ്റർ', en: 'Heater' }], answer: 1, explain: { ml: 'പ്രേരിത വൈദ്യുതിയുടെ ദിശ കണ്ടെത്താൻ ജനറേറ്ററിൽ FRHR ഉപയോഗിക്കുന്നു.', en: 'FRHR finds direction of induced current in generators.' } },
    { q: { ml: 'താത്കാലിക കാന്തമായ വൈദ്യുതകാന്തത്തിന്റെ കാമ്പായി (Core) ഉപയോഗിക്കുന്നത്?', en: 'Core material used in electromagnets?' }, options: [{ ml: 'ഉരുക്ക് (Steel)', en: 'Steel' }, { ml: 'പച്ച ഇരുമ്പ് (Soft Iron)', en: 'Soft iron' }, { ml: 'ചെമ്പ്', en: 'Copper' }, { ml: 'തടി', en: 'Wood' }], answer: 1, explain: { ml: 'വൈദ്യുതി നിർത്തുമ്പോൾ ഉടൻ കാന്തികത നഷ്ടപ്പെടാൻ പച്ച ഇരുമ്പാണ് നല്ലത്.', en: 'Soft iron magnetizes and demagnetizes instantly.' } },
    { q: { ml: 'ഒരു കാന്തം രണ്ട് കഷണങ്ങളായി മുറിച്ചാൽ എന്ത് സംഭവിക്കും?', en: 'What happens if a bar magnet is cut in half?' }, options: [{ ml: 'ധ്രുവങ്ങൾ നഷ്ടപ്പെടും', en: 'Loses magnetism' }, { ml: 'രണ്ടും സ്വതന്ത്ര N–S കാന്തങ്ങളാകും', en: 'Each becomes a complete N–S magnet' }, { ml: 'ഒന്ന് N ഉം ഒന്ന് S ഉം മാത്രം', en: 'Separate N and S poles' }, { ml: 'പൊട്ടിത്തെറിക്കും', en: 'Breaks apart' }], answer: 1, explain: { ml: 'കാന്തിക ഏകധ്രുവം (Monopole) സാധ്യമല്ല.', en: 'Magnetic poles always occur in pairs.' } }
  ]
};
