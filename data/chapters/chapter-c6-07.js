export default {
  id: 'c6-07',
  num: 'C6·7',
  simId: 'chem',
  title: { ml: 'മാറ്റങ്ങളുടെ ലോകം', en: 'World of Changes' },
  modes: {
    easy: [
      {
        ask: { ml: 'മാറ്റങ്ങളുടെ തരങ്ങൾ ഡാഷ് ബോക്സിൽ ചേർക്കൂ (SCERT VI Unit 7).', en: 'Assemble key differences between Physical and Chemical changes.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 's1', label: { ml: 'നെയ്യ് / മെഴുക് ഉരുകൽ', en: 'Melting ghee / wax' }, accepts: 'phy' },
            { id: 's2', label: { ml: 'വിറക് / കടലാസ് കത്തൽ', en: 'Burning wood / paper' }, accepts: 'chm' },
            { id: 's3', label: { ml: 'പ്രകാശസംശ്ലേഷണം', en: 'Photosynthesis' }, accepts: 'chm2' },
            { id: 's4', label: { ml: 'ജലം ഐസാകൽ', en: 'Freezing water' }, accepts: 'phy2' }
          ],
          tiles: [
            { id: 'chm', label: { ml: 'രാസമാറ്റം (സ്ഥിരം)', en: 'Chemical (Permanent)' }, color: 'p' },
            { id: 'phy', label: { ml: 'ഭൗതികമാറ്റം (താത്കാലികം)', en: 'Physical (Temporary)' }, color: 's' },
            { id: 'phy2', label: { ml: 'അവസ്ഥാമാറ്റം (Physical)', en: 'State change (Physical)' }, color: 'g' },
            { id: 'chm2', label: { ml: 'പുതിയ പദാർത്ഥം (Chemical)', en: 'New product (Chemical)' }, color: 'y' }
          ]
        },
        examTip: { ml: 'SCERT VI Unit 7: പുനരുപയോഗം (Reuse) ഉം റീസൈക്ലിംഗും (Recycling) ഊർജവും വിഭവങ്ങളും സംരക്ഷിക്കുന്നു!', en: 'Reuse & Recycling conserve resources; melting ghee is reversible physical change.' }
      }
    ],
    try: [
      {
        ask: { ml: 'ഓരോ ബട്ടണും ടാപ്പ് ചെയ്ത് ഭൗതിക-രാസമാറ്റങ്ങൾ താരതമ്യം ചെയ്യൂ.', en: 'Test Ice Melt, Iron Rust, Paper Tear & Burning.' },
        visual: { type: 'sim', simId: 'chem' },
        bullets: [
          { ml: 'ഭൗതികമാറ്റം: ആകൃതി, വലുപ്പം, അവസ്ഥ എന്നിവ മാത്രം മാറുന്നു.', en: 'Physical: Only form/size/state changes.' },
          { ml: 'രാസമാറ്റം: പുതിയ ഗുണങ്ങളുള്ള പുതിയ പദാർത്ഥം രൂപപ്പെടുന്നു.', en: 'Chemical: New substance with different properties forms.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'ദൈനംദിന മാറ്റങ്ങളെ ഭൗതികമാറ്റം vs രാസമാറ്റം ആയി വേർതിരിക്കൂ.', en: 'Sort everyday changes into Physical vs Chemical.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'p', label: { ml: 'ഭൗതികമാറ്റം (Physical)', en: 'Physical' } }, { id: 'c', label: { ml: 'രാസമാറ്റം (Chemical)', en: 'Chemical' } }],
          items: [
            { id: '1', label: { ml: 'നെയ്യ് ഉരുകൽ', en: 'Melting ghee' }, bucket: 'p', color: 's' },
            { id: '2', label: { ml: 'പഴം പഴുക്കൽ', en: 'Ripening of fruit' }, bucket: 'c', color: 'y' },
            { id: '3', label: { ml: 'പഞ്ചസാര ലയിക്കൽ', en: 'Dissolving sugar' }, bucket: 'p', color: 'g' },
            { id: '4', label: { ml: 'മാവ് പുളിക്കൽ', en: 'Fermentation' }, bucket: 'c', color: 'p' },
            { id: '5', label: { ml: 'ഗ്ലാസ് ഉടയൽ', en: 'Breaking glass' }, bucket: 'p', color: 'w' },
            { id: '6', label: { ml: 'ഭക്ഷണം പാകം ചെയ്യൽ', en: 'Cooking food' }, bucket: 'c', color: 'p' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ഇരുമ്പ് തുരുമ്പിക്കാതിരിക്കാൻ പെയിന്റ് അടിക്കുന്നതും സിങ്ക് പൂശുന്നതും (Galvanization) എന്തിനാണ്?', en: 'Why do we paint or galvanize iron?' },
        visual: { type: 'figure', simId: 'chem' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'ഓക്സിജനും ഈർപ്പവുമായി സമ്പർക്കം തടയാൻ', en: 'To block contact with oxygen & moisture' }, { ml: 'ഭാരം കൂട്ടാൻ', en: 'To add weight' }, { ml: 'ചൂട് കുറയ്ക്കാൻ', en: 'To cool it' }],
          answer: 0,
          explain: { ml: 'തുരുമ്പിക്കലിന് (Fe₂O₃) വായുവും (O₂) ജലാംശവും അനിവാര്യമാണ്.', en: 'Rusting requires both oxygen and water.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'SCERT VI Unit 7-ൽ ഉദാഹരണമായി പറയുന്ന നെയ്യ് ഉരുകൽ ഏത് മാറ്റമാണ്?', en: 'Melting ghee (SCERT VI Unit 7) is a?' }, options: [{ ml: 'ഭൗതികമാറ്റം (Physical change)', en: 'Physical change' }, { ml: 'രാസമാറ്റം', en: 'Chemical change' }, { ml: 'ജൈവമാറ്റം', en: 'Biological change' }, { ml: 'ആണവമാറ്റം', en: 'Nuclear change' }], answer: 0, explain: { ml: 'തണുപ്പിക്കുമ്പോൾ വീണ്ടും ഖരാവസ്ഥയിലുള്ള നെയ്യ് തന്നെ ലഭിക്കുന്നു.', en: 'Reversible state change with no new substance.' } },
    { q: { ml: 'സസ്യങ്ങളിൽ നടക്കുന്ന പ്രകാശസംശ്ലേഷണം ഏത് മാറ്റമാണ്?', en: 'Photosynthesis is an example of?' }, options: [{ ml: 'ഭൗതികമാറ്റം', en: 'Physical change' }, { ml: 'രാസമാറ്റം (Chemical change)', en: 'Chemical change' }, { ml: 'അവസ്ഥാമാറ്റം', en: 'State change' }, { ml: 'ചലനം', en: 'Motion' }], answer: 1, explain: { ml: 'CO₂ ഉം ജലവും ചേർന്ന് പുതിയ പദാർത്ഥമായ ഗ്ലൂക്കോസ് ഉണ്ടാകുന്നു.', en: 'New products (glucose & O₂) are formed.' } },
    { q: { ml: 'അപ്പക്കാരം (Baking soda) വിനാഗിരിയുമായി ചേരുമ്പോൾ പുറത്തുവരുന്ന വാതകം?', en: 'Gas released when baking soda reacts with vinegar?' }, options: [{ ml: 'ഓക്സിജൻ', en: 'Oxygen' }, { ml: 'കാർബൺ ഡൈഓക്സൈഡ് (CO₂)', en: 'CO₂' }, { ml: 'ഹൈഡ്രജൻ', en: 'Hydrogen' }, { ml: 'നൈട്രജൻ', en: 'Nitrogen' }], answer: 1, explain: { ml: 'CO₂ കുമിളകൾ ചുണ്ണാമ്പുവെള്ളത്തെ പാൽനിറമാക്കുന്നു.', en: 'CO₂ turns lime water milky.' } },
    { q: { ml: 'ഇരുമ്പ് തുരുമ്പിക്കാൻ ആവശ്യമായ രണ്ട് ഘടകങ്ങൾ?', en: 'Two factors required for iron to rust?' }, options: [{ ml: 'ഓക്സിജനും ജലാംശവും', en: 'Oxygen & moisture' }, { ml: 'നൈട്രജനും എണ്ണയും', en: 'Nitrogen & oil' }, { ml: 'CO₂ ഉം ചൂടും', en: 'CO₂ & heat' }, { ml: 'വെളിച്ചവും ഉപ്പും മാത്രം', en: 'Light only' }], answer: 0, explain: { ml: 'രണ്ടിലൊന്ന് തടഞ്ഞാൽ തുരുമ്പിക്കൽ ഒഴിവാക്കാം.', en: 'Rust is hydrated iron oxide.' } },
    { q: { ml: 'ഇരുമ്പിന്റെ ഉപരിതലത്തിൽ സിങ്ക് പൂശുന്ന പ്രക്രിയ?', en: 'Coating iron with zinc to prevent rusting?' }, options: [{ ml: 'ഗാൽവനൈസേഷൻ (Galvanization)', en: 'Galvanization' }, { ml: 'വാറ്റൽ', en: 'Distillation' }, { ml: 'പാസ്ചറൈസേഷൻ', en: 'Pasteurisation' }, { ml: 'ബാഷ്പീകരണം', en: 'Evaporation' }], answer: 0, explain: { ml: 'സിങ്ക് ആവരണം തുരുമ്പിക്കൽ തടയുന്നു.', en: 'Zinc forms a protective layer.' } },
    { q: { ml: 'പടക്കം പൊട്ടുന്നതും വിറക് കത്തുന്നതും ഏത് മാറ്റങ്ങളാണ്?', en: 'Bursting crackers and burning wood are?' }, options: [{ ml: 'ഭൗതികമാറ്റം', en: 'Physical' }, { ml: 'രാസമാറ്റം (Chemical)', en: 'Chemical' }, { ml: 'താത്കാലിക മാറ്റം', en: 'Reversible' }, { ml: 'അവസ്ഥാമാറ്റം', en: 'Phase change' }], answer: 1, explain: { ml: 'താപവും പ്രകാശവും ശബ്ദവും പുതിയ വാതകങ്ങളും ഉണ്ടാകുന്നു.', en: 'Permanent reactions releasing energy.' } },
    { q: { ml: 'താപം പുറത്തുവിടുന്ന രാസപ്രവർത്തനങ്ങളെ എന്താണ് വിളിക്കുന്നത്?', en: 'Chemical reactions that release heat?' }, options: [{ ml: 'താപമോചക പ്രവർത്തനം (Exothermic)', en: 'Exothermic' }, { ml: 'താപശോഷക പ്രവർത്തനം', en: 'Endothermic' }, { ml: 'ഭൗതികമാറ്റം', en: 'Physical' }, { ml: 'നിർവീര്യം', en: 'Neutral' }], answer: 0, explain: { ml: 'കത്തലും ചുണ്ണാമ്പ് ജലത്തിൽ കലക്കലും താപമോചകമാണ്.', en: 'Combustion is exothermic.' } },
    { q: { ml: 'ഉപയോഗിച്ച കടലാസും പ്ലാസ്റ്റിക്കും വീണ്ടും സംസ്കരിച്ച് പുതിയ ഉൽപന്നമാക്കുന്നത്?', en: 'Processing waste materials into new usable products?' }, options: [{ ml: 'റീസൈക്ലിംഗ് (Recycling)', en: 'Recycling' }, { ml: 'കത്തിക്കൽ', en: 'Burning' }, { ml: 'മലിനീകരണം', en: 'Pollution' }, { ml: 'വിഘടനം', en: 'Decay' }], answer: 0, explain: { ml: 'SCERT VI Unit 7: ഊർജസംരക്ഷണത്തിന് റീസൈക്ലിംഗ് സഹായിക്കുന്നു.', en: 'Saves raw materials and energy.' } }
  ]
};
