export default {
  id: 'c6-02',
  num: 'C6·2',
  simId: 'mag',
  title: { ml: 'കാന്തികലോകത്തെ അദ്ഭുതം', en: 'Wonders of Magnetism' },
  modes: {
    easy: [
      {
        ask: { ml: 'കാന്തത്തിന്റെ അടിസ്ഥാന സ്വഭാവങ്ങൾ ഡാഷ് ബോക്സുകളിൽ ചേർക്കൂ.', en: 'Build the core rules of magnetic poles.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 's1', label: { ml: 'ഒരേ ധ്രുവങ്ങൾ (N–N / S–S)', en: 'Like poles' }, accepts: 'rep' },
            { id: 's2', label: { ml: 'വിപരീത ധ്രുവങ്ങൾ (N–S)', en: 'Unlike poles' }, accepts: 'att' },
            { id: 's3', label: { ml: 'തൂക്കിയിട്ട കാന്തം', en: 'Suspended magnet' }, accepts: 'ns' },
            { id: 's4', label: { ml: 'കാന്തികശക്തി കൂടുതൽ', en: 'Strongest region' }, accepts: 'end' }
          ],
          tiles: [
            { id: 'att', label: { ml: 'ആകർഷിക്കുന്നു (Attract)', en: 'Attract' }, color: 'g' },
            { id: 'end', label: { ml: 'രണ്ടറ്റത്തും (Poles)', en: 'At the poles' }, color: 'y' },
            { id: 'rep', label: { ml: 'വികർഷിക്കുന്നു (Repel)', en: 'Repel' }, color: 'p' },
            { id: 'ns', label: { ml: 'തെക്ക്–വടക്ക് ദിശയിൽ', en: 'North–South direction' }, color: 's' }
          ]
        },
        examTip: { ml: 'MRI സ്കാനിംഗ് = Magnetic Resonance Imaging! വൈദ്യുതി നിർത്തുമ്പോൾ കാന്തികത നഷ്ടപ്പെടുന്നതാണ് വൈദ്യുതകാന്തം.', en: 'MRI uses powerful magnets; electromagnets are temporary.' }
      }
    ],
    try: [
      {
        ask: { ml: 'കാന്തികതയും വൈദ്യുതകാന്തത്തിന്റെ കോയിൽ ചുറ്റുകളും (Turns) നിരീക്ഷിക്കൂ.', en: 'Explore coil turns and electromagnetic poles.' },
        visual: { type: 'sim', simId: 'mag' },
        bullets: [
          { ml: 'ഒരു ബാർ കാന്തത്തിന്റെ മധ്യഭാഗത്തേക്കാൾ ധ്രുവങ്ങളിലാണ് ശക്തി കൂടുതൽ.', en: 'Magnetic strength concentrates at the poles.' },
          { ml: 'കാന്തിക വസ്തുക്കൾ: ഇരുമ്പ്, നിക്കൽ, കോബാൾട്ട് (അലോഹങ്ങളോ ചെമ്പോ ആകർഷിക്കില്ല).', en: 'Only Iron, Nickel & Cobalt are strongly magnetic.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'വസ്തുക്കളെ കാന്തിക വസ്തുക്കൾ vs അകാന്തിക വസ്തുക്കൾ ആയി തരംതിരിക്കൂ.', en: 'Sort objects into Magnetic vs Non-magnetic.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'm', label: { ml: 'കാന്തികം (Magnetic)', en: 'Magnetic' } }, { id: 'n', label: { ml: 'അകാന്തികം (Non-magnetic)', en: 'Non-magnetic' } }],
          items: [
            { id: '1', label: { ml: 'ഇരുമ്പ് ആണി', en: 'Iron nail' }, bucket: 'm', color: 'p' },
            { id: '2', label: { ml: 'ചെമ്പ് കമ്പി', en: 'Copper wire' }, bucket: 'n', color: 's' },
            { id: '3', label: { ml: 'നിക്കൽ (Nickel)', en: 'Nickel' }, bucket: 'm', color: 'y' },
            { id: '4', label: { ml: 'ഗ്ലാസ് / റബ്ബർ', en: 'Glass / Rubber' }, bucket: 'n', color: 'w' },
            { id: '5', label: { ml: 'കോബാൾട്ട്', en: 'Cobalt' }, bucket: 'm', color: 'g' },
            { id: '6', label: { ml: 'അലൂമിനിയം', en: 'Aluminium' }, bucket: 'n', color: 's' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'രണ്ട് വസ്തുക്കളിൽ ഏതാണ് യഥാർത്ഥ കാന്തമെന്ന് ഉറപ്പാക്കുന്ന പരിശോധന?', en: 'What is the surest test for a true magnet?' },
        visual: { type: 'figure', simId: 'mag' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'വികർഷണം (Repulsion)', en: 'Repulsion' }, { ml: 'ആകർഷണം മാത്രം', en: 'Attraction only' }, { ml: 'ഭാരം അളക്കൽ', en: 'Weighing it' }],
          answer: 0,
          explain: { ml: 'ഇരുമ്പിനെ കാന്തം ആകർഷിക്കും; എന്നാൽ മറ്റൊരു കാന്തത്തെ മാത്രമേ വികർഷിക്കൂ.', en: 'Repulsion occurs only between two magnets.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'MRI യുടെ പൂർണ്ണരൂപം (SCERT VI Unit 2)?', en: 'Full form of MRI?' }, options: [{ ml: 'Magnetic Resonance Imaging', en: 'Magnetic Resonance Imaging' }, { ml: 'Metal Ray Instrument', en: 'Metal Ray Instrument' }, { ml: 'Medical Radio Image', en: 'Medical Radio Image' }, { ml: 'Micro Rate Index', en: 'Micro Rate Index' }], answer: 0, explain: { ml: 'ശക്തിയേറിയ കാന്തികക്ഷേത്രം ഉപയോഗിച്ച് ശരീരത്തിന്റെ ഉള്ളറകളുടെ ചിത്രമെടുക്കുന്നു.', en: 'MRI scans internal organs with strong magnetic fields.' } },
    { q: { ml: 'കാന്തികതയുടെ ഉറപ്പുള്ള പരിശോധന ഏതാണ്?', en: 'Surest test of magnetism?' }, options: [{ ml: 'ആകർഷണം', en: 'Attraction' }, { ml: 'വികർഷണം (Repulsion)', en: 'Repulsion' }, { ml: 'ചൂടാക്കൽ', en: 'Heating' }, { ml: 'തട്ടൽ', en: 'Hammering' }], answer: 1, explain: { ml: 'ഒരേ ധ്രുവങ്ങൾ തമ്മിൽ വികർഷിക്കുന്നത് കാന്തത്തിന്റെ സവിശേഷതയാണ്.', en: 'Unmagnetized iron is attracted too, never repelled.' } },
    { q: { ml: 'സ്വതന്ത്രമായി തൂക്കിയിട്ട കാന്തം എപ്പോഴും ഏത് ദിശയിൽ നിൽക്കും?', en: 'A freely suspended magnet aligns in which direction?' }, options: [{ ml: 'കിഴക്ക്–പടിഞ്ഞാറ്', en: 'East–West' }, { ml: 'വടക്ക്–തെക്ക് (North–South)', en: 'North–South' }, { ml: 'മുകളിലേക്ക്', en: 'Vertical' }, { ml: 'ഏത് ദിശയിലും', en: 'Any direction' }], answer: 1, explain: { ml: 'ഭൂമിയുടെ കാന്തികക്ഷേത്രം കാരണം വടക്ക്-തെക്ക് ദിശ കാണിക്കുന്നു.', en: 'Earth acts like a giant magnet.' } },
    { q: { ml: 'ചുവടെ പറയുന്നവയിൽ കാന്തികവസ്തു അല്ലാത്തത്?', en: 'Which is NOT a magnetic material?' }, options: [{ ml: 'ഇരുമ്പ്', en: 'Iron' }, { ml: 'നിക്കൽ', en: 'Nickel' }, { ml: 'കോബാൾട്ട്', en: 'Cobalt' }, { ml: 'ചെമ്പ് (Copper)', en: 'Copper' }], answer: 3, explain: { ml: 'ചെമ്പ് കാന്തത്തിൽ ആകർഷിക്കില്ല.', en: 'Copper is non-magnetic.' } },
    { q: { ml: 'ഒരു കാന്തം ചൂടാക്കുകയോ ഉയരത്തിൽ നിന്ന് വീഴ്ത്തുകയോ ചെയ്താൽ എന്ത് സംഭവിക്കും?', en: 'Heating or hammering a magnet causes it to?' }, options: [{ ml: 'ശക്തി കൂടും', en: 'Get stronger' }, { ml: 'കാന്തികശക്തി നഷ്ടപ്പെടും', en: 'Lose magnetism' }, { ml: 'പൊട്ടിപ്പോകും മാത്രം', en: 'Stay unchanged' }, { ml: 'ചാർജ് കൂടും', en: 'Gain electric charge' }], answer: 1, explain: { ml: 'കണികകളുടെ ക്രമീകരണം തകരുന്നതിനാൽ കാന്തികത കുറയുന്നു.', en: 'Thermal/mechanical shock disrupts magnetic domains.' } },
    { q: { ml: 'വൈദ്യുതകാന്തത്തിന്റെ ശക്തി കൂട്ടാൻ എന്ത് ചെയ്യാം?', en: 'How can you strengthen an electromagnet?' }, options: [{ ml: 'ചുറ്റുകളുടെ എണ്ണം കൂട്ടുക / കറന്റ് കൂട്ടുക', en: 'Increase coil turns or current' }, { ml: 'പ്ലാസ്റ്റിക് കാമ്പ് ഉപയോഗിക്കുക', en: 'Use plastic core' }, { ml: 'കറന്റ് കുറയ്ക്കുക', en: 'Reduce current' }, { ml: 'ചുറ്റുകൾ കുറയ്ക്കുക', en: 'Fewer turns' }], answer: 0, explain: { ml: 'ചുറ്റുകളുടെ എണ്ണവും വൈദ്യുതപ്രവാഹവും കൂട്ടിയാൽ ശക്തി വർധിക്കും.', en: 'More turns + soft iron core + higher current = stronger magnet.' } },
    { q: { ml: 'ബാർ കാന്തത്തിന്റെ പുറത്ത് കാന്തികബലരേഖകളുടെ ദിശ?', en: 'Direction of magnetic field lines outside a magnet?' }, options: [{ ml: 'വടക്ക് → തെക്ക് (N → S)', en: 'North to South' }, { ml: 'തെക്ക് → വടക്ക് (S → N)', en: 'South to North' }, { ml: 'കിഴക്ക് → പടിഞ്ഞാറ്', en: 'East to West' }, { ml: 'ക്രമരഹിതം', en: 'Random' }], answer: 0, explain: { ml: 'പുറത്ത് N → S, ഉള്ളിൽ S → N.', en: 'Field lines form closed loops.' } },
    { q: { ml: 'കാന്തം സൂക്ഷിക്കുമ്പോൾ ധ്രുവങ്ങൾ നഷ്ടപ്പെടാതിരിക്കാൻ ഉപയോഗിക്കുന്ന പച്ച ഇരുമ്പ് കഷണങ്ങൾ?', en: 'Soft iron pieces used to protect magnets in storage?' }, options: [{ ml: 'കീപ്പറുകൾ (Keepers)', en: 'Magnetic keepers' }, { ml: 'സെല്ലുകൾ', en: 'Cells' }, { ml: 'ഫ്യൂസുകൾ', en: 'Fuses' }, { ml: 'കോമ്പസ്', en: 'Compass' }], answer: 0, explain: { ml: 'കീപ്പറുകൾ കാന്തികശക്തി സംരക്ഷിക്കുന്നു.', en: 'Keepers complete the magnetic loop.' } }
  ]
};
