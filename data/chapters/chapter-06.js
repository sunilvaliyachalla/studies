export default {
  id: 'ch06',
  num: '06',
  simId: 'energy',
  title: { ml: 'ഊർജസ്രോതസ്സുകൾ', en: 'Energy Sources' },
  modes: {
    easy: [
      {
        ask: { ml: 'ജലവൈദ്യുത നിലയത്തിലെ ഊർജമാറ്റ ക്രമം ഡാഷ് ബോക്സുകളിൽ വയ്ക്കൂ.', en: 'Build the energy transformation chain inside a hydroelectric plant.' },
        visual: {
          type: 'tiles', cols: 3,
          slots: [
            { id: 's1', label: { ml: '1. അണക്കെട്ടിലെ ജലം', en: '1. Stored Water' }, accepts: 'pe' },
            { id: 's2', label: { ml: '2. ഒഴുകി ടർബൈൻ കറക്കുന്നു', en: '2. Falling Water' }, accepts: 'ke' },
            { id: 's3', label: { ml: '3. ജനറേറ്റർ ഔട്ട്പുട്ട്', en: '3. Generator Output' }, accepts: 'ee' }
          ],
          tiles: [
            { id: 'ee', label: { ml: 'വൈദ്യുതോർജം (Electric)', en: 'Electrical Energy' }, color: 'y' },
            { id: 'pe', label: { ml: 'സ്ഥിതികോർജം (Potential)', en: 'Potential Energy' }, color: 's' },
            { id: 'ke', label: { ml: 'ഗതികോർജം (Kinetic)', en: 'Kinetic Energy' }, color: 'g' }
          ]
        },
        examTip: { ml: 'ക്രൂഡോയിൽ ശുദ്ധീകരിച്ചാൽ: പെട്രോൾ, ഡീസൽ, മണ്ണെണ്ണ, LPG എന്നിവ ലഭിക്കും. വിമാനങ്ങളിൽ ജെറ്റ് ഫ്യുവൽ ഉപയോഗിക്കുന്നു.', en: 'Refining crude oil yields petrol, diesel, kerosene, and LPG.' }
      }
    ],
    try: [
      {
        ask: { ml: 'ജലനിരപ്പ് ഉയരവും (h) ഒഴുക്കും മാറ്റി വൈദ്യുതി ഉൽപ്പാദനം എങ്ങനെ കൂടുന്നു എന്ന് കാണൂ.', en: 'Adjust dam head height and water flow to see power output change.' },
        visual: { type: 'sim', simId: 'energy' },
        bullets: [
          { ml: 'ജലം കത്താൻ സഹായിക്കുന്നില്ല; കത്താൻ വായു/ഓക്സിജൻ (O₂) അനിവാര്യമാണ് (മെഴുകുതിരി-ഗ്ലാസ് പരീക്ഷണം).', en: 'Candle under glass extinguishes once O₂ runs out!' },
          { ml: 'കാറ്റാടിയന്ത്രം: കാറ്റിന്റെ ഗതികോർജം → ടർബൈൻ → ജനറേറ്റർ → വൈദ്യുതി.', en: 'Windmill converts kinetic energy of wind to electricity.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'നവീകരിക്കാവുന്നതും നവീകരിക്കാനാകാത്തതുമായ ഊർജസ്രോതസ്സുകൾ വേർതിരിക്കൂ.', en: 'Sort into Renewable vs Non-renewable energy sources.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'ren', label: { ml: 'നവീകരിക്കാവുന്നവ (Renewable)', en: 'Renewable' } }, { id: 'non', label: { ml: 'ഫോസിൽ / തീർന്നുപോകുന്നവ', en: 'Non-renewable' } }],
          items: [
            { id: '1', label: { ml: 'സൗരോർജം', en: 'Solar' }, bucket: 'ren', color: 'y' },
            { id: '2', label: { ml: 'കൽക്കരി', en: 'Coal' }, bucket: 'non', color: 'p' },
            { id: '3', label: { ml: 'കാറ്റ് (Wind)', en: 'Wind' }, bucket: 'ren', color: 's' },
            { id: '4', label: { ml: 'പെട്രോളിയം', en: 'Petroleum' }, bucket: 'non', color: 'w' },
            { id: '5', label: { ml: 'ജലവൈദ്യുതി', en: 'Hydro' }, bucket: 'ren', color: 'g' },
            { id: '6', label: { ml: 'പ്രകൃതിവാതകം', en: 'Natural Gas' }, bucket: 'non', color: 'p' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'കത്തുന്ന മെഴുകുതിരി ഗ്ലാസ് കൊണ്ട് മൂടിയാൽ കുറച്ച് സമയത്തിന് ശേഷം അണയുന്നത് എന്തുകൊണ്ട്?', en: 'Why does a burning candle go out when covered with a glass?' },
        visual: { type: 'figure', simId: 'energy' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'ഗ്ലാസിനുള്ളിലെ ഓക്സിജൻ (വായു) തീരുന്നതുകൊണ്ട്', en: 'Oxygen inside the glass is used up' }, { ml: 'ചൂട് കൂടുന്നതുകൊണ്ട്', en: 'Heat increases' }, { ml: 'മെഴുക് ഉരുകുന്നതുകൊണ്ട്', en: 'Wax melts' }],
          answer: 0,
          explain: { ml: 'ജ്വലനത്തിന് (Combustion) ഓക്സിജൻ അത്യന്താപേക്ഷിതമാണ്.', en: 'Combustion stops without oxygen.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'വിമാനങ്ങളിൽ സാധാരണയായി ഉപയോഗിക്കുന്ന ഇന്ധനം?', en: 'Fuel commonly used in airplanes?' }, options: [{ ml: 'പെട്രോൾ', en: 'Petrol' }, { ml: 'ഡീസൽ', en: 'Diesel' }, { ml: 'ജെറ്റ് ഫ്യുവൽ', en: 'Jet fuel' }, { ml: 'കൽക്കരി', en: 'Coal' }], answer: 2, explain: { ml: 'SCERT V Unit 6: വിമാനങ്ങളിൽ ജെറ്റ് ഫ്യുവൽ ആണ് ഉപയോഗിക്കുന്നത്.', en: 'Aircraft run on aviation jet fuel.' } },
    { q: { ml: 'താപവൈദ്യുത നിലയങ്ങളിൽ പ്രധാനമായും ഉപയോഗിക്കുന്ന ഫോസിൽ ഇന്ധനം?', en: 'Main fossil fuel used in thermal power stations?' }, options: [{ ml: 'കൽക്കരി (Coal)', en: 'Coal' }, { ml: 'വിറക്', en: 'Firewood' }, { ml: 'മണ്ണെണ്ണ', en: 'Kerosene' }, { ml: 'ചാണകം', en: 'Biogas' }], answer: 0, explain: { ml: 'ഇന്ന് കൽക്കരി പ്രധാനമായും താപവൈദ്യുത നിലയങ്ങളിലാണ് ഉപയോഗിക്കുന്നത്.', en: 'Coal fires steam turbines in thermal plants.' } },
    { q: { ml: 'ക്രൂഡോയിൽ ശുദ്ധീകരിക്കുമ്പോൾ ലഭിക്കാത്തത് ഏത്?', en: 'Which is NOT a product of crude oil refining?' }, options: [{ ml: 'പെട്രോൾ', en: 'Petrol' }, { ml: 'LPG', en: 'LPG' }, { ml: 'മണ്ണെണ്ണ', en: 'Kerosene' }, { ml: 'കൽക്കരി', en: 'Coal' }], answer: 3, explain: { ml: 'കൽക്കരി വേറൊരു ഖര ഫോസിൽ ഇന്ധനമാണ്.', en: 'Coal is mined separately as a solid fossil fuel.' } },
    { q: { ml: 'വിറകടുപ്പിൽ താപനഷ്ടം കുറയ്ക്കാൻ എന്ത് ശ്രദ്ധിക്കണം?', en: 'How to reduce heat loss in a firewood stove?' }, options: [{ ml: 'പാത്രത്തിനും അടുപ്പിനും ഇടയിൽ വിടവ് കുറയ്ക്കുക', en: 'Reduce gap between vessel and stove' }, { ml: 'വിടവ് കൂട്ടുക', en: 'Increase gap' }, { ml: 'ചൂടുവെള്ളം ഒഴിക്കുക', en: 'Pour hot water' }, { ml: 'കാറ്റ് തട്ടാതെ അടയ്ക്കുക', en: 'Block all air' }], answer: 0, explain: { ml: 'പാത്രവും അടുപ്പും തമ്മിൽ വിടവ് കുറവാണെങ്കിൽ താപോർജം പാഴാകില്ല.', en: 'Minimizing the gap directs heat straight into the vessel.' } },
    { q: { ml: 'ജ്വലനത്തിന് (കത്തുന്നതിന്) സഹായിക്കുന്ന വാതകം?', en: 'Gas supporting combustion?' }, options: [{ ml: 'കാർബൺ ഡൈഓക്സൈഡ്', en: 'CO₂' }, { ml: 'ഓക്സിജൻ (O₂)', en: 'Oxygen (O₂)' }, { ml: 'ഹൈഡ്രജൻ', en: 'Hydrogen' }, { ml: 'നൈട്രജൻ', en: 'Nitrogen' }], answer: 1, explain: { ml: 'ഓക്സിജന്റെ സാന്നിധ്യത്തിലേ ജ്വലനം നടക്കൂ.', en: 'Oxygen supports combustion.' } }
  ]
};
