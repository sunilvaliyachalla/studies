export default {
  id: 'ch14',
  num: '14',
  simId: 'force',
  title: { ml: 'ബലം, പ്രവൃത്തി, ഊർജം, പവർ', en: 'Force, Work, Energy & Power' },
  modes: {
    easy: [
      {
        ask: { ml: 'പ്രധാന ഭൗതിക സൂത്രവാക്യങ്ങൾ ഡാഷ് ബോക്സുകളിൽ ചേർക്കൂ.', en: 'Assemble the core Work, Energy & Power equations.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'f1', label: { ml: 'പ്രവൃത്തി (Work)', en: 'Work' }, accepts: 'fs' },
            { id: 'f2', label: { ml: 'പവർ (Power)', en: 'Power' }, accepts: 'wt' },
            { id: 'f3', label: { ml: 'ഗതികോർജം (KE)', en: 'Kinetic Energy' }, accepts: 'ke' },
            { id: 'f4', label: { ml: 'സ്ഥിതികോർജം (PE)', en: 'Potential Energy' }, accepts: 'pe' }
          ],
          tiles: [
            { id: 'pe', label: { ml: 'm × g × h', en: 'mgh' }, color: 'p' },
            { id: 'fs', label: { ml: 'F × s', en: 'F × s' }, color: 'y' },
            { id: 'ke', label: { ml: '½ × m × v²', en: '½mv²' }, color: 's' },
            { id: 'wt', label: { ml: 'W / t', en: 'W / t' }, color: 'g' }
          ]
        },
        examTip: { ml: '1 കുതിരശക്തി (HP) = 746 W. 1 കിലോവാട്ട് അവർ (kWh / Unit) = 3.6 × 10⁶ J.', en: '1 Horsepower = 746 W | 1 kWh (1 Unit) = 3.6 × 10⁶ Joules.' }
      }
    ],
    try: [
      {
        ask: { ml: 'ബലം (F), സ്ഥാനാന്തരം (s), സമയം (t) എന്നിവ മാറ്റി പ്രവൃത്തിയും പവറും കണക്കാക്കൂ.', en: 'Slide Force, Displacement & Time to see live Work (J) and Power (W).' },
        visual: { type: 'sim', simId: 'force' },
        bullets: [
          { ml: 'സ്ഥാനാന്തരം ഇല്ലെങ്കിൽ (s = 0) പ്രവൃത്തി പൂജ്യം (W = 0)!', en: 'If you push a wall and it doesn’t move (s = 0), Work = 0!' },
          { ml: 'പ്രവൃത്തിയുടെയും ഊർജത്തിന്റെയും SI യൂണിറ്റ്: ജൂൾ (J). പവറിന്റെ യൂണിറ്റ്: വാട്ട് (W).', en: 'SI unit of Work/Energy: Joule (J); Power: Watt (W).' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'ബലങ്ങളെ സമ്പർക്കബലം (Contact) vs അസമ്പർക്കബലം (Non-contact) ആയി വേർതിരിക്കൂ.', en: 'Sort forces into Contact vs Non-contact forces.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'con', label: { ml: 'സമ്പർക്കബലം (Contact)', en: 'Contact Force' } }, { id: 'non', label: { ml: 'അസമ്പർക്കബലം (Non-contact)', en: 'Non-contact' } }],
          items: [
            { id: '1', label: { ml: 'ഘർഷണബലം (Friction)', en: 'Friction' }, bucket: 'con', color: 'p' },
            { id: '2', label: { ml: 'ഗുരുത്വാകർഷണം', en: 'Gravity' }, bucket: 'non', color: 's' },
            { id: '3', label: { ml: 'കാന്തികബലം', en: 'Magnetic force' }, bucket: 'non', color: 'y' },
            { id: '4', label: { ml: 'പേശീബലം (Muscular)', en: 'Muscular force' }, bucket: 'con', color: 'g' },
            { id: '5', label: { ml: 'സ്ഥിതവൈദ്യുതബലം', en: 'Electrostatic' }, bucket: 'non', color: 's' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: '25 N ബലം പ്രയോഗിച്ച് ഒരു പെട്ടി 4 m നീക്കിയാൽ ചെയ്ത പ്രവൃത്തി (W = F × s) എത്ര ജൂൾ ആണ്?', en: 'Find Work done when 25 N moves a box by 4 m.' },
        visual: { type: 'figure', simId: 'force' },
        check: {
          kind: 'numeric', prefix: 'W = F × s =', unit: 'J', answer: 100,
          wrongHint: { ml: '25 × 4 ഗുണിക്കുക.', en: 'Compute 25 × 4.' },
          explain: { ml: 'W = 25 × 4 = 100 Joules.', en: 'W = 25 × 4 = 100 J.' }
        },
        hint: { ml: 'W = ബലം × സ്ഥാനാന്തരം.', en: 'Use W = F × s.' }
      }
    ]
  },
  quiz: [
    { q: { ml: '1 കുതിരശക്തി (1 Horsepower) എത്ര വാട്ടാണ്?', en: '1 Horsepower equals how many Watts?' }, options: [{ ml: '100 W', en: '100 W' }, { ml: '500 W', en: '500 W' }, { ml: '746 W', en: '746 W' }, { ml: '1000 W', en: '1000 W' }], answer: 2, explain: { ml: '1 HP = 746 Watt.', en: 'Standard mechanical horsepower conversion.' } },
    { q: { ml: 'പ്രവേഗം ഇരട്ടിയാക്കിയാൽ ഗതികോർജം (KE = ½mv²) എത്ര മടങ്ങാകും?', en: 'If velocity doubles, kinetic energy becomes?' }, options: [{ ml: '2 മടങ്ങ്', en: '2 times' }, { ml: '4 മടങ്ങ്', en: '4 times' }, { ml: 'പകുതി', en: 'Half' }, { ml: 'മാറ്റമില്ല', en: 'Same' }], answer: 1, explain: { ml: 'KE ∝ v² ആയതിനാൽ 2² = 4 മടങ്ങ്!', en: 'Because KE depends on v².' } },
    { q: { ml: 'ഒരാൾ ഒരു ചുമരിൽ ശക്തിയായി തള്ളിയിട്ടും ചുമർ അനങ്ങിയില്ല. ചെയ്ത പ്രവൃത്തി?', en: 'Work done pushing a rigid wall that does not move?' }, options: [{ ml: 'പൂജ്യം (Zero)', en: 'Zero' }, { ml: 'വളരെ കൂടുതൽ', en: 'Very high' }, { ml: '100 J', en: '100 J' }, { ml: 'നെഗറ്റീവ്', en: 'Negative' }], answer: 0, explain: { ml: 'സ്ഥാനാന്തരം s = 0 ആയതിനാൽ W = F × 0 = 0.', en: 'No displacement means zero mechanical work.' } },
    { q: { ml: '1 kWh (1 Unit വൈദ്യുതി) എത്ര ജൂൾ ആണ്?', en: '1 kWh equals how many Joules?' }, options: [{ ml: '3.6 × 10⁶ J', en: '3.6 × 10⁶ J' }, { ml: '1000 J', en: '1000 J' }, { ml: '3600 J', en: '3600 J' }, { ml: '746 J', en: '746 J' }], answer: 0, explain: { ml: '1000 W × 3600 s = 3,600,000 J.', en: 'Commercial unit of electrical energy.' } },
    { q: { ml: 'ചലിക്കുന്ന വസ്തുവിന്റെ വേഗം കുറയ്ക്കാൻ ഘർഷണം എന്ത് ദിശയിൽ പ്രവർത്തിക്കുന്നു?', en: 'In which direction does friction act?' }, options: [{ ml: 'ചലനദിശയിൽ', en: 'Same direction' }, { ml: 'ചലനത്തിനെതിരായ ദിശയിൽ', en: 'Opposite to motion' }, { ml: 'ലംബമായി', en: 'Perpendicular' }, { ml: 'മുകളിലേക്ക്', en: 'Upwards' }], answer: 1, explain: { ml: 'ആപേക്ഷിക ചലനത്തെ എതിർക്കുന്ന ബലമാണ് ഘർഷണം.', en: 'Friction always opposes relative motion.' } }
  ]
};
