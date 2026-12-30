export default {
  id: 'c6-04',
  num: 'C6·4',
  simId: 'eco',
  title: { ml: 'പൂക്കാം കായ്ക്കാം', en: 'Flowers, Pollination & Fruits' },
  modes: {
    easy: [
      {
        ask: { ml: 'പൂവിന്റെ നാല് പ്രധാന ചുറ്റുകൾ (Whorls) ഡാഷ് ബോക്സിൽ വയ്ക്കൂ.', en: 'Assemble the 4 whorls of a complete flower (SCERT VI Unit 4).' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'f1', label: { ml: 'സംരക്ഷണ ചുറ്റ് (Outer)', en: 'Outer protection' }, accepts: 'calyx' },
            { id: 'f2', label: { ml: 'ആകർഷണ ചുറ്റ് (Petals)', en: 'Attracts insects' }, accepts: 'corolla' },
            { id: 'f3', label: { ml: 'ആൺപ്രത്യുൽപാദന ഭാഗം', en: 'Male organ' }, accepts: 'and' },
            { id: 'f4', label: { ml: 'പെൺപ്രത്യുൽപാദന ഭാഗം', en: 'Female organ' }, accepts: 'gyn' }
          ],
          tiles: [
            { id: 'gyn', label: { ml: 'ജനിപുടം (Gynoecium)', en: 'Gynoecium' }, color: 'y' },
            { id: 'calyx', label: { ml: 'വിദളപുടം (Calyx)', en: 'Calyx' }, color: 'g' },
            { id: 'and', label: { ml: 'പുംബീജപുടം (Androecium)', en: 'Androecium' }, color: 's' },
            { id: 'corolla', label: { ml: 'ദളപുടം (Corolla)', en: 'Corolla' }, color: 'p' }
          ]
        },
        examTip: { ml: 'അണ്ഡാശയം → ഫലം (Fruit); അണ്ഡം → വിത്ത് (Seed)! ബീജസങ്കലനമില്ലാതെ ഫലം ഉണ്ടാകുന്നതാണ് പാർഥിനോകാർപ്പി (ഉദാ: വാഴപ്പഴം).', en: 'Ovary → Fruit | Ovule → Seed | Seedless fruit without fertilization = Parthenocarpy!' }
      }
    ],
    try: [
      {
        ask: { ml: 'പരാഗണം മുതൽ ഫലരൂപീകരണം വരെയുള്ള ഘട്ടങ്ങൾ ടാപ്പ് ചെയ്ത് പഠിക്കൂ.', en: 'Trace pollination → fertilization → fruit formation.' },
        visual: {
          type: 'flow', title: { ml: 'സസ്യങ്ങളിലെ പ്രത്യുൽപാദനം', en: 'Pollination to Fruit' },
          steps: [
            { badge: '1', label: { ml: 'പരാഗണം', en: 'Pollination' }, detail: { ml: 'പരാഗരേണു പരാഗിയിൽ (Anther) നിന്ന് പരാഗണസ്ഥലത്തേക്ക് (Stigma)', en: 'Pollen transfers from anther to stigma' } },
            { badge: '2', label: { ml: 'ബീജസങ്കലനം', en: 'Fertilization' }, detail: { ml: 'പുംബീജവും അണ്ഡവും ചേരുന്നു', en: 'Male gamete fuses with egg in ovary' } },
            { badge: '3', label: { ml: 'അണ്ഡാശയം → ഫലം', en: 'Fruit Forms' }, detail: { ml: 'അണ്ഡാശയം വളർന്ന് ഫലമാകുന്നു', en: 'Ovary ripens into fruit' } },
            { badge: '4', label: { ml: 'അണ്ഡം → വിത്ത്', en: 'Seed Forms' }, detail: { ml: 'അണ്ഡം വിത്തായി മാറുന്നു', en: 'Ovule develops into seed' } }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'സസ്യങ്ങളെ/ഫലങ്ങളെ പുഷ്പവിഭാഗം അനുസരിച്ച് തരംതിരിക്കൂ (SCERT VI Unit 4).', en: 'Sort fruits into Aggregate (പുഞ്ചഫലം) vs Multiple (സംയുക്തഫലം).' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'agg', label: { ml: 'പുഞ്ചഫലം (Aggregate)', en: 'Aggregate Fruit' } }, { id: 'mul', label: { ml: 'സംയുക്തഫലം (Multiple)', en: 'Multiple Fruit' } }],
          items: [
            { id: '1', label: { ml: 'ചക്ക (Jackfruit)', en: 'Jackfruit' }, bucket: 'mul', color: 'y' },
            { id: '2', label: { ml: 'സീതപ്പഴം (Custard apple)', en: 'Custard apple' }, bucket: 'agg', color: 'g' },
            { id: '3', label: { ml: 'കൈതച്ചക്ക (Pineapple)', en: 'Pineapple' }, bucket: 'mul', color: 'y' },
            { id: '4', label: { ml: 'സ്ട്രോബെറി', en: 'Strawberry' }, bucket: 'agg', color: 'p' },
            { id: '5', label: { ml: 'നോനി / കടച്ചക്ക', en: 'Breadfruit' }, bucket: 'mul', color: 's' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ബീജസങ്കലനം കൂടാതെ ഫലം ഉണ്ടാകുന്ന പ്രതിഭാസം (ഉദാ: വാഴപ്പഴം, വിത്തില്ലാ മുന്തിരി)?', en: 'Fruit formation WITHOUT fertilization (e.g. banana)?' },
        visual: { type: 'thumb', preset: 'flower' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'പാർഥിനോകാർപ്പി (Parthenocarpy)', en: 'Parthenocarpy' }, { ml: 'പരാഗണം', en: 'Pollination' }, { ml: 'മുളയ്ക്കൽ', en: 'Germination' }],
          answer: 0,
          explain: { ml: 'ബീജസങ്കലനമില്ലാതെ അണ്ഡാശയം ഫലമാകുന്നതാണ് പാർഥിനോകാർപ്പി; ഇത്തരം ഫലങ്ങളിൽ വിത്തില്ല.', en: 'Produces seedless fruits like banana & seedless grapes.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'അണ്ഡാശയം വളർന്ന് എന്തായി മാറുന്നു?', en: 'The ovary develops into a?' }, options: [{ ml: 'വിത്ത്', en: 'Seed' }, { ml: 'ഫലം (Fruit)', en: 'Fruit' }, { ml: 'വേര്', en: 'Root' }, { ml: 'ഇല', en: 'Leaf' }], answer: 1, explain: { ml: 'അണ്ഡാശയം ഫലവും അണ്ഡം വിത്തും ആകുന്നു.', en: 'Ovary → Fruit; Ovule → Seed.' } },
    { q: { ml: 'പൂക്കളെക്കുറിച്ചുള്ള കൃഷി/പഠനശാഖ?', en: 'Cultivation of flowers is called?' }, options: [{ ml: 'ഫ്ലോറികൾച്ചർ (Floriculture)', en: 'Floriculture' }, { ml: 'സെറികൾച്ചർ', en: 'Sericulture' }, { ml: 'പിക്കികൾച്ചർ', en: 'Pisciculture' }, { ml: 'ഏപികൾച്ചർ', en: 'Apiculture' }], answer: 0, explain: { ml: 'SCERT VI Unit 4: പൂക്കൃഷിയാണ് ഫ്ലോറികൾച്ചർ.', en: 'Floriculture is flower farming.' } },
    { q: { ml: 'ചക്ക, കൈതച്ചക്ക എന്നിവ ഏത് തരം ഫലമാണ്?', en: 'Jackfruit and pineapple are?' }, options: [{ ml: 'സംയുക്തഫലം (Multiple fruit)', en: 'Multiple fruits' }, { ml: 'ലഘുഫലം', en: 'Simple fruit' }, { ml: 'പുഞ്ചഫലം', en: 'Aggregate fruit' }, { ml: 'കപടഫലം', en: 'False fruit' }], answer: 0, explain: { ml: 'ഒരു പൂങ്കുലയിലെ എല്ലാ പൂക്കളും ചേർന്നാണ് സംയുക്തഫലം ഉണ്ടാകുന്നത്.', en: 'Multiple fruits form from an entire inflorescence.' } },
    { q: { ml: 'മാങ്ങയും തക്കാളിയും പോലുള്ള ലഘുഫലങ്ങളിൽ നിന്ന് വ്യത്യസ്തമായി ആപ്പിളും കശുവണ്ടിയും എന്താണ്?', en: 'Apple and cashew are called?' }, options: [{ ml: 'കപടഫലം (False fruit)', en: 'False fruits' }, { ml: 'സംയുക്തഫലം', en: 'Multiple fruits' }, { ml: 'പാർഥിനോകാർപ്പി', en: 'Parthenocarpic' }, { ml: 'പുഞ്ചഫലം', en: 'Aggregate fruits' }], answer: 0, explain: { ml: 'അണ്ഡാശയമല്ലാതെ പൂവിന്റെ മറ്റ് ഭാഗങ്ങളിൽ നിന്ന് ഫലം ഉണ്ടാകുന്നതാണ് കപടഫലം.', en: 'Formed from floral parts other than the ovary.' } },
    { q: { ml: 'കായ/പഴം വർണാഭമായ സഹപത്രങ്ങൾ (Bracts) കാണപ്പെടുന്ന ചെടി?', en: 'Plant famous for colourful bracts (not petals)?' }, options: [{ ml: 'കടലാസുപൂവ് (Bougainvillea)', en: 'Bougainvillea' }, { ml: 'മുല്ല', en: 'Jasmine' }, { ml: 'റോസ്', en: 'Rose' }, { ml: 'ചെമ്പരത്തി', en: 'Hibiscus' }], answer: 0, explain: { ml: 'കടലാസുപൂവിലെ നിറമുള്ള ഭാഗം ഇലപോലെയുള്ള സഹപത്രമാണ് (Bract).', en: 'Bougainvillea’s bright colours are bracts.' } },
    { q: { ml: 'ആൺ-പെൺ പൂക്കൾ ഒരേ ചെടിയിൽ തന്നെ കാണപ്പെടുന്ന സസ്യം (ഉദാ: തെങ്ങ്, മത്തൻ)?', en: 'Plant bearing both male and female flowers on the same plant?' }, options: [{ ml: 'മോണീഷ്യസ് (Monoecious)', en: 'Monoecious' }, { ml: 'ഡയോഷ്യസ്', en: 'Dioecious' }, { ml: 'പാർഥിനോ', en: 'Parthenocarpic' }, { ml: 'പരാദം', en: 'Parasite' }], answer: 0, explain: { ml: 'വേറെ വേറെ ചെടികളിലാണെങ്കിൽ ഡയോഷ്യസ് (ഉദാ: ജാതി, പപ്പായ).', en: 'Coconut is monoecious; nutmeg & papaya are dioecious.' } },
    { q: { ml: 'പരാഗരേണുക്കൾ നിർമ്മിക്കുന്ന ആൺപൂഭാഗം?', en: 'Male part producing pollen grains?' }, options: [{ ml: 'പരാഗി (Anther)', en: 'Anther' }, { ml: 'അണ്ഡാശയം', en: 'Ovary' }, { ml: 'വിദളം', en: 'Sepal' }, { ml: 'പരാഗണസ്ഥലം', en: 'Stigma' }], answer: 0, explain: { ml: 'പുംബീജപുടത്തിലെ പരാഗിയും (Anther) തന്തുകവും (Filament).', en: 'Androecium consists of anther and filament.' } },
    { q: { ml: 'ബീജസങ്കലനമില്ലാതെ ഫലമുണ്ടാകുന്ന സസ്യങ്ങൾക്ക് ഉദാഹരണം?', en: 'Example of parthenocarpic (seedless) fruit?' }, options: [{ ml: 'വാഴപ്പഴം (Banana)', en: 'Banana' }, { ml: 'മാങ്ങ', en: 'Mango' }, { ml: 'ചക്ക', en: 'Jackfruit' }, { ml: 'തേങ്ങ', en: 'Coconut' }], answer: 0, explain: { ml: 'വാഴപ്പഴത്തിൽ ബീജസങ്കലനം കൂടാതെ ഫലം രൂപപ്പെടുന്നു.', en: 'Banana develops naturally without fertilization.' } }
  ]
};
