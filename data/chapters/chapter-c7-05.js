export default {
  id: 'c7-05',
  num: 'C7·5',
  simId: 'eco',
  title: { ml: 'ദഹനവും ശ്വസനവും', en: 'Digestion & Respiration' },
  modes: {
    easy: [
      {
        ask: { ml: 'ആഹാരപാതയുടെയും പോഷണത്തിന്റെയും 5 ഘട്ടങ്ങൾ ക്രമത്തിൽ ടാപ്പ് ചെയ്ത് പഠിക്കൂ.', en: 'Trace the 5 stages of human nutrition (SCERT VII Unit 5).' },
        visual: {
          type: 'flow', title: { ml: 'പോഷണഘട്ടങ്ങൾ', en: 'Stages of Nutrition' },
          steps: [
            { badge: '1', label: { ml: 'ഭക്ഷണസ്വീകരണം', en: 'Ingestion' }, detail: { ml: 'വായ, പല്ലുകൾ, ഉമിനീർ (അമിലേസ്)', en: 'Food enters mouth; saliva breaks starch' } },
            { badge: '2', label: { ml: 'ദഹനം', en: 'Digestion' }, detail: { ml: 'ആമാശയം, ചെറുകുടൽ — സങ്കീർണ്ണ തന്മാത്രകൾ ലഘുവാകുന്നു', en: 'Enzymes & pancreatic juice digest food' } },
            { badge: '3', label: { ml: 'ആഗിരണം', en: 'Absorption' }, detail: { ml: 'ചെറുകുടലിലെ വില്ലസ് (Villi) രക്തത്തിലേക്ക് വലിച്ചെടുക്കുന്നു', en: 'Nutrients pass into blood in small intestine' } },
            { badge: '4', label: { ml: 'സ്വാംശീകരണം', en: 'Assimilation' }, detail: { ml: 'കോശങ്ങൾ പോഷകങ്ങൾ ഉപയോഗിക്കുന്നു', en: 'Cells use absorbed nutrients' } },
            { badge: '5', label: { ml: 'വിസർജ്ജനം/മലവിസർജ്ജനം', en: 'Egestion' }, detail: { ml: 'ദഹിക്കാത്ത അവശിഷ്ടങ്ങൾ പുറന്തള്ളുന്നു', en: 'Undigested waste expelled' } }
          ]
        },
        examTip: { ml: 'മനുഷ്യനിലെ 4 തരം പല്ലുകൾ: ഉളിപ്പല്ല് (Incisor), കോമ്പല്ല് (Canine), പ്രീമോളാർ, മോളാർ. പാൽപ്പല്ലുകൾ = 20; സ്ഥിരം പല്ലുകൾ = 32.', en: 'Milk teeth: 20 | Permanent teeth: 32 | Peristalsis pushes food down oesophagus.' }
      }
    ],
    try: [
      {
        ask: { ml: 'പല്ലുകളുടെ തരവും അവയുടെ ധർമ്മവും ഡാഷ് ബോക്സിൽ യോജിപ്പിക്കൂ.', en: 'Match the 4 types of teeth to their functions.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 't1', label: { ml: 'ഉളിപ്പല്ല് (Incisor)', en: 'Incisor' }, accepts: 'cut' },
            { id: 't2', label: { ml: 'കോമ്പല്ല് (Canine)', en: 'Canine' }, accepts: 'tear' },
            { id: 't3', label: { ml: 'ചവയ്ക്കാൻ (Premolar/Molar)', en: 'Molars' }, accepts: 'grind' },
            { id: 't4', label: { ml: 'വായു അറകൾ (Lungs)', en: 'Gas exchange sac' }, accepts: 'alv' }
          ],
          tiles: [
            { id: 'tear', label: { ml: 'കീറാൻ (Tearing)', en: 'Tearing' }, color: 'p' },
            { id: 'alv', label: { ml: 'ആൽവിയോളസ് (Alveolus)', en: 'Alveolus' }, color: 's' },
            { id: 'cut', label: { ml: 'കടിച്ചുമുറിക്കാൻ (Cutting)', en: 'Cutting' }, color: 'y' },
            { id: 'grind', label: { ml: 'ചതച്ചരയ്ക്കാൻ (Grinding)', en: 'Grinding' }, color: 'g' }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'ജീവികളെ സസ്യഭുക്കുകൾ (Herbivore) vs മാംസഭുക്കുകൾ (Carnivore) ആയി വേർതിരിക്കൂ.', en: 'Sort animals by dentition/diet into Herbivores vs Carnivores.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'h', label: { ml: 'സസ്യഭുക്കുകൾ', en: 'Herbivores' } }, { id: 'c', label: { ml: 'മാംസഭുക്കുകൾ', en: 'Carnivores' } }],
          items: [
            { id: '1', label: { ml: 'പശു / ആട്', en: 'Cow / Goat' }, bucket: 'h', color: 'g' },
            { id: '2', label: { ml: 'കടുവ / സിംഹം', en: 'Tiger / Lion' }, bucket: 'c', color: 'p' },
            { id: '3', label: { ml: 'ആന / മാൻ', en: 'Elephant / Deer' }, bucket: 'h', color: 'y' },
            { id: '4', label: { ml: 'ചെന്നായ / പുലി', en: 'Wolf / Leopard' }, bucket: 'c', color: 'p' },
            { id: '5', label: { ml: 'മുയൽ', en: 'Rabbit' }, bucket: 'h', color: 'g' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'മനുഷ്യന്റെ നെഞ്ചിനകത്തെ ശ്വാസകോശങ്ങൾക്ക് താഴെയുള്ള പേശീപാളി (ഉച്ഛ്വാസത്തിനും നിശ്വാസത്തിനും സഹായിക്കുന്നത്)?', en: 'Muscular dome beneath lungs driving inhalation and exhalation?' },
        visual: { type: 'thumb', preset: 'digestion' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'ഡയഫ്രം (Diaphragm)', en: 'Diaphragm' }, { ml: 'കരൾ (Liver)', en: 'Liver' }, { ml: 'വൃക്ക (Kidney)', en: 'Kidney' }],
          answer: 0,
          explain: { ml: 'ഉച്ഛ്വാസത്തിൽ ഡയഫ്രം താഴേക്ക് താണു നെഞ്ചറ വികസിക്കുന്നു.', en: 'Diaphragm flattens down during inhalation.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'അന്നനാളത്തിൽ കൂടി ആഹാരം തരംഗരൂപത്തിൽ താഴേക്ക് നീങ്ങുന്ന ചലനം?', en: 'Wave-like muscular motion moving food through the oesophagus?' }, options: [{ ml: 'പെരിസ്റ്റാൾസിസ് (Peristalsis)', en: 'Peristalsis' }, { ml: 'ദോലനം', en: 'Oscillation' }, { ml: 'സംവഹനം', en: 'Convection' }, { ml: 'ആഗിരണം', en: 'Absorption' }], answer: 0, explain: { ml: 'SCERT VII Unit 5: അന്നനാളത്തിലെ പേശികളുടെ സങ്കോചവികാസമാണ് പെരിസ്റ്റാൾസിസ്.', en: 'Peristalsis pushes food toward the stomach.' } },
    { q: { ml: 'കുട്ടികളിൽ കാണപ്പെടുന്ന പാൽപ്പല്ലുകളുടെ എണ്ണം?', en: 'Total number of milk teeth in humans?' }, options: [{ ml: '20', en: '20' }, { ml: '32', en: '32' }, { ml: '24', en: '24' }, { ml: '16', en: '16' }], answer: 0, explain: { ml: 'പാൽപ്പല്ലുകൾ 20, മുതിർന്നവരിലെ സ്ഥിരം പല്ലുകൾ 32.', en: '20 primary (milk) teeth; 32 permanent teeth.' } },
    { q: { ml: 'ദഹനരസത്തിലൂടെ പല്ലിലെ ഇനാമൽ ദ്രവിക്കാൻ കാരണമാകുന്ന ആസിഡ്?', en: 'Acid that erodes tooth enamel?' }, options: [{ ml: 'ലാക്ടിക് ആസിഡ്', en: 'Lactic acid' }, { ml: 'സിട്രിക് ആസിഡ്', en: 'Citric acid' }, { ml: 'അസറ്റിക് ആസിഡ്', en: 'Acetic acid' }, { ml: 'ടാർട്ടാറിക് ആസിഡ്', en: 'Tartaric acid' }], answer: 0, explain: { ml: 'പല്ലിലെ ഇനാമലാണ് ശരീരത്തിലെ ഏറ്റവും കടുപ്പമേറിയ ഭാഗം.', en: 'Enamel is the hardest substance in the body.' } },
    { q: { ml: 'ദഹിച്ച ആഹാരം പ്രധാനമായും രക്തത്തിലേക്ക് ആഗിരണം ചെയ്യപ്പെടുന്നത് എവിടെ?', en: 'Where are digested nutrients mainly absorbed into blood?' }, options: [{ ml: 'ചെറുകുടൽ (Small intestine)', en: 'Small intestine' }, { ml: 'ആമാശയം', en: 'Stomach' }, { ml: 'വൻകുടൽ', en: 'Large intestine' }, { ml: 'വായ', en: 'Mouth' }], answer: 0, explain: { ml: 'ചെറുകുടലിലെ വില്ലസ് ആഗിരണ വിസ്തീർണ്ണം കൂട്ടുന്നു.', en: 'Villi absorb nutrients efficiently.' } },
    { q: { ml: 'ശ്വാസകോശത്തിൽ ഓക്സിജനും CO₂ ഉം കൈമാറ്റം നടക്കുന്ന സൂക്ഷ്മ വായുഅറകൾ?', en: 'Tiny air sacs in lungs where gas exchange occurs?' }, options: [{ ml: 'ആൽവിയോളസ് (Alveolus)', en: 'Alveoli' }, { ml: 'ബ്രോങ്കസ്', en: 'Bronchus' }, { ml: 'ശ്വാസനാളം', en: 'Trachea' }, { ml: 'ഡയഫ്രം', en: 'Diaphragm' }], answer: 0, explain: { ml: 'ആൽവിയോളസുകളിലൂടെ O₂ രക്തത്തിലേക്കും CO₂ പുറത്തേക്കും പോകുന്നു.', en: 'Gas diffusion happens across thin alveolar walls.' } },
    { q: { ml: 'ഇലകളിൽ വാതകവിനിമയം നടക്കുന്ന സൂക്ഷ്മസുഷിരങ്ങൾ?', en: 'Microscopic pores on leaves for gas exchange?' }, options: [{ ml: 'ആസ്യരന്ധ്രം (Stomata)', en: 'Stomata' }, { ml: 'സിരകൾ', en: 'Veins' }, { ml: 'വേരുകൾ', en: 'Roots' }, { ml: 'പൂമ്പൊടി', en: 'Pollen' }], answer: 0, explain: { ml: 'SCERT VII Unit 5: സസ്യങ്ങളിലെ ശ്വസനദ്വാരങ്ങളാണ് ആസ്യരന്ധ്രങ്ങൾ.', en: 'Stomata exchange O₂, CO₂ & water vapour.' } },
    { q: { ml: 'മാംസഭുക്കുകളായ കടുവ, സിംഹം തുടങ്ങിയവയിൽ നന്നായി വികസിച്ച പല്ല്?', en: 'Sharp pointed teeth well-developed in carnivores?' }, options: [{ ml: 'കോമ്പല്ല് (Canine)', en: 'Canines' }, { ml: 'ഉളിപ്പല്ല്', en: 'Incisors' }, { ml: 'മോളാർ', en: 'Molars' }, { ml: 'പ്രീമോളാർ', en: 'Premolars' }], answer: 0, explain: { ml: 'മാംസം കീറാൻ കോമ്പല്ലുകൾ സഹായിക്കുന്നു.', en: 'Canines tear flesh.' } },
    { q: { ml: 'മനുഷ്യശരീരത്തിലെ ഏറ്റവും വലിയ ഗ്രന്ഥി (ദഹനത്തിന് പിത്തരസം നൽകുന്നത്)?', en: 'Largest gland in the human body producing bile?' }, options: [{ ml: 'കരൾ (Liver)', en: 'Liver' }, { ml: 'പാൻക്രിയാസ്', en: 'Pancreas' }, { ml: 'ഉമിനീർ ഗ്രന്ഥി', en: 'Salivary gland' }, { ml: 'വൃക്ക', en: 'Kidney' }], answer: 0, explain: { ml: 'കരൾ ഉൽപാദിപ്പിക്കുന്ന പിത്തരസം കൊഴുപ്പിനെ ലഘൂകരിക്കുന്നു.', en: 'Liver secretes bile for fat digestion.' } }
  ]
};
