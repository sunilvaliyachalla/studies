export default {
  id: 'ch15',
  num: '15',
  simId: 'grav',
  title: { ml: 'ഗുരുത്വാകർഷണവും ദ്രവബലങ്ങളും', en: 'Gravitation & Forces in Fluids' },
  modes: {
    easy: [
      {
        ask: { ml: 'ദ്രവബല നിയമങ്ങളും അവയുടെ പ്രയോഗങ്ങളും ഡാഷ് ബോക്സിൽ വയ്ക്കൂ.', en: 'Match fluid mechanics laws to their real-world applications.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 's1', label: { ml: 'പാസ്കൽ നിയമം', en: 'Pascal’s Law' }, accepts: 'hyd' },
            { id: 's2', label: { ml: 'ആർക്കിമിഡീസ് തത്ത്വം', en: 'Archimedes’ Principle' }, accepts: 'ship' },
            { id: 's3', label: { ml: 'പ്രതലബലം (Surface Tension)', en: 'Surface Tension' }, accepts: 'drop' },
            { id: 's4', label: { ml: 'കേശികത്വം (Capillarity)', en: 'Capillarity' }, accepts: 'wick' }
          ],
          tiles: [
            { id: 'wick', label: { ml: 'വിളക്കിലെ തിരിയിൽ എണ്ണ ഉയരുന്നു', en: 'Oil rising in lamp wick' }, color: 'y' },
            { id: 'hyd', label: { ml: 'ഹൈഡ്രോളിക് ബ്രേക്ക് / ജാക്ക്', en: 'Hydraulic brake / lift' }, color: 's' },
            { id: 'drop', label: { ml: 'മഴത്തുള്ളിയുടെ ഗോളാകൃതി', en: 'Spherical raindrops' }, color: 'p' },
            { id: 'ship', label: { ml: 'കപ്പലുകൾ പൊങ്ങിക്കിടക്കുന്നു', en: 'Floating ships & buoyancy' }, color: 'g' }
          ]
        },
        examTip: { ml: 'ഭൂമിയുടെ ധ്രുവങ്ങളിൽ g കൂടുതൽ; ഭൂമധ്യരേഖയിൽ g കുറവ്; കേന്ദ്രത്തിൽ g = 0!', en: 'g is maximum at Poles, minimum at Equator, and zero at Earth’s centre!' }
      }
    ],
    try: [
      {
        ask: { ml: 'Earth, Moon, Jupiter എന്നിവ തിരഞ്ഞെടുത്ത് പിണ്ഡവും (Mass) ഭാരവും (Weight = mg) താരതമ്യം ചെയ്യൂ.', en: 'Switch planets to see why Mass stays constant while Weight changes with g.' },
        visual: { type: 'sim', simId: 'grav' },
        bullets: [
          { ml: 'ചന്ദ്രനിലെ ഭാരം = ഭൂമിയിലെ ഭാരത്തിന്റെ ഏകദേശം 1/6 ഭാഗം.', en: 'Moon weight ≈ 1/6 of Earth weight.' },
          { ml: 'ഭൂമിയിലെ ശരാശരി g = 9.8 m/s².', en: 'Earth average acceleration due to gravity: 9.8 m/s².' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'പിണ്ഡം (Mass) vs ഭാരം (Weight) സവിശേഷതകൾ വേർതിരിക്കൂ.', en: 'Sort properties into Mass vs Weight.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'm', label: { ml: 'പിണ്ഡം (Mass)', en: 'Mass' } }, { id: 'w', label: { ml: 'ഭാരം (Weight)', en: 'Weight' } }],
          items: [
            { id: '1', label: { ml: 'യൂണിറ്റ്: kg', en: 'Unit: kg' }, bucket: 'm', color: 'g' },
            { id: '2', label: { ml: 'യൂണിറ്റ്: Newton (N)', en: 'Unit: Newton (N)' }, bucket: 'w', color: 'p' },
            { id: '3', label: { ml: 'എല്ലായിടത്തും സ്ഥിരം', en: 'Constant everywhere' }, bucket: 'm', color: 'g' },
            { id: '4', label: { ml: 'സ്പ്രിംഗ് ത്രാസ്', en: 'Spring balance' }, bucket: 'w', color: 'y' },
            { id: '5', label: { ml: 'സാധാരണ ത്രാസ്', en: 'Beam balance' }, bucket: 'm', color: 's' },
            { id: '6', label: { ml: 'കേന്ദ്രത്തിൽ പൂജ്യം', en: 'Zero at Earth centre' }, bucket: 'w', color: 'p' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ഭൂമിയിൽ 10 kg പിണ്ഡമുള്ള ഒരു വസ്തുവിന്റെ ഭാരം (g ≈ 9.8 m/s²) എത്ര ന്യൂട്ടൺ ആണ്?', en: 'Calculate the weight (W = m × g) of a 10 kg object on Earth (g = 9.8 m/s²).' },
        visual: { type: 'figure', simId: 'grav' },
        check: {
          kind: 'numeric', prefix: 'W = m × g =', unit: 'N', answer: 98,
          wrongHint: { ml: '10 × 9.8 കണക്കാക്കൂ.', en: 'Multiply 10 × 9.8.' },
          explain: { ml: 'W = 10 × 9.8 = 98 N.', en: 'W = 98 Newtons.' }
        },
        hint: { ml: 'W = പിണ്ഡം × 9.8', en: 'Multiply mass by 9.8.' }
      }
    ]
  },
  quiz: [
    { q: { ml: 'മഴത്തുള്ളി ഗോളാകൃതിയിലാകാൻ കാരണം?', en: 'Raindrops are spherical due to?' }, options: [{ ml: 'കേശികത്വം', en: 'Capillarity' }, { ml: 'പ്രതലബലം (Surface tension)', en: 'Surface tension' }, { ml: 'വിസ്കോസിറ്റി', en: 'Viscosity' }, { ml: 'ഘർഷണം', en: 'Friction' }], answer: 1, explain: { ml: 'ഏറ്റവും കുറഞ്ഞ പ്രതലവിസ്തീർണ്ണം ഗോളത്തിനാണ്.', en: 'Surface tension minimizes surface area.' } },
    { q: { ml: 'ഹൈഡ്രോളിക് ബ്രേക്ക് പ്രവർത്തിക്കുന്ന നിയമം?', en: 'Hydraulic brakes work on?' }, options: [{ ml: 'പാസ്കൽ നിയമം', en: 'Pascal’s law' }, { ml: 'ബോയിൽ നിയമം', en: 'Boyle’s law' }, { ml: 'ഓം നിയമം', en: 'Ohm’s law' }, { ml: 'ഹുക്ക് നിയമം', en: 'Hooke’s law' }], answer: 0, explain: { ml: 'അടച്ച ദ്രവത്തിൽ പ്രയോഗിക്കുന്ന മർദ്ദം എല്ലായിടത്തും തുല്യമായി പ്രസരിക്കുന്നു.', en: 'Pressure applied to an enclosed fluid transmits undiminished.' } },
    { q: { ml: 'ഭൂമിയുടെ കേന്ദ്രത്തിൽ ഒരു വസ്തുവിന്റെ ഭാരം എത്ര?', en: 'Weight of an object at the centre of Earth?' }, options: [{ ml: 'ഏറ്റവും കൂടുതൽ', en: 'Maximum' }, { ml: 'പൂജ്യം (Zero)', en: 'Zero' }, { ml: 'പകുതി', en: 'Half' }, { ml: 'ഇരട്ടി', en: 'Double' }], answer: 1, explain: { ml: 'ഭൂകേന്ദ്രത്തിൽ g = 0 ആയതിനാൽ ഭാരവും പൂജ്യം.', en: 'g = 0 at Earth’s centre.' } },
    { q: { ml: 'ദ്രാവകങ്ങളുടെ സാന്ദ്രത അളക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണം?', en: 'Instrument measuring density of liquids?' }, options: [{ ml: 'ഹൈഡ്രോമീറ്റർ', en: 'Hydrometer' }, { ml: 'ബാരോമീറ്റർ', en: 'Barometer' }, { ml: 'അനീമോമീറ്റർ', en: 'Anemometer' }, { ml: 'അമ്മീറ്റർ', en: 'Ammeter' }], answer: 0, explain: { ml: 'പാലിന്റെ സാന്ദ്രത അളക്കാൻ ലാക്ടോമീറ്ററും ദ്രാവകങ്ങൾക്ക് ഹൈഡ്രോമീറ്ററും.', en: 'Hydrometer (and lactometer for milk) uses buoyancy.' } },
    { q: { ml: 'ഭൂമിയിലെ ഭാരം 60 N ആയ വസ്തുവിന്റെ ചന്ദ്രനിലെ ഭാരം?', en: 'Object weighing 60 N on Earth weighs how much on the Moon?' }, options: [{ ml: '60 N', en: '60 N' }, { ml: '30 N', en: '30 N' }, { ml: '10 N', en: '10 N' }, { ml: '360 N', en: '360 N' }], answer: 2, explain: { ml: '60 ÷ 6 = 10 N.', en: 'Moon gravity is ~1/6 of Earth’s.' } }
  ]
};
