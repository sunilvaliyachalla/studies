export default {
  id: 'c7-01',
  num: 'C7·1',
  simId: 'eco',
  title: { ml: 'വിളയിക്കാം നൂറുമേനി', en: 'Reaping Bountiful Harvest' },
  modes: {
    easy: [
      {
        ask: { ml: 'കേരളത്തിലെ പ്രമുഖ കാർഷിക ഗവേഷണ സ്ഥാപനങ്ങൾ (SCERT VII Unit 1) യോജിപ്പിക്കൂ.', en: 'Match Kerala’s agricultural research institutes to their locations/crops.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'r1', label: { ml: 'CPCRI (തെങ്ങ് / Coconut)', en: 'CPCRI (Coconut)' }, accepts: 'kas' },
            { id: 'r2', label: { ml: 'CTCRI (കിഴങ്ങുവർഗ്ഗങ്ങൾ / Tubers)', en: 'CTCRI (Tubers)' }, accepts: 'tvm' },
            { id: 'r3', label: { ml: 'RRII (റബ്ബർ / Rubber)', en: 'RRII (Rubber)' }, accepts: 'ktm' },
            { id: 'r4', label: { ml: 'KAU (കാർഷിക സർവകലാശാല / Agri. Univ.)', en: 'KAU' }, accepts: 'tsr' }
          ],
          tiles: [
            { id: 'ktm', label: { ml: 'കോട്ടയം (Kottayam)', en: 'Kottayam' }, color: 'p' },
            { id: 'kas', label: { ml: 'കാസർകോട് (Kasaragod)', en: 'Kasaragod' }, color: 'y' },
            { id: 'tsr', label: { ml: 'തൃശ്ശൂർ (മണ്ണുത്തി)', en: 'Thrissur (Mannuthy)' }, color: 'g' },
            { id: 'tvm', label: { ml: 'തിരുവനന്തപുരം (ശ്രീകാര്യം)', en: 'Thiruvananthapuram' }, color: 's' }
          ]
        },
        examTip: { ml: 'ഗ്രാഫ്റ്റിംഗ്: വേരുള്ള അടിഭാഗം = സ്റ്റോക്ക് (Root stock); മികച്ച മുകൾക്കൊമ്പ് = സിയോൺ (Scion)!', en: 'Grafting: Rooted base = Rootstock | Superior shoot = Scion.' }
      }
    ],
    try: [
      {
        ask: { ml: 'പതിവയ്ക്കൽ, മുകുളനം, കമ്പൊട്ടിക്കൽ ഘട്ടങ്ങൾ ടാപ്പ് ചെയ്ത് പഠിക്കൂ.', en: 'Trace vegetative propagation methods from SCERT VII Unit 1.' },
        visual: {
          type: 'flow', title: { ml: 'കായിക പ്രജനന രീതികൾ', en: 'Vegetative Propagation' },
          steps: [
            { badge: 'Layer', label: { ml: 'പതിവയ്ക്കൽ', en: 'Layering' }, detail: { ml: 'പേര, സപ്പോട്ട, ചാമ്പ — മാതൃസസ്യത്തിലെ കമ്പിൽ വേരുമുളപ്പിക്കുന്നു', en: 'Air layering in guava, sapota, rose apple' } },
            { badge: 'Serp', label: { ml: 'നീർപതിവയ്ക്കൽ', en: 'Serpentine Layering' }, detail: { ml: 'കുരുമുളക്, മുല്ല — വള്ളിയുടെ മുട്ടുകൾ പലയിടത്തും മണ്ണിൽ താഴ്ത്തുന്നു', en: 'Used for pepper and jasmine vines' } },
            { badge: 'Bud', label: { ml: 'മുകുളനം (Budding)', en: 'Budding' }, detail: { ml: 'റബ്ബർ, റോസ് — നല്ല ഇനത്തിന്റെ മുകുളം (Bud) ഒട്ടിക്കുന്നു', en: 'Bud inserted onto rootstock (rubber, rose)' } },
            { badge: 'Graft', label: { ml: 'കമ്പൊട്ടിക്കൽ (Grafting)', en: 'Grafting' }, detail: { ml: 'മാവ്, പ്ലാവ് — സ്റ്റോക്കും സിയോണും ചേർത്തുവയ്ക്കുന്നു', en: 'Joins rootstock + scion (mango, jackfruit)' } }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'പ്രചാരക രീതികൾ അനുസരിച്ച് ചെടികളെ തരംതിരിക്കൂ.', en: 'Sort plants into Layering vs Budding/Grafting.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'lay', label: { ml: 'പതിവയ്ക്കൽ (Layering)', en: 'Layering' } }, { id: 'bg', label: { ml: 'ബഡ്ഡിംഗ് / ഗ്രാഫ്റ്റിംഗ്', en: 'Budding / Grafting' } }],
          items: [
            { id: '1', label: { ml: 'പേര (Guava)', en: 'Guava' }, bucket: 'lay', color: 'g' },
            { id: '2', label: { ml: 'റബ്ബർ (Rubber)', en: 'Rubber' }, bucket: 'bg', color: 'p' },
            { id: '3', label: { ml: 'സപ്പോട്ട (Sapota)', en: 'Sapota' }, bucket: 'lay', color: 'y' },
            { id: '4', label: { ml: 'മാവ് (Mango)', en: 'Mango' }, bucket: 'bg', color: 's' },
            { id: '5', label: { ml: 'ചാമ്പ (Rose apple)', en: 'Rose apple' }, bucket: 'lay', color: 'g' },
            { id: '6', label: { ml: 'റോസ് (Rose)', en: 'Rose' }, bucket: 'bg', color: 'p' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'കൃഷിയിടങ്ങളിൽ ആൺകീടങ്ങളെ ആകർഷിച്ച് നശിപ്പിക്കാൻ ഉപയോഗിക്കുന്ന കെണി (SCERT VII Unit 1)?', en: 'Eco-friendly trap using insect scent hormones to catch pests?' },
        visual: { type: 'thumb', preset: 'farming' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'ഫെറമോൺ കെണി (Pheromone trap)', en: 'Pheromone trap' }, { ml: 'രാസകീടനാശിനി', en: 'Chemical pesticide' }, { ml: 'യൂറിയ വളം', en: 'Urea' }],
          answer: 0,
          explain: { ml: 'ജൈവ കീടനിയന്ത്രണ മാർഗമാണ് ഫെറമോൺ കെണി.', en: 'Pheromone traps attract & capture pests without poisoning crops.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'കേന്ദ്ര തോട്ടവിള ഗവേഷണ സ്ഥാപനം (CPCRI) സ്ഥിതി ചെയ്യുന്നത്?', en: 'Where is CPCRI located?' }, options: [{ ml: 'കാസർകോട്', en: 'Kasaragod' }, { ml: 'കോട്ടയം', en: 'Kottayam' }, { ml: 'തൃശ്ശൂർ', en: 'Thrissur' }, { ml: 'ഇടുക്കി', en: 'Idukki' }], answer: 0, explain: { ml: 'തെങ്ങ്, കമുക്, കൊക്കോ ഗവേഷണകേന്ദ്രമാണ് CPCRI കാസർകോട്.', en: 'Central Plantation Crops Research Institute is in Kasaragod.' } },
    { q: { ml: 'കേന്ദ്ര കിഴങ്ങുവർഗ്ഗ ഗവേഷണ കേന്ദ്രം (CTCRI) എവിടെയാണ്?', en: 'Where is CTCRI located?' }, options: [{ ml: 'തിരുവനന്തപുരം (ശ്രീകാര്യം)', en: 'Thiruvananthapuram' }, { ml: 'ആലപ്പുഴ', en: 'Alappuzha' }, { ml: 'കോഴിക്കോട്', en: 'Kozhikode' }, { ml: 'പാലക്കാട്', en: 'Palakkad' }], answer: 0, explain: { ml: 'മരച്ചീനി, ചേന തുടങ്ങിയ കിഴങ്ങുവർഗ്ഗങ്ങൾ.', en: 'CTCRI Sreekariyam researches tuber crops.' } },
    { q: { ml: 'കമ്പൊട്ടിക്കലിൽ (Grafting) മികച്ച ഗുണമുള്ള മുകൾഭാഗം അറിയപ്പെടുന്നത്?', en: 'Superior upper branch joined in grafting?' }, options: [{ ml: 'സ്റ്റോക്ക് (Rootstock)', en: 'Rootstock' }, { ml: 'സിയോൺ (Scion)', en: 'Scion' }, { ml: 'നോഡ്', en: 'Node' }, { ml: 'മുകുളം', en: 'Bud' }], answer: 1, explain: { ml: 'വേരുള്ള അടിഭാഗം സ്റ്റോക്കും (Rootstock) ഒട്ടിക്കുന്ന മുകൾക്കൊമ്പ് സിയോണും (Scion) ആണ്.', en: 'Scion provides desired fruit traits; rootstock provides roots.' } },
    { q: { ml: 'റബ്ബർ ഗവേഷണ കേന്ദ്രം (RRII) സ്ഥിതി ചെയ്യുന്ന ജില്ല?', en: 'Rubber Research Institute of India (RRII) district?' }, options: [{ ml: 'കോട്ടയം', en: 'Kottayam' }, { ml: 'കൊല്ലം', en: 'Kollam' }, { ml: 'വയനാട്', en: 'Wayanad' }, { ml: 'കണ്ണൂർ', en: 'Kannur' }], answer: 0, explain: { ml: 'കോട്ടയം പുതുപ്പള്ളിയിലാണ് RRII.', en: 'Located in Kottayam.' } },
    { q: { ml: 'കുരുമുളക് വള്ളികളിൽ ഉപയോഗിക്കുന്ന പതിവയ്ക്കൽ രീതി?', en: 'Layering method used for black pepper vines?' }, options: [{ ml: 'സർപ്പന്റൈൻ ലെയറിംഗ്', en: 'Serpentine layering' }, { ml: 'ബഡ്ഡിംഗ്', en: 'Budding' }, { ml: 'ഗ്രാഫ്റ്റിംഗ്', en: 'Grafting' }, { ml: 'കൃത്രിമ പരാഗണം', en: 'Artificial pollination' }], answer: 0, explain: { ml: 'പല മുട്ടുകളിൽ നിന്ന് വേരുമുളപ്പിച്ച് ഒന്നിലധികം തൈകൾ നേടാം.', en: 'Produces many rooted vines from one stem.' } },
    { q: { ml: 'സസ്യങ്ങളിൽ വേര് മുളപ്പിക്കാൻ സഹായിക്കുന്ന സസ്യഹോർമോൺ (SCERT VII Unit 1)?', en: 'Plant hormone promoting root growth in cuttings?' }, options: [{ ml: 'ഓക്സിൻ (Auxin)', en: 'Auxin' }, { ml: 'മെലാടോണിൻ', en: 'Melatonin' }, { ml: 'ഇൻസുലിൻ', en: 'Insulin' }, { ml: 'ഹീമോഗ്ലോബിൻ', en: 'Haemoglobin' }], answer: 0, explain: { ml: 'ഓക്സിൻ വേരുകളുടെ വളർച്ചയെ ഉത്തേജിപ്പിക്കുന്നു.', en: 'Auxin stimulates rooting.' } },
    { q: { ml: 'വ്യത്യസ്ത ഗുണങ്ങളുള്ള രണ്ട് സസ്യയിനങ്ങൾ തമ്മിൽ കൃത്രിമ പരാഗണം നടത്തി പുതിയ സങ്കരയിനം ഉണ്ടാക്കുന്നത്?', en: 'Cross-breeding two plants to obtain a better hybrid?' }, options: [{ ml: 'വർഗ്ഗസങ്കരണം (Hybridisation)', en: 'Hybridisation' }, { ml: 'പതിവയ്ക്കൽ', en: 'Layering' }, { ml: 'ബഡ്ഡിംഗ്', en: 'Budding' }, { ml: 'നിർവീര്യം', en: 'Neutralization' }], answer: 0, explain: { ml: 'ഉയർന്ന വിളവും രോഗപ്രതിരോധശേഷിയുമുള്ള വിത്തുകൾ ലഭിക്കുന്നു.', en: 'Hybridisation combines desirable traits.' } },
    { q: { ml: 'പയർവർഗ്ഗങ്ങളുടെ വേര് മുഴകളിൽ കാണപ്പെടുന്ന നൈട്രജൻ സ്ഥിരീകരണ സൂക്ഷ്മജീവി?', en: 'Nitrogen-fixing bacterium in legume root nodules?' }, options: [{ ml: 'റൈസോബിയം (Rhizobium)', en: 'Rhizobium' }, { ml: 'വൈറസ്', en: 'Virus' }, { ml: 'ഫംഗസ്', en: 'Fungi' }, { ml: 'യീസ്റ്റ്', en: 'Yeast' }], answer: 0, explain: { ml: 'റൈസോബിയം അന്തരീക്ഷ നൈട്രജനെ വളമാക്കി മാറ്റുന്നു.', en: 'Key example of microbial fertilizer.' } }
  ]
};
