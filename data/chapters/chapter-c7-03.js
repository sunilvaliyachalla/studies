export default {
  id: 'c7-03',
  num: 'C7·3',
  simId: 'elec',
  title: { ml: 'വൈദ്യുതിയുടെ ലോകം', en: 'World of Electricity' },
  modes: {
    easy: [
      {
        ask: { ml: 'സർക്യൂട്ട് സുരക്ഷയും ബൾബ് തരങ്ങളും (SCERT VII Unit 3) ഡാഷ് ബോക്സിൽ വയ്ക്കൂ.', en: 'Match electric circuit concepts to their roles.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 's1', label: { ml: 'അടഞ്ഞ സർക്യൂട്ട് (Closed)', en: 'Closed circuit' }, accepts: 'on' },
            { id: 's2', label: { ml: 'തുറന്ന സർക്യൂട്ട് (Open)', en: 'Open circuit' }, accepts: 'off' },
            { id: 's3', label: { ml: 'ഊർജലാഭം കൂടുതൽ', en: 'Most energy efficient' }, accepts: 'led' },
            { id: 's4', label: { ml: 'അമിതകറന്റ് സുരക്ഷ', en: 'Overcurrent protection' }, accepts: 'fuse' }
          ],
          tiles: [
            { id: 'fuse', label: { ml: 'ഫ്യൂസ് / MCB', en: 'Fuse / MCB' }, color: 'p' },
            { id: 'on', label: { ml: 'വൈദ്യുതി ഒഴുകുന്നു', en: 'Current flows' }, color: 'g' },
            { id: 'led', label: { ml: 'LED ബൾബ്', en: 'LED lamp' }, color: 'y' },
            { id: 'off', label: { ml: 'വൈദ്യുതി നിലയ്ക്കുന്നു', en: 'Current stops' }, color: 's' }
          ]
        },
        examTip: { ml: 'LED = Light Emitting Diode! CFL = Compact Fluorescent Lamp! ഷോക്കേറ്റാൽ ആദ്യം മെയിൻ സ്വിച്ച് ഓഫ് ചെയ്യണം.', en: 'LED = Light Emitting Diode. Never touch a shocked person before turning off main supply.' }
      }
    ],
    try: [
      {
        ask: { ml: 'വോൾട്ടേജും പ്രതിരോധവും മാറ്റി Series vs Parallel സർക്യൂട്ട് താരതമ്യം ചെയ്യൂ.', en: 'Adjust V, R and toggle Series vs Parallel circuits.' },
        visual: { type: 'sim', simId: 'elec' },
        bullets: [
          { ml: 'ഒരു ബൾബ് കേടായാലും മറ്റുള്ളവ പ്രകാശിക്കാൻ പാരലൽ കണക്ഷൻ സഹായിക്കുന്നു.', en: 'Parallel circuits keep other appliances running if one fails.' },
          { ml: 'വൈദ്യുത ഷോർട്ട് സർക്യൂട്ടിൽ MCB സ്വയമേവ ട്രിപ്പ് ആകുന്നു.', en: 'MCB trips automatically during short circuits/overloads.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'ചാലകങ്ങളും (Conductors) കുചാലകങ്ങളും (Insulators) തരംതിരിക്കൂ.', en: 'Sort materials into Conductors vs Insulators.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'c', label: { ml: 'ചാലകങ്ങൾ (Conductors)', en: 'Conductors' } }, { id: 'i', label: { ml: 'കുചാലകങ്ങൾ (Insulators)', en: 'Insulators' } }],
          items: [
            { id: '1', label: { ml: 'ഇരുമ്പ് / ചെമ്പ്', en: 'Iron / Copper' }, bucket: 'c', color: 'y' },
            { id: '2', label: { ml: 'ഉണങ്ങിയ മരം', en: 'Dry wood' }, bucket: 'i', color: 'w' },
            { id: '3', label: { ml: 'ഗ്രാഫൈറ്റ് (പെൻസിൽ മുന)', en: 'Graphite' }, bucket: 'c', color: 's' },
            { id: '4', label: { ml: 'റബ്ബർ / പ്ലാസ്റ്റിക്', en: 'Rubber / Plastic' }, bucket: 'i', color: 'p' },
            { id: '5', label: { ml: 'മനുഷ്യശരീരം', en: 'Human body' }, bucket: 'c', color: 'g' },
            { id: '6', label: { ml: 'ഗ്ലാസ് / പിഞ്ഞാണം', en: 'Glass / Porcelain' }, bucket: 'i', color: 'w' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'സാധാരണ ഫിലമെന്റ് ബൾബിനേക്കാൾ LED ബൾബ് ഉപയോഗിക്കുന്നത് എന്തുകൊണ്ട്?', en: 'Why are LED bulbs preferred over filament bulbs?' },
        visual: { type: 'figure', simId: 'elec' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'കുറഞ്ഞ വൈദ്യുതിയിൽ കൂടുതൽ വെളിച്ചവും കുറഞ്ഞ താപനഷ്ടവും', en: 'High brightness with low power & heat loss' }, { ml: 'കൂടുതൽ താപം നൽകുന്നു', en: 'Produces more heat' }, { ml: 'വേഗം കത്തുന്നു', en: 'Burns out faster' }],
          answer: 0,
          explain: { ml: 'LED മെർക്കുറി ഇല്ലാത്തതും ദീർഘായുസ്സുള്ളതുമാണ്.', en: 'LEDs are mercury-free, durable, and energy-saving.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'LED യുടെ പൂർണ്ണരൂപം (SCERT VII Unit 3)?', en: 'Full form of LED?' }, options: [{ ml: 'Light Emitting Diode', en: 'Light Emitting Diode' }, { ml: 'Low Energy Device', en: 'Low Energy Device' }, { ml: 'Lamp Electric Drive', en: 'Lamp Electric Drive' }, { ml: 'Light Energy Disk', en: 'Light Energy Disk' }], answer: 0, explain: { ml: 'മെർക്കുറി രഹിത ഊർജക്ഷമ വിളക്കാണ് LED.', en: 'LED converts electricity to light efficiently.' } },
    { q: { ml: 'വൈദ്യുതി കടന്നുപോകാത്ത അലോഹങ്ങൾ അഥവാ കുചാലകങ്ങൾക്ക് ഉദാഹരണം?', en: 'Which is an electrical insulator?' }, options: [{ ml: 'ചെമ്പ്', en: 'Copper' }, { ml: 'ഗ്രാഫൈറ്റ്', en: 'Graphite' }, { ml: 'റബ്ബർ (Rubber)', en: 'Rubber' }, { ml: 'അലൂമിനിയം', en: 'Aluminium' }], answer: 2, explain: { ml: 'വൈദ്യുതകമ്പികളുടെ ആവരണത്തിന് റബ്ബറും PVC ഉം ഉപയോഗിക്കുന്നു.', en: 'Rubber insulates live wires.' } },
    { q: { ml: 'ഗ്രാഫൈറ്റ് (പെൻസിൽ മുന) വൈദ്യുതിയുടെ എന്താണ്?', en: 'Graphite is a?' }, options: [{ ml: 'ചാലകം (Conductor)', en: 'Conductor' }, { ml: 'കുചാലകം', en: 'Insulator' }, { ml: 'കാന്തം', en: 'Magnet' }, { ml: 'വാതകം', en: 'Gas' }], answer: 0, explain: { ml: 'വൈദ്യുതി കടത്തിവിടുന്ന അലോഹമാണ് ഗ്രാഫൈറ്റ്.', en: 'Graphite is a non-metal that conducts electricity.' } },
    { q: { ml: 'വീട്ടിൽ ഒരാൾക്ക് വൈദ്യുതാഘാതം (Shock) ഏറ്റാൽ ആദ്യം ചെയ്യേണ്ടത്?', en: 'First action if someone gets an electric shock at home?' }, options: [{ ml: 'വെള്ളം ഒഴിക്കുക', en: 'Pour water' }, { ml: 'മെയിൻ സ്വിച്ച് ഉടനെ ഓഫ് ചെയ്യുക', en: 'Turn off main switch immediately' }, { ml: 'കൈകൊണ്ട് വലിക്കുക', en: 'Pull with bare hands' }, { ml: 'ഉപ്പ് നൽകുക', en: 'Give salt water' }], answer: 1, explain: { ml: 'വൈദ്യുതി ബന്ധം വിച്ഛേദിച്ച ശേഷമേ തൊടാവൂ.', en: 'Isolate power source before touching victim.' } },
    { q: { ml: 'പൂർത്തിയായ വൈദ്യുതപാതയെ വിളിക്കുന്നത്?', en: 'A complete unbroken path for electric current?' }, options: [{ ml: 'അടഞ്ഞ സർക്യൂട്ട് (Closed circuit)', en: 'Closed circuit' }, { ml: 'തുറന്ന സർക്യൂട്ട്', en: 'Open circuit' }, { ml: 'ഷോർട്ട് സർക്യൂട്ട്', en: 'Short circuit' }, { ml: 'തുടർ സർക്യൂട്ട്', en: 'Broken wire' }], answer: 0, explain: { ml: 'അടഞ്ഞ സർക്യൂട്ടിലേ ബൾബ് പ്രകാശിക്കൂ.', en: 'Current flows only in a closed circuit.' } },
    { q: { ml: 'ബൾബിന്റെയും സെല്ലിന്റെയും പ്രാതിനിധ്യം വരയ്ക്കാൻ ഉപയോഗിക്കുന്നത്?', en: 'Standard drawings representing circuit parts?' }, options: [{ ml: 'ചിഹ്നങ്ങൾ (Circuit symbols)', en: 'Circuit symbols' }, { ml: 'ഭൂപടം', en: 'Maps' }, { ml: 'ഗ്രാഫ്', en: 'Graphs' }, { ml: 'നിഴൽ', en: 'Shadows' }], answer: 0, explain: { ml: 'സെല്ലിലെ നീളമുള്ള വര (+) ഉം ചെറിയ കട്ടിയുള്ള വര (−) ഉം ആണ്.', en: 'Long line is positive (+), short thick line is negative (−).' } },
    { q: { ml: 'MCB യുടെ പൂർണ്ണരൂപം?', en: 'Full form of MCB?' }, options: [{ ml: 'Miniature Circuit Breaker', en: 'Miniature Circuit Breaker' }, { ml: 'Main Current Box', en: 'Main Current Box' }, { ml: 'Micro Charge Battery', en: 'Micro Charge Battery' }, { ml: 'Metal Cable Board', en: 'Metal Cable Board' }], answer: 0, explain: { ml: 'ഫ്യൂസിന് പകരമായി ആധുനിക വീടുകളിൽ MCB ഉപയോഗിക്കുന്നു.', en: 'Resettable automatic safety switch.' } },
    { q: { ml: 'CFL ബൾബിൽ അടങ്ങിയിരിക്കുന്ന പരിസ്ഥിതി ദോഷകരമായ ലോഹം?', en: 'Toxic metal inside CFL lamps?' }, options: [{ ml: 'മെർക്കുറി (Mercury)', en: 'Mercury' }, { ml: 'ഇരുമ്പ്', en: 'Iron' }, { ml: 'ചെമ്പ്', en: 'Copper' }, { ml: 'സിങ്ക്', en: 'Zinc' }], answer: 0, explain: { ml: 'മെർക്കുറി നീരാവി ഉള്ളതിനാൽ CFL സുരക്ഷിതമായി സംസ്കരിക്കണം.', en: 'Dispose CFLs carefully as e-waste.' } }
  ]
};
