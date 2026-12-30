export default {
  id: 'c7-06',
  num: 'C7·6',
  simId: 'heat',
  title: { ml: 'താപം നിത്യജീവിതത്തിൽ', en: 'Heat in Daily Life' },
  modes: {
    easy: [
      {
        ask: { ml: 'താപക്കൈമാറ്റത്തിന്റെ മൂന്ന് രീതികൾ (SCERT VII Unit 6) ഡാഷ് ബോക്സിൽ ചേർക്കൂ.', en: 'Match the 3 modes of heat transfer.' },
        visual: {
          type: 'tiles', cols: 3,
          slots: [
            { id: 'h1', label: { ml: 'ഖര ലോഹങ്ങൾ', en: 'Solid metals' }, accepts: 'cond' },
            { id: 'h2', label: { ml: 'ദ്രാവകം / വാതകം', en: 'Liquids & gases' }, accepts: 'conv' },
            { id: 'h3', label: { ml: 'മാധ്യമം ആവശ്യമില്ല', en: 'No medium needed' }, accepts: 'rad' }
          ],
          tiles: [
            { id: 'rad', label: { ml: 'വികിരണം (Radiation)', en: 'Radiation' }, color: 'p' },
            { id: 'cond', label: { ml: 'ചാലനം (Conduction)', en: 'Conduction' }, color: 'y' },
            { id: 'conv', label: { ml: 'സംവഹനം (Convection)', en: 'Convection' }, color: 's' }
          ]
        },
        examTip: { ml: 'തെർമോസ് ഫ്ലാസ്കിൽ വാക്വം ചാലനവും സംവഹനവും തടയുന്നു; വെള്ളിപൂശിയ ഭിത്തി വികിരണം തടയുന്നു.', en: 'Thermos flask vacuum stops conduction/convection; silver wall stops radiation.' }
      }
    ],
    try: [
      {
        ask: { ml: 'Celsius സ്ലൈഡർ നീക്കി °F, Kelvin സ്കെയിലുകൾ തത്സമയം താരതമ്യം ചെയ്യൂ.', en: 'Slide Celsius to compare Fahrenheit and Kelvin readings.' },
        visual: { type: 'sim', simId: 'heat' },
        bullets: [
          { ml: 'വേനൽക്കാലത്ത് വെളുത്ത/ഇളം നിറമുള്ള വസ്ത്രങ്ങൾ ധരിക്കുന്നത് വികിരണം പ്രതിഫലിപ്പിക്കാനാണ്.', en: 'Light colours reflect radiant heat in summer.' },
          { ml: 'കടൽക്കാറ്റും കരക്കാറ്റും സംവഹനപ്രവാഹം മൂലമാണ് ഉണ്ടാകുന്നത്.', en: 'Sea breeze & land breeze result from convection currents.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'വസ്തുക്കളെ താപചാലകങ്ങൾ vs കുചാലകങ്ങൾ ആയി വേർതിരിക്കൂ.', en: 'Sort materials into Thermal Conductors vs Insulators.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'c', label: { ml: 'താപചാലകം', en: 'Conductor' } }, { id: 'i', label: { ml: 'താപകുചാലകം', en: 'Insulator' } }],
          items: [
            { id: '1', label: { ml: 'സ്റ്റീൽ / ചെമ്പ്', en: 'Steel / Copper' }, bucket: 'c', color: 'y' },
            { id: '2', label: { ml: 'മരം / ബേക്കലൈറ്റ്', en: 'Wood / Bakelite' }, bucket: 'i', color: 'w' },
            { id: '3', label: { ml: 'അലൂമിനിയം', en: 'Aluminium' }, bucket: 'c', color: 's' },
            { id: '4', label: { ml: 'കമ്പിളി / വായു', en: 'Wool / Air' }, bucket: 'i', color: 'p' },
            { id: '5', label: { ml: 'മെർക്കുറി (രസം)', en: 'Mercury' }, bucket: 'c', color: 'g' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ക്ലിനിക്കൽ തെർമോമീറ്ററിൽ 0°C മുതൽ 100°C വരെയല്ല, 35°C മുതൽ 42°C വരെയുള്ള അളവ് മാത്രമുള്ളത് എന്തുകൊണ്ട്?', en: 'Why is a clinical thermometer scaled only from 35°C to 42°C?' },
        visual: { type: 'figure', simId: 'heat' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'മനുഷ്യന്റെ ശരീരതാപനില സാധാരണ ഈ പരിധിയിൽ മാത്രമാണ് (37°C)', en: 'Human body temperature stays within this range' }, { ml: 'മെർക്കുറി 42°C-ൽ ഉരുകും', en: 'Mercury melts at 42°C' }, { ml: 'ചില്ലു പൊട്ടും', en: 'Glass breaks above 42°C' }],
          answer: 0,
          explain: { ml: 'സാധാരണ മനുഷ്യശരീര താപനില 37°C (98.6°F) ആണ്.', en: 'Normal body temp is 37°C / 98.6°F.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'കണികകളുടെ സ്ഥാനമാറ്റമില്ലാതെ ഖരപദാർത്ഥങ്ങളിൽ നടക്കുന്ന താപപ്രസരണം?', en: 'Heat transfer in solids without particle movement?' }, options: [{ ml: 'ചാലനം (Conduction)', en: 'Conduction' }, { ml: 'സംവഹനം', en: 'Convection' }, { ml: 'വികിരണം', en: 'Radiation' }, { ml: 'ബാഷ്പീകരണം', en: 'Evaporation' }], answer: 0, explain: { ml: 'ലോഹക്കമ്പി ചൂടാകുമ്പോൾ തന്മാത്രകൾ തമ്മിൽ താപം കൈമാറുന്നു.', en: 'Adjacent atoms pass vibrations along.' } },
    { q: { ml: 'ദ്രാവകങ്ങളിലും വാതകങ്ങളിലും കണികകളുടെ സ്ഥാനമാറ്റം വഴി നടക്കുന്ന താപക്കൈമാറ്റം?', en: 'Heat transfer by movement of fluid particles?' }, options: [{ ml: 'സംവഹനം (Convection)', en: 'Convection' }, { ml: 'ചാലനം', en: 'Conduction' }, { ml: 'വികിരണം', en: 'Radiation' }, { ml: 'ഘനീഭവനം', en: 'Condensation' }], answer: 0, explain: { ml: 'ചൂടായ ജല/വായു തന്മാത്രകൾ മുകളിലേക്ക് ഉയരുന്നു.', en: 'Creates convection currents.' } },
    { q: { ml: 'മാധ്യമത്തിന്റെ സഹായമില്ലാതെ താപം പ്രസരിക്കുന്ന രീതി?', en: 'Mode of heat transfer requiring no medium?' }, options: [{ ml: 'വികിരണം (Radiation)', en: 'Radiation' }, { ml: 'ചാലനം', en: 'Conduction' }, { ml: 'സംവഹനം', en: 'Convection' }, { ml: 'ഉരുകൽ', en: 'Melting' }], answer: 0, explain: { ml: 'സൂര്യപ്രകാശം ഭൂമിയിലെത്തുന്നത് വികിരണം വഴിയാണ്.', en: 'Travels through vacuum.' } },
    { q: { ml: 'ക്ലിനിക്കൽ തെർമോമീറ്ററിന്റെ അളവ് പരിധി?', en: 'Scale range of a clinical thermometer?' }, options: [{ ml: '35°C – 42°C', en: '35°C – 42°C' }, { ml: '0°C – 100°C', en: '0°C – 100°C' }, { ml: '−10°C – 110°C', en: '−10°C – 110°C' }, { ml: '20°C – 80°C', en: '20°C – 80°C' }], answer: 0, explain: { ml: 'ലബോറട്ടറി തെർമോമീറ്റർ സാധാരണ −10°C മുതൽ 110°C വരെയാണ്.', en: 'Normal human temp is 37°C (98.6°F).' } },
    { q: { ml: 'തണുപ്പ് കാലത്ത് കമ്പിളി വസ്ത്രങ്ങൾ ചൂട് നൽകാൻ കാരണം?', en: 'Woollen clothes keep us warm in winter because?' }, options: [{ ml: 'നാരുകൾക്കിടയിലെ വായു താപകുചാലകമാണ്', en: 'Trapped air between fibres insulates body heat' }, { ml: 'കമ്പിളി ചൂട് നിർമ്മിക്കുന്നു', en: 'Wool generates heat' }, { ml: 'വികിരണം കൂട്ടുന്നു', en: 'Increases radiation' }, { ml: 'ഈർപ്പം വലിച്ചെടുക്കുന്നു', en: 'Absorbs water' }], answer: 0, explain: { ml: 'വായു ശരീരതാപം പുറത്തേക്ക് പോകാതെ തടയുന്നു.', en: 'Air is a poor conductor of heat.' } },
    { q: { ml: 'പകൽ സമയത്ത് കടലിൽ നിന്ന് കരയിലേക്ക് വീശുന്ന കാറ്റ്?', en: 'Cool wind blowing from sea to land during daytime?' }, options: [{ ml: 'കടൽക്കാറ്റ് (Sea breeze)', en: 'Sea breeze' }, { ml: 'കരക്കാറ്റ്', en: 'Land breeze' }, { ml: 'മൺസൂൺ', en: 'Monsoon' }, { ml: 'ചുഴലിക്കാറ്റ്', en: 'Cyclone' }], answer: 0, explain: { ml: 'പകൽ കര വേഗം ചൂടായി വായു ഉയരുമ്പോൾ കടലിൽ നിന്നുള്ള തണുത്ത വായു എത്തുന്നു.', en: 'Land heats faster than sea during the day.' } },
    { q: { ml: 'പാചകപാത്രങ്ങളുടെ പിടി നിർമ്മിക്കാൻ ഉപയോഗിക്കുന്ന താപകുചാലക പ്ലാസ്റ്റിക്?', en: 'Heat-resistant plastic used for saucepan handles?' }, options: [{ ml: 'ബേക്കലൈറ്റ് (Bakelite)', en: 'Bakelite' }, { ml: 'PVC', en: 'PVC' }, { ml: 'പോളിത്തീൻ', en: 'Polythene' }, { ml: 'നൈലോൺ', en: 'Nylon' }], answer: 0, explain: { ml: 'ബേക്കലൈറ്റ് ഒരു തെർമോസെറ്റിംഗ് പ്ലാസ്റ്റിക്കാണ്.', en: 'Poor heat conductor and resists melting.' } },
    { q: { ml: 'താപത്തിന്റെ SI യൂണിറ്റ് ഏത്?', en: 'SI unit of heat energy?' }, options: [{ ml: 'ജൂൾ (Joule)', en: 'Joule (J)' }, { ml: 'കെൽവിൻ', en: 'Kelvin' }, { ml: 'വാട്ട്', en: 'Watt' }, { ml: 'ന്യൂട്ടൺ', en: 'Newton' }], answer: 0, explain: { ml: 'താപം ഊർജമായതിനാൽ ജൂൾ (J); താപനിലയുടെ SI യൂണിറ്റ് കെൽവിൻ (K).', en: 'Heat = Joule; Temperature = Kelvin.' } }
  ]
};
