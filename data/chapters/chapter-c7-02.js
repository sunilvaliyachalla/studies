export default {
  id: 'c7-02',
  num: 'C7·2',
  simId: 'acids',
  title: { ml: 'ആസിഡുകളും ബേസുകളും', en: 'Acids, Bases & Indicators' },
  modes: {
    easy: [
      {
        ask: { ml: 'ആസിഡ്, ബേസ് സൂചകങ്ങളുടെ നിറമാറ്റം ഡാഷ് ബോക്സുകളിൽ ചേർക്കൂ.', en: 'Match indicators to their acid/base colour shifts (SCERT VII Unit 2).' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'a1', label: { ml: 'ആസിഡ് + നീല ലിറ്റ്മസ്', en: 'Acid + Blue Litmus' }, accepts: 'red' },
            { id: 'a2', label: { ml: 'ബേസ് + ചുവപ്പ് ലിറ്റ്മസ്', en: 'Base + Red Litmus' }, accepts: 'blue' },
            { id: 'a3', label: { ml: 'ബേസ് + മഞ്ഞൾ', en: 'Base + Turmeric' }, accepts: 'rbr' },
            { id: 'a4', label: { ml: 'ബേസ് + ഫിനോൾഫ്തലീൻ', en: 'Base + Phenolphthalein' }, accepts: 'pink' }
          ],
          tiles: [
            { id: 'pink', label: { ml: 'പിങ്ക് (Pink)', en: 'Pink' }, color: 'p' },
            { id: 'red', label: { ml: 'ചുവപ്പ് (Red)', en: 'Red' }, color: 'p' },
            { id: 'rbr', label: { ml: 'ചുവപ്പുകലർന്ന തവിട്ട്', en: 'Reddish brown' }, color: 'y' },
            { id: 'blue', label: { ml: 'നീല (Blue)', en: 'Blue' }, color: 's' }
          ]
        },
        examTip: { ml: 'നിർവീര്യപ്രവർത്തനം: ആസിഡ് + ബേസ് → ലവണം + ജലം! അസിഡിറ്റി മാറ്റാൻ ആന്റാസിഡ് (Milk of Magnesia — ബേസ്) നൽകുന്നു.', en: 'Acid + Base → Salt + Water (Neutralization!).' }
      }
    ],
    try: [
      {
        ask: { ml: 'pH സ്ലൈഡർ നീക്കി ആസിഡ് (0–6), നിർവീര്യം (7), ബേസ് (8–14) എന്നിവ പരീക്ഷിക്കൂ.', en: 'Slide the universal pH scale from acidic to neutral to basic.' },
        visual: { type: 'sim', simId: 'acids' },
        bullets: [
          { ml: 'തൈരിൽ ലാക്ടിക് ആസിഡ്; നാരങ്ങയിൽ സിട്രിക് ആസിഡ്; വിനാഗിരിയിൽ അസറ്റിക് ആസിഡ്.', en: 'Curd: Lactic | Lemon: Citric | Vinegar: Acetic | Tamarind: Tartaric.' },
          { ml: 'ചെമ്പരത്തിപ്പൂ സൂചകം: ആസിഡിൽ ചുവപ്പ്, ബേസിൽ പച്ച!', en: 'Hibiscus indicator turns red in acid and green in base.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'ദൈനംദിന വസ്തുക്കളെ ആസിഡ് vs ബേസ് ആയി വേർതിരിക്കൂ.', en: 'Sort everyday items into Acids vs Bases.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'ac', label: { ml: 'ആസിഡ് (Acid)', en: 'Acid (pH < 7)' } }, { id: 'bs', label: { ml: 'ബേസ് (Base)', en: 'Base (pH > 7)' } }],
          items: [
            { id: '1', label: { ml: 'പുളി (Tamarind)', en: 'Tamarind' }, bucket: 'ac', color: 'p' },
            { id: '2', label: { ml: 'ചുണ്ണാമ്പുവെള്ളം', en: 'Lime water' }, bucket: 'bs', color: 's' },
            { id: '3', label: { ml: 'നെല്ലിക്ക / ഓറഞ്ച്', en: 'Amla / Orange' }, bucket: 'ac', color: 'y' },
            { id: '4', label: { ml: 'അപ്പക്കാരം / സോപ്പ്', en: 'Baking soda / Soap' }, bucket: 'bs', color: 'g' },
            { id: '5', label: { ml: 'തൈര് (Lactic)', en: 'Curd' }, bucket: 'ac', color: 'p' },
            { id: '6', label: { ml: 'മിൽക്ക് ഓഫ് മഗ്നീഷ്യ', en: 'Milk of Magnesia' }, bucket: 'bs', color: 's' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'മണ്ണിന്റെ അമ്ലത്വം (Acidity) കുറയ്ക്കാൻ കർഷകർ മണ്ണിൽ ചേർക്കുന്നത്?', en: 'Substance farmers add to neutralize acidic soil?' },
        visual: { type: 'figure', simId: 'acids' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'കുമ്മായം / ചുണ്ണാമ്പ് (ബേസ്)', en: 'Slaked lime (Base)' }, { ml: 'വിനാഗിരി', en: 'Vinegar' }, { ml: 'നാരങ്ങാനീര്', en: 'Lemon juice' }],
          answer: 0,
          explain: { ml: 'ബേസായ കുമ്മായം മണ്ണിലെ അധിക ആസിഡിനെ നിർവീര്യമാക്കുന്നു.', en: 'Lime neutralizes excess soil acidity.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'തൈരിന് പുളിരുചി നൽകുന്ന ആസിഡ് (SCERT VII Unit 2)?', en: 'Acid present in curd?' }, options: [{ ml: 'ലാക്ടിക് ആസിഡ്', en: 'Lactic acid' }, { ml: 'സിട്രിക് ആസിഡ്', en: 'Citric acid' }, { ml: 'ടാർട്ടാറിക് ആസിഡ്', en: 'Tartaric acid' }, { ml: 'ഓക്സാലിക് ആസിഡ്', en: 'Oxalic acid' }], answer: 0, explain: { ml: 'ലാക്ടോബാസിലസ് ബാക്ടീരിയ ലാക്ടിക് ആസിഡ് ഉണ്ടാക്കുന്നു.', en: 'Lactobacillus produces lactic acid.' } },
    { q: { ml: 'പുളിയിൽ (Tamarind) അടങ്ങിയ ആസിഡ്?', en: 'Acid found in tamarind?' }, options: [{ ml: 'ടാർട്ടാറിക് ആസിഡ്', en: 'Tartaric acid' }, { ml: 'ഫോർമിക് ആസിഡ്', en: 'Formic acid (Ant)' }, { ml: 'അസറ്റിക് ആസിഡ്', en: 'Acetic acid (Vinegar)' }, { ml: 'സിട്രിക് ആസിഡ്', en: 'Citric acid (Lemon)' }], answer: 0, explain: { ml: 'ഉറുമ്പ് കടിയിൽ ഫോർമിക് ആസിഡ്, പുളിയിൽ ടാർട്ടാറിക്.', en: 'Tamarind contains tartaric acid.' } },
    { q: { ml: 'ആസിഡിൽ മീഥൈൽ ഓറഞ്ച് സൂചകത്തിന്റെ നിറം?', en: 'Colour of methyl orange in acid?' }, options: [{ ml: 'ചുവപ്പ് / പിങ്ക്', en: 'Red / Pink' }, { ml: 'മഞ്ഞ', en: 'Yellow' }, { ml: 'നീല', en: 'Blue' }, { ml: 'നിറമില്ല', en: 'Colourless' }], answer: 0, explain: { ml: 'ആസിഡിൽ ചുവപ്പ്, ബേസിൽ മഞ്ഞ.', en: 'Methyl orange: red in acid, yellow in base.' } },
    { q: { ml: 'ആസിഡും ബേസും തമ്മിൽ പ്രവർത്തിച്ച് ലവണവും ജലവും ഉണ്ടാകുന്ന പ്രവർത്തനം?', en: 'Reaction of acid + base → salt + water?' }, options: [{ ml: 'നിർവീര്യപ്രവർത്തനം (Neutralization)', en: 'Neutralization' }, { ml: 'ബാഷ്പീകരണം', en: 'Evaporation' }, { ml: 'ജ്വലനം', en: 'Combustion' }, { ml: 'ഓക്സീകരണം', en: 'Oxidation' }], answer: 0, explain: { ml: 'ഉദാ: HCl + NaOH → NaCl + H₂O.', en: 'Neutralization cancels acidic and basic properties.' } },
    { q: { ml: 'ഫിനോൾഫ്തലീൻ ബേസിൽ (ആൽക്കലിയിൽ) നൽകുന്ന നിറം?', en: 'Colour of phenolphthalein in a base?' }, options: [{ ml: 'പിങ്ക് (Pink)', en: 'Pink' }, { ml: 'നീല', en: 'Blue' }, { ml: 'മഞ്ഞ', en: 'Yellow' }, { ml: 'നിറമില്ല', en: 'Colourless' }], answer: 0, explain: { ml: 'ആസിഡിൽ നിറമില്ല; ബേസിൽ പിങ്ക് നിറം.', en: 'Colourless in acid, pink in base.' } },
    { q: { ml: 'യൂണിവേഴ്സൽ ഇൻഡിക്കേറ്റർ പ്രകാരം നിർവീര്യ (Neutral) ലായനിയുടെ pH?', en: 'Neutral pH value on Universal Indicator scale?' }, options: [{ ml: '7', en: '7' }, { ml: '1', en: '1' }, { ml: '14', en: '14' }, { ml: '5', en: '5' }], answer: 0, explain: { ml: '0–6 ആസിഡ്, 7 നിർവീര്യം, 8–14 ബേസ്.', en: 'pH 7 is neutral (pure water).' } },
    { q: { ml: 'കട്ടൻചായയിൽ നാരങ്ങാനീര് ചേർത്താൽ നിറം വിളറുന്നതിന് കാരണം?', en: 'Black tea lightens when lemon juice is added because?' }, options: [{ ml: 'നാരങ്ങ ആസിഡ് ആയതിനാൽ സൂചകമാറ്റം', en: 'Tea acts as natural acid-base indicator' }, { ml: 'വെള്ളം കൂടുന്നത്', en: 'Dilution only' }, { ml: 'ബാഷ്പീകരണം', en: 'Evaporation' }, { ml: 'താപനില', en: 'Cooling' }], answer: 0, explain: { ml: 'ചായയിലെ വർണ്ണകം ആസിഡിൽ നിറം മാറുന്നു.', en: 'Natural pigments in tea respond to pH.' } },
    { q: { ml: 'ആമാശയത്തിലെ അസിഡിറ്റി കുറയ്ക്കാൻ ഉപയോഗിക്കുന്ന മരുന്ന്?', en: 'Antacid commonly taken for stomach acidity?' }, options: [{ ml: 'മിൽക്ക് ഓഫ് മഗ്നീഷ്യ (Mg(OH)₂)', en: 'Milk of Magnesia' }, { ml: 'വിനാഗിരി', en: 'Vinegar' }, { ml: 'സോഡ', en: 'Soda' }, { ml: 'ഉപ്പ്', en: 'Common salt' }], answer: 0, explain: { ml: 'വീര്യം കുറഞ്ഞ ബേസാണ് ആന്റാസിഡ്.', en: 'Neutralizes excess stomach HCl.' } }
  ]
};
