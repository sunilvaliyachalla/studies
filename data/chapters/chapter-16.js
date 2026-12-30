export default {
  id: 'ch16',
  num: '16',
  simId: 'heat',
  title: { ml: 'താപം നിത്യജീവിതത്തിൽ', en: 'Heat & Thermal Physics' },
  modes: {
    easy: [
      {
        ask: { ml: 'താപപ്രസരണത്തിന്റെ (Heat Transfer) മൂന്ന് രീതികൾ യോജിപ്പിക്കൂ.', en: 'Match the 3 modes of heat transfer.' },
        visual: {
          type: 'tiles', cols: 3,
          slots: [
            { id: 'h1', label: { ml: 'ലോഹങ്ങൾ (Solids)', en: 'Solids' }, accepts: 'cond' },
            { id: 'h2', label: { ml: 'ദ്രാവകം / വാതകം', en: 'Fluids' }, accepts: 'conv' },
            { id: 'h3', label: { ml: 'മാധ്യമം ആവശ്യമില്ല', en: 'Vacuum' }, accepts: 'rad' }
          ],
          tiles: [
            { id: 'rad', label: { ml: 'വികിരണം (Radiation)', en: 'Radiation' }, color: 'p' },
            { id: 'cond', label: { ml: 'ചാലനം (Conduction)', en: 'Conduction' }, color: 'y' },
            { id: 'conv', label: { ml: 'സംവഹനം (Convection)', en: 'Convection' }, color: 's' }
          ]
        },
        examTip: { ml: '−40°C = −40°F! മനുഷ്യന്റെ സാധാരണ ശരീരതാപനില: 37°C (98.6°F / 310 K).', en: '−40°C equals −40°F. Normal body temp = 37°C = 98.6°F.' }
      }
    ],
    try: [
      {
        ask: { ml: 'Celsius സ്ലൈഡർ നീക്കി °F ഉം Kelvin ഉം തത്സമയം താരതമ്യം ചെയ്യൂ.', en: 'Slide Celsius to see simultaneous Fahrenheit and Kelvin readings.' },
        visual: { type: 'sim', simId: 'heat' },
        bullets: [
          { ml: 'F = (9/5)C + 32 · K = C + 273', en: 'Conversion formulas: F = 1.8C + 32, K = C + 273' },
          { ml: 'സൂര്യപ്രകാശം ഭൂമിയിലെത്തുന്നത് വികിരണം (Radiation) വഴിയാണ്.', en: 'Sunlight reaches Earth via radiation through vacuum.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'താപ ചാലകങ്ങൾ (Conductors) vs കുചാലകങ്ങൾ (Insulators) വേർതിരിക്കൂ.', en: 'Sort materials into Heat Conductors vs Insulators.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'c', label: { ml: 'താപചാലകങ്ങൾ', en: 'Conductors' } }, { id: 'i', label: { ml: 'കുചാലകങ്ങൾ', en: 'Insulators' } }],
          items: [
            { id: '1', label: { ml: 'ചെമ്പ് (Copper)', en: 'Copper' }, bucket: 'c', color: 'y' },
            { id: '2', label: { ml: 'തടി (Wood)', en: 'Wood' }, bucket: 'i', color: 'w' },
            { id: '3', label: { ml: 'അലൂമിനിയം', en: 'Aluminium' }, bucket: 'c', color: 's' },
            { id: '4', label: { ml: 'പ്ലാസ്റ്റിക്', en: 'Plastic' }, bucket: 'i', color: 'p' },
            { id: '5', label: { ml: 'വായു (Air)', en: 'Air' }, bucket: 'i', color: 'w' },
            { id: '6', label: { ml: 'ഇരുമ്പ് (Iron)', en: 'Iron' }, bucket: 'c', color: 'g' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: '27°C താപനില എത്ര കെൽവിൻ (K = C + 273) ആണ്?', en: 'Convert 27°C into Kelvin (K = C + 273).' },
        visual: { type: 'figure', simId: 'heat' },
        check: {
          kind: 'numeric', prefix: 'K = 27 + 273 =', unit: 'K', answer: 300,
          wrongHint: { ml: '27 + 273 കൂട്ടുക.', en: 'Add 27 + 273.' },
          explain: { ml: '27 + 273 = 300 K.', en: '27°C = 300 K.' }
        },
        hint: { ml: 'K = °C + 273', en: 'Add 273 to Celsius.' }
      }
    ]
  },
  quiz: [
    { q: { ml: 'സെൽഷ്യസും ഫാരൻഹീറ്റും ഒരേ മൂല്യം കാണിക്കുന്ന താപനില?', en: 'Temperature where Celsius and Fahrenheit read identically?' }, options: [{ ml: '0°', en: '0°' }, { ml: '−40°', en: '−40°' }, { ml: '100°', en: '100°' }, { ml: '32°', en: '32°' }], answer: 1, explain: { ml: '−40°C = −40°F.', en: '−40 is the crossover point.' } },
    { q: { ml: 'സൂര്യനിൽ നിന്നുള്ള താപം ഭൂമിയിലെത്തുന്ന രീതി?', en: 'Heat from Sun reaches Earth by?' }, options: [{ ml: 'ചാലനം', en: 'Conduction' }, { ml: 'സംവഹനം', en: 'Convection' }, { ml: 'വികിരണം (Radiation)', en: 'Radiation' }, { ml: 'ബാഷ്പീകരണം', en: 'Evaporation' }], answer: 2, explain: { ml: 'വികിരണത്തിന് മാധ്യമം ആവശ്യമില്ല.', en: 'Radiation travels through vacuum.' } },
    { q: { ml: 'കടൽക്കാറ്റും കരക്കാറ്റും ഉണ്ടാകാൻ കാരണമായ താപപ്രസരണ രീതി?', en: 'Sea breeze and land breeze are caused by?' }, options: [{ ml: 'ചാലനം', en: 'Conduction' }, { ml: 'സംവഹനം (Convection)', en: 'Convection' }, { ml: 'വികിരണം', en: 'Radiation' }, { ml: 'സാന്ദ്രതയില്ലായ്മ', en: 'Vacuum' }], answer: 1, explain: { ml: 'ചൂടായ വായു മുകളിലേക്കുയരുന്ന സംവഹനപ്രവാഹമാണ് കാരണം.', en: 'Warm air rises and cooler air flows in.' } },
    { q: { ml: 'ക്ലിനിക്കൽ തെർമോമീറ്ററിൽ സാധാരണ ഉപയോഗിക്കുന്ന ദ്രാവകം?', en: 'Liquid traditionally used in clinical thermometers?' }, options: [{ ml: 'ജലം', en: 'Water' }, { ml: 'മെർക്കുറി (രസം)', en: 'Mercury' }, { ml: 'മണ്ണെണ്ണ', en: 'Kerosene' }, { ml: 'എണ്ണ', en: 'Oil' }], answer: 1, explain: { ml: 'മെർക്കുറി ചില്ലിൽ പറ്റിപ്പിടിക്കുന്നില്ല, തിളക്കമുള്ളതും ഏകീകൃതമായി വികസിക്കുന്നതുമാണ്.', en: 'Mercury expands uniformly and doesn’t wet glass.' } },
    { q: { ml: 'ഏറ്റവും കൂടുതൽ വിശിഷ്ടതാപധാരിത (Specific Heat) ഉള്ള ദ്രാവകം?', en: 'Liquid with highest specific heat capacity?' }, options: [{ ml: 'ജലം (Water)', en: 'Water' }, { ml: 'മെർക്കുറി', en: 'Mercury' }, { ml: 'ആൽക്കഹോൾ', en: 'Alcohol' }, { ml: 'എണ്ണ', en: 'Oil' }], answer: 0, explain: { ml: 'റേഡിയേറ്ററുകളിൽ കൂളന്റായി ജലം ഉപയോഗിക്കാൻ ഇതാണ് കാരണം.', en: 'Used as coolant because it absorbs large heat per degree rise.' } }
  ]
};
