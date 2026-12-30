export default {
  id: 'ch10',
  num: '10',
  simId: 'acids',
  title: { ml: 'ആസിഡ്-ബേസ്, ശരീരധർമ്മം, കൃഷി', en: 'Acids-Bases, Human Body & Farming' },
  modes: {
    easy: [
      {
        ask: { ml: 'രക്തത്തിലെ 4 പ്രധാന ഘടകങ്ങളും (SCERT VII Unit 7) ധർമ്മങ്ങളും യോജിപ്പിക്കൂ.', en: 'Match the 4 components of human blood (SCERT VII Unit 7).' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'b1', label: { ml: 'ദ്രാവകഭാഗം (Liquid)', en: 'Fluid matrix' }, accepts: 'plasma' },
            { id: 'b2', label: { ml: 'O₂ വഹിക്കുന്നു', en: 'Carries Oxygen' }, accepts: 'rbc' },
            { id: 'b3', label: { ml: 'രോഗപ്രതിരോധം', en: 'Fights germs' }, accepts: 'wbc' },
            { id: 'b4', label: { ml: 'രക്തം കട്ടപിടിക്കൽ', en: 'Blood clotting' }, accepts: 'plt' }
          ],
          tiles: [
            { id: 'plt', label: { ml: 'പ്ലേറ്റ്‌ലെറ്റ് (Platelets)', en: 'Platelets' }, color: 'p' },
            { id: 'plasma', label: { ml: 'പ്ലാസ്മ (Plasma)', en: 'Plasma' }, color: 'y' },
            { id: 'wbc', label: { ml: 'വെളുത്ത രക്തകോശം (WBC)', en: 'WBC' }, color: 'w' },
            { id: 'rbc', label: { ml: 'ചുവന്ന രക്തകോശം (RBC)', en: 'RBC (Haemoglobin)' }, color: 'p' }
          ]
        },
        examTip: { ml: 'പേര, സപ്പോട്ട, ചാമ്പ എന്നിവയിൽ പതിവയ്ക്കൽ (Layering) നടത്തുന്നു (SCERT VII Unit 1).', en: 'Layering (പതിവയ്ക്കൽ) is used in guava, sapota & rose apple.' }
      }
    ],
    try: [
      {
        ask: { ml: 'pH സ്ലൈഡർ നീക്കി ആസിഡ് (0–6), നിർവീര്യം (7), ബേസ് (8–14) എന്നിവ പരീക്ഷിക്കൂ.', en: 'Slide the universal pH scale to inspect Acids, Neutral water, and Bases.' },
        visual: { type: 'sim', simId: 'acids' },
        bullets: [
          { ml: 'ആസിഡ്: നീല ലിറ്റ്മസ് ചുവപ്പിക്കുന്നു (ചെമ്പരത്തി/മഞ്ഞൾ സൂചകങ്ങൾ!).', en: 'Acids turn blue litmus RED (e.g. Lactic, Citric, Acetic).' },
          { ml: 'ബേസ് / ആൽക്കലി: ചുവപ്പ് ലിറ്റ്മസ് നീലയാക്കുന്നു (സോപ്പ്, ബേക്കിംഗ് സോഡ).', en: 'Bases turn red litmus BLUE.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'സാധാരണ ഭക്ഷ്യപദാർത്ഥങ്ങളിലെ ആസിഡും ബേസും തരംതിരിക്കൂ.', en: 'Sort everyday substances into Acids and Bases.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'ac', label: { ml: 'ആസിഡ് (pH < 7)', en: 'Acid (pH < 7)' } }, { id: 'bs', label: { ml: 'ബേസ് (pH > 7)', en: 'Base (pH > 7)' } }],
          items: [
            { id: '1', label: { ml: 'നാരങ്ങ (Citric)', en: 'Lemon' }, bucket: 'ac', color: 'p' },
            { id: '2', label: { ml: 'ബേക്കിംഗ് സോഡ', en: 'Baking soda' }, bucket: 'bs', color: 's' },
            { id: '3', label: { ml: 'തൈര് (Lactic)', en: 'Curd' }, bucket: 'ac', color: 'p' },
            { id: '4', label: { ml: 'സോപ്പ് ലായനി', en: 'Soap water' }, bucket: 'bs', color: 's' },
            { id: '5', label: { ml: 'വിനാഗിരി (Acetic)', en: 'Vinegar' }, bucket: 'ac', color: 'y' },
            { id: '6', label: { ml: 'ചുണ്ണാമ്പുവെള്ളം', en: 'Lime water' }, bucket: 'bs', color: 'g' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'മനുഷ്യന്റെ വായിലെ ദഹനരസത്തിൽ അടങ്ങിയിരിക്കുന്ന രാസാഗ്നി & പല്ല് ദ്രവിക്കാൻ കാരണമായ ആസിഡ് (SCERT VII Unit 5)?', en: 'Which acid causes tooth decay (SCERT VII Unit 5)?' },
        visual: { type: 'figure', simId: 'acids' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'ലാക്ടിക് ആസിഡ്', en: 'Lactic acid' }, { ml: 'സിട്രിക് ആസിഡ്', en: 'Citric acid' }, { ml: 'നൈട്രിക് ആസിഡ്', en: 'Nitric acid' }],
          answer: 0,
          explain: { ml: 'ബാക്ടീരിയ പഞ്ചസാരയെ വിഘടിപ്പിച്ച് ലാക്ടിക് ആസിഡ് ഉണ്ടാക്കുന്നു; ഇത് പല്ലിന്റെ ഇനാമലിനെ നശിപ്പിക്കുന്നു.', en: 'Lactic acid dissolves tooth enamel.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'ശുദ്ധജലത്തിന്റെ pH മൂല്യം എത്രയാണ്?', en: 'pH value of pure neutral water?' }, options: [{ ml: '0', en: '0' }, { ml: '5', en: '5' }, { ml: '7', en: '7' }, { ml: '14', en: '14' }], answer: 2, explain: { ml: 'pH 7 നിർവീര്യമാണ് (Neutral).', en: 'pH 7 is neutral.' } },
    { q: { ml: 'ആസിഡ് നീല ലിറ്റ്മസ് പേപ്പറിനെ ഏത് നിറമാക്കുന്നു?', en: 'Acids turn blue litmus paper to?' }, options: [{ ml: 'ചുവപ്പ് (Red)', en: 'Red' }, { ml: 'പച്ച', en: 'Green' }, { ml: 'മഞ്ഞ', en: 'Yellow' }, { ml: 'മാറ്റമില്ല', en: 'No change' }], answer: 0, explain: { ml: 'ABR: Acid turns Blue to Red!', en: 'Trick: ABR — Acid Blue → Red.' } },
    { q: { ml: 'രക്തം കട്ടപിടിക്കാൻ സഹായിക്കുന്ന രക്തഘടകം?', en: 'Blood component responsible for clotting?' }, options: [{ ml: 'പ്ലാസ്മ', en: 'Plasma' }, { ml: 'RBC', en: 'RBC' }, { ml: 'WBC', en: 'WBC' }, { ml: 'പ്ലേറ്റ്‌ലെറ്റുകൾ (Platelets)', en: 'Platelets' }], answer: 3, explain: { ml: 'SCERT VII Unit 7: മുറിവിൽ രക്തം കട്ടപിടിക്കാൻ പ്ലേറ്റ്‌ലെറ്റുകൾ സഹായിക്കുന്നു.', en: 'Platelets initiate clotting.' } },
    { q: { ml: 'ചെമ്പരത്തിപ്പൂ നീരിൽ (Hibiscus) ബേസ് ചേർത്താൽ ഉണ്ടാകുന്ന നിറം?', en: 'Base turns Hibiscus (ചെമ്പരത്തി) indicator paper to?' }, options: [{ ml: 'ചുവപ്പ്', en: 'Red' }, { ml: 'പച്ച / നീല', en: 'Green / Blue' }, { ml: 'മഞ്ഞ', en: 'Yellow' }, { ml: 'ഓറഞ്ച്', en: 'Orange' }], answer: 1, explain: { ml: 'പ്രകൃതിദത്ത സൂചകമായ ചെമ്പരത്തി ആസിഡിൽ ചുവപ്പും ബേസിൽ പച്ചയും ആകുന്നു.', en: 'Hibiscus turns red in acid and green/blue in base.' } },
    { q: { ml: 'പേര, സപ്പോട്ട തുടങ്ങിയവയിൽ മാതൃസസ്യത്തിന്റെ കമ്പിൽ തന്നെ വേരുമുളപ്പിക്കുന്ന കായിക പ്രജനന രീതി?', en: 'Propagation method where roots grow on a branch while attached to parent plant?' }, options: [{ ml: 'പതിവയ്ക്കൽ (Layering)', en: 'Layering' }, { ml: 'കമ്പ് മുറിച്ചുനടൽ', en: 'Cutting' }, { ml: 'ടിഷ്യൂ കൾച്ചർ', en: 'Tissue culture' }, { ml: 'പരാഗണം', en: 'Pollination' }], answer: 0, explain: { ml: 'SCERT VII Unit 1: ഇതാണ് പതിവയ്ക്കൽ (Layering).', en: 'Common in guava, sapota, and rose apple.' } }
  ]
};
