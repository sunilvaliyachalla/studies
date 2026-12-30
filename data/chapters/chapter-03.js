export default {
  id: 'ch03',
  num: '03',
  simId: 'water',
  title: { ml: 'ജലം നിത്യജീവിതത്തിൽ', en: 'Water in Daily Life' },
  modes: {
    easy: [
      {
        ask: { ml: 'ലായനിയുടെ മൂന്ന് ഘടകങ്ങൾ ഡാഷ് ബോക്സുകളിൽ ചേർക്കൂ (ഉദാ: ഉപ്പുവെള്ളം).', en: 'Assemble the components of salt water solution.' },
        visual: {
          type: 'tiles', cols: 3,
          slots: [
            { id: 's1', label: { ml: 'ലീനം (Solute)', en: 'Solute' }, accepts: 't1' },
            { id: 's2', label: { ml: 'ലായകം (Solvent)', en: 'Solvent' }, accepts: 't2' },
            { id: 's3', label: { ml: 'ലായനി (Solution)', en: 'Solution' }, accepts: 't3' }
          ],
          tiles: [
            { id: 't2', label: { ml: 'ജലം (Water)', en: 'Water' }, color: 's' },
            { id: 't3', label: { ml: 'ഉപ്പുവെള്ളം', en: 'Salt water' }, color: 'g' },
            { id: 't1', label: { ml: 'ഉപ്പ് (Salt)', en: 'Salt' }, color: 'y' }
          ]
        },
        examTip: { ml: 'കൂടുതൽ പദാർത്ഥങ്ങളെ ലയിപ്പിക്കുന്നതിനാൽ ജലത്തെ സാർവിക ലായകം (Universal Solvent) എന്ന് വിളിക്കുന്നു.', en: 'Water is called the Universal Solvent because it dissolves more substances than any other liquid.' }
      }
    ],
    try: [
      {
        ask: { ml: 'താപനില സ്ലൈഡർ നീക്കി ഖരം (Ice), ദ്രാവകം (Water), വാതകം (Steam) അവസ്ഥകൾ നിരീക്ഷിക്കൂ.', en: 'Drag the temperature slider to watch water change state between Ice, Liquid, and Steam.' },
        visual: { type: 'sim', simId: 'water' },
        bullets: [
          { ml: 'ദ്രവണാങ്കം (Freezing/Melting): 0°C (273 K)', en: 'Freezing / Melting point: 0°C (273 K)' },
          { ml: 'തിളനില (Boiling): 100°C (373 K)', en: 'Boiling point: 100°C (373 K)' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'ജലത്തിൽ ലയിക്കുന്നവയും ലയിക്കാത്തവയും വേർതിരിക്കൂ.', en: 'Sort substances into Soluble and Insoluble in water.' },
        visual: {
          type: 'classifier',
          buckets: [
            { id: 'sol', label: { ml: 'ലയിക്കുന്നവ (Soluble)', en: 'Soluble' } },
            { id: 'ins', label: { ml: 'ലയിക്കാത്തവ (Insoluble)', en: 'Insoluble' } }
          ],
          items: [
            { id: '1', label: { ml: 'CO₂ (സോഡ)', en: 'CO₂ gas (Soda)' }, bucket: 'sol', color: 's' },
            { id: '2', label: { ml: 'മണ്ണെണ്ണ', en: 'Kerosene' }, bucket: 'ins', color: 'p' },
            { id: '3', label: { ml: 'പഞ്ചസാര', en: 'Sugar' }, bucket: 'sol', color: 'y' },
            { id: '4', label: { ml: 'വെളിച്ചെണ്ണ', en: 'Coconut oil' }, bucket: 'ins', color: 'w' },
            { id: '5', label: { ml: 'തുരിശ്', en: 'Copper sulphate' }, bucket: 'sol', color: 's' },
            { id: '6', label: { ml: 'മെഴുക്', en: 'Wax' }, bucket: 'ins', color: 'p' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'സോഡാക്കുപ്പി തുറക്കുമ്പോൾ കുമിളകളായി പുറത്തുവരുന്ന വാതകം ഏത്?', en: 'Which gas escapes as bubbles when you open a soda bottle?' },
        visual: { type: 'figure', simId: 'water' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'കാർബൺ ഡൈഓക്സൈഡ് (CO₂)', en: 'Carbon dioxide (CO₂)' }, { ml: 'നൈട്രജൻ', en: 'Nitrogen' }, { ml: 'ഹീലിയം', en: 'Helium' }],
          answer: 0,
          explain: { ml: 'ഉയർന്ന മർദ്ദത്തിൽ CO₂ ജലത്തിൽ ലയിപ്പിച്ചാണ് സോഡ ഉണ്ടാക്കുന്നത്. അടപ്പ് തുറക്കുമ്പോൾ മർദ്ദം കുറഞ്ഞ് CO₂ പുറത്തുവരുന്നു.', en: 'CO₂ dissolved under pressure escapes once the cap is opened.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'സാർവിക ലായകം (Universal Solvent) എന്നറിയപ്പെടുന്നത്?', en: 'Known as the Universal Solvent?' }, options: [{ ml: 'മണ്ണെണ്ണ', en: 'Kerosene' }, { ml: 'ജലം (Water)', en: 'Water' }, { ml: 'എണ്ണ', en: 'Oil' }, { ml: 'മദ്യം', en: 'Alcohol' }], answer: 1, explain: { ml: 'നിരവധി വസ്തുക്കളെ ലയിപ്പിക്കാനുള്ള കഴിവുള്ളതിനാൽ ജലം സാർവിക ലായകമാണ്.', en: 'Water dissolves the widest range of substances.' } },
    { q: { ml: 'ജലത്തിന്റെ തിളനില എത്രയാണ്?', en: 'Boiling point of pure water at sea level?' }, options: [{ ml: '0°C', en: '0°C' }, { ml: '50°C', en: '50°C' }, { ml: '100°C', en: '100°C' }, { ml: '212°C', en: '212°C' }], answer: 2, explain: { ml: '100°C (അഥവാ 212°F / 373 K).', en: '100°C equals 212°F and 373 K.' } },
    { q: { ml: 'പരസ്പരം ബന്ധിപ്പിച്ച കുപ്പികളിൽ/കിണറുകളിൽ ജലം എങ്ങനെ നിൽക്കും?', en: 'Water level in interconnected containers/wells?' }, options: [{ ml: 'വ്യത്യസ്ത നിരപ്പിൽ', en: 'Different levels' }, { ml: 'ഒരേ നിരപ്പിൽ', en: 'Same horizontal level' }, { ml: 'വലിയതിൽ കൂടുതൽ', en: 'Higher in wider' }, { ml: 'ചെറിയതിൽ താഴ്ന്ന്', en: 'Lower in narrower' }], answer: 1, explain: { ml: 'ജലം അതിന്റെ നിരപ്പ് സ്വയം പാലിക്കുന്നു (SCERT V Unit 3).', en: 'Water finds its own level.' } },
    { q: { ml: 'ലോകത്ത് ഏകദേശം എത്ര ആളുകൾക്ക് ശുദ്ധജലക്ഷാമം ഉണ്ടെന്നാണ് SCERT V പറയുന്നത്?', en: 'Approx. people facing freshwater scarcity per SCERT V?' }, options: [{ ml: '20 കോടി', en: '200 million' }, { ml: '200 കോടി (2 billion)', en: '2 billion' }, { ml: '50 ലക്ഷം', en: '5 million' }, { ml: '10 കോടി', en: '100 million' }], answer: 1, explain: { ml: 'ഏകദേശം 200 കോടി ആളുകൾക്ക് ആവശ്യത്തിന് ശുദ്ധജലം ലഭിക്കുന്നില്ല.', en: 'About 200 crore (2 billion) people lack adequate safe drinking water.' } },
    { q: { ml: 'നനഞ്ഞ തുണി ഉണങ്ങുന്നത് ഏത് പ്രക്രിയ മൂലമാണ്?', en: 'Wet clothes dry due to?' }, options: [{ ml: 'ഘനീഭവനം (Condensation)', en: 'Condensation' }, { ml: 'ബാഷ്പീകരണം (Evaporation)', en: 'Evaporation' }, { ml: 'ഉരുകൽ', en: 'Melting' }, { ml: 'ഉറയൽ', en: 'Freezing' }], answer: 1, explain: { ml: 'ഏത് താപനിലയിലും ദ്രാവകം വാതകമാകുന്നതാണ് ബാഷ്പീകരണം.', en: 'Evaporation occurs at any temperature below boiling.' } }
  ]
};
