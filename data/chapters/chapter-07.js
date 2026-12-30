export default {
  id: 'ch07',
  num: '07',
  simId: 'senses',
  title: { ml: 'ഇന്ദ്രിയജാലം', en: 'World of Senses' },
  modes: {
    easy: [
      {
        ask: { ml: '5 ജ്ഞാനേന്ദ്രിയങ്ങളും അവയുടെ പ്രധാന ധർമ്മങ്ങളും യോജിപ്പിക്കൂ.', en: 'Match the five sense organs to their sensory jobs.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 's1', label: { ml: 'കണ്ണ് (Eye)', en: 'Eye' }, accepts: 'see' },
            { id: 's2', label: { ml: 'ചെവി (Ear)', en: 'Ear' }, accepts: 'hear' },
            { id: 's3', label: { ml: 'മൂക്ക് (Nose)', en: 'Nose' }, accepts: 'smell' },
            { id: 's4', label: { ml: 'ത്വക്ക് (Skin)', en: 'Skin' }, accepts: 'touch' }
          ],
          tiles: [
            { id: 'touch', label: { ml: 'സ്പർശം / ചൂട് / തണുപ്പ്', en: 'Touch, Heat & Cold' }, color: 'p' },
            { id: 'see', label: { ml: 'കാഴ്ച (Vision)', en: 'Vision' }, color: 'y' },
            { id: 'hear', label: { ml: 'കേൾവി (Hearing)', en: 'Hearing' }, color: 's' },
            { id: 'smell', label: { ml: 'ഗന്ധം (Smell)', en: 'Smell' }, color: 'g' }
          ]
        },
        examTip: { ml: 'മനുഷ്യശരീരത്തിലെ ഏറ്റവും വലിയ അവയവം ത്വക്ക് (Skin) ആണ്!', en: 'Skin is the largest organ of the human body.' }
      }
    ],
    try: [
      {
        ask: { ml: 'കടുവ (മുൻവശത്തെ കണ്ണുകൾ) vs മാൻ (വശങ്ങളിലെ കണ്ണുകൾ) — കാഴ്ചാപരിധി താരതമ്യം ചെയ്യൂ.', en: 'Switch between predator (front eyes) and prey (side eyes) to compare field of view.' },
        visual: { type: 'sim', simId: 'senses' },
        bullets: [
          { ml: 'തലയുടെ മുൻവശത്ത് കണ്ണുകൾ: ഇരയുടെ കൃത്യമായ അകലം തിരിച്ചറിയാം (കടുവ, സിംഹം).', en: 'Front eyes give binocular depth perception for hunting.' },
          { ml: 'തലയുടെ വശങ്ങളിൽ കണ്ണുകൾ: ഇരുവശങ്ങളിലുമുള്ള വിശാലമായ കാഴ്ച (മാൻ, മുയൽ).', en: 'Side eyes provide a wide field of view to spot danger.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'സ്നെല്ലൻ ചാർട്ട് (1862, ഹെർമൻ സ്നെല്ലൻ) & നേത്ര/ശ്രവണ സുരക്ഷാ ആശയങ്ങൾ ടാപ്പ് ചെയ്യൂ.', en: 'Trace key facts on eye & ear care from SCERT V Unit 7.' },
        visual: {
          type: 'flow', title: { ml: 'ജ്ഞാനേന്ദ്രിയ സംരക്ഷണം', en: 'Sense Organ Facts' },
          steps: [
            { badge: '1862', label: { ml: 'സ്നെല്ലൻ ചാർട്ട്', en: 'Snellen Chart' }, detail: { ml: 'ഡച്ച് നേത്രരോഗവിദഗ്ധൻ ഹെർമൻ സ്നെല്ലൻ തയ്യാറാക്കിയ കാഴ്ചപരിശോധനാ ചാർട്ട്', en: 'Created by Dutch eye doctor Herman Snellen in 1862' } },
            { badge: 'Eye', label: { ml: 'ചെങ്കണ്ണ്', en: 'Conjunctivitis' }, detail: { ml: 'സമ്പർക്കത്തിലൂടെ വേഗത്തിൽ പകരുന്ന നേത്രരോഗം', en: 'Contagious eye disease spread by contact' } },
            { badge: 'Nose', label: { ml: 'ജലദോഷം', en: 'Cold & Smell' }, detail: { ml: 'സ്രവം പൊടിപടലങ്ങളും രോഗാണുക്കളും നീക്കും; മൂക്കടയുമ്പോൾ മണം കുറയും', en: 'Mucus traps dust/germs; congestion blocks smell' } },
            { badge: 'Skin', label: { ml: 'ത്വക്ക്', en: 'Skin Barrier' }, detail: { ml: 'ഏറ്റവും വലിയ അവയവം; രോഗാണുക്കളെ തടയുന്നു', en: 'Largest organ; protects body from microbes' } }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'കാഴ്ച പരിശോധിക്കാനുള്ള സ്നെല്ലൻ ചാർട്ട് തയ്യാറാക്കിയത് ആരാണ്?', en: 'Who created the Snellen Chart in 1862?' },
        visual: { type: 'figure', simId: 'senses' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'ഹെർമൻ സ്നെല്ലൻ (നെതർലാൻഡ്‌സ്)', en: 'Herman Snellen (Dutch)' }, { ml: 'ലൂയി ബ്രെയിൽ', en: 'Louis Braille' }, { ml: 'അലക്സാണ്ടർ ഗ്രഹാം ബെൽ', en: 'Alexander Graham Bell' }],
          answer: 0,
          explain: { ml: '1862-ൽ ഡച്ച് നേത്രരോഗവിദഗ്ധനായ ഹെർമൻ സ്നെല്ലനാണ് ഇത് തയ്യാറാക്കിയത്.', en: 'Herman Snellen designed it in 1862; letters shrink from top to bottom.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'മനുഷ്യശരീരത്തിലെ ഏറ്റവും വലിയ അവയവം ഏത്?', en: 'Largest organ in the human body?' }, options: [{ ml: 'കരൾ', en: 'Liver' }, { ml: 'ത്വക്ക് (Skin)', en: 'Skin' }, { ml: 'ഹൃദയം', en: 'Heart' }, { ml: 'ശ്വാസകോശം', en: 'Lung' }], answer: 1, explain: { ml: 'SCERT V Unit 7: ഏറ്റവും വലിയ അവയവം ത്വക്ക് ആണ്.', en: 'Skin covers the entire body as its largest organ.' } },
    { q: { ml: 'സ്നെല്ലൻ ചാർട്ട് തയ്യാറാക്കിയ വർഷം?', en: 'Year the Snellen Chart was created?' }, options: [{ ml: '1862', en: '1862' }, { ml: '1920', en: '1920' }, { ml: '1800', en: '1800' }, { ml: '1957', en: '1957' }], answer: 0, explain: { ml: '1862-ൽ ഹെർമൻ സ്നെല്ലൻ തയ്യാറാക്കി.', en: 'Created in 1862 by Herman Snellen.' } },
    { q: { ml: 'രണ്ടുവശങ്ങളിലുമുള്ള വിശാലമായ കാഴ്ച ലഭിക്കാൻ കണ്ണുകൾ തലയുടെ വശങ്ങളിൽ ഉള്ള ജീവി?', en: 'Animal with eyes on the sides for wide panoramic vision?' }, options: [{ ml: 'കടുവ', en: 'Tiger' }, { ml: 'സിംഹം', en: 'Lion' }, { ml: 'മാൻ', en: 'Deer' }, { ml: 'മൂങ്ങ', en: 'Owl' }], answer: 2, explain: { ml: 'മാൻ പോലുള്ള ഇരമൃഗങ്ങൾക്ക് വശങ്ങളിലാണ് കണ്ണുകൾ.', en: 'Deer have side-set eyes to spot predators quickly.' } },
    { q: { ml: 'സമ്പർക്കത്തിലൂടെ വേഗത്തിൽ പകരുന്ന നേത്രരോഗം?', en: 'Contagious eye disease spread through contact?' }, options: [{ ml: 'തിമിരം', en: 'Cataract' }, { ml: 'ചെങ്കണ്ണ് (Conjunctivitis)', en: 'Conjunctivitis' }, { ml: 'ഹ്രസ്വദൃഷ്ടി', en: 'Myopia' }, { ml: 'വർണ്ണാന്ധത', en: 'Colour blindness' }], answer: 1, explain: { ml: 'രോഗി ഉപയോഗിച്ച വസ്തുക്കൾ പങ്കിടാതിരിക്കുക.', en: 'Avoid touching items used by an infected person.' } },
    { q: { ml: 'രുചി അറിയുന്നതിനുപുറമെ നാവിന്റെ മറ്റൊരു പ്രധാന ധർമ്മം?', en: 'Besides taste, another key function of the tongue?' }, options: [{ ml: 'കേൾവി', en: 'Hearing' }, { ml: 'സംസാരിക്കുക (Speech)', en: 'Speech' }, { ml: 'ശ്വസനം', en: 'Breathing' }, { ml: 'മണം', en: 'Smell' }], answer: 1, explain: { ml: 'സംസാരിക്കാനും ആഹാരം ചവയ്ക്കാനും നാവ് സഹായിക്കുന്നു.', en: 'The tongue helps in speech and mixing food.' } }
  ]
};
