export default {
  id: 'c6-08',
  num: 'C6·8',
  simId: 'motion',
  title: { ml: 'ചലനം നിത്യജീവിതത്തിൽ', en: 'Motion in Daily Life' },
  modes: {
    easy: [
      {
        ask: { ml: 'ചലനത്തിന്റെ തരങ്ങളും ഉദാഹരണങ്ങളും ഡാഷ് ബോക്സിൽ വയ്ക്കൂ (SCERT VI Unit 8).', en: 'Match types of motion to daily examples.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'm1', label: { ml: 'നേർരേഖാ ചലനം (Linear)', en: 'Linear motion' }, accepts: 'lin' },
            { id: 'm2', label: { ml: 'വർത്തുള ചലനം (Circular)', en: 'Circular motion' }, accepts: 'cir' },
            { id: 'm3', label: { ml: 'ഭ്രമണ ചലനം (Rotational)', en: 'Rotational motion' }, accepts: 'rot' },
            { id: 'm4', label: { ml: 'ദോലനം (Oscillation)', en: 'Oscillation' }, accepts: 'osc' }
          ],
          tiles: [
            { id: 'rot', label: { ml: 'പമ്പരം / ഫാൻ കറങ്ങൽ', en: 'Spinning top / Fan' }, color: 's' },
            { id: 'osc', label: { ml: 'ഊഞ്ഞാൽ / പെൻഡുലം', en: 'Swing / Pendulum' }, color: 'p' },
            { id: 'lin', label: { ml: 'താഴേക്ക് വീഴുന്ന കല്ല്', en: 'Falling stone' }, color: 'y' },
            { id: 'cir', label: { ml: 'ക്ലോക്കിന്റെ സെക്കൻഡ് സൂചി', en: 'Clock second hand tip' }, color: 'g' }
          ]
        },
        examTip: { ml: 'ഒരു വസ്തുവിന്റെ ചലനവും നിശ്ചലാവസ്ഥയും നിർണ്ണയിക്കുന്നത് അവലംബ വസ്തു (Reference Body) ആസ്പദമാക്കിയാണ്.', en: 'Rest and motion are always relative to a Reference Body!' }
      }
    ],
    try: [
      {
        ask: { ml: 'u, a, t സ്ലൈഡറുകൾ നീക്കി ചലനവേഗവും ദൂരവും നിരീക്ഷിക്കൂ.', en: 'Adjust u, a, and t on the motion simulator.' },
        visual: { type: 'sim', simId: 'motion' },
        bullets: [
          { ml: 'വളരെ വേഗത്തിലുള്ള ദോലനമാണ് കമ്പനം (Vibration — ഉദാ: ഗിത്താർ കമ്പി).', en: 'Rapid to-and-fro motion is vibration.' },
          { ml: 'ചലനത്തിന്റെ വേഗതയോ ദിശയോ മാറ്റാൻ ഗിയറുകൾ (Gears) ഉപയോഗിക്കുന്നു.', en: 'Gears transfer and change speed or direction of rotation.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'ചലനങ്ങളെ ഭ്രമണം (Rotational) vs ദോലനം/കമ്പനം (Oscillatory) ആയി വേർതിരിക്കൂ.', en: 'Sort examples into Rotational vs Oscillatory/Vibrational.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'r', label: { ml: 'ഭ്രമണം / വർത്തുളം', en: 'Rotational / Circular' } }, { id: 'o', label: { ml: 'ദോലനം / കമ്പനം', en: 'Oscillation / Vibration' } }],
          items: [
            { id: '1', label: { ml: 'പമ്പരം കറങ്ങൽ', en: 'Spinning top' }, bucket: 'r', color: 'y' },
            { id: '2', label: { ml: 'ക്ലോക്ക് പെൻഡുലം', en: 'Clock pendulum' }, bucket: 'o', color: 'p' },
            { id: '3', label: { ml: 'ഭൂമിയുടെ സ്വയംഭ്രമണം', en: 'Earth rotation' }, bucket: 'r', color: 's' },
            { id: '4', label: { ml: 'വയലിൻ കമ്പി', en: 'Violin string' }, bucket: 'o', color: 'g' },
            { id: '5', label: { ml: 'സൈക്കിൾ ചക്രം', en: 'Bicycle wheel' }, bucket: 'r', color: 'w' },
            { id: '6', label: { ml: 'ഊഞ്ഞാലാട്ടം', en: 'Garden swing' }, bucket: 'o', color: 'p' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'വേഗതയിൽ പോകുന്ന ബസിലിരിക്കുന്ന യാത്രക്കാരൻ ബസിലെ സഹയാത്രികനെ അപേക്ഷിച്ച് ഏത് അവസ്ഥയിലാണ്?', en: 'A seated passenger relative to the person beside them in a moving bus is?' },
        visual: { type: 'figure', simId: 'motion' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'നിശ്ചലാവസ്ഥയിൽ (At rest)', en: 'At rest' }, { ml: 'നേർരേഖാ ചലനത്തിൽ', en: 'In linear motion' }, { ml: 'ഭ്രമണത്തിൽ', en: 'Rotating' }],
          answer: 0,
          explain: { ml: 'സഹയാത്രികനെ അവലംബ വസ്തുവായി എടുത്താൽ സ്ഥാനം മാറുന്നില്ല.', en: 'Position relative to the co-passenger does not change.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'ചലനവും നിശ്ചലാവസ്ഥയും പറയാൻ ഉപയോഗിക്കുന്ന അടിസ്ഥാന വസ്തു?', en: 'Fixed object used to judge motion or rest?' }, options: [{ ml: 'അവലംബ വസ്തു (Reference body)', en: 'Reference body' }, { ml: 'ഗിയർ', en: 'Gear' }, { ml: 'ഭാരം', en: 'Weight' }, { ml: 'കാന്തം', en: 'Magnet' }], answer: 0, explain: { ml: 'SCERT VI Unit 8: സ്ഥാനമാറ്റം അളക്കുന്നത് അവലംബ വസ്തുവിനെ അടിസ്ഥാനമാക്കിയാണ്.', en: 'Motion is always relative to a reference body.' } },
    { q: { ml: 'സ്വന്തം അച്ചുതണ്ടിൽ ചുറ്റിത്തിരിയുന്ന പമ്പരത്തിന്റെ ചലനം?', en: 'Motion of a spinning top on its axis?' }, options: [{ ml: 'ഭ്രമണം (Rotational)', en: 'Rotational motion' }, { ml: 'നേർരേഖാ ചലനം', en: 'Linear' }, { ml: 'ദോലനം', en: 'Oscillation' }, { ml: 'കമ്പനം', en: 'Vibration' }], answer: 0, explain: { ml: 'സ്വന്തം അച്ചുതണ്ടിൽ തിരിയുന്നത് ഭ്രമണമാണ്.', en: 'Rotation occurs around an internal axis.' } },
    { q: { ml: 'വയലിന്റെയോ വീണയുടെയോ കമ്പി മീട്ടുമ്പോൾ ഉണ്ടാകുന്ന അതിവേഗ ചലനം?', en: 'Rapid back-and-forth motion of a plucked string?' }, options: [{ ml: 'കമ്പനം (Vibration)', en: 'Vibration' }, { ml: 'ഭ്രമണം', en: 'Rotation' }, { ml: 'നേർരേഖാ ചലനം', en: 'Linear' }, { ml: 'വർത്തുളം', en: 'Circular' }], answer: 0, explain: { ml: 'കമ്പനമാണ് ശബ്ദം സൃഷ്ടിക്കുന്നത്.', en: 'Vibrations produce sound waves.' } },
    { q: { ml: 'സൈക്കിൾ ചലിപ്പിക്കുമ്പോൾ ചക്രം തിരിയുന്നത് ഭ്രമണവും സൈക്കിൾ മുന്നോട്ടുപോകുന്നത് എന്തും ആണ്?', en: 'Forward travel of a bicycle along a straight road is?' }, options: [{ ml: 'നേർരേഖാ ചലനം (Linear)', en: 'Linear motion' }, { ml: 'ദോലനം', en: 'Oscillation' }, { ml: 'കമ്പനം', en: 'Vibration' }, { ml: 'ഭ്രമണം മാത്രം', en: 'Rotation only' }], answer: 0, explain: { ml: 'ഒരേ സമയം ഭ്രമണവും നേർരേഖാ ചലനവും നടക്കുന്നു.', en: 'Combination of rotational & linear motion.' } },
    { q: { ml: 'ഒരു വസ്തുവിന്റെ വേഗം കണ്ടെത്തുന്ന സൂത്രവാക്യം?', en: 'Formula for average speed?' }, options: [{ ml: 'ദൂരം ÷ സമയം', en: 'Distance ÷ Time' }, { ml: 'ദൂരം × സമയം', en: 'Distance × Time' }, { ml: 'സമയം ÷ ദൂരം', en: 'Time ÷ Distance' }, { ml: 'ബലം ÷ പിണ്ഡം', en: 'Force ÷ Mass' }], answer: 0, explain: { ml: 'SI യൂണിറ്റ് m/s.', en: 'Speed = Distance / Time (m/s).' } },
    { q: { ml: 'ഭ്രമണ വേഗതയോ ദിശയോ മാറ്റാൻ യന്ത്രങ്ങളിൽ ഉപയോഗിക്കുന്ന പല്ലുകളുള്ള ചക്രങ്ങൾ?', en: 'Toothed wheels used to change rotational speed or direction?' }, options: [{ ml: 'ഗിയറുകൾ (Gears)', en: 'Gears' }, { ml: 'ഫ്യൂസ്', en: 'Fuse' }, { ml: 'പ്രിസം', en: 'Prism' }, { ml: 'ലെൻസ്', en: 'Lens' }], answer: 0, explain: { ml: 'SCERT VI Unit 8: ക്ലോക്കിലും വാഹനങ്ങളിലും ഗിയറുകളുണ്ട്.', en: 'Gears transmit torque and alter rotation.' } },
    { q: { ml: 'ഒരു പെൻഡുലത്തിന്റെ ഒരു വശത്തുനിന്ന് മറുവശത്തേക്കും തിരിച്ച് അതേ സ്ഥാനത്തേക്കുമുള്ള ആവർത്തിത ചലനം?', en: 'To-and-fro periodic motion of a pendulum?' }, options: [{ ml: 'ദോലനം (Oscillation)', en: 'Oscillation' }, { ml: 'വർത്തുള ചലനം', en: 'Circular' }, { ml: 'നേർരേഖാ ചലനം', en: 'Linear' }, { ml: 'ഭ്രമണം', en: 'Rotation' }], answer: 0, explain: { ml: 'സന്തുലിത സ്ഥാനത്തെ ആസ്പദമാക്കിയാണ് ദോലനം.', en: 'Repeated swinging about mean position.' } },
    { q: { ml: 'മരത്തിൽ നിന്ന് നേരെ താഴേക്ക് വീഴുന്ന മാമ്പഴത്തിന്റെ ചലനം?', en: 'Motion of a mango falling straight down?' }, options: [{ ml: 'നേർരേഖാ ചലനം (Linear)', en: 'Linear motion' }, { ml: 'ഭ്രമണം', en: 'Rotation' }, { ml: 'ദോലനം', en: 'Oscillation' }, { ml: 'കമ്പനം', en: 'Vibration' }], answer: 0, explain: { ml: 'നേർരേഖയിലാണ് പതനം നടക്കുന്നത്.', en: 'Straight-line path.' } }
  ]
};
