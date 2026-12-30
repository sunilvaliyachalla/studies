export default {
  id: 'c7-09',
  num: 'C7·9',
  simId: 'energy',
  title: { ml: 'പരിസ്ഥിതിയെ നോവിക്കാതെ', en: 'Eco-Friendly Living & Waste' },
  modes: {
    easy: [
      {
        ask: { ml: 'പരിസ്ഥിതി സൗഹൃദ 3R നിയമം ഡാഷ് ബോക്സുകളിൽ ക്രമത്തിൽ വയ്ക്കൂ.', en: 'Build the 3R waste hierarchy (SCERT VII Unit 9).' },
        visual: {
          type: 'tiles', cols: 3,
          slots: [
            { id: 'w1', label: { ml: '1. ആദ്യപടി', en: '1st Priority' }, accepts: 'red' },
            { id: 'w2', label: { ml: '2. രണ്ടാംപടി', en: '2nd Priority' }, accepts: 'reu' },
            { id: 'w3', label: { ml: '3. മൂന്നാംപടി', en: '3rd Priority' }, accepts: 'rec' }
          ],
          tiles: [
            { id: 'rec', label: { ml: 'റീസൈക്കിൾ (Recycle)', en: 'Recycle' }, color: 's' },
            { id: 'red', label: { ml: 'കുറയ്ക്കുക (Reduce)', en: 'Reduce' }, color: 'g' },
            { id: 'reu', label: { ml: 'വീണ്ടും ഉപയോഗിക്കുക (Reuse)', en: 'Reuse' }, color: 'y' }
          ]
        },
        examTip: { ml: 'ബയോഗ്യാസ് പ്ലാന്റ്: വായുവിന്റെ അഭാവത്തിൽ (Anaerobic) ജൈവമാലിന്യങ്ങളിൽ നിന്ന് മീഥേൻ (CH₄) ഉണ്ടാക്കുന്നു!', en: 'Biogas contains mainly Methane (CH₄) produced anaerobically.' }
      }
    ],
    try: [
      {
        ask: { ml: 'ജൈവമാലിന്യങ്ങളിൽ നിന്ന് ബയോഗ്യാസും വളവും ഉണ്ടാകുന്ന പ്രക്രിയ ടാപ്പ് ചെയ്ത് പഠിക്കൂ.', en: 'Trace anaerobic biogas production step by step.' },
        visual: {
          type: 'flow', title: { ml: 'ബയോഗ്യാസ് നിർമ്മാണം', en: 'Biogas Plant Flow' },
          steps: [
            { badge: '1', label: { ml: 'ജൈവമാലിന്യം', en: 'Organic Waste' }, detail: { ml: 'അടുക്കള മാലിന്യം, ചാണകം + ജലം ചേർത്ത് സ്ലറി ഉണ്ടാക്കുന്നു', en: 'Food scraps/dung mixed with water into slurry' } },
            { badge: '2', label: { ml: 'ഡൈജസ്റ്റർ ടാങ്ക്', en: 'Digester (No O₂)' }, detail: { ml: 'ഓക്സിജൻ ഇല്ലാത്ത അവസ്ഥയിൽ ബാക്ടീരിയ വിഘടിപ്പിക്കുന്നു', en: 'Anaerobic bacteria decompose slurry' } },
            { badge: '3', label: { ml: 'മീഥേൻ വാതകം', en: 'Biogas (CH₄)' }, detail: { ml: 'പുകയില്ലാത്ത പാചക ഇന്ധനമായി ഉപയോഗിക്കുന്നു', en: 'Clean fuel rich in methane (~55–70%)' } },
            { badge: '4', label: { ml: 'ജൈവവളം', en: 'Organic Slurry' }, detail: { ml: 'അവശിഷ്ടം പോഷകസമ്പന്നമായ ജൈവവളമായി കൃഷിക്ക് ഉപയോഗിക്കാം', en: 'Nutrient-rich manure for crops' } }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'മാലിന്യങ്ങളെ ജൈവമാലിന്യം (Biodegradable) vs അജൈവമാലിന്യം (Non-biodegradable) ആയി വേർതിരിക്കൂ.', en: 'Sort wastes into Biodegradable vs Non-biodegradable.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'bio', label: { ml: 'ജൈവമാലിന്യം (മണ്ണിൽ അലിയും)', en: 'Biodegradable' } }, { id: 'non', label: { ml: 'അജൈവമാലിന്യം (അലിയാത്തവ)', en: 'Non-biodegradable' } }],
          items: [
            { id: '1', label: { ml: 'പച്ചക്കറി അവശിഷ്ടം', en: 'Vegetable peel' }, bucket: 'bio', color: 'g' },
            { id: '2', label: { ml: 'പ്ലാസ്റ്റിക് കുപ്പി', en: 'Plastic bottle' }, bucket: 'non', color: 'p' },
            { id: '3', label: { ml: 'കടലാസ് / ഉണക്കയില', en: 'Paper / Dry leaves' }, bucket: 'bio', color: 'y' },
            { id: '4', label: { ml: 'തെർമോകോൾ', en: 'Thermocol' }, bucket: 'non', color: 'p' },
            { id: '5', label: { ml: 'ഇലക്ട്രോണിക് (E-waste)', en: 'E-waste' }, bucket: 'non', color: 's' },
            { id: '6', label: { ml: 'ഭക്ഷ്യാവശിഷ്ടം', en: 'Food waste' }, bucket: 'bio', color: 'g' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'പ്ലാസ്റ്റിക് മാലിന്യങ്ങൾ തുറന്ന സ്ഥലത്ത് കത്തിക്കുന്നത് വളരെ അപകടകരമാണ് എന്തുകൊണ്ട്?', en: 'Why should plastic waste NEVER be burned in open air?' },
        visual: { type: 'thumb', preset: 'waste' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'ഡയോക്സിൻ പോലെയുള്ള വിഷവാതകങ്ങൾ പുറത്തുവരുന്നതിനാൽ', en: 'Releases toxic gases like dioxins causing pollution & cancer' }, { ml: 'മഴ കൂടുന്നതിനാൽ', en: 'Causes heavy rain' }, { ml: 'വളം ഉണ്ടാകുന്നതിനാൽ', en: 'Turns into fertilizer' }],
          answer: 0,
          explain: { ml: 'പ്ലാസ്റ്റിക് കത്തുമ്പോൾ അർബുദകാരികളായ ഡയോക്സിൻ, കാർബൺ മോണോക്സൈഡ് എന്നിവ വായുവിൽ കലരുന്നു.', en: 'Toxic fumes harm lungs and the environment.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'ബയോഗ്യാസിൽ ഏറ്റവും കൂടുതലുള്ള ഇന്ധനവാതകം?', en: 'Main combustible gas in biogas?' }, options: [{ ml: 'മീഥേൻ (CH₄)', en: 'Methane' }, { ml: 'ഓക്സിജൻ', en: 'Oxygen' }, { ml: 'നൈട്രജൻ', en: 'Nitrogen' }, { ml: 'ക്ലോറിൻ', en: 'Chlorine' }], answer: 0, explain: { ml: 'SCERT VII Unit 9: വായുരഹിത വിഘടനത്തിലൂടെയാണ് മീഥേൻ ലഭിക്കുന്നത്.', en: 'Produced anaerobically inside digester tanks.' } },
    { q: { ml: 'പ്ലാസ്റ്റിക് കത്തിക്കുമ്പോൾ പുറത്തുവരുന്ന മാരക വിഷവാതകം?', en: 'Toxic chemical released when burning plastics?' }, options: [{ ml: 'ഡയോക്സിൻ (Dioxin)', en: 'Dioxin' }, { ml: 'ഓക്സിജൻ', en: 'Oxygen' }, { ml: 'നീരാവി', en: 'Steam' }, { ml: 'ഹീലിയം', en: 'Helium' }], answer: 0, explain: { ml: 'ഡയോക്സിനുകൾ ശ്വാസകോശരോഗങ്ങൾക്കും അർബുദത്തിനും കാരണമാകും.', en: 'Never burn plastic waste.' } },
    { q: { ml: 'ഉപേക്ഷിച്ച മൊബൈൽ, ബാറ്ററി, കമ്പ്യൂട്ടർ ഭാഗങ്ങൾ അറിയപ്പെടുന്നത്?', en: 'Discarded phones, batteries & electronics are called?' }, options: [{ ml: 'ഇ-മാലിന്യം (E-waste)', en: 'E-waste' }, { ml: 'ജൈവമാലിന്യം', en: 'Biodegradable waste' }, { ml: 'കമ്പോസ്റ്റ്', en: 'Compost' }, { ml: 'ബയോഗ്യാസ്', en: 'Biogas' }], answer: 0, explain: { ml: 'ഇവയിൽ ലെഡ്, മെർക്കുറി പോലെയുള്ള വിഷലോഹങ്ങളുണ്ട്.', en: 'Contains hazardous lead & mercury.' } },
    { q: { ml: 'കേരളത്തിലെ മാലിന്യസംസ്കരണത്തിനുള്ള 3R തത്ത്വത്തിൽ ഉൾപ്പെടാത്തത്?', en: 'Which is NOT part of the 3R principle?' }, options: [{ ml: 'Reduce', en: 'Reduce' }, { ml: 'Reuse', en: 'Reuse' }, { ml: 'Recycle', en: 'Recycle' }, { ml: 'Burn (കത്തിക്കുക)', en: 'Burn' }], answer: 3, explain: { ml: 'കുറയ്ക്കുക, പുനരുപയോഗിക്കുക, റീസൈക്കിൾ ചെയ്യുക.', en: 'Reduce, Reuse, Recycle.' } },
    { q: { ml: 'മണ്ണിരകളെ ഉപയോഗിച്ച് ജൈവമാലിന്യം വളമാക്കുന്ന രീതി?', en: 'Composting organic waste using earthworms?' }, options: [{ ml: 'മണ്ണിര കമ്പോസ്റ്റ് (Vermicompost)', en: 'Vermicomposting' }, { ml: 'വാറ്റൽ', en: 'Distillation' }, { ml: 'ബയോഗ്യാസ്', en: 'Biogas' }, { ml: 'റീസൈക്ലിംഗ്', en: 'Recycling' }], answer: 0, explain: { ml: 'മികച്ച ജൈവവളം വേഗം ലഭിക്കുന്നു.', en: 'Earthworms accelerate nutrient-rich compost.' } },
    { q: { ml: 'ജൈവമാലിന്യത്തിന് ഉദാഹരണം ഏതാണ്?', en: 'Which of the following is biodegradable?' }, options: [{ ml: 'പച്ചക്കറിത്തോൽ', en: 'Vegetable peels' }, { ml: 'തെർമോകോൾ', en: 'Thermocol' }, { ml: 'ഗ്ലാസ് കുപ്പി', en: 'Glass bottle' }, { ml: 'പ്ലാസ്റ്റിക് കവർ', en: 'Plastic bag' }], answer: 0, explain: { ml: 'സൂക്ഷ്മജീവികൾക്ക് വിഘടിപ്പിക്കാൻ കഴിയുന്നവയാണ് ജൈവമാലിന്യം.', en: 'Breaks down naturally by microbes.' } },
    { q: { ml: 'കേരളം മാലിന്യമുക്ത പ്രവർത്തനങ്ങൾക്കായി മുന്നോട്ടുവയ്ക്കുന്ന ഹരിത കർമ്മസേന ലക്ഷ്യം?', en: 'Primary role of Haritha Karma Sena in Kerala?' }, options: [{ ml: 'അജൈവ മാലിന്യങ്ങളുടെ ശാസ്ത്രീയ ശേഖരണം', en: 'Scientific collection of non-biodegradable waste' }, { ml: 'പ്ലാസ്റ്റിക് കത്തിക്കൽ', en: 'Burning plastic' }, { ml: 'വനം വെട്ടൽ', en: 'Deforestation' }, { ml: 'രാസവള വിതരണം', en: 'Chemical fertilizers' }], answer: 0, explain: { ml: 'ഉറവിട മാലിന്യസംസ്കരണവും ശാസ്ത്രീയ റീസൈക്ലിംഗും ഉറപ്പാക്കുന്നു.', en: 'Promotes segregation and recycling.' } },
    { q: { ml: 'ഒരു ബയോഗ്യാസ് പ്ലാന്റിന് പുറത്തുവിടുന്ന സ്ലറി എന്തിനാണ് ഉപയോഗിക്കുന്നത്?', en: 'Use of digested slurry left from a biogas plant?' }, options: [{ ml: 'മികച്ച ജൈവവളം', en: 'Organic fertilizer/manure' }, { ml: 'പെട്രോൾ', en: 'Petrol' }, { ml: 'കീടനാശിനി', en: 'Pesticide' }, { ml: 'പ്ലാസ്റ്റിക്', en: 'Plastic' }], answer: 0, explain: { ml: 'നൈട്രജൻ, ഫോസ്ഫറസ് സമ്പന്നമായ ജൈവവളമാണിത്.', en: 'Rich in plant nutrients.' } }
  ]
};
