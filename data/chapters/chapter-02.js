export default {
  id: 'ch02',
  num: '02',
  simId: 'disease',
  title: { ml: 'വ്യാധികൾ പടരാതിരിക്കാൻ', en: 'Preventing Spread of Diseases' },
  modes: {
    easy: [
      {
        ask: { ml: 'പ്രധാന വാക്സിനുകളുടെ പൂർണ്ണരൂപം ശരിയായ ബ്ലോക്കുകൾ ഉപയോഗിച്ച് ചേർക്കൂ.', en: 'Match key vaccines from the SCERT Class 5 immunization chart.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 's1', label: { ml: 'BCG', en: 'BCG' }, accepts: 't1' },
            { id: 's2', label: { ml: 'OPV', en: 'OPV' }, accepts: 't2' },
            { id: 's3', label: { ml: 'MR', en: 'MR' }, accepts: 't3' },
            { id: 's4', label: { ml: 'DPT', en: 'DPT' }, accepts: 't4' }
          ],
          tiles: [
            { id: 't4', label: { ml: 'ഡിഫ്തീരിയ-പെർട്ടൂസിസ്-ടെറ്റനസ്', en: 'Diphtheria-Pertussis-Tetanus' }, color: 'p' },
            { id: 't1', label: { ml: 'ക്ഷയം (TB / BCG)', en: 'Tuberculosis (BCG)' }, color: 'y' },
            { id: 't3', label: { ml: 'മീസിൽസ് - റുബെല്ല', en: 'Measles - Rubella' }, color: 'g' },
            { id: 't2', label: { ml: 'ഓറൽ പോളിയോ', en: 'Oral Polio Vaccine' }, color: 's' }
          ]
        },
        hint: { ml: 'BCG ജനനസമയത്ത് ക്ഷയരോഗത്തിന് നൽകുന്നു.', en: 'BCG protects against TB; OPV is Oral Polio.' },
        examTip: { ml: 'PCV = ന്യൂമോകോക്കൽ കൺജുഗേറ്റ് വാക്സിൻ, RVV = റോട്ടാവൈറസ് വാക്സിൻ.', en: 'SCERT V Unit 2 also lists fIPV, RVV, PCV, and Td (10 & 16 yrs).' }
      }
    ],
    try: [
      {
        ask: { ml: 'പ്രായം സ്ലൈഡർ നീക്കി കേരളത്തിന്റെ പ്രതിരോധ കുത്തിവയ്പ്പ് ചാർട്ട് പരിശോധിക്കൂ.', en: 'Slide across ages to inspect the SCERT V national vaccination schedule.' },
        visual: { type: 'sim', simId: 'disease' },
        bullets: [
          { ml: 'ജനനസമയത്ത്: BCG, OPV-0, Hep-B', en: 'At Birth: BCG, OPV-0, Hep-B' },
          { ml: '10 & 16 വയസ്സിൽ: Td (ടെറ്റനസ് - ഡിഫ്തീരിയ)', en: 'At 10 & 16 years: Td vaccine' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'രോഗങ്ങൾ പകരുന്ന രീതി അനുസരിച്ച് തരംതിരിക്കൂ.', en: 'Sort diseases into Vector-borne vs Water/Air-borne.' },
        visual: {
          type: 'classifier',
          buckets: [
            { id: 'vec', label: { ml: 'രോഗവാഹകർ വഴി (Vector)', en: 'Vector-borne' } },
            { id: 'env', label: { ml: 'വായു / ജലം / ആഹാരം', en: 'Air / Water / Food' } }
          ],
          items: [
            { id: '1', label: { ml: 'ഡെങ്കിപ്പനി', en: 'Dengue' }, bucket: 'vec', color: 'p' },
            { id: '2', label: { ml: 'കോളറ', en: 'Cholera' }, bucket: 'env', color: 's' },
            { id: '3', label: { ml: 'മലേറിയ', en: 'Malaria' }, bucket: 'vec', color: 'y' },
            { id: '4', label: { ml: 'ടൈഫോയിഡ്', en: 'Typhoid' }, bucket: 'env', color: 's' },
            { id: '5', label: { ml: 'എലിപ്പനി', en: 'Leptospirosis' }, bucket: 'env', color: 'w' },
            { id: '6', label: { ml: 'ചിക്കുൻഗുനിയ', en: 'Chikungunya' }, bucket: 'vec', color: 'g' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'മനുഷ്യശരീരത്തിൽ ഫംഗസ് രോഗമുണ്ടാക്കുന്ന സൂക്ഷ്മജീവി ഏത്?', en: 'Which pathogen causes fungal disease (SCERT V)?' },
        visual: { type: 'figure', simId: 'disease' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'കാൻഡിഡ / ക്രിപ്റ്റോകോക്കസ്', en: 'Candida / Cryptococcus' }, { ml: 'ഇൻഫ്ലുവൻസ വൈറസ്', en: 'Influenza virus' }, { ml: 'വിബ്രിയോ കോളറ', en: 'Vibrio cholerae' }],
          answer: 0,
          explain: { ml: 'കാൻഡിഡ, ക്രിപ്റ്റോകോക്കസ്, ഹിസ്റ്റോപ്ലാസ്മ എന്നിവ ഫംഗസുകളാണ്.', en: 'Candida, Cryptococcus & Histoplasma are disease-causing fungi listed in SCERT V.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'ജനനസമയത്ത് നൽകാത്ത വാക്സിൻ ഏത്?', en: 'Which vaccine is NOT given at birth?' }, options: [{ ml: 'BCG', en: 'BCG' }, { ml: 'OPV-0', en: 'OPV-0' }, { ml: 'Hep-B', en: 'Hep-B' }, { ml: 'MR (മീസിൽസ് റുബെല്ല)', en: 'MR' }], answer: 3, explain: { ml: 'MR വാക്സിൻ 9–12 മാസത്തിലാണ് ആദ്യ ഡോസ് നൽകുന്നത്.', en: 'MR-1 is given at 9–12 months.' } },
    { q: { ml: 'BCG യുടെ പൂർണ്ണരൂപം?', en: 'Full form of BCG?' }, options: [{ ml: 'Bacillus Calmette-Guérin', en: 'Bacillus Calmette-Guérin' }, { ml: 'Basic Care Group', en: 'Basic Care Group' }, { ml: 'Bacterial Cure Gel', en: 'Bacterial Cure Gel' }, { ml: 'Bio Cell Germ', en: 'Bio Cell Germ' }], answer: 0, explain: { ml: 'ക്ഷയരോഗത്തിനെതിരെ (TB) നൽകുന്ന വാക്സിനാണ് BCG.', en: 'BCG stands for Bacillus Calmette-Guérin.' } },
    { q: { ml: 'റൊട്ടിപ്പൂപ്പലും വസ്ത്രത്തിലെ കരിമ്പനും ഏത് വിഭാഗത്തിൽപ്പെടുന്നു?', en: 'Bread mould belongs to which group of microorganisms?' }, options: [{ ml: 'വൈറസ്', en: 'Virus' }, { ml: 'ഫംഗസ് (Fungi)', en: 'Fungi' }, { ml: 'പ്രോട്ടോസോവ', en: 'Protozoa' }, { ml: 'ആൽഗ', en: 'Algae' }], answer: 1, explain: { ml: 'റൊട്ടിപ്പൂപ്പൽ ഫംഗസ് വിഭാഗത്തിലാണ്.', en: 'Bread mould is a fungus.' } },
    { q: { ml: '10-ഉം 16-ഉം വയസ്സിൽ നൽകുന്ന വാക്സിൻ?', en: 'Vaccine administered at ages 10 and 16 years?' }, options: [{ ml: 'Td', en: 'Td' }, { ml: 'BCG', en: 'BCG' }, { ml: 'RVV', en: 'RVV' }, { ml: 'PCV', en: 'PCV' }], answer: 0, explain: { ml: 'Td = ടെറ്റനസ്-ഡിഫ്തീരിയ വാക്സിൻ.', en: 'Td protects against Tetanus and Diphtheria.' } },
    { q: { ml: 'രോഗാണുക്കളെ സ്വാഭാവികമായി ചെറുക്കാനുള്ള ശരീരത്തിന്റെ കഴിവ്?', en: 'Body’s natural ability to fight pathogens?' }, options: [{ ml: 'സ്വാഭാവിക രോഗപ്രതിരോധശേഷി', en: 'Natural immunity' }, { ml: 'ദഹനം', en: 'Digestion' }, { ml: 'ശ്വസനം', en: 'Respiration' }, { ml: 'വിസർജനം', en: 'Excretion' }], answer: 0, explain: { ml: 'വാക്സിനുകൾ കൃത്രിമ പ്രതിരോധശേഷി നൽകുന്നു.', en: 'Natural immunity defends naturally; vaccines build acquired immunity.' } }
  ]
};
