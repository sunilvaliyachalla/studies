export default {
  id: 'c6-01',
  num: 'C6·1',
  simId: 'nutrition',
  title: { ml: 'ആഹാരത്തിലൂടെ ആരോഗ്യം', en: 'Health Through Food' },
  modes: {
    easy: [
      {
        ask: { ml: 'പോഷകഘടകങ്ങളും അവയുടെ പ്രധാന ധർമ്മങ്ങളും ഡാഷ് ബോക്സുകളിൽ ചേർക്കൂ.', en: 'Match major nutrients to their body functions.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 's1', label: { ml: 'ഊർജദായകം (Energy)', en: 'Energy provider' }, accepts: 'carb' },
            { id: 's2', label: { ml: 'ശരീരനിർമ്മാണം (Growth)', en: 'Body building' }, accepts: 'prot' },
            { id: 's3', label: { ml: 'സംരക്ഷണഘടകം', en: 'Disease protection' }, accepts: 'vit' },
            { id: 's4', label: { ml: 'ഊർജസംഭരണി (Stored)', en: 'Stored energy' }, accepts: 'fat' }
          ],
          tiles: [
            { id: 'prot', label: { ml: 'മാംസ്യം (Protein)', en: 'Proteins' }, color: 's' },
            { id: 'fat', label: { ml: 'കൊഴുപ്പ് (Fat)', en: 'Fats' }, color: 'p' },
            { id: 'carb', label: { ml: 'ധാന്യകം (Carbohydrate)', en: 'Carbohydrates' }, color: 'y' },
            { id: 'vit', label: { ml: 'ജീവകങ്ങളും ധാതുക്കളും', en: 'Vitamins & Minerals' }, color: 'g' }
          ]
        },
        examTip: { ml: 'ഇരുമ്പ് കുറവ് → അനീമിയ (ഹീമോഗ്ലോബിൻ); അയഡിൻ കുറവ് → ഗോയിറ്റർ; കാൽസ്യം കുറവ് → ഓസ്റ്റിയോപൊറോസിസ്.', en: 'Iron: Anaemia | Iodine: Goitre | Calcium: Osteoporosis.' }
      }
    ],
    try: [
      {
        ask: { ml: 'സമീകൃതാഹാരത്തിന്റെ പ്രധാന ഘടകങ്ങൾ ടാപ്പ് ചെയ്ത് പഠിക്കൂ.', en: 'Trace key components of a balanced diet (SCERT VI Unit 1).' },
        visual: {
          type: 'flow', title: { ml: 'ജീവക അപര്യാപ്തതാ രോഗങ്ങൾ', en: 'Vitamin Deficiency Map' },
          steps: [
            { badge: 'Vit A', label: { ml: 'നിശാന്ധത', en: 'Night Blindness' }, detail: { ml: 'കാരറ്റ്, ഇലക്കറികൾ, പപ്പായ എന്നിവ കഴിക്കുക', en: 'Sources: carrot, leafy greens, papaya' } },
            { badge: 'Vit B', label: { ml: 'ബെറിബെറി / വായ്പ്പുണ്ണ്', en: 'Beriberi' }, detail: { ml: 'തവിടുള്ള ധാന്യങ്ങൾ, പയറുവർഗങ്ങൾ', en: 'Sources: whole grains, pulses, millets' } },
            { badge: 'Vit C', label: { ml: 'സ്കർവി', en: 'Scurvy' }, detail: { ml: 'നെല്ലിക്ക, നാരങ്ങ, ഓറഞ്ച് (മോണയിലെ രക്തസ്രാവം തടയുന്നു)', en: 'Sources: amla, lemon, orange' } },
            { badge: 'Vit D', label: { ml: 'റിക്കറ്റ്സ്', en: 'Rickets' }, detail: { ml: 'സൂര്യപ്രകാശം, പാൽ, മുട്ട, മത്സ്യം (അസ്ഥിബലം)', en: 'Sunlight helps skin synthesize Vitamin D' } }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'ഭക്ഷ്യവസ്തുക്കളെ ധാന്യകം (Carbohydrate) vs മാംസ്യം (Protein) ആയി വേർതിരിക്കൂ.', en: 'Sort foods into Carbohydrates vs Proteins.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'c', label: { ml: 'ധാന്യകം (Carbs)', en: 'Carbs' } }, { id: 'p', label: { ml: 'മാംസ്യം (Protein)', en: 'Protein' } }],
          items: [
            { id: '1', label: { ml: 'അരി (Rice)', en: 'Rice' }, bucket: 'c', color: 'y' },
            { id: '2', label: { ml: 'മുട്ട (Egg)', en: 'Egg' }, bucket: 'p', color: 's' },
            { id: '3', label: { ml: 'കിഴങ്ങുകൾ / മരച്ചീനി', en: 'Tapioca / Potato' }, bucket: 'c', color: 'y' },
            { id: '4', label: { ml: 'ചെറുപയർ / പയർ', en: 'Green gram / Pulses' }, bucket: 'p', color: 'g' },
            { id: '5', label: { ml: 'ചെറുധാന്യങ്ങൾ (Millets)', en: 'Millets' }, bucket: 'c', color: 'w' },
            { id: '6', label: { ml: 'മത്സ്യം (Fish)', en: 'Fish' }, bucket: 'p', color: 'p' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'അന്നജം (Starch) തിരിച്ചറിയാൻ ഉപയോഗിക്കുന്ന രാസലായനി ഏത്?', en: 'Which reagent tests for starch in food?' },
        visual: { type: 'thumb', preset: 'nutrition' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'അയഡിൻ ലായനി (നീല-കറുപ്പ് നിറം)', en: 'Iodine solution (blue-black)' }, { ml: 'നാരങ്ങാനീര്', en: 'Lemon juice' }, { ml: 'ഉപ്പുവെള്ളം', en: 'Salt water' }],
          answer: 0,
          explain: { ml: 'അന്നജമുള്ള ഭക്ഷണത്തിൽ അയഡിൻ ചേർത്താൽ കടും നീല/കറുപ്പ് നിറം ഉണ്ടാകുന്നു.', en: 'Iodine turns starch deep blue-black.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'ജീവകം D യുടെ കുറവുമൂലം കുട്ടികളിൽ ഉണ്ടാകുന്ന രോഗം?', en: 'Vitamin D deficiency in children causes?' }, options: [{ ml: 'സ്കർവി', en: 'Scurvy' }, { ml: 'റിക്കറ്റ്സ്', en: 'Rickets' }, { ml: 'നിശാന്ധത', en: 'Night blindness' }, { ml: 'ഗോയിറ്റർ', en: 'Goitre' }], answer: 1, explain: { ml: 'അസ്ഥികൾ വളയുന്ന രോഗമാണ് റിക്കറ്റ്സ്.', en: 'Rickets weakens and bends growing bones.' } },
    { q: { ml: 'അയഡിന്റെ കുറവുമൂലമുണ്ടാകുന്ന രോഗം?', en: 'Iodine deficiency causes?' }, options: [{ ml: 'ഗോയിറ്റർ (തൊണ്ടവീക്കം)', en: 'Goitre' }, { ml: 'അനീമിയ', en: 'Anaemia' }, { ml: 'സ്കർവി', en: 'Scurvy' }, { ml: 'ഓസ്റ്റിയോപൊറോസിസ്', en: 'Osteoporosis' }], answer: 0, explain: { ml: 'തൈറോയ്ഡ് ഗ്രന്ഥി വീങ്ങുന്നതാണ് ഗോയിറ്റർ.', en: 'Iodine is essential for thyroid hormone.' } },
    { q: { ml: 'രക്തത്തിലെ ഹീമോഗ്ലോബിൻ നിർമ്മിക്കാൻ ആവശ്യമായ ധാതു?', en: 'Mineral required to form haemoglobin?' }, options: [{ ml: 'കാൽസ്യം', en: 'Calcium' }, { ml: 'ഇരുമ്പ് (Iron)', en: 'Iron' }, { ml: 'സോഡിയം', en: 'Sodium' }, { ml: 'പൊട്ടാസ്യം', en: 'Potassium' }], answer: 1, explain: { ml: 'ഇരുമ്പിന്റെ കുറവ് വിളർച്ച (അനീമിയ) ഉണ്ടാക്കുന്നു.', en: 'Iron deficiency causes anaemia.' } },
    { q: { ml: 'കടും ചൂടിൽ പാകം ചെയ്യുമ്പോൾ വേഗം നശിച്ചുപോകുന്ന ജീവകം?', en: 'Vitamin easily destroyed by heat during cooking?' }, options: [{ ml: 'ജീവകം A', en: 'Vitamin A' }, { ml: 'ജീവകം C', en: 'Vitamin C' }, { ml: 'ജീവകം D', en: 'Vitamin D' }, { ml: 'ജീവകം K', en: 'Vitamin K' }], answer: 1, explain: { ml: 'നെല്ലിക്ക, നാരങ്ങ എന്നിവ പച്ചയായി കഴിക്കുന്നതാണ് ജീവകം C യ്ക്ക് നല്ലത്.', en: 'Vitamin C is water-soluble and heat-sensitive.' } },
    { q: { ml: 'ഭക്ഷണത്തിലെ അന്നജം (Starch) കണ്ടെത്തുന്ന ടെസ്റ്റ്?', en: 'Test used to detect starch?' }, options: [{ ml: 'അയഡിൻ ടെസ്റ്റ്', en: 'Iodine test' }, { ml: 'ലിറ്റ്മസ് ടെസ്റ്റ്', en: 'Litmus test' }, { ml: 'pH ടെസ്റ്റ്', en: 'pH test' }, { ml: 'ബ്യൂററ്റ്', en: 'Burette' }], answer: 0, explain: { ml: 'കടും നീല-കറുപ്പ് നിറം അന്നജത്തിന്റെ സാന്നിധ്യം കാണിക്കുന്നു.', en: 'Turns blue-black in presence of starch.' } },
    { q: { ml: 'പല്ലിന്റെയും അസ്ഥിയുടെയും ബലത്തിന് ആവശ്യമായ പ്രധാന ധാതു?', en: 'Main mineral for strong bones and teeth?' }, options: [{ ml: 'കാൽസ്യം (Calcium)', en: 'Calcium' }, { ml: 'ഇരുമ്പ്', en: 'Iron' }, { ml: 'അയഡിൻ', en: 'Iodine' }, { ml: 'സെലിനിയം', en: 'Selenium' }], answer: 0, explain: { ml: 'കാൽസ്യത്തിന്റെ കുറവ് അസ്ഥിബലക്ഷയം (Osteoporosis) ഉണ്ടാക്കുന്നു.', en: 'Deficiency leads to osteoporosis.' } },
    { q: { ml: 'അരി, ഗോതമ്പ് തുടങ്ങിയ ധാന്യങ്ങളിൽ ഏറ്റവും കൂടുതൽ അടങ്ങിയിരിക്കുന്ന പോഷകം?', en: 'Main nutrient in rice, wheat, and millets?' }, options: [{ ml: 'ധാന്യകം (Carbohydrate)', en: 'Carbohydrate' }, { ml: 'കൊഴുപ്പ്', en: 'Fat' }, { ml: 'ജീവകം C', en: 'Vitamin C' }, { ml: 'ജലം', en: 'Water' }], answer: 0, explain: { ml: 'ധാന്യകമാണ് പ്രധാന ഊർജസ്രോതസ്സ്.', en: 'Carbohydrates supply primary energy.' } },
    { q: { ml: 'ദഹനപ്രക്രിയ സുഗമമാക്കാൻ ഭക്ഷണത്തിൽ അത്യാവശ്യമായ അംശം?', en: 'Non-digestible food component aiding smooth bowel movement?' }, options: [{ ml: 'ഭക്ഷ്യനാരുകൾ (Fibres / Roughage)', en: 'Dietary fibres' }, { ml: 'കൊളസ്ട്രോൾ', en: 'Cholesterol' }, { ml: 'പഞ്ചസാര', en: 'Sugar' }, { ml: 'ഉപ്പ്', en: 'Salt' }], answer: 0, explain: { ml: 'ചെറുധാന്യങ്ങളിലും (Millets) പച്ചക്കറികളിലും ധാരാളം നാരുകളുണ്ട്.', en: 'Millets, greens & fruits are rich in fibre.' } }
  ]
};
