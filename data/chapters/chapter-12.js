export default {
  id: 'ch12',
  num: '12',
  simId: 'motion',
  title: { ml: 'ചലനവും നിയമങ്ങളും', en: 'Motion, Equations & Laws' },
  modes: {
    easy: [
      {
        ask: { ml: 'ന്യൂട്ടന്റെ മൂന്ന് ചലന നിയമങ്ങളുടെ പ്രധാന ആശയങ്ങൾ ഡാഷ് ബോക്സിൽ വയ്ക്കൂ.', en: 'Build Newton’s Three Laws of Motion card.' },
        visual: {
          type: 'tiles', cols: 3,
          slots: [
            { id: 'n1', label: { ml: '1-ാം നിയമം', en: '1st Law' }, accepts: 'iner' },
            { id: 'n2', label: { ml: '2-ാം നിയമം', en: '2nd Law' }, accepts: 'fma' },
            { id: 'n3', label: { ml: '3-ാം നിയമം', en: '3rd Law' }, accepts: 'act' }
          ],
          tiles: [
            { id: 'fma', label: { ml: 'F = m × a (ആക്കം)', en: 'F = ma (Momentum)' }, color: 's' },
            { id: 'act', label: { ml: 'പ്രവർത്തനം = പ്രതിപ്രവർത്തനം', en: 'Action = Reaction' }, color: 'p' },
            { id: 'iner', label: { ml: 'ജഡത്വം (Inertia)', en: 'Law of Inertia' }, color: 'y' }
          ]
        },
        examTip: { ml: 'റോക്കറ്റ് വിക്ഷേപണം: ന്യൂട്ടന്റെ 3-ാം നിയമം! ബസ് പെട്ടെന്ന് നിർത്തുമ്പോൾ മുന്നോട്ട് ചായുന്നത്: ചലന ജഡത്വം (1-ാം നിയമം).', en: 'Rocket = 3rd Law | Passenger lunging forward on brake = 1st Law (Inertia).' }
      }
    ],
    try: [
      {
        ask: { ml: 'ആദ്യവേഗം (u), ത്വരണം (a), സമയം (t) എന്നിവ മാറ്റി v–t ഗ്രാഫും ദൂരവും (s) നിരീക്ഷിക്കൂ.', en: 'Adjust u, a, and t to watch the live v–t graph and area (displacement).' },
        visual: { type: 'sim', simId: 'motion' },
        bullets: [
          { ml: 'v = u + at · s = ut + ½at² · v² = u² + 2as', en: 'Three equations for uniform acceleration' },
          { ml: 'v–t ഗ്രാഫിന് താഴെയുള്ള വിസ്തീർണ്ണം = സ്ഥാനാന്തരം (s).', en: 'Area under v–t graph equals displacement!' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'അളവുകളെ സ്കേലാർ (Scalar) vs വെക്റ്റർ (Vector) ആയി തരംതിരിക്കൂ.', en: 'Sort quantities into Scalar (magnitude only) vs Vector (magnitude + direction).' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'sc', label: { ml: 'സ്കേലാർ (Scalar)', en: 'Scalar' } }, { id: 'vc', label: { ml: 'വെക്റ്റർ (Vector)', en: 'Vector' } }],
          items: [
            { id: '1', label: { ml: 'ദൂരം (Distance)', en: 'Distance' }, bucket: 'sc', color: 'y' },
            { id: '2', label: { ml: 'സ്ഥാനാന്തരം (Displacement)', en: 'Displacement' }, bucket: 'vc', color: 's' },
            { id: '3', label: { ml: 'വേഗം (Speed)', en: 'Speed' }, bucket: 'sc', color: 'w' },
            { id: '4', label: { ml: 'പ്രവേഗം (Velocity)', en: 'Velocity' }, bucket: 'vc', color: 'p' },
            { id: '5', label: { ml: 'പിണ്ഡം (Mass)', en: 'Mass' }, bucket: 'sc', color: 'g' },
            { id: '6', label: { ml: 'ബലം / ആക്കം (Force)', en: 'Force / Momentum' }, bucket: 'vc', color: 's' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'നിശ്ചലാവസ്ഥയിൽ നിന്ന് (u = 0) 2 m/s² ത്വരണത്തോടെ 5 സെക്കൻഡ് സഞ്ചരിക്കുന്ന കാറിന്റെ പ്രവേഗം (v) എത്ര?', en: 'A car starts from rest (u = 0) with a = 2 m/s² for t = 5 s. Find final velocity v.' },
        visual: { type: 'figure', simId: 'motion' },
        check: {
          kind: 'numeric', prefix: 'v = u + at =', unit: 'm/s', answer: 10,
          wrongHint: { ml: '0 + (2 × 5) കണക്കാക്കൂ.', en: 'Compute 0 + (2 × 5).' },
          explain: { ml: 'v = 0 + 2 × 5 = 10 m/s.', en: 'v = 0 + 2 × 5 = 10 m/s.' }
        },
        hint: { ml: 'സൂത്രവാക്യം: v = u + at', en: 'Use v = u + at.' }
      }
    ]
  },
  quiz: [
    { q: { ml: 'ത്വരണത്തിന്റെ (Acceleration) SI യൂണിറ്റ്?', en: 'SI unit of acceleration?' }, options: [{ ml: 'm/s', en: 'm/s' }, { ml: 'm/s²', en: 'm/s²' }, { ml: 'kg m/s', en: 'kg m/s' }, { ml: 'N', en: 'N' }], answer: 1, explain: { ml: 'പ്രവേഗമാറ്റത്തിന്റെ നിരക്കാണ് ത്വരണം: m/s².', en: 'Acceleration = Δv / t, measured in m/s².' } },
    { q: { ml: 'ആക്കത്തിന്റെ (Momentum p = mv) SI യൂണിറ്റ്?', en: 'SI unit of momentum (p = m × v)?' }, options: [{ ml: 'N', en: 'N' }, { ml: 'kg m/s', en: 'kg m/s' }, { ml: 'J', en: 'J' }, { ml: 'm/s²', en: 'm/s²' }], answer: 1, explain: { ml: 'പിണ്ഡം (kg) × പ്രവേഗം (m/s) = kg m/s.', en: 'Product of mass and velocity.' } },
    { q: { ml: 'റോക്കറ്റ് വിക്ഷേപണം അടിസ്ഥാനമാക്കിയിരിക്കുന്ന ന്യൂട്ടൺ നിയമം?', en: 'Rocket propulsion is based on which Newton law?' }, options: [{ ml: '1-ാം നിയമം', en: '1st Law' }, { ml: '2-ാം നിയമം', en: '2nd Law' }, { ml: '3-ാം നിയമം', en: '3rd Law' }, { ml: 'ഗുരുത്വാകർഷണ നിയമം', en: 'Law of Gravitation' }], answer: 2, explain: { ml: 'വാതകം താഴേക്ക് തള്ളുമ്പോൾ റോക്കറ്റ് മുകളിലേക്ക് ഉയരുന്നു.', en: 'Every action has an equal and opposite reaction.' } },
    { q: { ml: 'ഒരു വൃത്തപാതയിൽ ചലിക്കുന്ന ക്ലോക്കിന്റെ സെക്കൻഡ് സൂചിയുടെ ചലനം (SCERT VI Unit 8)?', en: 'Motion of a clock’s second hand (SCERT VI Unit 8)?' }, options: [{ ml: 'നേർരേഖാ ചലനം', en: 'Linear' }, { ml: 'വർത്തുള ചലനം (Circular)', en: 'Circular motion' }, { ml: 'ദോലനം', en: 'Oscillation' }, { ml: 'അനിശ്ചിത ചലനം', en: 'Random' }], answer: 1, explain: { ml: 'ഒരു ബിന്ദുവിന് ചുറ്റും വൃത്തപാതയിൽ സഞ്ചരിക്കുന്നു.', en: 'Moves in a circle around a fixed centre.' } },
    { q: { ml: 'നിശ്ചലമായ വസ്തുവിൽ F = 10 N ബലം 2 kg പിണ്ഡമുള്ള വസ്തുവിൽ പ്രയോഗിച്ചാൽ ത്വരണം?', en: 'Acceleration when 10 N acts on a 2 kg mass?' }, options: [{ ml: '20 m/s²', en: '20 m/s²' }, { ml: '5 m/s²', en: '5 m/s²' }, { ml: '0.2 m/s²', en: '0.2 m/s²' }, { ml: '12 m/s²', en: '12 m/s²' }], answer: 1, explain: { ml: 'a = F/m = 10 / 2 = 5 m/s².', en: 'From F = ma, a = 10 / 2 = 5 m/s².' } }
  ]
};
