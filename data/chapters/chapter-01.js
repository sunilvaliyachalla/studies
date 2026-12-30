export default {
  id: 'ch01',
  num: '01',
  simId: 'eco',
  title: { ml: 'ഒറ്റയല്ലൊരു ജീവിയും', en: 'No Living Being is Alone' },
  modes: {
    easy: [
      {
        ask: { ml: 'ശരിയായ ആഹാരശൃംഖലയുടെ ക്രമം ഡാഷ് ബോക്സുകളിൽ വയ്ക്കൂ.', en: 'Build the correct food chain from producer to decomposer.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 's1', label: { ml: '1. ഉൽപാദകർ', en: '1. Producer' }, accepts: 't1' },
            { id: 's2', label: { ml: '2. പ്രാഥമിക ഉപഭോക്താവ്', en: '2. Primary Consumer' }, accepts: 't2' },
            { id: 's3', label: { ml: '3. ദ്വിതീയ ഉപഭോക്താവ്', en: '3. Secondary Consumer' }, accepts: 't3' },
            { id: 's4', label: { ml: '4. വിഘാടകർ', en: '4. Decomposer' }, accepts: 't4' }
          ],
          tiles: [
            { id: 't3', label: { ml: 'തവള / Frog', en: 'Frog' }, color: 'p' },
            { id: 't1', label: { ml: 'നെൽച്ചെടി / Grass', en: 'Grass / Paddy' }, color: 'g' },
            { id: 't4', label: { ml: 'ബാക്ടീരിയ / Fungi', en: 'Bacteria / Fungi' }, color: 'w' },
            { id: 't2', label: { ml: 'പുൽച്ചാടി / Grasshopper', en: 'Grasshopper' }, color: 'y' }
          ]
        },
        hint: { ml: 'സ്വയം ആഹാരം നിർമ്മിക്കുന്ന പച്ചസസ്യങ്ങളിൽ നിന്ന് തുടങ്ങുക.', en: 'Always start with green plants (producers).' },
        examTip: { ml: 'എല്ലാ ആഹാരശൃംഖലകളുടെയും പ്രാഥമിക ഊർജസ്രോതസ്സ് സൂര്യനാണ്.', en: 'The Sun is the ultimate source of energy in food chains.' }
      },
      {
        ask: { ml: 'സസ്യങ്ങളിൽ പ്രകാശസംശ്ലേഷണത്തിന് ആവശ്യമായ വാതകം ഏത്?', en: 'Which gas do plants absorb during photosynthesis?' },
        visual: { type: 'flow', title: { ml: 'പ്രകാശസംശ്ലേഷണം (Daytime)', en: 'Photosynthesis Flow' }, steps: [
          { label: { ml: 'സൂര്യപ്രകാശം', en: 'Sunlight' }, detail: { ml: 'ഹരിതകം പ്രകാശം ആഗിരണം ചെയ്യുന്നു', en: 'Chlorophyll absorbs sunlight' } },
          { label: { ml: 'CO₂ + H₂O', en: 'CO₂ + H₂O' }, detail: { ml: 'ആസ്യരന്ധ്രം വഴി CO₂, വേര് വഴി ജലം', en: 'CO₂ enters stomata, water via roots' } },
          { label: { ml: 'ഗ്ലൂക്കോസ് + O₂', en: 'Glucose + O₂' }, detail: { ml: 'ആഹാരം നിർമ്മിച്ച് ഓക്സിജൻ പുറത്തുവിടുന്നു', en: 'Food made & oxygen released' } }
        ] },
        check: {
          kind: 'mcq',
          options: [{ ml: 'കാർബൺ ഡൈഓക്സൈഡ് (CO₂)', en: 'Carbon dioxide (CO₂)' }, { ml: 'ഓക്സിജൻ (O₂)', en: 'Oxygen (O₂)' }, { ml: 'നൈട്രജൻ (N₂)', en: 'Nitrogen (N₂)' }],
          answer: 0,
          explain: { ml: 'പകൽ പ്രകാശസംശ്ലേഷണത്തിൽ CO₂ സ്വീകരിച്ച് O₂ പുറത്തുവിടുന്നു.', en: 'Plants take in CO₂ and release O₂ during photosynthesis.' }
        }
      }
    ],
    try: [
      {
        ask: { ml: 'സമയം മാറ്റി പകലും രാത്രിയും സസ്യങ്ങളിലെ വാതകവിനിമയം നിരീക്ഷിക്കൂ.', en: 'Slide time between day and night to observe gas exchange in plants.' },
        visual: { type: 'sim', simId: 'eco' },
        bullets: [
          { ml: 'പകൽ: പ്രകാശസംശ്ലേഷണവും ശ്വസനവും നടക്കുന്നു (O₂ പുറത്തുവരുന്നു).', en: 'Day: Both photosynthesis & respiration occur (net O₂ out).' },
          { ml: 'രാത്രി: ശ്വസനം മാത്രം നടക്കുന്നു (O₂ സ്വീകരിച്ച് CO₂ വിടുന്നു).', en: 'Night: Only respiration occurs (O₂ in, CO₂ out).' }
        ],
        showTipAlways: true,
        examTip: { ml: 'സസ്യങ്ങളും ശ്വസനത്തിന് ഓക്സിജൻ തന്നെയാണ് ഉപയോഗിക്കുന്നത്!', en: 'Exam Trap: Plants use OXYGEN (not CO₂) for respiration!' }
      }
    ],
    spot: [
      {
        ask: { ml: 'ഇനിപ്പറയുന്നവയെ ജൈവഘടകങ്ങളും അജൈവഘടകങ്ങളും ആയി തരംതിരിക്കൂ.', en: 'Sort items into Biotic (living) and Abiotic (non-living) factors.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'bio', label: { ml: 'ജൈവഘടകങ്ങൾ (Biotic)', en: 'Biotic' } }, { id: 'abio', label: { ml: 'അജൈവഘടകങ്ങൾ (Abiotic)', en: 'Abiotic' } }],
          items: [
            { id: '1', label: { ml: 'മണ്ണ് / Soil', en: 'Soil' }, bucket: 'abio', color: 'w' },
            { id: '2', label: { ml: 'ഇത്തിൾക്കണ്ണി', en: 'Loranthus' }, bucket: 'bio', color: 'g' },
            { id: '3', label: { ml: 'സൂര്യപ്രകാശം', en: 'Sunlight' }, bucket: 'abio', color: 'y' },
            { id: '4', label: { ml: 'ആഫ്രിക്കൻ മുഷി', en: 'African Catfish' }, bucket: 'bio', color: 's' },
            { id: '5', label: { ml: 'ജലം / Water', en: 'Water' }, bucket: 'abio', color: 's' },
            { id: '6', label: { ml: 'തവള / Frog', en: 'Frog' }, bucket: 'bio', color: 'p' }
          ]
        },
        examTip: { ml: 'അധിനിവേശ ജീവികൾ (Invasive): ആഫ്രിക്കൻ മുഷി, റെഡ്-ഇയേർഡ് സ്ലൈഡർ.', en: 'SCERT V calls African catfish (ആഫ്രിക്കൻ മുഷി) an invasive species harming native fish.' }
      }
    ],
    why: [
      {
        ask: { ml: 'ഇത്തിൾക്കണ്ണിയെ അർധപരാദം (Semi-parasite) എന്ന് വിളിക്കാൻ കാരണമെന്ത്?', en: 'Why is Loranthus (ഇത്തിൾക്കണ്ണി) called a semi-parasite?' },
        visual: { type: 'figure', simId: 'eco' },
        check: {
          kind: 'mcq',
          options: [
            { ml: 'ജലവും ലവണവും ആതിഥേയ സസ്യത്തിൽ നിന്ന് എടുത്ത് സ്വയം ആഹാരം നിർമ്മിക്കുന്നു', en: 'Absorbs water/minerals from host, makes own food' },
            { ml: 'വേരുകളേയില്ല', en: 'Has no roots at all' },
            { ml: 'പ്രാണികളെ ഭക്ഷിക്കുന്നു', en: 'Eats insects' }
          ],
          answer: 0,
          explain: { ml: 'ഇത്തിൾക്കണ്ണിയുടെ ഹോസ്റ്റോറിയ വേരുകൾ ആതിഥേയ സസ്യത്തിൽ നിന്ന് ജലവും ലവണവും വലിച്ചെടുക്കുന്നു. പച്ചിലകളുള്ളതിനാൽ സ്വയം ആഹാരം നിർമ്മിക്കും.', en: 'It has green leaves for photosynthesis, so it only steals water & minerals from the host tree.' }
        },
        hint: { ml: 'ഇത്തിൾക്കണ്ണിയുടെ ഇലകൾക്ക് പച്ചനിറമുണ്ടോ എന്ന് ഓർക്കുക.', en: 'Remember: Loranthus has green leaves.' }
      }
    ]
  },
  quiz: [
    { q: { ml: 'കേരളത്തിലെ ജലാശയങ്ങളിലെ നാടൻ മത്സ്യങ്ങളെ നശിപ്പിക്കുന്ന അധിനിവേശ മത്സ്യം?', en: 'Invasive fish species destroying native fish in Kerala waterbodies?' }, options: [{ ml: 'കരിമീൻ', en: 'Pearl spot' }, { ml: 'ആഫ്രിക്കൻ മുഷി', en: 'African catfish' }, { ml: 'വരാലും കടുവും', en: 'Murrel' }, { ml: 'മത്തി', en: 'Sardine' }], answer: 1, explain: { ml: 'ആഫ്രിക്കൻ മുഷി (Clarias gariepinus) ഒരു അധിനിവേശ മത്സ്യമാണ്.', en: 'African catfish is a fast-growing invasive species.' } },
    { q: { ml: 'പരമാവധി സൂര്യപ്രകാശം ലഭിക്കാൻ ഇലകൾ വട്ടത്തിൽ ക്രമീകരിച്ചിരിക്കുന്ന സസ്യം (SCERT V)?', en: 'Plant highlighted in SCERT V for circular leaf arrangement (phyllotaxy)?' }, options: [{ ml: 'ഏഴിലംപാല', en: 'Alstonia (Ezhilampala)' }, { ml: 'കള്ളിമുൾച്ചെടി', en: 'Cactus' }, { ml: 'തെങ്ങ്', en: 'Coconut' }, { ml: 'നെല്ല്', en: 'Paddy' }], answer: 0, explain: { ml: 'ഏഴിലംപാലയിൽ ഇലകൾ വൃത്താകൃതിയിൽ ക്രമീകരിച്ചിരിക്കുന്നു.', en: 'Ezhilampala leaves grow in whorls for maximum sunlight.' } },
    { q: { ml: 'രാത്രിയിൽ സസ്യങ്ങൾ ശ്വസനത്തിന് ഉപയോഗിക്കുന്ന വാതകം?', en: 'Gas used by plants for respiration at night?' }, options: [{ ml: 'CO₂', en: 'CO₂' }, { ml: 'O₂ (ഓക്സിജൻ)', en: 'O₂ (Oxygen)' }, { ml: 'H₂', en: 'H₂' }, { ml: 'N₂', en: 'N₂' }], answer: 1, explain: { ml: 'എല്ലാ ജീവികളെയുംപോലെ സസ്യങ്ങളും ശ്വസനത്തിന് ഓക്സിജൻ ഉപയോഗിക്കുന്നു.', en: 'All living organisms including plants respire using Oxygen.' } },
    { q: { ml: 'ജലവും ലവണവും മാത്രം ആതിഥേയ സസ്യത്തിൽ നിന്ന് സ്വീകരിക്കുന്ന സസ്യം?', en: 'Which is a semi-parasitic plant?' }, options: [{ ml: 'മൂടില്ലാത്താളി (Cuscuta)', en: 'Cuscuta (total parasite)' }, { ml: 'ഇത്തിൾക്കണ്ണി (Loranthus)', en: 'Loranthus' }, { ml: 'പിച്ചർ പ്ലാന്റ്', en: 'Pitcher plant' }, { ml: 'മരവാഴ (Vanda)', en: 'Vanda (epiphyte)' }], answer: 1, explain: { ml: 'ഇത്തിൾക്കണ്ണി അർധപരാദമാണ്; മരവാഴ ആതിഥേയസസ്യത്തിൽ തങ്ങുക മാത്രം ചെയ്യുന്ന എപ്പിഫൈറ്റാണ്.', en: 'Loranthus is a semi-parasite; Cuscuta is a total parasite; Vanda is an epiphyte.' } },
    { q: { ml: 'ഒരു ജീവിയുടെ നിലനിൽപ്പിന് ആവശ്യമായ എല്ലാ ഘടകങ്ങളും അടങ്ങിയ ചുറ്റുപാട്?', en: 'Natural surroundings providing everything a living being needs?' }, options: [{ ml: 'ആവാസം (Habitat)', en: 'Habitat' }, { ml: 'അന്തരീക്ഷം', en: 'Atmosphere' }, { ml: 'കാലാവസ്ഥ', en: 'Climate' }, { ml: 'ഭൂമധ്യരേഖ', en: 'Equator' }], answer: 0, explain: { ml: 'SCERT V Unit 1: ജീവികളുടെ വാസസ്ഥലമാണ് ആവാസം (Habitat).', en: 'A habitat supplies food, water, shelter, and air.' } }
  ]
};
