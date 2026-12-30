export default {
  id: 'ch20',
  num: '20',
  simId: 'chem',
  title: { ml: 'ഊർജ പരിപാലനവും രാസമാറ്റങ്ങളും', en: 'Energy Management & Chemical Changes' },
  modes: {
    easy: [
      {
        ask: { ml: 'ഭൗതികമാറ്റം vs രാസമാറ്റം (SCERT VI Unit 7 & Rankfile Chem p.563) താരതമ്യം ഡാഷ് ബോക്സിൽ വയ്ക്കൂ.', en: 'Compare Physical vs Chemical Changes.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'p1', label: { ml: 'പുതിയ പദാർത്ഥം ഉണ്ടോ? (Physical)', en: 'New substance? (Physical)' }, accepts: 'no' },
            { id: 'c1', label: { ml: 'പുതിയ പദാർത്ഥം ഉണ്ടോ? (Chemical)', en: 'New substance? (Chemical)' }, accepts: 'yes' },
            { id: 'p2', label: { ml: 'ഉദാഹരണം (Physical)', en: 'Example (Physical)' }, accepts: 'wax' },
            { id: 'c2', label: { ml: 'ഉദാഹരണം (Chemical)', en: 'Example (Chemical)' }, accepts: 'rust' }
          ],
          tiles: [
            { id: 'rust', label: { ml: 'ഇരുമ്പ് തുരുമ്പിക്കൽ / കത്തൽ', en: 'Rusting / Burning' }, color: 'p' },
            { id: 'no', label: { ml: 'ഇല്ല (No — Reversible)', en: 'No (Usually reversible)' }, color: 's' },
            { id: 'yes', label: { ml: 'ഉണ്ട് (Yes — Irreversible)', en: 'Yes (Permanent)' }, color: 'y' },
            { id: 'wax', label: { ml: 'മെഴുക് / ഐസ് ഉരുകൽ', en: 'Melting wax / ice' }, color: 'g' }
          ]
        },
        examTip: { ml: 'ഏറ്റവും ഉയർന്ന കലോറിക മൂല്യമുള്ള ഇന്ധനം: ഹൈഡ്രജൻ (~1,50,000 kJ/kg). LPG ≈ 55,000 kJ/kg (ദുർഗന്ധത്തിനായി ഈഥൈൽ മെർകാപ്റ്റൻ!).', en: 'Highest calorific value: Hydrogen | LPG odorant: Ethyl Mercaptan.' }
      }
    ],
    try: [
      {
        ask: { ml: 'ഓരോ ബട്ടണും ടാപ്പ് ചെയ്ത് ഭൗതികമാറ്റമാണോ രാസമാറ്റമാണോ എന്ന് പരിശോധിക്കൂ.', en: 'Inspect Ice Melt, Iron Rust, Paper Tear & Burning to spot chemical vs physical changes.' },
        visual: { type: 'sim', simId: 'chem' },
        bullets: [
          { ml: 'ഹരിത ഊർജം (Green Energy): സൗരോർജം, കാറ്റ്, തിരമാല, ബയോഗ്യാസ് (മീഥേൻ).', en: 'Green energy reduces carbon emissions and conserves fossil fuels.' },
          { ml: 'മെഴുകുതിരി കത്തുമ്പോൾ: ഉരുകൽ = ഭൗതികമാറ്റം; തിരി കത്തൽ = രാസമാറ്റം!', en: 'Exam Classic: Burning a candle shows BOTH physical (melting) and chemical (combustion) changes!' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'പ്രവർത്തനങ്ങളെ ഭൗതികമാറ്റം (Physical) vs രാസമാറ്റം (Chemical) ആയി തരംതിരിക്കൂ.', en: 'Sort changes into Physical vs Chemical.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'phy', label: { ml: 'ഭൗതികമാറ്റം (Physical)', en: 'Physical Change' } }, { id: 'chm', label: { ml: 'രാസമാറ്റം (Chemical)', en: 'Chemical Change' } }],
          items: [
            { id: '1', label: { ml: 'ഐസ് ഉരുകൽ', en: 'Melting ice' }, bucket: 'phy', color: 's' },
            { id: '2', label: { ml: 'പാൽ തൈരാകൽ', en: 'Milk turning to curd' }, bucket: 'chm', color: 'p' },
            { id: '3', label: { ml: 'കടലാസ് കീറൽ', en: 'Tearing paper' }, bucket: 'phy', color: 'g' },
            { id: '4', label: { ml: 'ഭക്ഷണം ദഹിക്കൽ', en: 'Digestion of food' }, bucket: 'chm', color: 'y' },
            { id: '5', label: { ml: 'ജലം നീരാവിയാകൽ', en: 'Boiling water' }, bucket: 'phy', color: 's' },
            { id: '6', label: { ml: 'ഇരുമ്പ് തുരുമ്പിക്കൽ', en: 'Rusting of iron' }, bucket: 'chm', color: 'p' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'LPG സിലിണ്ടറിൽ ചോർച്ച തിരിച്ചറിയാൻ ചേർക്കുന്ന ദുർഗന്ധമുള്ള രാസവസ്തു?', en: 'Substance added to LPG to detect gas leaks by smell?' },
        visual: { type: 'figure', simId: 'chem' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'ഈഥൈൽ മെർകാപ്റ്റൻ (Ethyl Mercaptan)', en: 'Ethyl Mercaptan' }, { ml: 'മീഥേൻ', en: 'Methane' }, { ml: 'കാർബൺ മോണോക്സൈഡ്', en: 'Carbon monoxide' }],
          answer: 0,
          explain: { ml: 'LPG യ്ക്ക് സ്വയം ഗന്ധമില്ലാത്തതിനാൽ സുരക്ഷയ്ക്കായി ഈഥൈൽ മെർകാപ്റ്റൻ ചേർക്കുന്നു.', en: 'Pure LPG is odourless; ethyl mercaptan gives its distinct smell.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'ഏറ്റവും ഉയർന്ന കലോറിക മൂല്യമുള്ള (Calorific value) ഇന്ധനം?', en: 'Fuel with the highest calorific value?' }, options: [{ ml: 'പെട്രോൾ', en: 'Petrol' }, { ml: 'LPG', en: 'LPG' }, { ml: 'ഹൈഡ്രജൻ (Hydrogen)', en: 'Hydrogen' }, { ml: 'വിറക്', en: 'Wood' }], answer: 2, explain: { ml: 'ഹൈഡ്രജൻ: ~1,50,000 kJ/kg.', en: 'Hydrogen releases the highest heat per kg.' } },
    { q: { ml: 'ബയോഗ്യാസിലെ (ഗോബർ ഗ്യാസ്) പ്രധാന ഘടകം?', en: 'Main component of biogas?' }, options: [{ ml: 'ബ്യൂട്ടെയ്ൻ', en: 'Butane' }, { ml: 'മീഥേൻ (Methane — CH₄)', en: 'Methane' }, { ml: 'ഹൈഡ്രജൻ', en: 'Hydrogen' }, { ml: 'പ്രോപ്പെയ്ൻ', en: 'Propane' }], answer: 1, explain: { ml: 'LPG-ൽ ബ്യൂട്ടെയ്ൻ/പ്രോപ്പെയ്ൻ; ബയോഗ്യാസിലും CNG-ലും മീഥേൻ!', en: 'Biogas & CNG = Methane; LPG = Butane + Propane.' } },
    { q: { ml: 'ചുവടെ പറയുന്നവയിൽ രാസമാറ്റം (Chemical change) ഏത്?', en: 'Which is a chemical change?' }, options: [{ ml: 'ഐസ് ഉരുകൽ', en: 'Melting ice' }, { ml: 'ഉപ്പ് ജലത്തിൽ ലയിക്കൽ', en: 'Dissolving salt' }, { ml: 'പാൽ തൈരാകൽ', en: 'Curdling of milk' }, { ml: 'നെയ്യ് ഉരുകൽ (SCERT VI Unit 7)', en: 'Melting ghee' }], answer: 2, explain: { ml: 'പുതിയ പദാർത്ഥം (ലാക്ടിക് ആസിഡ്) ഉണ്ടാകുന്ന സ്ഥിരമായ മാറ്റമാണ് പാൽ തൈരാകൽ.', en: 'Curdling forms lactic acid and is irreversible.' } },
    { q: { ml: 'മെഴുകുതിരി കത്തുമ്പോൾ നടക്കുന്ന മാറ്റം?', en: 'Burning of a candle involves?' }, options: [{ ml: 'ഭൗതികമാറ്റം മാത്രം', en: 'Only physical' }, { ml: 'രാസമാറ്റം മാത്രം', en: 'Only chemical' }, { ml: 'ഭൗതികമാറ്റവും രാസമാറ്റവും', en: 'Both physical and chemical' }, { ml: 'മാറ്റമില്ല', en: 'Neither' }], answer: 2, explain: { ml: 'മെഴുക് ഉരുകുന്നത് ഭൗതികമാറ്റം; തിരിയും നീരാവിയും കത്തുന്നത് രാസമാറ്റം.', en: 'Wax melting is physical; combustion is chemical.' } },
    { q: { ml: 'ഭൗതികമാറ്റത്തിന്റെ സവിശേഷതയല്ലാത്തത് ഏത്?', en: 'Which is NOT true of a physical change?' }, options: [{ ml: 'പുതിയ പദാർത്ഥം ഉണ്ടാകുന്നു', en: 'New substance is formed' }, { ml: 'സാധാരണയായി പഴയ രൂപത്തിലാക്കാം', en: 'Usually reversible' }, { ml: 'ആകൃതി/അവസ്ഥ മാത്രം മാറുന്നു', en: 'Only shape/state changes' }, { ml: 'രാസഘടന മാറുന്നില്ല', en: 'Chemical formula unchanged' }], answer: 0, explain: { ml: 'പുതിയ പദാർത്ഥം ഉണ്ടാകുന്നത് രാസമാറ്റത്തിലാണ്.', en: 'New substances only form in chemical changes.' } }
  ]
};
