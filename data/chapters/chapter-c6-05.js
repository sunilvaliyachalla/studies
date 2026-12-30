export default {
  id: 'c6-05',
  num: 'C6·5',
  simId: 'water',
  title: { ml: 'പദാർഥങ്ങളുടെ കൂട്ടായ്മ', en: 'Mixtures & Separation' },
  modes: {
    easy: [
      {
        ask: { ml: 'മിശ്രിതങ്ങൾ വേർതിരിക്കുന്ന ശരിയായ മാർഗം ഡാഷ് ബോക്സിൽ വയ്ക്കൂ.', en: 'Match each mixture to its best separation method.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 's1', label: { ml: 'ചായയിൽ നിന്ന് ചായയില', en: 'Tea leaves from tea' }, accepts: 'filt' },
            { id: 's2', label: { ml: 'മണ്ണിൽ നിന്ന് ഇരുമ്പുപൊടി', en: 'Iron filings from sand' }, accepts: 'mag' },
            { id: 's3', label: { ml: 'ഉപ്പുവെള്ളത്തിൽ നിന്ന് ഉപ്പ്', en: 'Salt from salt water' }, accepts: 'evap' },
            { id: 's4', label: { ml: 'തിളനില വ്യത്യസ്തമായ ദ്രാവകങ്ങൾ', en: 'Miscible liquids (different BP)' }, accepts: 'dist' }
          ],
          tiles: [
            { id: 'evap', label: { ml: 'ബാഷ്പീകരണം (Evaporation)', en: 'Evaporation' }, color: 'y' },
            { id: 'dist', label: { ml: 'വാറ്റൽ (Distillation)', en: 'Distillation' }, color: 's' },
            { id: 'filt', label: { ml: 'അരിച്ചെടുക്കൽ (Filtration)', en: 'Filtration' }, color: 'g' },
            { id: 'mag', label: { ml: 'കാന്തിക വേർതിരിക്കൽ', en: 'Magnetic separation' }, color: 'p' }
          ]
        },
        examTip: { ml: 'ഉപ്പും ശുദ്ധജലവും രണ്ടും തിരിച്ചുപിടിക്കണമെങ്കിൽ വാറ്റൽ (Distillation) ഉപയോഗിക്കണം!', en: 'Evaporation recovers salt only; distillation recovers both pure water and salt.' }
      }
    ],
    try: [
      {
        ask: { ml: 'പദാർഥങ്ങളെ ശുദ്ധപദാർഥം (Pure) vs മിശ്രിതം (Mixture) ആയി വേർതിരിക്കൂ.', en: 'Sort examples into Pure Substances vs Mixtures.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'pure', label: { ml: 'ശുദ്ധപദാർഥം (Pure)', en: 'Pure Substance' } }, { id: 'mix', label: { ml: 'മിശ്രിതം (Mixture)', en: 'Mixture' } }],
          items: [
            { id: '1', label: { ml: 'ശുദ്ധജലം (H₂O)', en: 'Pure water' }, bucket: 'pure', color: 's' },
            { id: '2', label: { ml: 'വായു (Air)', en: 'Air' }, bucket: 'mix', color: 'w' },
            { id: '3', label: { ml: 'ഓക്സിജൻ (O₂)', en: 'Oxygen gas' }, bucket: 'pure', color: 'g' },
            { id: '4', label: { ml: 'കടൽവെള്ളം', en: 'Sea water' }, bucket: 'mix', color: 's' },
            { id: '5', label: { ml: 'സ്വർണം (24K)', en: 'Pure gold' }, bucket: 'pure', color: 'y' },
            { id: '6', label: { ml: 'പാൽ (Milk)', en: 'Milk' }, bucket: 'mix', color: 'p' }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'വെള്ളവും മണ്ണും ചേർന്ന മിശ്രിതം വേർതിരിക്കാൻ തെളിച്ചൂറ്റലും അരിക്കലും എങ്ങനെ?', en: 'Trace sedimentation → decantation → filtration steps.' },
        visual: {
          type: 'flow', title: { ml: 'മിശ്രിതം ശുദ്ധീകരണം', en: 'Water Clarification' },
          steps: [
            { badge: '1', label: { ml: 'ഊറൽ (Sedimentation)', en: 'Sedimentation' }, detail: { ml: 'ഭാരമുള്ള മൺതരികൾ അടിയിൽ അടിയുന്നു', en: 'Heavy particles settle at bottom' } },
            { badge: '2', label: { ml: 'തെളിച്ചൂറ്റൽ (Decantation)', en: 'Decantation' }, detail: { ml: 'മുകളിലെ തെളിഞ്ഞ ജലം സാവധാനം മാറ്റിയൊഴിക്കുന്നു', en: 'Pour clear upper water gently' } },
            { badge: '3', label: { ml: 'അരിച്ചെടുക്കൽ (Filtration)', en: 'Filtration' }, detail: { ml: 'ഫിൽറ്റർ പേപ്പർ ഉപയോഗിച്ച് സൂക്ഷ്മ കണികകളും നീക്കുന്നു', en: 'Filter paper traps tiny insoluble particles' } }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ജലവും എണ്ണയും (ലയിക്കാത്ത ദ്രാവകങ്ങൾ) വേർതിരിക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണം?', en: 'Apparatus used to separate immiscible liquids like oil & water?' },
        visual: { type: 'thumb', preset: 'mixtures' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'സെപ്പറേറ്റിംഗ് ഫണൽ', en: 'Separating funnel' }, { ml: 'അരിപ്പ', en: 'Sieve' }, { ml: 'കാന്തം', en: 'Magnet' }],
          answer: 0,
          explain: { ml: 'സാന്ദ്രതാ വ്യത്യാസം ഉപയോഗിച്ച് താഴത്തെ ജലം ആദ്യം വേർതിരിക്കുന്നു.', en: 'Denser liquid drains out from the bottom tap first.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'ചുവടെ പറയുന്നവയിൽ ശുദ്ധപദാർഥം (Pure substance) ഏത്?', en: 'Which is a pure substance?' }, options: [{ ml: 'വായു', en: 'Air' }, { ml: 'കടൽവെള്ളം', en: 'Sea water' }, { ml: 'ശുദ്ധജലം (Distilled water)', en: 'Distilled water' }, { ml: 'പാൽ', en: 'Milk' }], answer: 2, explain: { ml: 'H₂O തന്മാത്രകൾ മാത്രമുള്ളതിനാൽ ശുദ്ധജലം ശുദ്ധപദാർഥമാണ്.', en: 'Air, milk & sea water are mixtures.' } },
    { q: { ml: 'ആറ്റിലും/കിണറ്റിലും മണ്ണും കല്ലും കലർന്നാൽ ആദ്യം അടിയുന്ന പ്രക്രിയ?', en: 'Heavy solid particles settling at the bottom of water?' }, options: [{ ml: 'ഊറൽ (Sedimentation)', en: 'Sedimentation' }, { ml: 'ബാഷ്പീകരണം', en: 'Evaporation' }, { ml: 'വാറ്റൽ', en: 'Distillation' }, { ml: 'സബ്ലിമേഷൻ', en: 'Sublimation' }], answer: 0, explain: { ml: 'ഊറലിന് ശേഷം തെളിച്ചൂറ്റൽ നടത്തുന്നു.', en: 'Sedimentation precedes decantation.' } },
    { q: { ml: 'കടൽവെള്ളത്തിൽ നിന്ന് ഉപ്പും ശുദ്ധജലവും വേർതിരിച്ചെടുക്കാനുള്ള മാർഗം?', en: 'Method to collect BOTH pure water and salt from seawater?' }, options: [{ ml: 'വാറ്റൽ (Distillation)', en: 'Distillation' }, { ml: 'അരിച്ചെടുക്കൽ', en: 'Filtration' }, { ml: 'തെളിച്ചൂറ്റൽ', en: 'Decantation' }, { ml: 'കാന്തിക വേർതിരിക്കൽ', en: 'Magnetic separation' }], answer: 0, explain: { ml: 'ബാഷ്പീകരണവും ഘനീഭവനവും ചേർന്നതാണ് വാറ്റൽ.', en: 'Combines boiling and condensation.' } },
    { q: { ml: 'കത്തിച്ച്/ചൂടാക്കി ഉപ്പുവെള്ളത്തിൽ നിന്ന് ഉപ്പ് മാത്രം വേർതിരിക്കുന്ന രീതി?', en: 'Extracting salt alone from sea water in salt pans?' }, options: [{ ml: 'ബാഷ്പീകരണം (Evaporation)', en: 'Evaporation' }, { ml: 'പേറ്റൽ', en: 'Winnowing' }, { ml: 'അരിക്കൽ', en: 'Sieving' }, { ml: 'ചെരിക്കൽ', en: 'Decantation' }], answer: 0, explain: { ml: 'സൂര്യതാപം കൊണ്ട് ജലം നീരാവിയായി ഉപ്പ് അവശേഷിക്കുന്നു.', en: 'Sunlight evaporates water leaving salt behind.' } },
    { q: { ml: 'നെല്ലിൽ നിന്ന് പതിര് വേർതിരിക്കാൻ കാറ്റ് ഉപയോഗിക്കുന്ന രീതി?', en: 'Using wind to separate lighter chaff from grain?' }, options: [{ ml: 'പേറ്റൽ (Winnowing)', en: 'Winnowing' }, { ml: 'അരിച്ചെടുക്കൽ', en: 'Filtration' }, { ml: 'വാറ്റൽ', en: 'Distillation' }, { ml: 'പെറുക്കിയെടുക്കൽ', en: 'Handpicking' }], answer: 0, explain: { ml: 'ഭാരവ്യത്യാസം ഉപയോഗിച്ചാണ് പേറ്റൽ നടത്തുന്നത്.', en: 'Winnowing exploits weight difference.' } },
    { q: { ml: 'ജലവും മണ്ണെണ്ണയും വേർതിരിക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണം?', en: 'Separates water and kerosene?' }, options: [{ ml: 'സെപ്പറേറ്റിംഗ് ഫണൽ', en: 'Separating funnel' }, { ml: 'ടെസ്റ്റ് ട്യൂബ്', en: 'Test tube' }, { ml: 'അരിപ്പ', en: 'Strainer' }, { ml: 'ബീക്കർ', en: 'Beaker' }], answer: 0, explain: { ml: 'ലയിക്കാത്ത ദ്രാവകങ്ങൾ സാന്ദ്രത അടിസ്ഥാനമാക്കി വേർതിരിക്കുന്നു.', en: 'Works for immiscible liquids.' } },
    { q: { ml: 'കപ്പലണ്ടിയിൽ നിന്ന് ചണ്ടി/മണൽ പോലെ വ്യത്യസ്ത വലുപ്പമുള്ള ഖരപദാർഥങ്ങൾ വേർതിരിക്കുന്നത്?', en: 'Separating solids of different sizes?' }, options: [{ ml: 'അരിക്കൽ (Sieving)', en: 'Sieving' }, { ml: 'വാറ്റൽ', en: 'Distillation' }, { ml: 'ഊറൽ', en: 'Sedimentation' }, { ml: 'ഘനീഭവനം', en: 'Condensation' }], answer: 0, explain: { ml: 'വലുപ്പവ്യത്യാസം ഉള്ളിടത്ത് അരിപ്പ ഉപയോഗിക്കുന്നു.', en: 'Sieving relies on particle size.' } },
    { q: { ml: 'അന്തരീക്ഷവായു എന്താണ്?', en: 'Atmospheric air is a?' }, options: [{ ml: 'മൂലകം', en: 'Element' }, { ml: 'സംയുക്തം', en: 'Compound' }, { ml: 'മിശ്രിതം (Mixture)', en: 'Mixture' }, { ml: 'ശുദ്ധപദാർഥം', en: 'Pure substance' }], answer: 2, explain: { ml: 'നൈട്രജൻ (78%), ഓക്സിജൻ (21%), CO₂ തുടങ്ങിയവ ചേർന്ന മിശ്രിതമാണ് വായു.', en: 'Air is a homogeneous mixture of gases.' } }
  ]
};
