export default {
  id: 'c7-10',
  num: 'C7·10',
  simId: 'water',
  title: { ml: 'സുരക്ഷിതഭക്ഷണം', en: 'Safe Food & Preservation' },
  modes: {
    easy: [
      {
        ask: { ml: 'ഭക്ഷ്യസംരക്ഷണ രീതികളും ഉദാഹരണങ്ങളും ഡാഷ് ബോക്സുകളിൽ ചേർക്കൂ (SCERT VII Unit 10).', en: 'Match food preservation methods to everyday foods.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'p1', label: { ml: 'പാസ്ചറൈസേഷൻ (Pasteurisation)', en: 'Pasteurisation' }, accepts: 'milk' },
            { id: 'p2', label: { ml: 'ഉണക്കൽ (Drying)', en: 'Drying' }, accepts: 'fish' },
            { id: 'p3', label: { ml: 'ഉപ്പിലിടൽ / അച്ചാർ', en: 'Salting / Pickling' }, accepts: 'mango' },
            { id: 'p4', label: { ml: 'ശീതീകരണം (Refrigeration)', en: 'Refrigeration' }, accepts: 'veg' }
          ],
          tiles: [
            { id: 'mango', label: { ml: 'മാങ്ങ / നാരങ്ങ അച്ചാർ', en: 'Mango / Lemon pickle' }, color: 'p' },
            { id: 'milk', label: { ml: 'പാൽ (Milk — 70°C / 15-30s)', en: 'Milk' }, color: 's' },
            { id: 'veg', label: { ml: 'പച്ചക്കറികൾ / പഴങ്ങൾ', en: 'Fresh veggies/fruits' }, color: 'g' },
            { id: 'fish', label: { ml: 'ഉണക്കമീൻ / പപ്പടം', en: 'Dried fish / grains' }, color: 'y' }
          ]
        },
        examTip: { ml: 'പാസ്ചറൈസേഷൻ കണ്ടുപിടിച്ചത്: ലൂയി പാസ്റ്റർ! ഭക്ഷ്യസുരക്ഷാ ഗുണമേന്മാ മുദ്രകൾ: FSSAI, Agmark, ISI.', en: 'Pasteurisation: Louis Pasteur | Quality Marks: FSSAI, Agmark, BIS/ISI.' }
      }
    ],
    try: [
      {
        ask: { ml: 'പാൽ പാസ്ചറൈസേഷന്റെയും (Pasteurisation) കേടാകാതിരിക്കാനുള്ള ഘട്ടങ്ങളും ടാപ്പ് ചെയ്ത് പഠിക്കൂ.', en: 'Trace the milk pasteurisation steps discovered by Louis Pasteur.' },
        visual: {
          type: 'flow', title: { ml: 'പാസ്ചറൈസേഷൻ പ്രക്രിയ', en: 'Pasteurisation Steps' },
          steps: [
            { badge: '1', label: { ml: 'ചൂടാക്കൽ', en: 'Heat to ~70°C' }, detail: { ml: 'പാൽ 70°C വരെ ചൂടാക്കി 15–30 സെക്കൻഡ് നിർത്തുന്നു', en: 'Heated ~70°C for 15–30 sec (kills harmful microbes)' } },
            { badge: '2', label: { ml: 'വേഗം തണുപ്പിക്കൽ', en: 'Rapid Cooling' }, detail: { ml: 'ഉടൻ തന്നെ 10°C-ന് താഴെ തണുപ്പിക്കുന്നു', en: 'Rapidly chilled below 10°C to halt regrowth' } },
            { badge: '3', label: { ml: 'സീൽ പാക്കിംഗ്', en: 'Hygienic Packing' }, detail: { ml: 'രോഗാണുക്കൾ പ്രവേശിക്കാത്തവിധം പാക്ക് ചെയ്യുന്നു', en: 'Sealed airtight preserving taste & nutrients' } }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'ഭക്ഷ്യഗുണമേന്മാ മുദ്രകളെ ഉൽപ്പന്നങ്ങളുമായി വേർതിരിക്കൂ.', en: 'Sort items into Food Safety (FSSAI/Agmark) vs Non-food/Industrial (ISI).' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'food', label: { ml: 'ഭക്ഷ്യോൽപ്പന്നങ്ങൾ (FSSAI/Agmark)', en: 'Food (FSSAI / Agmark)' } }, { id: 'ind', label: { ml: 'വ്യാവസായിക / ഇലക്ട്രിക് (ISI)', en: 'Appliances (ISI / BIS)' } }],
          items: [
            { id: '1', label: { ml: 'തേൻ / നെയ്യ് (Agmark)', en: 'Honey / Ghee' }, bucket: 'food', color: 'y' },
            { id: '2', label: { ml: 'ഇസ്തിരിപ്പെട്ടി (ISI)', en: 'Electric iron' }, bucket: 'ind', color: 's' },
            { id: '3', label: { ml: 'പാക്കറ്റ് പാൽ (FSSAI)', en: 'Packaged milk' }, bucket: 'food', color: 'g' },
            { id: '4', label: { ml: 'ഹെൽമറ്റ് (ISI)', en: 'Helmet' }, bucket: 'ind', color: 'p' },
            { id: '5', label: { ml: 'മുളകുപൊടി (Agmark)', en: 'Chilli powder' }, bucket: 'food', color: 'p' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'മുളകുപൊടിയിൽ ഇഷ്ടികപ്പൊടി, മഞ്ഞൾപ്പൊടിയിൽ ലെഡ് ക്രോമേറ്റ് എന്നിവ ചേർക്കുന്നത് എന്താണ്?', en: 'Adding brick powder to chilli powder or lead chromate to turmeric is?' },
        visual: { type: 'thumb', preset: 'foodsafe' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'ഭക്ഷ്യമായം ചേർക്കൽ (Food Adulteration)', en: 'Food adulteration' }, { ml: 'പാസ്ചറൈസേഷൻ', en: 'Pasteurisation' }, { ml: 'ശീതീകരണം', en: 'Refrigeration' }],
          answer: 0,
          explain: { ml: 'ഭക്ഷണത്തിന്റെ ഗുണമേന്മ കുറയ്ക്കുന്ന അപകടകരമായ മായം ചേർക്കൽ ശിക്ഷാർഹമാണ്.', en: 'Adulteration lowers quality and seriously harms health.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'പാൽ കേടാകാതെ സൂക്ഷിക്കാനുള്ള പാസ്ചറൈസേഷൻ കണ്ടുപിടിച്ചത്?', en: 'Scientist who discovered pasteurisation?' }, options: [{ ml: 'ലൂയി പാസ്റ്റർ', en: 'Louis Pasteur' }, { ml: 'റോബർട്ട് ഹുക്ക്', en: 'Robert Hooke' }, { ml: 'ഐസക് ന്യൂട്ടൺ', en: 'Isaac Newton' }, { ml: 'മൈക്കൽ ഫാരഡെ', en: 'Michael Faraday' }], answer: 0, explain: { ml: 'SCERT VII Unit 10: ~70°C വരെ ചൂടാക്കി വേഗം തണുപ്പിക്കുന്നു.', en: 'Kills harmful microbes without spoiling flavour.' } },
    { q: { ml: 'പാക്കറ്റ് ഭക്ഷണങ്ങളുടെ സുരക്ഷ ഉറപ്പാക്കുന്ന ഇന്ത്യൻ മുദ്ര?', en: 'Official food safety license mark on packaged foods in India?' }, options: [{ ml: 'FSSAI', en: 'FSSAI' }, { ml: 'NASA', en: 'NASA' }, { ml: 'ISRO', en: 'ISRO' }, { ml: 'FIFA', en: 'FIFA' }], answer: 0, explain: { ml: 'Food Safety and Standards Authority of India.', en: 'Mandatory on all packaged food items.' } },
    { q: { ml: 'കാർഷികോൽപ്പന്നങ്ങളുടെ (നെയ്യ്, തേൻ, സുഗന്ധവ്യഞ്ജനങ്ങൾ) ഗുണമേന്മാ മുദ്ര?', en: 'Quality mark for agricultural products like honey, ghee & spices?' }, options: [{ ml: 'അഗ്മാർക്ക് (Agmark)', en: 'Agmark' }, { ml: 'Hallmark', en: 'Hallmark (Gold)' }, { ml: 'Woolmark', en: 'Woolmark' }, { ml: 'BEE Star', en: 'BEE Star' }], answer: 0, explain: { ml: 'സ്വർണ്ണത്തിന് Hallmark; കാർഷിക ഉൽപ്പന്നങ്ങൾക്ക് Agmark.', en: 'Agmark certifies agricultural purity.' } },
    { q: { ml: 'ആഹാരം കേടാക്കുന്ന പ്രധാന ഘടകങ്ങൾ?', en: 'Main agents causing food spoilage?' }, options: [{ ml: 'സൂക്ഷ്മജീവികൾ (ബാക്ടീരിയ, ഫംഗസ്)', en: 'Microorganisms (bacteria & fungi)' }, { ml: 'കാന്തികബലം', en: 'Magnetism' }, { ml: 'ശബ്ദം', en: 'Sound' }, { ml: 'നിഴൽ', en: 'Shadows' }], answer: 0, explain: { ml: 'ഈർപ്പവും ചൂടും സൂക്ഷ്മജീവികളുടെ വളർച്ച കൂട്ടുന്നു.', en: 'Warmth and moisture speed up microbial growth.' } },
    { q: { ml: 'അച്ചാറിൽ ഉപ്പും എണ്ണയും ചേർക്കുന്നത് എന്തിനാണ്?', en: 'Why are salt and oil added to pickles?' }, options: [{ ml: 'സൂക്ഷ്മജീവികളുടെ വളർച്ച തടയാൻ (Preservatives)', en: 'To inhibit microbes (preservatives)' }, { ml: 'നിറം മാറ്റാൻ മാത്രം', en: 'Only for colour' }, { ml: 'ഭാരം കൂട്ടാൻ', en: 'To add weight' }, { ml: 'ചൂടാക്കാൻ', en: 'To heat it' }], answer: 0, explain: { ml: 'ഈർപ്പം കുറയ്ക്കുകയും വായുസമ്പർക്കം തടയുകയും ചെയ്യുന്നു.', en: 'Natural preservatives extend shelf life.' } },
    { q: { ml: 'പഞ്ചസാരപ്പാനിയിൽ സൂക്ഷിക്കുന്ന ഫലവിഭവം?', en: 'Food preserved using concentrated sugar syrup?' }, options: [{ ml: 'ജാം / ജെല്ലി', en: 'Jam / Jelly' }, { ml: 'ഉണക്കമീൻ', en: 'Dried fish' }, { ml: 'അപ്പം', en: 'Appam' }, { ml: 'ചോറ്', en: 'Rice' }], answer: 0, explain: { ml: 'ഉയർന്ന പഞ്ചസാര ഈർപ്പം കുറച്ച് ബാക്ടീരിയയെ തടയുന്നു.', en: 'High sugar inhibits bacterial spoilage.' } },
    { q: { ml: 'വാണിജ്യാടിസ്ഥാനത്തിൽ ഭക്ഷ്യോൽപ്പന്നങ്ങൾ വായുരഹിതമായി ടിന്നുകളിൽ സൂക്ഷിക്കുന്ന രീതി?', en: 'Sealing sterilized food inside airtight cans?' }, options: [{ ml: 'കാനിംഗ് (Canning)', en: 'Canning' }, { ml: 'ഉണക്കൽ', en: 'Drying' }, { ml: 'വാറ്റൽ', en: 'Distillation' }, { ml: 'ഫിൽട്രേഷൻ', en: 'Filtration' }], answer: 0, explain: { ml: 'വായുവും രോഗാണുക്കളും പ്രവേശിക്കാതെ സൂക്ഷിക്കുന്നു.', en: 'Prevents recontamination.' } },
    { q: { ml: 'കപ്പ/മുളകുപൊടി തുടങ്ങിയവയിൽ അനുവദനീയമല്ലാത്ത വസ്തുക്കൾ ചേർക്കുന്നത്?', en: 'Mixing inferior/harmful substances into food?' }, options: [{ ml: 'മായം ചേർക്കൽ (Adulteration)', en: 'Adulteration' }, { ml: 'സമീകൃതാഹാരം', en: 'Balanced diet' }, { ml: 'പാകം ചെയ്യൽ', en: 'Cooking' }, { ml: 'പോഷണം', en: 'Nutrition' }], answer: 0, explain: { ml: 'പായ്ക്കറ്റ് ഭക്ഷണം വാങ്ങുമ്പോൾ കാലാവധി (Expiry date) നിർബന്ധമായും നോക്കണം.', en: 'Always check FSSAI mark and expiry date.' } }
  ]
};
